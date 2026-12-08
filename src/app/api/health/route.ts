import { NextResponse } from "next/server";
import { listCourses, listPosts } from "@/lib/store";

export async function GET() {
  return NextResponse.json({
    ok: true,
    brand: "GS Vidya",
    license: "MIT",
    coursesCount: listCourses().length,
    postsCount: listPosts().length,
    timestamp: new Date().toISOString(),
  });
}
