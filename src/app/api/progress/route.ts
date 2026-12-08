import { NextRequest, NextResponse } from "next/server";
import { listCompletedLessons, toggleLessonProgress } from "@/lib/store";

export async function GET() {
  return NextResponse.json({ completedLessons: listCompletedLessons() });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const lessonId = String(body.lessonId ?? "");
    if (!lessonId) {
      return NextResponse.json({ error: "lessonId is required" }, { status: 400 });
    }
    const completedLessons = toggleLessonProgress(lessonId);
    return NextResponse.json({ completedLessons });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
