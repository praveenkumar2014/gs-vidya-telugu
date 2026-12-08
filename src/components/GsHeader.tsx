"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Calendar,
  FileCode2,
  Globe,
  MessageSquare,
  Search,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { useApp } from "./AppContext";
import { t } from "@/lib/i18n";

export function GsLogoMark() {
  return (
    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-orange-500 text-sm font-bold tracking-tight text-zinc-950 shadow-lg shadow-amber-500/20">
      GS
    </span>
  );
}

export function GsHeader() {
  const pathname = usePathname();
  const { locale, toggleLocale, searchQuery, setSearchQuery } = useApp();

  const navItems = [
    { href: "/", label: t(locale, "navCommunity"), icon: MessageSquare },
    { href: "/classroom", label: t(locale, "navClassroom"), icon: BookOpen },
    { href: "/calendar", label: t(locale, "navCalendar"), icon: Calendar },
    { href: "/members", label: t(locale, "navMembers"), icon: Users },
    { href: "/leaderboard", label: t(locale, "navLeaderboard"), icon: Trophy },
    { href: "/studio", label: t(locale, "navStudio"), icon: Sparkles },
    { href: "/spec", label: t(locale, "navSpec"), icon: FileCode2 },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A0B10]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 group">
            <GsLogoMark />
            <div className="leading-tight">
              <div className="flex items-center gap-2">
                <span className="text-base font-semibold tracking-tight text-white group-hover:text-amber-300 transition-colors">
                  {t(locale, "brandName")}
                </span>
                <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-amber-300">
                  OSS
                </span>
              </div>
              <p className="hidden text-xs text-zinc-400 sm:block">
                {t(locale, "brandTagline")}
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-2.5">
            <div className="relative hidden md:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t(locale, "searchPlaceholder")}
                aria-label={t(locale, "searchPlaceholder")}
                className="w-64 rounded-xl border border-white/10 bg-white/5 py-1.5 pl-9 pr-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-amber-400/60 focus:outline-none focus:ring-2 focus:ring-amber-400/30"
              />
            </div>

            <button
              type="button"
              onClick={toggleLocale}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-zinc-100 hover:border-amber-400/50 hover:bg-amber-400/10 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
              aria-label="Toggle language between Telugu and English"
            >
              <Globe className="h-3.5 w-3.5 text-amber-400" />
              <span>{locale === "te" ? "తెలుగు / EN" : "EN / తెలుగు"}</span>
            </button>
          </div>
        </div>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-1.5 overflow-x-auto pb-0.5"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-amber-400/15 text-amber-300 border border-amber-400/35"
                    : "text-zinc-300 hover:bg-white/5 hover:text-white border border-transparent"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
