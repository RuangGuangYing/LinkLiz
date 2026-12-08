"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CalendarCheck,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  QrCode,
  RefreshCw,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  BookingOrder,
  CreatorProfile,
  ServiceItem,
  TrafficSource,
} from "@/types";
import { useBioStore } from "@/context/BioStoreContext";
import {
  buildVietQRUrl,
  calculatePayableAmount,
  getBankDisplayName,
  normalizeAccountName,
} from "@/lib/vietqr";
import { TRAFFIC_SOURCE_LABELS } from "@/lib/attribution";
import { copyToClipboard, formatVND } from "@/lib/utils";

interface BookingModalProps {
  creator: CreatorProfile;
  service: ServiceItem;
  selectedSlot?: string;
  trafficSource: TrafficSource;
  onClose: () => void;
}

type ModalStep = "FORM" | "PAYMENT" | "SUCCESS";

function getContactPlaceholder(category: CreatorProfile["category"]): string {
  if (category === "GAMING") return "VD: Kira#VN24 hoặc Riot/Game ID";
  if (category === "COACHING") return "VD: minh.nguyen@gmail.com / SĐT Zalo";
  return "VD: Discord ID (mochi#01) hoặc Email nhận file";
}

function getNotePlaceholder(category: CreatorProfile["category"]): string {
  if (category === "GAMING")
    return "Mục tiêu rank, vị trí hay chơi hoặc link trận đấu cần review...";
  if (category === "COACHING")
    return "Trình độ hiện tại, mục tiêu band/kỹ năng và thời gian dự kiến...";
  return "Mô tả nhân vật, dáng pose, tông màu, kích thước hoặc link tham khảo...";
}

export function BookingModal({
  creator,
  service,
  selectedSlot,
  trafficSource,
  onClose,
}: BookingModalProps) {
  const { createBookingOrder, confirmOrderPayment } = useBioStore();

  const [step, setStep] = useState<ModalStep>("FORM");
  const [customerName, setCustomerName] = useState("");
  const [customerContact, setCustomerContact] = useState("");
  const [note, setNote] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const [activeOrder, setActiveOrder] = useState<BookingOrder | null>(null);
  const [qrStatus, setQrStatus] = useState<"loading" | "loaded" | "error">(
    "loading"
  );
  const [qrRetryCount, setQrRetryCount] = useState(0);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  const payableAmount = calculatePayableAmount(
    service.price,
    service.depositPercent
  );
  const isDeposit = service.depositPercent < 100;

  const handleCopy = async (field: string, value: string) => {
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1600);
    }
  };

  const handleCreateOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerContact.trim()) {
      setFormError("Vui lòng nhập đầy đủ Tên và Thông tin liên hệ.");
      return;
    }

    setFormError(null);
    const created = createBookingOrder({
      creatorId: creator.id,
      serviceId: service.id,
      customerName,
      customerContact,
      selectedSlot,
      note,
      trafficSource,
    });

    if (!created) {
      setFormError("Không thể khởi tạo đơn hàng. Vui lòng thử lại.");
      return;
    }

    setActiveOrder(created);
    setQrStatus("loading");
    setStep("PAYMENT");
  };

  const handleSimulateBankWebhook = () => {
    if (!activeOrder) return;
    setPaymentError(null);
    setIsVerifying(true);

    setTimeout(() => {
      const res = confirmOrderPayment(activeOrder.orderCode);
      setIsVerifying(false);

      if (!res.ok || !res.order) {
        setPaymentError(
          res.error || "Xác nhận thanh toán thất bại. Vui lòng thử lại."
        );
        return;
      }

      setActiveOrder(res.order);
      setStep("SUCCESS");
    }, 350);
  };

  const qrUrl = activeOrder
    ? buildVietQRUrl({
        bankId: creator.bankConfig.bankId,
        accountNo: creator.bankConfig.accountNo,
        accountName: creator.bankConfig.accountName,
        amount: activeOrder.amountPaid,
        addInfo: activeOrder.orderCode,
      })
    : "";

  const normalizedAccountName = normalizeAccountName(
    creator.bankConfig.accountName
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-zinc-800/90 pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-300">
                <QrCode className="h-3 w-3" />
                {step === "FORM"
                  ? "Bước 1/3 • Thông tin Đặt lịch"
                  : step === "PAYMENT"
                    ? "Bước 2/3 • Quét VietQR Động"
                    : "Bước 3/3 • Xác nhận & Bàn giao"}
              </span>
              <span className="rounded-full border border-zinc-800 bg-zinc-900 px-2.5 py-0.5 text-[11px] text-zinc-400">
                Nguồn: {TRAFFIC_SOURCE_LABELS[trafficSource]}
              </span>
            </div>
            <h2 className="mt-2 text-lg font-bold text-white">
              {service.title}
            </h2>
            <p className="mt-0.5 text-xs text-zinc-400">
              Nhà cung cấp:{" "}
              <strong className="text-zinc-200">{creator.displayName}</strong>
              {selectedSlot ? (
                <>
                  {" "}
                  • Khung giờ:{" "}
                  <strong className="font-mono text-emerald-300">
                    {selectedSlot}
                  </strong>
                </>
              ) : null}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-zinc-800 bg-zinc-900 p-2 text-zinc-400 transition hover:border-zinc-700 hover:text-white"
            aria-label="Đóng hộp thoại"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* STEP 1: BRIEF FORM */}
        {step === "FORM" ? (
          <form onSubmit={handleCreateOrder} className="mt-5 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-zinc-300">
                  Tên của bạn <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="VD: Minh Khang"
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-zinc-300">
                  Liên hệ (Discord / Email / ID){" "}
                  <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  value={customerContact}
                  onChange={(e) => setCustomerContact(e.target.value)}
                  placeholder={getContactPlaceholder(creator.category)}
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-zinc-300">
                Ghi chú yêu cầu / Brief
              </label>
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={getNotePlaceholder(creator.category)}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            {/* Price Summary Box */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4">
              <div>
                <div className="text-xs text-zinc-400">
                  {isDeposit
                    ? `Số tiền cần đặt cọc (${service.depositPercent}% giá gói)`
                    : "Tổng thanh toán (100%)"}
                </div>
                <div className="text-xl font-extrabold text-emerald-300">
                  {formatVND(payableAmount)}
                </div>
              </div>
              {isDeposit ? (
                <div className="text-right text-xs text-zinc-400">
                  <div>Giá trọn gói: {formatVND(service.price)}</div>
                  <div>
                    Còn lại thanh toán khi hoàn tất:{" "}
                    {formatVND(service.price - payableAmount)}
                  </div>
                </div>
              ) : null}
            </div>

            {formError ? (
              <div className="flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <span>{formError}</span>
              </div>
            ) : null}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-zinc-800 px-4 py-2.5 text-sm font-medium text-zinc-300 hover:bg-zinc-900"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
              >
                <span>Tiếp tục tạo mã VietQR</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        ) : null}

        {/* STEP 2: DYNAMIC VIETQR PAYMENT */}
        {step === "PAYMENT" && activeOrder ? (
          <div className="mt-5 space-y-5">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
              {/* QR Code Card */}
              <div className="flex flex-col items-center justify-center rounded-2xl border border-zinc-800 bg-white p-4 text-zinc-900 md:col-span-5">
                <div className="relative flex h-60 w-full items-center justify-center overflow-hidden rounded-xl bg-zinc-100">
                  {qrStatus === "loading" ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-zinc-100 text-zinc-500">
                      <Loader2 className="h-6 w-6 animate-spin text-indigo-600" />
                      <span className="text-xs font-medium">
                        Đang tạo mã VietQR...
                      </span>
                    </div>
                  ) : null}

                  {qrStatus === "error" ? (
                    <div className="flex flex-col items-center justify-center gap-2 p-4 text-center">
                      <AlertTriangle className="h-7 w-7 text-amber-500" />
                      <p className="text-xs font-medium text-zinc-700">
                        Không tải được ảnh QR từ img.vietqr.io (kiểm tra mạng).
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setQrStatus("loading");
                          setQrRetryCount((c) => c + 1);
                        }}
                        className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white"
                      >
                        <RefreshCw className="h-3 w-3" />
                        Thử tải lại QR
                      </button>
                    </div>
                  ) : (
                    <img
                      key={`${activeOrder.orderCode}-${qrRetryCount}`}
                      src={qrUrl}
                      alt={`VietQR ${activeOrder.orderCode}`}
                      onLoad={() => setQrStatus("loaded")}
                      onError={() => setQrStatus("error")}
                      className={`h-full w-full object-contain transition-opacity ${
                        qrStatus === "loaded" ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  )}
                </div>
                <p className="mt-2.5 text-center text-[11px] font-medium text-zinc-600">
                  Mở App Ngân hàng trên điện thoại để quét trực tiếp từ màn hình
                  laptop
                </p>
              </div>

              {/* Transfer Details & Copy Fallback */}
              <div className="flex flex-col justify-between space-y-3 md:col-span-7">
                <div className="space-y-2.5 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4 text-xs">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                    <span className="text-zinc-400">Mã đơn hàng</span>
                    <span className="font-mono text-sm font-bold text-indigo-300">
                      {activeOrder.orderCode}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">Ngân hàng</span>
                    <span className="font-semibold text-white">
                      {getBankDisplayName(creator.bankConfig.bankId)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-zinc-400">Số tài khoản</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-white">
                        {creator.bankConfig.accountNo}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy("account", creator.bankConfig.accountNo)
                        }
                        className="rounded-md border border-zinc-700 bg-zinc-950 px-2 py-1 text-[11px] text-zinc-300 hover:text-white"
                      >
                        {copiedField === "account" ? (
                          <Check className="h-3 w-3 text-emerald-400" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">Chủ tài khoản</span>
                    <span className="font-semibold text-zinc-200">
                      {normalizedAccountName}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-zinc-400">Số tiền</span>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-emerald-300">
                        {formatVND(activeOrder.amountPaid)}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy("amount", String(activeOrder.amountPaid))
                        }
                        className="rounded-md border border-zinc-700 bg-zinc-950 px-2 py-1 text-[11px] text-zinc-300 hover:text-white"
                      >
                        {copiedField === "amount" ? (
                          <Check className="h-3 w-3 text-emerald-400" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-zinc-400">Nội dung CK</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-amber-300">
                        {activeOrder.orderCode}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy("memo", activeOrder.orderCode)
                        }
                        className="rounded-md border border-zinc-700 bg-zinc-950 px-2 py-1 text-[11px] text-zinc-300 hover:text-white"
                      >
                        {copiedField === "memo" ? (
                          <Check className="h-3 w-3 text-emerald-400" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {paymentError ? (
                  <div className="flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    <span>{paymentError}</span>
                  </div>
                ) : null}

                {/* Simulated Bank Webhook Trigger */}
                <div className="space-y-2 rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                    <ShieldCheck className="h-4 w-4" />
                    <span>Xác nhận Giao dịch Tự động (Demo Webhook)</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-zinc-400">
                    Bấm nút dưới đây để giả lập ngân hàng báo nhận tiền thành
                    công, tự động chuyển đơn sang{" "}
                    <code className="font-mono text-emerald-300">PAID</code> và{" "}
                    {creator.category === "ARTIST"
                      ? "trừ 1 slot trống của Artist."
                      : "khóa khung giờ vừa chọn."}
                  </p>
                  <button
                    type="button"
                    disabled={isVerifying}
                    onClick={handleSimulateBankWebhook}
                    className="mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-500 disabled:opacity-60"
                  >
                    {isVerifying ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Đang đối soát giao dịch...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        <span>
                          Tôi đã chuyển khoản (Giả lập ngân hàng nhận tiền)
                        </span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {/* STEP 3: SUCCESS & AUTO DELIVERY */}
        {step === "SUCCESS" && activeOrder ? (
          <div className="mt-5 space-y-5">
            <div className="rounded-2xl border border-emerald-500/35 bg-emerald-950/20 p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                <CalendarCheck className="h-6 w-6" />
              </div>
              <h3 className="mt-3 text-xl font-bold text-white">
                Thanh toán & Đặt lịch Thành công!
              </h3>
              <p className="mt-1 text-sm text-zinc-300">
                Đơn hàng{" "}
                <strong className="font-mono text-emerald-300">
                  {activeOrder.orderCode}
                </strong>{" "}
                đã chuyển sang trạng thái <strong>PAID</strong> và được ghi nhận
                vào doanh thu kênh{" "}
                <strong>{TRAFFIC_SOURCE_LABELS[activeOrder.trafficSource]}</strong>.
              </p>
            </div>

            <div className="space-y-3 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-zinc-400">Mã tra cứu tiến độ đơn</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-bold text-white">
                    {activeOrder.orderCode}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy("order", activeOrder.orderCode)}
                    className="rounded-md border border-zinc-700 bg-zinc-950 px-2 py-1 text-zinc-300 hover:text-white"
                  >
                    {copiedField === "order" ? (
                      <Check className="h-3 w-3 text-emerald-400" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-zinc-400">Số tiền đã thanh toán</span>
                <span className="font-bold text-emerald-300">
                  {formatVND(activeOrder.amountPaid)}
                </span>
              </div>

              {activeOrder.selectedSlot ? (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-zinc-400">Khung giờ đã khóa</span>
                  <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono font-semibold text-emerald-300">
                    {activeOrder.selectedSlot}
                  </span>
                </div>
              ) : null}

              <div className="border-t border-zinc-800 pt-3">
                <div className="mb-1.5 font-semibold text-zinc-200">
                  Đường dẫn Phòng họp / Kênh bàn giao tự động:
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo-500/30 bg-indigo-950/30 px-3.5 py-2.5">
                  <a
                    href={activeOrder.meetingOrDeliveryLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 truncate font-mono text-xs font-semibold text-indigo-300 hover:underline"
                  >
                    <span>{activeOrder.meetingOrDeliveryLink}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy("link", activeOrder.meetingOrDeliveryLink)
                    }
                    className="inline-flex items-center gap-1 rounded-lg border border-indigo-500/40 bg-zinc-950 px-2.5 py-1 text-[11px] font-medium text-indigo-200 hover:text-white"
                  >
                    {copiedField === "link" ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        <span>Đã chép</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Sao chép Link</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:border-zinc-500 hover:text-white"
              >
                <span>Kiểm tra trên Creator Dashboard</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-zinc-100 px-5 py-2.5 text-sm font-bold text-zinc-950 hover:bg-white"
              >
                Hoàn tất
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
