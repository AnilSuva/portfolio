"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { WINTER_ENABLED, WINTER_STORAGE_KEY } from "./config";
import { applyFrostTextures, clearFrostTextures } from "./frostTextures";
import SnowfallCanvas from "./SnowfallCanvas";

interface WinterContextValue {
  isWinter: boolean;
  toggleWinter: () => void;
}

const WinterContext = createContext<WinterContextValue>({
  isWinter: false,
  toggleWinter: () => {},
});

const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  const handleStorage = (event: StorageEvent) => {
    if (event.key === WINTER_STORAGE_KEY) {
      listener();
    }
  };

  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function getSnapshot(): boolean {
  if (!WINTER_ENABLED) return false;
  try {
    const saved = window.localStorage.getItem(WINTER_STORAGE_KEY);
    if (saved === "true") return true;
    if (saved === "false") return false;
  } catch {
    // Ignore storage access errors in restricted browsing modes
  }
  return WINTER_ENABLED;
}

function getServerSnapshot(): boolean {
  return WINTER_ENABLED;
}

export function WinterProvider({ children }: { children: ReactNode }) {
  const isWinter = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    const root = document.documentElement;
    if (WINTER_ENABLED && isWinter) {
      root.setAttribute("data-season", "winter");
      applyFrostTextures(root);
    } else {
      root.removeAttribute("data-season");
      clearFrostTextures(root);
    }
  }, [isWinter]);

  const toggleWinter = useCallback(() => {
    if (!WINTER_ENABLED) return;
    const nextValue = !getSnapshot();
    try {
      window.localStorage.setItem(WINTER_STORAGE_KEY, String(nextValue));
    } catch {
      // Ignore storage write errors
    }
    notifyListeners();
  }, []);

  const value = useMemo(
    () => ({
      isWinter: WINTER_ENABLED && isWinter,
      toggleWinter,
    }),
    [isWinter, toggleWinter]
  );

  return (
    <WinterContext.Provider value={value}>
      {WINTER_ENABLED && isWinter && <SnowfallCanvas />}
      {children}
    </WinterContext.Provider>
  );
}

export function useWinter(): WinterContextValue {
  return useContext(WinterContext);
}
