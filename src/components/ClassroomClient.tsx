"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, ShieldCheck } from "lucide-react";
import { Course } from "@/lib/types";
import { useApp } from "./AppContext";
import { pickText } from "@/lib/i18n";

export function ClassroomClient({ courses }: { courses: Course[] }) {
  const { locale, completedLessons, searchQuery } = useApp();
  const query = searchQuery.trim().toLowerCase();

  const filtered = courses.filter((course) => {
    if (!query) return true;
    return (
      course.title.te.toLowerCase().includes(query) ||
      course.title.en.toLowerCase().includes(query) ||
      course.subtitle.te.toLowerCase().includes(query) ||
      course.subtitle.en.toLowerCase().includes(query)
    );
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
            GS CLASSROOM • తరగతి గది
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-white">
            {locale === "te"
              ? "తెలుగు వీడియో కోర్సులు"
              : "Telugu Video Courses"}
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            {locale === "te"
              ? "ప్రతి పాఠంలో WebVTT తెలుగు సబ్‌టైటిల్స్, వాయిస్ నెరేషన్ మరియు ట్రాన్స్‌క్రిప్ట్ ఉన్నాయి."
              : "Every lesson ships with WebVTT Telugu captions, voice narration, and full transcripts."}
          </p>
        </div>
        <Link
          href="/studio"
          className="gs-btn-primary px-5 py-2 text-xs"
        >
          {locale === "te"
            ? "+ కొత్త తెలుగు కోర్సు సృష్టించండి"
            : "+ Create Telugu Course"}
        </Link>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((course) => {
          const allLessons = course.modules.flatMap((m) => m.lessons);
          const doneCount = allLessons.filter((l) =>
            completedLessons.includes(l.id)
          ).length;
          const pct =
            allLessons.length > 0
              ? Math.round((doneCount / allLessons.length) * 100)
              : 0;
          const firstLesson = allLessons[0];

          return (
            <div
              key={course.slug}
              className="gs-card gs-card-hover flex flex-col justify-between p-6 space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-400/15 border border-amber-400/30 text-amber-300">
                    <BookOpen className="h-5 w-5" />
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300 inline-flex items-center gap-1">
                      <ShieldCheck className="h-3 w-3" />
                      {course.license}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-zinc-300">
                      {course.level}
                    </span>
                  </div>
                </div>

                <div>
                  <h2 className="text-lg font-semibold text-white">
                    {pickText(locale, course.title)}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {pickText(locale, course.subtitle)}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-zinc-400">
                      {course.modules.length}{" "}
                      {locale === "te" ? "మాడ్యూల్స్" : "modules"} •{" "}
                      {allLessons.length}{" "}
                      {locale === "te" ? "పాఠాలు" : "lessons"}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {pct}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    href={
                      firstLesson
                        ? `/classroom/${course.slug}/${firstLesson.slug}`
                        : `/classroom/${course.slug}`
                    }
                    className="gs-btn-primary inline-flex flex-1 items-center justify-center gap-1.5 py-2 text-xs"
                  >
                    <span>
                      {locale === "te" ? "పాఠం ప్రారంభించు" : "Start learning"}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/classroom/${course.slug}`}
                    className="rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs text-zinc-200 hover:border-amber-400/50"
                  >
                    {locale === "te" ? "సిలబస్" : "Syllabus"}
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
