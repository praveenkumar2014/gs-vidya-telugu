"use client";

import { Trophy } from "lucide-react";
import { Member } from "@/lib/types";
import { useApp } from "./AppContext";
import { GS_LEVELS, getLevelForPoints } from "@/lib/vtt";
import { pickText } from "@/lib/i18n";

export function LeaderboardClient({ members }: { members: Member[] }) {
  const { locale } = useApp();
  const ranked = [...members].sort((a, b) => b.points - a.points);

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
          GS LEADERBOARD • లీడర్‌బోర్డ్
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-white">
          {locale === "te"
            ? "సభ్యుల ర్యాంకింగ్స్ & 9 స్థాయిలు"
            : "Member Rankings & 9 Progression Levels"}
        </h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="gs-card p-5 space-y-3">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-white">
            <Trophy className="h-4 w-4 text-amber-400" />
            <span>
              {locale === "te" ? "ఆల్-టైమ్ టాప్ బిల్డర్లు" : "All-Time Builders"}
            </span>
          </h2>
          <div className="space-y-2.5">
            {ranked.map((member, index) => {
              const lvl = getLevelForPoints(member.points);
              return (
                <div
                  key={member.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-3.5"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-xl font-mono text-xs font-bold ${
                        index === 0
                          ? "bg-amber-400 text-zinc-950"
                          : "bg-white/5 text-zinc-300"
                      }`}
                    >
                      #{index + 1}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {member.name}
                      </p>
                      <p className="text-xs text-zinc-400">
                        {member.handle} • Lv.{lvl.level}{" "}
                        {pickText(locale, lvl.title)}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-semibold text-amber-300">
                    {member.points} pts
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="gs-card p-5 space-y-3">
          <h2 className="text-sm font-semibold text-white">
            {locale === "te" ? "GS 9 స్థాయిల విధానం" : "GS 9-Level System"}
          </h2>
          <div className="space-y-2">
            {GS_LEVELS.map((lvl) => (
              <div
                key={lvl.level}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2 text-xs"
              >
                <span className="font-medium text-zinc-200">
                  Lv.{lvl.level} — {pickText(locale, lvl.title)}
                </span>
                <span className="font-mono text-amber-300">
                  {lvl.minPoints}+ pts
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
