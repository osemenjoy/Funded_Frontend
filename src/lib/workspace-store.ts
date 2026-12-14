"use client";

import { useCallback, useSyncExternalStore } from "react";

const SAVED_KEY = "funded-saved-slugs";
const TRACKED_KEY = "funded-tracked-slugs";
const SAVED_PROFS_KEY = "funded-saved-prof-slugs";
const OUTREACH_PROFS_KEY = "funded-outreach-prof-slugs";
const STORE_EVENT = "funded-workspace-store-change";

const EMPTY_LIST: string[] = [];
const snapshotCache = new Map<string, { raw: string | null; list: string[] }>();

function subscribeStore(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORE_EVENT, callback);
  };
}

function getListSnapshot(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    const cached = snapshotCache.get(key);
    if (cached && cached.raw === raw) {
      return cached.list;
    }
    if (!raw) {
      snapshotCache.set(key, { raw: null, list: EMPTY_LIST });
      return EMPTY_LIST;
    }
    const parsed = JSON.parse(raw);
    const list = Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : EMPTY_LIST;
    snapshotCache.set(key, { raw, list });
    return list;
  } catch {
    return EMPTY_LIST;
  }
}

function getServerListSnapshot(): string[] {
  return EMPTY_LIST;
}

function toggleKeyItem(key: string, slug: string) {
  const prev = getListSnapshot(key);
  const next = prev.includes(slug)
    ? prev.filter((s) => s !== slug)
    : [...prev, slug];
  try {
    const raw = JSON.stringify(next);
    window.localStorage.setItem(key, raw);
    snapshotCache.set(key, { raw, list: next });
  } catch {
    // ignore
  }
  window.dispatchEvent(new Event(STORE_EVENT));
}

export function useWorkspaceStore() {
  const savedSlugs = useSyncExternalStore(
    subscribeStore,
    () => getListSnapshot(SAVED_KEY),
    getServerListSnapshot
  );
  const trackedSlugs = useSyncExternalStore(
    subscribeStore,
    () => getListSnapshot(TRACKED_KEY),
    getServerListSnapshot
  );
  const savedProfSlugs = useSyncExternalStore(
    subscribeStore,
    () => getListSnapshot(SAVED_PROFS_KEY),
    getServerListSnapshot
  );
  const outreachProfSlugs = useSyncExternalStore(
    subscribeStore,
    () => getListSnapshot(OUTREACH_PROFS_KEY),
    getServerListSnapshot
  );

  const toggleSaved = useCallback((slug: string) => {
    toggleKeyItem(SAVED_KEY, slug);
  }, []);

  const toggleTracked = useCallback((slug: string) => {
    toggleKeyItem(TRACKED_KEY, slug);
  }, []);

  const toggleSavedProf = useCallback((slug: string) => {
    toggleKeyItem(SAVED_PROFS_KEY, slug);
  }, []);

  const toggleOutreachProf = useCallback((slug: string) => {
    toggleKeyItem(OUTREACH_PROFS_KEY, slug);
  }, []);

  return {
    savedSlugs,
    trackedSlugs,
    savedProfSlugs,
    outreachProfSlugs,
    toggleSaved,
    toggleTracked,
    toggleSavedProf,
    toggleOutreachProf,
  };
}
