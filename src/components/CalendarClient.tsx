"use client";

import { useState } from "react";
import { Calendar as CalendarIcon, Clock, Download, Users } from "lucide-react";
import { CalendarEvent } from "@/lib/types";
import { useApp } from "./AppContext";
import { pickText, t } from "@/lib/i18n";
import { eventToIcs } from "@/lib/vtt";

export function CalendarClient({
  initialEvents,
}: {
  initialEvents: CalendarEvent[];
}) {
  const { locale } = useApp();
  const [events, setEvents] = useState<CalendarEvent[]>(initialEvents);

  const handleRsvp = async (eventId: string) => {
    setEvents((prev) =>
      prev.map((evt) =>
        evt.id === eventId
          ? {
              ...evt,
              rsvpCount: evt.viewerRsvped
                ? Math.max(0, evt.rsvpCount - 1)
                : evt.rsvpCount + 1,
              viewerRsvped: !evt.viewerRsvped,
            }
          : evt
      )
    );
    try {
      await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ eventId }),
      });
    } catch {
      // Optimistic state kept
    }
  };

  const handleDownloadIcs = (evt: CalendarEvent) => {
    const ics = eventToIcs(evt);
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${evt.id}.ics`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
          GS CALENDAR • లైవ్ సెషన్లు
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-white">
          {locale === "te"
            ? "రాబోయే తెలుగు లైవ్ సెషన్లు"
            : "Upcoming Telugu Live Sessions"}
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          {locale === "te"
            ? "ఒకే క్లిక్‌తో RSVP చేయండి లేదా మీ క్యాలెండర్‌కు (.ics) జతచేయండి."
            : "RSVP with one click or download an .ics invite for your calendar."}
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {events.map((evt) => (
          <article
            key={evt.id}
            className="gs-card gs-card-hover flex flex-col justify-between p-6 space-y-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-0.5 text-[11px] font-semibold text-amber-300">
                  {evt.mode}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-zinc-400">
                  <Users className="h-3.5 w-3.5" />
                  {evt.rsvpCount}
                </span>
              </div>

              <h2 className="text-lg font-semibold text-white">
                {pickText(locale, evt.title)}
              </h2>
              <p className="text-xs leading-relaxed text-zinc-300">
                {pickText(locale, evt.description)}
              </p>

              <div className="space-y-1.5 pt-2 text-xs text-zinc-400">
                <p className="flex items-center gap-2">
                  <CalendarIcon className="h-3.5 w-3.5 text-amber-400" />
                  <span>{new Date(evt.startsAtIso).toLocaleString()}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-cyan-400" />
                  <span>
                    {evt.durationMinutes} min • Host: {evt.host}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void handleRsvp(evt.id)}
                className={`flex-1 rounded-full py-2 text-xs font-semibold transition-colors ${
                  evt.viewerRsvped
                    ? "border border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
                    : "gs-btn-primary"
                }`}
              >
                {evt.viewerRsvped
                  ? t(locale, "rsvpedButton")
                  : t(locale, "rsvpButton")}
              </button>
              <button
                type="button"
                onClick={() => handleDownloadIcs(evt)}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs text-zinc-200 hover:border-amber-400/50"
                title={t(locale, "downloadIcs")}
              >
                <Download className="h-3.5 w-3.5" />
                <span>.ics</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
