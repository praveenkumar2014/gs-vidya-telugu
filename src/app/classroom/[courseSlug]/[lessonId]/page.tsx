import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, PlayCircle } from "lucide-react";
import { getCourseBySlug } from "@/lib/store";
import { TeluguVideoPlayer } from "@/components/TeluguVideoPlayer";
import { formatDuration } from "@/lib/vtt";

export const dynamic = "force-dynamic";

export default async function LessonPlayerPage({
  params,
}: {
  params: Promise<{ courseSlug: string; lessonId: string }>;
}) {
  const { courseSlug, lessonId } = await params;
  const course = getCourseBySlug(courseSlug);
  if (!course) {
    notFound();
  }

  const allLessons = course.modules.flatMap((m) => m.lessons);
  const currentLesson = allLessons.find(
    (l) => l.slug === lessonId || l.id === lessonId
  );
  if (!currentLesson) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/classroom/${course.slug}`}
          className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-amber-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{course.title.te}</span>
        </Link>
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
          {course.instructor} • {currentLesson.license}
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-5">
          <TeluguVideoPlayer lesson={currentLesson} />

          {currentLesson.resources.length > 0 && (
            <div className="gs-card p-5 space-y-2.5">
              <h3 className="text-sm font-semibold text-white">
                అదనపు వనరులు (Open Resources)
              </h3>
              <div className="flex flex-wrap gap-2">
                {currentLesson.resources.map((res) => (
                  <a
                    key={res.href}
                    href={res.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs text-amber-300 hover:border-amber-400/50"
                  >
                    <span>{res.label.te}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="gs-card h-fit p-5 space-y-4">
          <h2 className="text-sm font-semibold text-white">
            కోర్సు పాఠాలు (Modules)
          </h2>
          <div className="space-y-4">
            {course.modules.map((mod) => (
              <div key={mod.id} className="space-y-2">
                <p className="text-xs font-semibold text-amber-300">
                  {mod.title.te}
                </p>
                <div className="space-y-1.5">
                  {mod.lessons.map((l) => {
                    const active = l.id === currentLesson.id;
                    return (
                      <Link
                        key={l.id}
                        href={`/classroom/${course.slug}/${l.slug}`}
                        className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs transition-colors ${
                          active
                            ? "border-amber-400/50 bg-amber-400/15 text-white font-semibold"
                            : "border-white/10 bg-white/[0.02] text-zinc-300 hover:border-white/25"
                        }`}
                      >
                        <span className="flex items-center gap-2 truncate">
                          <PlayCircle className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                          <span className="truncate">{l.title.te}</span>
                        </span>
                        <span className="font-mono text-[11px] text-zinc-400">
                          {formatDuration(l.durationSeconds)}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
