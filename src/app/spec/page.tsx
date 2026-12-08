import Link from "next/link";
import { FileCode2, ShieldCheck } from "lucide-react";
import { PLATFORM_ROUTES } from "@/data/seed";
import { listCourses } from "@/lib/store";

export const dynamic = "force-dynamic";

export default function WorkspecPage() {
  const courses = listCourses();

  return (
    <div className="space-y-8">
      <div className="gs-card p-6 sm:p-8 space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">
          <FileCode2 className="h-3.5 w-3.5" />
          <span>GS Vidya — Complete Workspec &amp; URL Map</span>
        </div>
        <h1 className="text-2xl font-semibold text-white sm:text-3xl">
          Architecture, URL Registry &amp; Copyright-Safe Specification
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-zinc-300">
          GS Vidya is an original, clean-room MIT open-source Telugu learning
          community platform. It maps every application URL, dynamic course and
          lesson route, REST API endpoint, and XML sitemap cleanly without
          scraping or redistributing third-party copyrighted content.
        </p>
        <div className="flex items-center gap-2 text-xs text-emerald-300">
          <ShieldCheck className="h-4 w-4" />
          <span>
            See <code>docs/WORKSPEC.md</code> and <code>README.md</code> in the
            GitHub repository for full setup, test matrix, and deployment runbook.
          </span>
        </div>
      </div>

      <section className="gs-card p-6 space-y-4">
        <h2 className="text-lg font-semibold text-white">
          1. Complete Platform URL Map ({PLATFORM_ROUTES.length} routes)
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-zinc-400">
                <th className="py-2 pr-4">URL Path</th>
                <th className="py-2 pr-4">Type</th>
                <th className="py-2 pr-4">Title (TE / EN)</th>
                <th className="py-2">Purpose</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {PLATFORM_ROUTES.map((route) => (
                <tr key={route.path}>
                  <td className="py-2.5 pr-4 font-mono text-amber-300">
                    {route.kind === "Page" || route.kind === "SEO" ? (
                      <Link href={route.path} className="hover:underline">
                        {route.path}
                      </Link>
                    ) : (
                      route.path
                    )}
                  </td>
                  <td className="py-2.5 pr-4">
                    <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-zinc-300">
                      {route.kind}
                    </span>
                  </td>
                  <td className="py-2.5 pr-4 text-zinc-200">
                    {route.title.te} ({route.title.en})
                  </td>
                  <td className="py-2.5 text-zinc-400">
                    {route.description.en}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="gs-card p-6 space-y-4">
        <h2 className="text-lg font-semibold text-white">
          2. Mapped Telugu Video Lesson URLs
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          {courses.map((course) => (
            <div
              key={course.slug}
              className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-2"
            >
              <Link
                href={`/classroom/${course.slug}`}
                className="font-mono text-xs font-semibold text-amber-300 hover:underline"
              >
                /classroom/{course.slug}
              </Link>
              <p className="text-xs text-zinc-200">{course.title.te}</p>
              <ul className="space-y-1 pl-3 text-xs text-zinc-400">
                {course.modules.flatMap((m) =>
                  m.lessons.map((l) => (
                    <li key={l.id}>
                      <Link
                        href={`/classroom/${course.slug}/${l.slug}`}
                        className="font-mono text-cyan-300 hover:underline"
                      >
                        /classroom/{course.slug}/{l.slug}
                      </Link>{" "}
                      — {l.title.te} ({l.license})
                    </li>
                  ))
                )}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
