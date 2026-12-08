import type { MetadataRoute } from "next";
import { listCourses } from "@/lib/store";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://gs-vidya.vercel.app";
  const staticPaths = [
    "",
    "/classroom",
    "/calendar",
    "/members",
    "/leaderboard",
    "/studio",
    "/spec",
  ];

  const entries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.8,
  }));

  for (const course of listCourses()) {
    entries.push({
      url: `${baseUrl}/classroom/${course.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    });
    for (const mod of course.modules) {
      for (const lesson of mod.lessons) {
        entries.push({
          url: `${baseUrl}/classroom/${course.slug}/${lesson.slug}`,
          lastModified: new Date(),
          changeFrequency: "monthly",
          priority: 0.7,
        });
      }
    }
  }

  return entries;
}
