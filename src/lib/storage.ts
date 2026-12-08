import { AppState } from "@/types";
import { SCHEMA_VERSION, SEED_DATA } from "@/data/seedData";

export const STORAGE_KEY = "nexusbio_vn_state_v1";

type Listener = () => void;
const listeners = new Set<Listener>();

let cachedClientRaw: string | null = null;
let cachedClientState: AppState = SEED_DATA;

export function cloneSeedData(): AppState {
  return JSON.parse(JSON.stringify(SEED_DATA)) as AppState;
}

function isValidAppState(candidate: unknown): candidate is AppState {
  if (!candidate || typeof candidate !== "object") return false;
  const obj = candidate as Partial<AppState>;
  return (
    obj.schemaVersion === SCHEMA_VERSION &&
    Array.isArray(obj.creators) &&
    Array.isArray(obj.services) &&
    Array.isArray(obj.orders) &&
    Array.isArray(obj.trafficStats)
  );
}

function notifyListeners(): void {
  listeners.forEach((listener) => listener());
}

/**
 * Stable server snapshot for React useSyncExternalStore.
 */
export function getServerSnapshot(): AppState {
  return SEED_DATA;
}

/**
 * Cached client snapshot for React useSyncExternalStore.
 * Initializes LocalStorage with SEED_DATA on first visit or recovers from corrupted JSON.
 */
export function getClientSnapshot(): AppState {
  if (typeof window === "undefined") {
    return SEED_DATA;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = cloneSeedData();
      const serialized = JSON.stringify(initial);
      window.localStorage.setItem(STORAGE_KEY, serialized);
      cachedClientRaw = serialized;
      cachedClientState = initial;
      return cachedClientState;
    }

    if (raw === cachedClientRaw) {
      return cachedClientState;
    }

    const parsed: unknown = JSON.parse(raw);
    if (isValidAppState(parsed)) {
      cachedClientRaw = raw;
      cachedClientState = parsed;
      return cachedClientState;
    }

    const reset = cloneSeedData();
    const serialized = JSON.stringify(reset);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    cachedClientRaw = serialized;
    cachedClientState = reset;
    return cachedClientState;
  } catch {
    return cachedClientState;
  }
}

export function subscribeAppState(listener: Listener): () => void {
  listeners.add(listener);

  if (typeof window === "undefined") {
    return () => {
      listeners.delete(listener);
    };
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      cachedClientRaw = null;
      notifyListeners();
    }
  };

  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

export function saveAppState(state: AppState): void {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(state);
    window.localStorage.setItem(STORAGE_KEY, serialized);
    cachedClientRaw = serialized;
    cachedClientState = state;
    notifyListeners();
  } catch {
    // Ignore storage quota errors gracefully in MVP demo mode
  }
}

export function resetAppState(): AppState {
  const fresh = cloneSeedData();
  if (typeof window !== "undefined") {
    try {
      const serialized = JSON.stringify(fresh);
      window.localStorage.setItem(STORAGE_KEY, serialized);
      cachedClientRaw = serialized;
      cachedClientState = fresh;
      Object.keys(window.sessionStorage).forEach((key) => {
        if (key.startsWith("nexusbio_")) {
          window.sessionStorage.removeItem(key);
        }
      });
      notifyListeners();
    } catch {
      // Ignore
    }
  }
  return fresh;
}
