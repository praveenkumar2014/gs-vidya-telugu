import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, PlayCircle, ShieldCheck } from "lucide-react";
import { getCourseBySlug } from "@/lib/store";
import { formatDuration } from "@/lib/vtt";

export const dynamic = "force-dynamic";

export default async function CourseOverviewPage({
  params,
}: {
  params: Promise<{ courseSlug: string }>;
}) {
  const { courseSlug } = await params;
  const course = getCourseBySlug(courseSlug);
  if (!course) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Link
        href="/classroom"
        className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-amber-300"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Classroom / తరగతి గదికి తిరిగి వెళ్ళండి</span>
      </Link>

      <div className="gs-card p-6 sm:p-8 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-3 py-0.5 text-xs text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            {course.license}
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-0.5 text-xs text-zinc-300">
            {course.level}
          </span>
          <span className="text-xs text-zinc-400">
            Instructor: {course.instructor}
          </span>
        </div>
        <h1 className="text-2xl font-semibold text-white sm:text-3xl">
          {course.title.te}
        </h1>
        <p className="text-sm text-zinc-300">{course.title.en}</p>
        <p className="text-sm text-zinc-400">{course.subtitle.te}</p>
      </div>

      <div className="space-y-4">
        {course.modules.map((mod) => (
          <section key={mod.id} className="gs-card p-5 space-y-3">
            <div>
              <h2 className="text-base font-semibold text-amber-300">
                {mod.title.te}
              </h2>
              <p className="text-xs text-zinc-400">{mod.title.en}</p>
            </div>
            <div className="space-y-2">
              {mod.lessons.map((lesson) => (
                <Link
                  key={lesson.id}
                  href={`/classroom/${course.slug}/${lesson.slug}`}
                  className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.02] p-4 hover:border-amber-400/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <PlayCircle className="h-5 w-5 text-amber-400 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-white">
                        {lesson.title.te}
                      </p>
                      <p className="text-xs text-zinc-400">
                        {lesson.title.en} — {lesson.summary.te}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-zinc-300">
                    {formatDuration(lesson.durationSeconds)}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
