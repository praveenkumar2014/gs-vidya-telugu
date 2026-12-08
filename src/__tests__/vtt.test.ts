import { describe, expect, it } from "vitest";
import {
  cuesToVtt,
  eventToIcs,
  formatDuration,
  formatVttTimestamp,
  getActiveCue,
  getLevelForPoints,
} from "@/lib/vtt";
import { CalendarEvent, CaptionCue } from "@/lib/types";

describe("WebVTT & utility helpers", () => {
  it("formats WebVTT timestamps accurately", () => {
    expect(formatVttTimestamp(0)).toBe("00:00:00.000");
    expect(formatVttTimestamp(65.5)).toBe("00:01:05.500");
    expect(formatVttTimestamp(3661)).toBe("01:01:01.000");
  });

  it("generates valid UTF-8 Telugu WebVTT output", () => {
    const cues: CaptionCue[] = [
      {
        id: "1",
        startSeconds: 0,
        endSeconds: 10,
        textTe: "నమస్కారం GS విద్యా!",
        textEn: "Hello GS Vidya!",
      },
    ];
    const vtt = cuesToVtt(cues, "te");
    expect(vtt).toContain("WEBVTT");
    expect(vtt).toContain("Language: te");
    expect(vtt).toContain("00:00:00.000 --> 00:00:10.000");
    expect(vtt).toContain("నమస్కారం GS విద్యా!");
  });

  it("finds active caption cue for a given timestamp", () => {
    const cues: CaptionCue[] = [
      { id: "a", startSeconds: 0, endSeconds: 5, textTe: "ఒకటి", textEn: "One" },
      { id: "b", startSeconds: 6, endSeconds: 12, textTe: "రెండు", textEn: "Two" },
    ];
    expect(getActiveCue(cues, 3)?.id).toBe("a");
    expect(getActiveCue(cues, 8)?.id).toBe("b");
    expect(getActiveCue(cues, 20)).toBeNull();
  });

  it("computes GS 9-level progression correctly", () => {
    expect(getLevelForPoints(0).level).toBe(1);
    expect(getLevelForPoints(150).level).toBe(3);
    expect(getLevelForPoints(2600).level).toBe(9);
  });

  it("formats durations and valid .ics calendar invites", () => {
    expect(formatDuration(185)).toBe("3:05");
    const evt: CalendarEvent = {
      id: "evt-test",
      title: { te: "టెస్ట్ సెషన్", en: "Test Session" },
      description: { te: "వివరణ", en: "Details" },
      startsAtIso: "2026-12-12T13:30:00.000Z",
      durationMinutes: 60,
      host: "GS",
      mode: "Workshop",
      joinUrl: "https://example.com",
      rsvpCount: 10,
    };
    const ics = eventToIcs(evt);
    expect(ics).toContain("BEGIN:VCALENDAR");
    expect(ics).toContain("UID:evt-test@gsvidya.local");
    expect(ics).toContain("END:VCALENDAR");
  });
});
