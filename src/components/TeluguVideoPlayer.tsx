"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  Download,
  Pause,
  Play,
  Subtitles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { Lesson } from "@/lib/types";
import { cuesToVtt, formatDuration, getActiveCue } from "@/lib/vtt";
import { pickText, t } from "@/lib/i18n";
import { useApp } from "./AppContext";

interface TeluguVideoPlayerProps {
  lesson: Lesson;
}

export function TeluguVideoPlayer({ lesson }: TeluguVideoPlayerProps) {
  const { locale, completedLessons, toggleLessonComplete } = useApp();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isCompleted = completedLessons.includes(lesson.id);

  const vttContent = useMemo(
    () => cuesToVtt(lesson.cues, "te"),
    [lesson.cues]
  );

  const [vttBlobUrl, setVttBlobUrl] = useState<string | null>(null);

  useEffect(() => {
    const blob = new Blob([vttContent], { type: "text/vtt;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    setVttBlobUrl(url);
    return () => {
      URL.revokeObjectURL(url);
    };
  }, [vttContent]);

  // Reset when changing lessons
  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [lesson.id]);

  // Simulated interactive lesson timeline when no external MP4/WebM URL is configured
  useEffect(() => {
    if (lesson.videoUrl || !isPlaying) return;
    const interval = window.setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + 0.5 * playbackRate;
        if (next >= lesson.durationSeconds) {
          setIsPlaying(false);
          return lesson.durationSeconds;
        }
        return next;
      });
    }, 500);
    return () => window.clearInterval(interval);
  }, [isPlaying, lesson.durationSeconds, lesson.videoUrl, playbackRate]);

  const activeCue = useMemo(
    () => getActiveCue(lesson.cues, currentTime),
    [lesson.cues, currentTime]
  );

  const activeChapter = useMemo(() => {
    let current = lesson.chapters[0];
    for (const chapter of lesson.chapters) {
      if (currentTime >= chapter.timeSeconds) {
        current = chapter;
      }
    }
    return current;
  }, [lesson.chapters, currentTime]);

  const handleTogglePlay = () => {
    if (lesson.videoUrl && videoRef.current) {
      if (videoRef.current.paused) {
        void videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleSeek = (nextTime: number) => {
    const clamped = Math.max(0, Math.min(lesson.durationSeconds, nextTime));
    setCurrentTime(clamped);
    if (lesson.videoUrl && videoRef.current) {
      videoRef.current.currentTime = clamped;
    }
  };

  const handleToggleTeluguVoice = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(lesson.transcriptTe);
    utterance.lang = "te-IN";
    utterance.rate = playbackRate;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleDownloadVtt = () => {
    const blob = new Blob([vttContent], { type: "text/vtt;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${lesson.slug}-te.vtt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="gs-card overflow-hidden">
        <div className="relative aspect-video w-full bg-gradient-to-br from-[#0F1320] via-[#0B0D14] to-[#17120A]">
          {lesson.videoUrl ? (
            <video
              ref={videoRef}
              src={lesson.videoUrl}
              controls
              className="h-full w-full object-contain"
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            >
              {vttBlobUrl && (
                <track
                  kind="subtitles"
                  src={vttBlobUrl}
                  srcLang="te"
                  label="తెలుగు"
                  default
                />
              )}
            </video>
          ) : (
            <div className="flex h-full w-full flex-col justify-between p-5 sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">
                  <span className="inline-block h-2 w-2 rounded-full bg-amber-400" />
                  GS Interactive Telugu Lesson • {lesson.license}
                </span>
                <span className="rounded-full border border-white/10 bg-black/40 px-3 py-1 font-mono text-xs text-zinc-300">
                  {formatDuration(currentTime)} /{" "}
                  {formatDuration(lesson.durationSeconds)}
                </span>
              </div>

              <div className="mx-auto max-w-2xl text-center space-y-3">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-amber-400">
                  {activeChapter
                    ? pickText(locale, activeChapter.title)
                    : pickText(locale, lesson.title)}
                </p>
                <h2 className="text-xl font-semibold tracking-tight text-white sm:text-3xl">
                  {pickText(locale, lesson.title)}
                </h2>
                {activeChapter && (
                  <p className="text-sm text-zinc-300 sm:text-base">
                    {pickText(locale, activeChapter.keyTakeaway)}
                  </p>
                )}
              </div>

              {showSubtitles && (
                <div className="mx-auto max-w-2xl rounded-xl border border-white/15 bg-black/75 px-4 py-2.5 text-center backdrop-blur">
                  <p className="text-sm font-medium text-amber-200 sm:text-base">
                    {activeCue
                      ? locale === "te"
                        ? activeCue.textTe
                        : activeCue.textEn
                      : lesson.cues[0]
                      ? locale === "te"
                        ? lesson.cues[0].textTe
                        : lesson.cues[0].textEn
                      : lesson.transcriptTe}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Custom control bar */}
        <div className="border-t border-white/10 bg-black/35 px-4 py-3 space-y-3">
          <input
            type="range"
            min={0}
            max={lesson.durationSeconds}
            step={1}
            value={Math.min(currentTime, lesson.durationSeconds)}
            onChange={(e) => handleSeek(Number(e.target.value))}
            aria-label="Seek lesson timeline"
            className="h-1.5 w-full cursor-pointer accent-amber-400"
          />

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="gs-btn-primary inline-flex items-center gap-1.5 px-4 py-1.5 text-xs"
              >
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5" />
                )}
                <span>{isPlaying ? "Pause" : "Play Lesson"}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowSubtitles((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-amber-400/50"
              >
                <Subtitles className="h-3.5 w-3.5 text-amber-400" />
                <span>
                  {showSubtitles
                    ? t(locale, "subtitlesOn")
                    : t(locale, "subtitlesOff")}
                </span>
              </button>

              <button
                type="button"
                onClick={handleToggleTeluguVoice}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-amber-400/50"
              >
                {isSpeaking ? (
                  <VolumeX className="h-3.5 w-3.5 text-rose-400" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5 text-emerald-400" />
                )}
                <span>
                  {isSpeaking
                    ? t(locale, "stopTeluguVoice")
                    : t(locale, "playTeluguVoice")}
                </span>
              </button>

              <select
                value={playbackRate}
                onChange={(e) => {
                  const rate = Number(e.target.value);
                  setPlaybackRate(rate);
                  if (videoRef.current) {
                    videoRef.current.playbackRate = rate;
                  }
                }}
                aria-label="Playback speed"
                className="rounded-full border border-white/15 bg-[#12141C] px-3 py-1.5 text-xs text-zinc-200 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
              >
                <option value={0.75}>0.75x</option>
                <option value={1}>1x</option>
                <option value={1.25}>1.25x</option>
                <option value={1.5}>1.5x</option>
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadVtt}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-amber-400/50"
              >
                <Download className="h-3.5 w-3.5 text-cyan-400" />
                <span>{t(locale, "downloadVtt")}</span>
              </button>

              <button
                type="button"
                onClick={() => void toggleLessonComplete(lesson.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  isCompleted
                    ? "border border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
                    : "border border-white/15 bg-white/5 text-zinc-200 hover:border-emerald-400/40"
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>
                  {isCompleted
                    ? t(locale, "completedBadge")
                    : t(locale, "markComplete")}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Chapters & Transcript */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="gs-card p-5 space-y-3">
          <h3 className="text-sm font-semibold text-white">
            {locale === "te" ? "పాఠం అధ్యాయాలు (Chapters)" : "Lesson Chapters"}
          </h3>
          <div className="space-y-2">
            {lesson.chapters.map((chapter) => (
              <button
                key={chapter.timeSeconds}
                type="button"
                onClick={() => handleSeek(chapter.timeSeconds)}
                className="flex w-full items-start justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-3 text-left hover:border-amber-400/40 transition-colors"
              >
                <div>
                  <p className="text-xs font-semibold text-amber-300">
                    {pickText(locale, chapter.title)}
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
                    {pickText(locale, chapter.keyTakeaway)}
                  </p>
                </div>
                <span className="shrink-0 rounded-md bg-white/5 px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                  {formatDuration(chapter.timeSeconds)}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="gs-card p-5 space-y-3">
          <h3 className="text-sm font-semibold text-white">
            {locale === "te"
              ? "తెలుగు ట్రాన్స్‌క్రిప్ట్ & ఆంగ్ల అనువాదం"
              : "Telugu & English Transcript"}
          </h3>
          <p className="text-sm leading-relaxed text-zinc-200">
            {lesson.transcriptTe}
          </p>
          <p className="border-t border-white/10 pt-3 text-xs leading-relaxed text-zinc-400">
            {lesson.transcriptEn}
          </p>
        </div>
      </div>
    </div>
  );
}
