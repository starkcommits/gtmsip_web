import { useState, useEffect } from "react";
import { trackEvent } from "./analytics";

export interface WaitlistEntry {
  id?: string;
  fullName: string;
  phoneNumber: string;
  email: string;
  organization: string;
  joinedAt: string;
  spotNumber: number;
}

const STORAGE_COUNT_KEY = "gtmsip_waitlist_count_v2";
const LEGACY_ENTRIES_KEY = "gtmsip_waitlist_entries_v2";
const DEFAULT_INITIAL_COUNT = 0;
export const MAX_WAITLIST_SPOTS = 100;

// Singleton cache to deduplicate simultaneous network calls across components
let activeFetchPromise: Promise<number | null> | null = null;
let cachedServerCount: number | null = null;
let lastFetchTime = 0;
const CACHE_TTL_MS = 60000; // 60 seconds

export function getWaitlistCount(): number {
  if (typeof window === "undefined") return DEFAULT_INITIAL_COUNT;
  try {
    localStorage.removeItem(LEGACY_ENTRIES_KEY);
    const raw = localStorage.getItem(STORAGE_COUNT_KEY);
    if (raw) {
      const parsed = parseInt(raw, 10);
      if (!isNaN(parsed) && parsed >= 0) return Math.min(parsed, MAX_WAITLIST_SPOTS);
    }
  } catch {
    /* storage unavailable */
  }
  return DEFAULT_INITIAL_COUNT;
}

/**
 * Deduplicated server fetcher.
 * Guarantees only 1 network call occurs even if multiple components mount simultaneously.
 */
export function fetchServerWaitlistCount(): Promise<number | null> {
  const now = Date.now();
  if (cachedServerCount !== null && now - lastFetchTime < CACHE_TTL_MS) {
    return Promise.resolve(cachedServerCount);
  }

  if (activeFetchPromise) {
    return activeFetchPromise;
  }

  activeFetchPromise = fetch("/api/waitlist")
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      const rawCount =
        typeof data?.count === "number"
          ? data.count
          : Array.isArray(data)
            ? data.length
            : null;
      if (rawCount !== null) {
        const count = Math.min(rawCount, MAX_WAITLIST_SPOTS);
        cachedServerCount = count;
        lastFetchTime = Date.now();
        try {
          localStorage.setItem(STORAGE_COUNT_KEY, count.toString());
        } catch {}
        return count;
      }
      return null;
    })
    .catch(() => null)
    .finally(() => {
      activeFetchPromise = null;
    });

  return activeFetchPromise;
}

export async function saveWaitlistEntry(data: {
  fullName: string;
  phoneNumber: string;
  email: string;
  organization: string;
}): Promise<{ spotNumber: number; persistedRemotely: boolean; alreadyJoined?: boolean }> {
  const currentCount = getWaitlistCount();
  const nextSpot = Math.min(currentCount + 1, MAX_WAITLIST_SPOTS);

  // Persist to backend API when available; never cache user PII in localStorage
  try {
    const res = await fetch("/api/waitlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      const json = await res.json();
      if (json.spotNumber) {
        trackEvent("generate_lead", {
          spot_number: json.spotNumber,
        });
        cachedServerCount = json.count;
        lastFetchTime = Date.now();
        try {
          localStorage.setItem(STORAGE_COUNT_KEY, String(json.count));
        } catch {}
        window.dispatchEvent(
          new CustomEvent("gtmsip-waitlist-updated", { detail: { count: json.count } }),
        );
        return {
          spotNumber: json.spotNumber,
          persistedRemotely: true,
          alreadyJoined: Boolean(json.alreadyJoined),
        };
      }
    }
    if (res.status === 400) {
      const errJson = await res.json().catch(() => null);
      throw new Error(errJson?.error || "Please check your waitlist details and try again.");
    }
  } catch (err) {
    if (err instanceof Error && err.message && !err.message.includes("fetch")) {
      throw err;
    }
    /* unreachable backend fallback */
  }

  try {
    localStorage.setItem(STORAGE_COUNT_KEY, nextSpot.toString());
    cachedServerCount = nextSpot;
    lastFetchTime = Date.now();
  } catch {}

  window.dispatchEvent(
    new CustomEvent("gtmsip-waitlist-updated", { detail: { count: nextSpot } }),
  );
  return { spotNumber: nextSpot, persistedRemotely: false };
}

/** React hook for synchronized count across all components */
export function useWaitlistCount() {
  const [count, setCount] = useState<number>(getWaitlistCount);

  useEffect(() => {
    fetchServerWaitlistCount().then((serverCount) => {
      if (typeof serverCount === "number") {
        setCount(serverCount);
      }
    });

    const handleUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<{ count: number }>;
      if (typeof customEvent.detail?.count === "number") {
        setCount(customEvent.detail.count);
      } else {
        setCount(getWaitlistCount());
      }
    };

    window.addEventListener("gtmsip-waitlist-updated", handleUpdate);
    window.addEventListener("storage", handleUpdate);
    return () => {
      window.removeEventListener("gtmsip-waitlist-updated", handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, []);

  return { count, total: MAX_WAITLIST_SPOTS, remaining: Math.max(0, MAX_WAITLIST_SPOTS - count) };
}

/** Global Modal State Dispatcher */
export function openWaitlistModal() {
  if (typeof window !== "undefined") {
    trackEvent("click_waitlist_button");
    window.dispatchEvent(new CustomEvent("gtmsip-open-waitlist-modal"));
  }
}

export function useWaitlistModalListener(onOpen: () => void) {
  useEffect(() => {
    const handler = () => onOpen();
    window.addEventListener("gtmsip-open-waitlist-modal", handler);
    return () => window.removeEventListener("gtmsip-open-waitlist-modal", handler);
  }, [onOpen]);
}
