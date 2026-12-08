"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { Member } from "@/lib/types";
import { useApp } from "./AppContext";
import { pickText } from "@/lib/i18n";
import { getLevelForPoints } from "@/lib/vtt";

export function MembersClient({ members }: { members: Member[] }) {
  const { locale, searchQuery } = useApp();
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const query = searchQuery.trim().toLowerCase();

  const filtered = members.filter((m) => {
    if (roleFilter !== "all" && m.role !== roleFilter) return false;
    if (!query) return true;
    return (
      m.name.toLowerCase().includes(query) ||
      m.handle.toLowerCase().includes(query) ||
      m.bio.te.toLowerCase().includes(query) ||
      m.bio.en.toLowerCase().includes(query)
    );
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
            GS MEMBERS • సభ్యులు
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-white">
            {locale === "te" ? "కమ్యూనిటీ సభ్యులు" : "Community Members"}
          </h1>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {["all", "Founder", "Mentor", "Builder", "Learner"].map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => setRoleFilter(role)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                roleFilter === role
                  ? "bg-amber-400 text-zinc-950 font-semibold"
                  : "border border-white/10 bg-white/5 text-zinc-300 hover:border-amber-400/40"
              }`}
            >
              {role === "all" ? (locale === "te" ? "అందరూ" : "All") : role}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((member) => {
          const lvl = getLevelForPoints(member.points);
          return (
            <article
              key={member.id}
              className="gs-card gs-card-hover p-5 space-y-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400/25 to-cyan-400/20 border border-white/15 font-bold text-amber-300">
                    {member.initials}
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-white">
                      {member.name}
                    </h2>
                    <p className="text-xs text-zinc-400">{member.handle}</p>
                  </div>
                </div>
                <span className="rounded-full border border-amber-400/35 bg-amber-400/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                  {member.role}
                </span>
              </div>

              <p className="text-xs leading-relaxed text-zinc-300">
                {pickText(locale, member.bio)}
              </p>

              <div className="flex items-center justify-between border-t border-white/10 pt-3 text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                  {member.location}
                </span>
                <span className="font-mono text-amber-300">
                  Lv.{lvl.level} • {member.points} pts
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
