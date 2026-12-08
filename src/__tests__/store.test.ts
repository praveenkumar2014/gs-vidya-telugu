import { beforeEach, describe, expect, it } from "vitest";
import {
  addPostComment,
  createCustomCourse,
  createPost,
  listCourses,
  listEvents,
  listPosts,
  resetStoreForTests,
  toggleEventRsvp,
  toggleLessonProgress,
  togglePostLike,
} from "@/lib/store";

describe("GS Vidya store", () => {
  beforeEach(() => {
    resetStoreForTests();
  });

  it("creates posts and enforces validation", () => {
    const initialCount = listPosts().length;
    const created = createPost({
      title: "తెలుగులో కొత్త ప్రాజెక్ట్",
      body: "GS విద్యా ద్వారా నా మొదటి వెబ్ అప్లికేషన్ పూర్తి చేశాను.",
      category: "wins",
      authorName: "Suresh",
    });

    expect(created.authorName).toBe("Suresh");
    expect(listPosts().length).toBe(initialCount + 1);

    expect(() =>
      createPost({ title: "Hi", body: "Too short", category: "qa" })
    ).toThrow();
  });

  it("toggles likes and adds threaded comments", () => {
    const target = listPosts()[0];
    const startLikes = target.likes;
    const liked = togglePostLike(target.id);
    expect(liked?.likes).toBe(startLikes + 1);

    const commented = addPostComment(target.id, "చాలా బాగుంది!", "Ananya");
    expect(commented?.comments.some((c) => c.body === "చాలా బాగుంది!")).toBe(
      true
    );
  });

  it("toggles event RSVPs and lesson completion", () => {
    const evt = listEvents()[0];
    const before = evt.rsvpCount;
    const updated = toggleEventRsvp(evt.id);
    expect(updated?.rsvpCount).toBe(before + 1);

    const progress = toggleLessonProgress("nextjs-app-router");
    expect(progress).toContain("nextjs-app-router");
  });

  it("creates a custom Telugu course from studio", () => {
    const countBefore = listCourses().length;
    const course = createCustomCourse({
      titleTe: "డేటాబేస్ ఫౌండేషన్స్",
      titleEn: "Database Foundations",
      subtitleTe: "SQL తెలుగులో",
      subtitleEn: "SQL in Telugu",
      lessonTitleTe: "1.1 SQL పరిచయం",
      lessonTitleEn: "1.1 Intro to SQL",
      transcriptTe: "డేటాబేస్ పట్టికలను ఎలా డిజైన్ చేయాలో తెలుసుకుందాం.",
    });

    expect(listCourses().length).toBe(countBefore + 1);
    expect(course.license).toBe("GS-Original");
    expect(course.modules[0].lessons[0].title.te).toBe("1.1 SQL పరిచయం");
  });
});
