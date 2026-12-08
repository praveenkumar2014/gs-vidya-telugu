"use client";

import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { useApp } from "./AppContext";
import { t } from "@/lib/i18n";

export function GsFooter() {
  const { locale } = useApp();

  return (
    <footer className="border-t border-white/10 bg-[#08090D] py-6">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 text-xs text-zinc-400 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>{t(locale, "copyrightSafeNote")}</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/studio" className="hover:text-amber-300 transition-colors">
            GS Telugu Studio
          </Link>
          <Link href="/spec" className="hover:text-amber-300 transition-colors">
            Workspec &amp; URL Map
          </Link>
          <a
            href="/sitemap.xml"
            className="hover:text-amber-300 transition-colors"
          >
            sitemap.xml
          </a>
          <span className="text-zinc-500">MIT License © 2026 GS Vidya</span>
        </div>
      </div>
    </footer>
  );
}
