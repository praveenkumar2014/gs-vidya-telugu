import { NextRequest, NextResponse } from "next/server";
import { createCustomCourse, listCourses } from "@/lib/store";

export async function GET() {
  return NextResponse.json({ courses: listCourses() });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const course = createCustomCourse({
      titleTe: String(body.titleTe ?? ""),
      titleEn: String(body.titleEn ?? ""),
      subtitleTe: String(body.subtitleTe ?? ""),
      subtitleEn: String(body.subtitleEn ?? ""),
      lessonTitleTe: String(body.lessonTitleTe ?? ""),
      lessonTitleEn: String(body.lessonTitleEn ?? ""),
      transcriptTe: String(body.transcriptTe ?? ""),
      videoUrl: body.videoUrl ? String(body.videoUrl) : undefined,
    });
    return NextResponse.json({ course }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Invalid course payload";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
