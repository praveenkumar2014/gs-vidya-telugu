export type Locale = "te" | "en";

export interface LocalizedText {
  te: string;
  en: string;
}

export interface CaptionCue {
  id: string;
  startSeconds: number;
  endSeconds: number;
  textTe: string;
  textEn: string;
}

export interface LessonChapter {
  timeSeconds: number;
  title: LocalizedText;
  keyTakeaway: LocalizedText;
}

export interface Lesson {
  id: string;
  slug: string;
  title: LocalizedText;
  summary: LocalizedText;
  durationSeconds: number;
  /** Optional external MP4/WebM URL owned by the creator or CC-licensed; empty uses GS Interactive Telugu Lesson Player */
  videoUrl?: string;
  license: "CC-BY-4.0" | "CC0-1.0" | "GS-Original";
  transcriptTe: string;
  transcriptEn: string;
  chapters: LessonChapter[];
  cues: CaptionCue[];
  resources: Array<{
    label: LocalizedText;
    href: string;
  }>;
}

export interface CourseModule {
  id: string;
  title: LocalizedText;
  lessons: Lesson[];
}

export interface Course {
  slug: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  level: "Beginner" | "Intermediate" | "Advanced";
  accent: "gold" | "emerald" | "cyan" | "violet";
  instructor: string;
  license: "CC-BY-4.0" | "GS-Original";
  modules: CourseModule[];
}

export type PostCategory = "announcements" | "qa" | "wins" | "resources";

export interface PostComment {
  id: string;
  authorId: string;
  authorName: string;
  authorHandle: string;
  createdAt: string;
  body: string;
}

export interface CommunityPost {
  id: string;
  title: string;
  body: string;
  category: PostCategory;
  authorId: string;
  authorName: string;
  authorHandle: string;
  authorRole: string;
  createdAt: string;
  pinned?: boolean;
  likes: number;
  likedByViewer?: boolean;
  comments: PostComment[];
  tags: string[];
}

export interface Member {
  id: string;
  name: string;
  handle: string;
  role: "Founder" | "Mentor" | "Builder" | "Learner";
  bio: LocalizedText;
  points: number;
  joinedAt: string;
  location: string;
  initials: string;
}

export interface CalendarEvent {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  startsAtIso: string;
  durationMinutes: number;
  host: string;
  mode: "Live Telugu Stream" | "Open Office Hours" | "Workshop";
  joinUrl: string;
  rsvpCount: number;
  viewerRsvped?: boolean;
}

export interface PlatformRoute {
  path: string;
  title: LocalizedText;
  kind: "Page" | "Dynamic" | "API" | "SEO";
  description: LocalizedText;
}

export interface LevelInfo {
  level: number;
  minPoints: number;
  title: LocalizedText;
}
