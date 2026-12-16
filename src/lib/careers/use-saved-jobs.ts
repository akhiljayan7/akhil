"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "akhiltj:saved_vacancies:v1";

export interface SavedJobSnapshot {
  id: string;
  slug: string;
  title: string;
  institutionName: string;
  country: string;
  opportunityType: string;
  deadlineAt: string | null;
  savedAt: string;
}

function readSavedJobs(): SavedJobSnapshot[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function useSavedJobs() {
  const [savedJobs, setSavedJobs] = useState<SavedJobSnapshot[]>([]);

  useEffect(() => {
    setSavedJobs(readSavedJobs());
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        setSavedJobs(readSavedJobs());
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const isSaved = useCallback(
    (vacancyId: string) => savedJobs.some((item) => item.id === vacancyId),
    [savedJobs]
  );

  const toggleSave = useCallback((job: Omit<SavedJobSnapshot, "savedAt">) => {
    let wasSaved = false;
    setSavedJobs((prev) => {
      wasSaved = prev.some((item) => item.id === job.id);
      const next = wasSaved
        ? prev.filter((item) => item.id !== job.id)
        : [{ ...job, savedAt: new Date().toISOString() }, ...prev];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });

    // Best-effort cloud sync if authenticated with Supabase (guests get 401/503 silently)
    void fetch("/api/account/saved-jobs", {
      method: wasSaved ? "DELETE" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ vacancyId: job.id }),
    }).catch(() => undefined);
  }, []);

  const removeSaved = useCallback((vacancyId: string) => {
    setSavedJobs((prev) => {
      const next = prev.filter((item) => item.id !== vacancyId);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });

    void fetch("/api/account/saved-jobs", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ vacancyId }),
    }).catch(() => undefined);
  }, []);

  return { savedJobs, isSaved, toggleSave, removeSaved };
}
