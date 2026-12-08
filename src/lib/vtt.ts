import { CalendarEvent, CaptionCue, LevelInfo } from "./types";

export const GS_LEVELS: LevelInfo[] = [
  { level: 1, minPoints: 0, title: { te: "ఆరంభం (Starter)", en: "Starter" } },
  { level: 2, minPoints: 50, title: { te: "అన్వేషకుడు (Explorer)", en: "Explorer" } },
  { level: 3, minPoints: 150, title: { te: "నిర్మాత (Builder)", en: "Builder" } },
  { level: 4, minPoints: 300, title: { te: "సహకారి (Contributor)", en: "Contributor" } },
  { level: 5, minPoints: 500, title: { te: "మార్గదర్శి (Guide)", en: "Guide" } },
  { level: 6, minPoints: 800, title: { te: "శిల్పి (Architect)", en: "Architect" } },
  { level: 7, minPoints: 1200, title: { te: "ఆచార్య (Mentor)", en: "Mentor" } },
  { level: 8, minPoints: 1800, title: { te: "విద్వాన్ (Scholar)", en: "Scholar" } },
  { level: 9, minPoints: 2500, title: { te: "గురువు (Master)", en: "Master" } },
];

export function formatVttTimestamp(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = Math.floor(safe % 60);
  const millis = Math.round((safe - Math.floor(safe)) * 1000);

  const hh = String(hours).padStart(2, "0");
  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");
  const ms = String(millis).padStart(3, "0");

  return `${hh}:${mm}:${ss}.${ms}`;
}

export function cuesToVtt(cues: CaptionCue[], lang: "te" | "en" = "te"): string {
  const header = `WEBVTT\nKind: captions\nLanguage: ${lang}\n`;
  if (cues.length === 0) {
    return `${header}\n`;
  }
  const blocks = cues.map((cue, index) => {
    const start = formatVttTimestamp(cue.startSeconds);
    const end = formatVttTimestamp(cue.endSeconds);
    const line = lang === "te" ? cue.textTe : cue.textEn;
    return `${index + 1}\n${start} --> ${end}\n${line}`;
  });
  return `${header}\n${blocks.join("\n\n")}\n`;
}

export function getActiveCue(cues: CaptionCue[], currentSeconds: number): CaptionCue | null {
  for (const cue of cues) {
    if (currentSeconds >= cue.startSeconds && currentSeconds <= cue.endSeconds) {
      return cue;
    }
  }
  return null;
}

export function getLevelForPoints(points: number): LevelInfo {
  let matched = GS_LEVELS[0];
  for (const info of GS_LEVELS) {
    if (points >= info.minPoints) {
      matched = info;
    }
  }
  return matched;
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

function toIcsUtc(date: Date): string {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

export function eventToIcs(event: CalendarEvent): string {
  const start = new Date(event.startsAtIso);
  const end = new Date(start.getTime() + event.durationMinutes * 60_000);
  const summary = `${event.title.te} | ${event.title.en}`.replace(/\r?\n/g, " ");
  const description = `${event.description.te} — ${event.description.en}`.replace(/\r?\n/g, " ");

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//GS Vidya//Telugu Community Platform//EN",
    "BEGIN:VEVENT",
    `UID:${event.id}@gsvidya.local`,
    `DTSTAMP:${toIcsUtc(new Date())}`,
    `DTSTART:${toIcsUtc(start)}`,
    `DTEND:${toIcsUtc(end)}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    `URL:${event.joinUrl}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}
