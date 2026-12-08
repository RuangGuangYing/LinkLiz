"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import {
  AppState,
  BookingOrder,
  CreatorProfile,
  DemoRole,
  OrderStatus,
  ServiceItem,
  TrafficSource,
} from "@/types";
import {
  getClientSnapshot,
  getServerSnapshot,
  resetAppState,
  saveAppState,
  subscribeAppState,
} from "@/lib/storage";
import { calculatePayableAmount } from "@/lib/vietqr";
import { generateOrderCode, slugify } from "@/lib/utils";

export interface CreateBookingInput {
  creatorId: string;
  serviceId: string;
  customerName: string;
  customerContact: string;
  selectedSlot?: string;
  note: string;
  trafficSource: TrafficSource;
}

export interface CreateServiceDraft {
  title: string;
  description: string;
  price: number;
  depositPercent: number;
  durationOrDelivery: string;
  availableTimeSlots?: string[];
}

export type CreateCreatorInput = Omit<CreatorProfile, "id" | "slug"> & {
  slug?: string;
};

export interface WebhookResult {
  ok: boolean;
  error?: string;
  order?: BookingOrder;
}

interface BioStoreContextValue {
  isHydrated: boolean;
  state: AppState;
  demoRole: DemoRole;
  setDemoRole: (role: DemoRole) => void;
  activeCreatorId: string;
  setActiveCreatorId: (creatorId: string) => void;
  getCreatorBySlug: (slug: string) => CreatorProfile | undefined;
  getServicesByCreator: (creatorId: string) => ServiceItem[];
  getOrdersByCreator: (creatorId: string) => BookingOrder[];
  getBookedSlotsForService: (serviceId: string) => string[];
  createBookingOrder: (input: CreateBookingInput) => BookingOrder | null;
  confirmOrderPayment: (orderCode: string) => WebhookResult;
  updateOrderStatus: (orderCode: string, status: OrderStatus) => void;
  createCreatorWithServices: (
    profileInput: CreateCreatorInput,
    servicesInput: CreateServiceDraft[]
  ) => CreatorProfile;
  recordPageView: (creatorId: string, source: TrafficSource) => void;
  resetDemoData: () => void;
}

const BioStoreContext = createContext<BioStoreContextValue | null>(null);

const ALL_SOURCES: TrafficSource[] = [
  "TIKTOK",
  "X",
  "DISCORD",
  "THREADS",
  "DIRECT",
];

const emptySubscribe = () => () => {};

function buildDeliveryLink(
  creator: CreatorProfile,
  orderCode: string
): string {
  const codeLower = orderCode.toLowerCase();
  if (creator.category === "COACHING") {
    return `https://meet.google.com/nxb-${codeLower}-coach`;
  }
  const cleanSlug = creator.slug.replace(/[^a-z0-9]/gi, "").slice(0, 12);
  return `https://discord.gg/${cleanSlug}-${codeLower}`;
}

export function BioStoreProvider({ children }: { children: React.ReactNode }) {
  const state = useSyncExternalStore(
    subscribeAppState,
    getClientSnapshot,
    getServerSnapshot
  );
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [demoRole, setDemoRole] = useState<DemoRole>("GUEST");
  const [activeCreatorId, setActiveCreatorId] = useState<string>("creator-kira");

  const updateAndPersist = useCallback(
    (updater: (prev: AppState) => AppState) => {
      const current = getClientSnapshot();
      const next = updater(current);
      saveAppState(next);
    },
    []
  );

  const getCreatorBySlug = useCallback(
    (slug: string) => state.creators.find((c) => c.slug === slug),
    [state.creators]
  );

  const getServicesByCreator = useCallback(
    (creatorId: string) =>
      state.services.filter((s) => s.creatorId === creatorId),
    [state.services]
  );

  const getOrdersByCreator = useCallback(
    (creatorId: string) =>
      state.orders
        .filter((o) => o.creatorId === creatorId)
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        ),
    [state.orders]
  );

  const getBookedSlotsForService = useCallback(
    (serviceId: string) =>
      state.orders
        .filter(
          (o) =>
            o.serviceId === serviceId &&
            (o.status === "PAID" || o.status === "COMPLETED") &&
            Boolean(o.selectedSlot)
        )
        .map((o) => o.selectedSlot as string),
    [state.orders]
  );

  const createBookingOrder = useCallback(
    (input: CreateBookingInput): BookingOrder | null => {
      const current = getClientSnapshot();
      const creator = current.creators.find((c) => c.id === input.creatorId);
      const service = current.services.find((s) => s.id === input.serviceId);
      if (!creator || !service) return null;

      let orderCode = generateOrderCode();
      const existingCodes = new Set(current.orders.map((o) => o.orderCode));
      while (existingCodes.has(orderCode)) {
        orderCode = generateOrderCode();
      }

      const newOrder: BookingOrder = {
        orderCode,
        creatorId: creator.id,
        serviceId: service.id,
        customerName: input.customerName.trim(),
        customerContact: input.customerContact.trim(),
        selectedSlot: input.selectedSlot,
        note: input.note.trim(),
        amountPaid: calculatePayableAmount(
          service.price,
          service.depositPercent
        ),
        trafficSource: input.trafficSource,
        status: "PENDING",
        meetingOrDeliveryLink: buildDeliveryLink(creator, orderCode),
        createdAt: new Date().toISOString(),
      };

      updateAndPersist((prev) => ({
        ...prev,
        orders: [newOrder, ...prev.orders],
      }));

      return newOrder;
    },
    [updateAndPersist]
  );

  const confirmOrderPayment = useCallback(
    (orderCode: string): WebhookResult => {
      let result: WebhookResult = {
        ok: false,
        error: "Không tìm thấy đơn hàng.",
      };

      updateAndPersist((prev) => {
        const orderIndex = prev.orders.findIndex(
          (o) => o.orderCode === orderCode
        );
        if (orderIndex === -1) {
          result = { ok: false, error: "Không tìm thấy mã đơn hàng." };
          return prev;
        }

        const targetOrder = prev.orders[orderIndex];
        if (targetOrder.status !== "PENDING") {
          result = { ok: true, order: targetOrder };
          return prev;
        }

        const creatorIndex = prev.creators.findIndex(
          (c) => c.id === targetOrder.creatorId
        );
        if (creatorIndex === -1) {
          result = { ok: false, error: "Không tìm thấy hồ sơ nhà cung cấp." };
          return prev;
        }

        const creator = prev.creators[creatorIndex];

        // Guard 1: Check available slots for ARTIST
        if (creator.category === "ARTIST") {
          const currentSlots = creator.metadata.availableSlots ?? 0;
          if (currentSlots <= 0) {
            result = {
              ok: false,
              error: "Artist hiện đã hết slot nhận đơn.",
            };
            return prev;
          }
        }

        // Guard 2: Check time slot conflict for GAMING / COACHING
        if (targetOrder.selectedSlot) {
          const slotTaken = prev.orders.some(
            (o) =>
              o.orderCode !== targetOrder.orderCode &&
              o.serviceId === targetOrder.serviceId &&
              o.selectedSlot === targetOrder.selectedSlot &&
              (o.status === "PAID" || o.status === "COMPLETED")
          );
          if (slotTaken) {
            result = {
              ok: false,
              error: `Khung giờ ${targetOrder.selectedSlot} vừa được khách khác đặt trước.`,
            };
            return prev;
          }
        }

        const updatedOrder: BookingOrder = {
          ...targetOrder,
          status: "PAID",
        };

        const nextOrders = [...prev.orders];
        nextOrders[orderIndex] = updatedOrder;

        const nextCreators = [...prev.creators];
        if (creator.category === "ARTIST") {
          const currentSlots = creator.metadata.availableSlots ?? 0;
          nextCreators[creatorIndex] = {
            ...creator,
            metadata: {
              ...creator.metadata,
              availableSlots: Math.max(0, currentSlots - 1),
            },
          };
        }

        result = { ok: true, order: updatedOrder };
        return {
          ...prev,
          creators: nextCreators,
          orders: nextOrders,
        };
      });

      return result;
    },
    [updateAndPersist]
  );

  const updateOrderStatus = useCallback(
    (orderCode: string, status: OrderStatus) => {
      updateAndPersist((prev) => ({
        ...prev,
        orders: prev.orders.map((o) =>
          o.orderCode === orderCode ? { ...o, status } : o
        ),
      }));
    },
    [updateAndPersist]
  );

  const createCreatorWithServices = useCallback(
    (
      profileInput: CreateCreatorInput,
      servicesInput: CreateServiceDraft[]
    ): CreatorProfile => {
      const current = getClientSnapshot();
      const creatorId = `creator-${Date.now().toString(36)}`;
      const baseSlug = slugify(profileInput.slug || profileInput.displayName);

      const existingSlugs = new Set(current.creators.map((c) => c.slug));
      let uniqueSlug = baseSlug;
      let counter = 2;
      while (existingSlugs.has(uniqueSlug)) {
        uniqueSlug = `${baseSlug}-${counter}`;
        counter += 1;
      }

      const newCreator: CreatorProfile = {
        ...profileInput,
        id: creatorId,
        slug: uniqueSlug,
      };

      const newServices: ServiceItem[] = servicesInput.map((svc, idx) => ({
        id: `svc-${creatorId}-${idx + 1}`,
        creatorId,
        title: svc.title.trim(),
        description: svc.description.trim(),
        price: Math.max(10000, Math.round(svc.price)),
        depositPercent: svc.depositPercent,
        durationOrDelivery: svc.durationOrDelivery.trim(),
        availableTimeSlots: svc.availableTimeSlots,
      }));

      const initialStats = ALL_SOURCES.map((source) => ({
        creatorId,
        source,
        views: 0,
      }));

      updateAndPersist((prev) => ({
        ...prev,
        creators: [newCreator, ...prev.creators],
        services: [...prev.services, ...newServices],
        trafficStats: [...prev.trafficStats, ...initialStats],
      }));

      setActiveCreatorId(creatorId);
      return newCreator;
    },
    [updateAndPersist]
  );

  const recordPageView = useCallback(
    (creatorId: string, source: TrafficSource) => {
      updateAndPersist((prev) => {
        const idx = prev.trafficStats.findIndex(
          (t) => t.creatorId === creatorId && t.source === source
        );
        if (idx === -1) {
          return {
            ...prev,
            trafficStats: [
              ...prev.trafficStats,
              { creatorId, source, views: 1 },
            ],
          };
        }
        const nextStats = [...prev.trafficStats];
        nextStats[idx] = {
          ...nextStats[idx],
          views: nextStats[idx].views + 1,
        };
        return { ...prev, trafficStats: nextStats };
      });
    },
    [updateAndPersist]
  );

  const resetDemoData = useCallback(() => {
    const fresh = resetAppState();
    setActiveCreatorId(fresh.creators[0]?.id ?? "creator-kira");
  }, []);

  const value = useMemo<BioStoreContextValue>(
    () => ({
      isHydrated,
      state,
      demoRole,
      setDemoRole,
      activeCreatorId,
      setActiveCreatorId,
      getCreatorBySlug,
      getServicesByCreator,
      getOrdersByCreator,
      getBookedSlotsForService,
      createBookingOrder,
      confirmOrderPayment,
      updateOrderStatus,
      createCreatorWithServices,
      recordPageView,
      resetDemoData,
    }),
    [
      isHydrated,
      state,
      demoRole,
      activeCreatorId,
      getCreatorBySlug,
      getServicesByCreator,
      getOrdersByCreator,
      getBookedSlotsForService,
      createBookingOrder,
      confirmOrderPayment,
      updateOrderStatus,
      createCreatorWithServices,
      recordPageView,
      resetDemoData,
    ]
  );

  return (
    <BioStoreContext.Provider value={value}>
      {children}
    </BioStoreContext.Provider>
  );
}

export function useBioStore(): BioStoreContextValue {
  const ctx = useContext(BioStoreContext);
  if (!ctx) {
    throw new Error("useBioStore must be used inside BioStoreProvider");
  }
  return ctx;
}
