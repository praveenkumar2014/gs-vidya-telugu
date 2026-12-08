"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Locale } from "@/lib/types";

interface AppContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  completedLessons: string[];
  toggleLessonComplete: (lessonId: string) => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

const STORAGE_LOCALE_KEY = "gs-vidya-locale";
const STORAGE_PROGRESS_KEY = "gs-vidya-completed-lessons";

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("te");
  const [searchQuery, setSearchQuery] = useState("");
  const [completedLessons, setCompletedLessons] = useState<string[]>([
    "html-telugu-intro",
  ]);

  useEffect(() => {
    try {
      const savedLocale = window.localStorage.getItem(STORAGE_LOCALE_KEY);
      if (savedLocale === "en" || savedLocale === "te") {
        setLocaleState(savedLocale);
      }
      const savedProgress = window.localStorage.getItem(STORAGE_PROGRESS_KEY);
      if (savedProgress) {
        const parsed = JSON.parse(savedProgress);
        if (Array.isArray(parsed)) {
          setCompletedLessons(parsed.map(String));
        }
      }
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, []);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_LOCALE_KEY, next);
    } catch {
      // ignore
    }
  };

  const toggleLocale = () => {
    setLocale(locale === "te" ? "en" : "te");
  };

  const toggleLessonComplete = async (lessonId: string) => {
    const exists = completedLessons.includes(lessonId);
    const optimistic = exists
      ? completedLessons.filter((id) => id !== lessonId)
      : [...completedLessons, lessonId];
    setCompletedLessons(optimistic);
    try {
      window.localStorage.setItem(
        STORAGE_PROGRESS_KEY,
        JSON.stringify(optimistic)
      );
      await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonId }),
      });
    } catch {
      // Keep local state resilient
    }
  };

  return (
    <AppContext.Provider
      value={{
        locale,
        setLocale,
        toggleLocale,
        searchQuery,
        setSearchQuery,
        completedLessons,
        toggleLessonComplete,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used within AppProvider");
  }
  return ctx;
}
