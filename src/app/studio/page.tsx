"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Download, Sparkles, Volume2 } from "lucide-react";
import { useApp } from "@/components/AppContext";
import { cuesToVtt } from "@/lib/vtt";
import { CaptionCue } from "@/lib/types";

export default function TeluguStudioPage() {
  const { locale } = useApp();
  const [titleTe, setTitleTe] = useState("");
  const [titleEn, setTitleEn] = useState("");
  const [subtitleTe, setSubtitleTe] = useState("");
  const [lessonTitleTe, setLessonTitleTe] = useState("");
  const [transcriptTe, setTranscriptTe] = useState(
    "నమస్కారం! ఇది నా స్వంత తెలుగు ట్యుటోరియల్. ఇందులో పూర్తిగా స్వంత కంటెంట్ మాత్రమే ఉంటుంది."
  );
  const [videoUrl, setVideoUrl] = useState("");
  const [cue1Te, setCue1Te] = useState(
    "GS తెలుగు స్టూడియోకు స్వాగతం! మీ స్వంత వీడియోకు తెలుగు క్యాప్షన్లు జతచేయండి."
  );
  const [cue2Te, setCue2Te] = useState(
    "కాపీరైట్ సమస్యలు లేకుండా ఓపెన్-సోర్స్ తెలుగు పాఠాలు ప్రచురించండి."
  );
  const [createdSlug, setCreatedSlug] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const previewCues: CaptionCue[] = useMemo(
    () => [
      {
        id: "studio-1",
        startSeconds: 0,
        endSeconds: 8,
        textTe: cue1Te,
        textEn: "Welcome to GS Telugu Studio.",
      },
      {
        id: "studio-2",
        startSeconds: 8,
        endSeconds: 18,
        textTe: cue2Te,
        textEn: "Publish copyright-safe open-source Telugu lessons.",
      },
    ],
    [cue1Te, cue2Te]
  );

  const vttPreview = useMemo(
    () => cuesToVtt(previewCues, "te"),
    [previewCues]
  );

  const handleDownloadVtt = () => {
    const blob = new Blob([vttPreview], { type: "text/vtt;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "gs-telugu-captions.vtt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleTestVoice = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(transcriptTe);
    u.lang = "te-IN";
    window.speechSynthesis.speak(u);
  };

  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      const res = await fetch("/api/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          titleTe,
          titleEn,
          subtitleTe,
          lessonTitleTe,
          transcriptTe,
          videoUrl: videoUrl.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not create course.");
      } else {
        setCreatedSlug(data.course.slug);
        setTitleTe("");
        setTitleEn("");
        setSubtitleTe("");
        setLessonTitleTe("");
      }
    } catch {
      setError("Network error while saving course.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
          GS TELUGU STUDIO • సృష్టికర్త స్టూడియో
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-white">
          {locale === "te"
            ? "స్వంత తెలుగు కోర్సు & .VTT క్యాప్షన్ స్టూడియో"
            : "Original Telugu Course & .VTT Caption Studio"}
        </h1>
        <p className="mt-1 text-sm text-zinc-400">
          {locale === "te"
            ? "మీరు స్వంతంగా రూపొందించిన లేదా CC-BY లైసెన్స్ ఉన్న వీడియోలకు తెలుగు సబ్‌టైటిల్స్ (.vtt), వాయిస్ ప్రివ్యూ మరియు కొత్త కోర్సు ప్రచురణ."
            : "Author original Telugu courses, attach owned or CC-BY videos, preview te-IN speech, and export standard WebVTT subtitles."}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <form onSubmit={handleCreateCourse} className="gs-card p-6 space-y-4">
          <h2 className="flex items-center gap-2 text-base font-semibold text-white">
            <Sparkles className="h-4 w-4 text-amber-400" />
            <span>
              {locale === "te"
                ? "కొత్త GS తెలుగు కోర్సు ప్రచురించండి"
                : "Publish New GS Telugu Course"}
            </span>
          </h2>

          <div className="space-y-1">
            <label className="text-xs text-zinc-300">
              కోర్సు పేరు (తెలుగులో) *
            </label>
            <input
              type="text"
              required
              value={titleTe}
              onChange={(e) => setTitleTe(e.target.value)}
              placeholder="ఉదా: పైథాన్ ప్రోగ్రామింగ్ తెలుగులో"
              className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm text-white focus:border-amber-400/60 focus:outline-none"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="text-xs text-zinc-300">
                Course Title (English slug)
              </label>
              <input
                type="text"
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                placeholder="e.g. Python in Telugu"
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm text-white focus:border-amber-400/60 focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-zinc-300">
                మొదటి పాఠం పేరు (Lesson 1)
              </label>
              <input
                type="text"
                value={lessonTitleTe}
                onChange={(e) => setLessonTitleTe(e.target.value)}
                placeholder="1.1 పైథాన్ పరిచయం"
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm text-white focus:border-amber-400/60 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs text-zinc-300">
              కోర్సు వివరణ (Subtitle)
            </label>
            <input
              type="text"
              value={subtitleTe}
              onChange={(e) => setSubtitleTe(e.target.value)}
              placeholder="స్వంత ఉదాహరణలతో సులభమైన తెలుగు పాఠాలు"
              className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm text-white focus:border-amber-400/60 focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-zinc-300">
              స్వంత / CC-BY MP4 లేదా WebM వీడియో URL (ఐచ్ఛికం)
            </label>
            <input
              type="url"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="https://example.com/my-original-telugu-lesson.mp4"
              className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm text-white focus:border-amber-400/60 focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-zinc-300">
              తెలుగు స్క్రిప్ట్ &amp; ట్రాన్స్‌క్రిప్ట్
            </label>
            <textarea
              rows={3}
              value={transcriptTe}
              onChange={(e) => setTranscriptTe(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm text-white focus:border-amber-400/60 focus:outline-none"
            />
          </div>

          {error && <p className="text-xs text-rose-400">{error}</p>}

          {createdSlug && (
            <div className="flex items-center justify-between rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-200">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4" />
                కోర్సు తరగతి గదిలో ప్రచురించబడింది!
              </span>
              <Link
                href={`/classroom/${createdSlug}`}
                className="font-semibold underline"
              >
                Open Course →
              </Link>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="submit"
              disabled={saving}
              className="gs-btn-primary px-5 py-2 text-xs disabled:opacity-50"
            >
              {saving ? "Saving..." : "Publish to GS Classroom"}
            </button>
            <button
              type="button"
              onClick={handleTestVoice}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-zinc-200 hover:border-amber-400/50"
            >
              <Volume2 className="h-3.5 w-3.5 text-emerald-400" />
              <span>Preview Telugu Voice (te-IN)</span>
            </button>
          </div>
        </form>

        <div className="gs-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-white">
              WebVTT తెలుగు సబ్‌టైటిల్ జనరేటర్
            </h2>
            <button
              type="button"
              onClick={handleDownloadVtt}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-amber-300 hover:border-amber-400/50"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download .VTT</span>
            </button>
          </div>

          <div className="space-y-2">
            <label className="text-xs text-zinc-300">
              Cue 1 (00:00 → 00:08)
            </label>
            <input
              type="text"
              value={cue1Te}
              onChange={(e) => setCue1Te(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-xs text-white"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs text-zinc-300">
              Cue 2 (00:08 → 00:18)
            </label>
            <input
              type="text"
              value={cue2Te}
              onChange={(e) => setCue2Te(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-xs text-white"
            />
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-medium text-zinc-400">
              Generated UTF-8 WebVTT Output:
            </p>
            <pre className="max-h-60 overflow-auto rounded-xl border border-white/10 bg-black/60 p-4 font-mono text-xs text-emerald-300">
              {vttPreview}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
