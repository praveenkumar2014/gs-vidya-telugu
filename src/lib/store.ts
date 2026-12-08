import {
  SEED_COURSES,
  SEED_EVENTS,
  SEED_MEMBERS,
  SEED_POSTS,
} from "@/data/seed";
import {
  CalendarEvent,
  CommunityPost,
  Course,
  Member,
  PostCategory,
} from "@/lib/types";

interface StoreState {
  courses: Course[];
  posts: CommunityPost[];
  events: CalendarEvent[];
  members: Member[];
  completedLessons: string[];
}

function cloneSeed(): StoreState {
  return {
    courses: structuredClone(SEED_COURSES),
    posts: structuredClone(SEED_POSTS),
    events: structuredClone(SEED_EVENTS),
    members: structuredClone(SEED_MEMBERS),
    completedLessons: ["html-telugu-intro"],
  };
}

const globalForStore = globalThis as unknown as {
  __gsVidyaStore?: StoreState;
};

function getStore(): StoreState {
  if (!globalForStore.__gsVidyaStore) {
    globalForStore.__gsVidyaStore = cloneSeed();
  }
  return globalForStore.__gsVidyaStore;
}

export function resetStoreForTests(): void {
  globalForStore.__gsVidyaStore = cloneSeed();
}

export function listCourses(): Course[] {
  return getStore().courses;
}

export function getCourseBySlug(slug: string): Course | undefined {
  return getStore().courses.find((course) => course.slug === slug);
}

export function listPosts(): CommunityPost[] {
  return getStore().posts;
}

export function listEvents(): CalendarEvent[] {
  return getStore().events;
}

export function listMembers(): Member[] {
  return getStore().members;
}

export function listCompletedLessons(): string[] {
  return getStore().completedLessons;
}

const VALID_CATEGORIES = new Set<PostCategory>([
  "announcements",
  "qa",
  "wins",
  "resources",
]);

export function createPost(input: {
  title: string;
  body: string;
  category: string;
  authorName?: string;
  tags?: string[];
}): CommunityPost {
  const title = input.title.trim();
  const body = input.body.trim();
  if (title.length < 3) {
    throw new Error("Post title must be at least 3 characters.");
  }
  if (body.length < 10) {
    throw new Error("Post body must be at least 10 characters.");
  }
  const category: PostCategory = VALID_CATEGORIES.has(
    input.category as PostCategory
  )
    ? (input.category as PostCategory)
    : "qa";

  const authorName = (input.authorName || "GS Member").trim() || "GS Member";
  const handle = `@${authorName.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") || "gs_member"}`;

  const post: CommunityPost = {
    id: `post-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title,
    body,
    category,
    authorId: "mem-viewer",
    authorName,
    authorHandle: handle,
    authorRole: "Builder",
    createdAt: new Date().toISOString(),
    likes: 1,
    likedByViewer: true,
    comments: [],
    tags: (input.tags && input.tags.length > 0 ? input.tags : ["Telugu", "GS"]).slice(0, 4),
  };

  getStore().posts.unshift(post);
  return post;
}

export function togglePostLike(postId: string): CommunityPost | null {
  const post = getStore().posts.find((item) => item.id === postId);
  if (!post) return null;
  if (post.likedByViewer) {
    post.likes = Math.max(0, post.likes - 1);
    post.likedByViewer = false;
  } else {
    post.likes += 1;
    post.likedByViewer = true;
  }
  return post;
}

export function addPostComment(
  postId: string,
  body: string,
  authorName = "GS Learner"
): CommunityPost | null {
  const trimmed = body.trim();
  if (trimmed.length < 2) {
    throw new Error("Comment cannot be empty.");
  }
  const post = getStore().posts.find((item) => item.id === postId);
  if (!post) return null;

  const cleanAuthor = authorName.trim() || "GS Learner";
  post.comments.push({
    id: `cmt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    authorId: "mem-viewer",
    authorName: cleanAuthor,
    authorHandle: `@${cleanAuthor.toLowerCase().replace(/[^a-z0-9]+/g, "_") || "gs_learner"}`,
    createdAt: new Date().toISOString(),
    body: trimmed,
  });
  return post;
}

export function toggleEventRsvp(eventId: string): CalendarEvent | null {
  const evt = getStore().events.find((item) => item.id === eventId);
  if (!evt) return null;
  if (evt.viewerRsvped) {
    evt.rsvpCount = Math.max(0, evt.rsvpCount - 1);
    evt.viewerRsvped = false;
  } else {
    evt.rsvpCount += 1;
    evt.viewerRsvped = true;
  }
  return evt;
}

export function toggleLessonProgress(lessonId: string): string[] {
  const store = getStore();
  if (store.completedLessons.includes(lessonId)) {
    store.completedLessons = store.completedLessons.filter((id) => id !== lessonId);
  } else {
    store.completedLessons.push(lessonId);
  }
  return store.completedLessons;
}

export function createCustomCourse(input: {
  titleTe: string;
  titleEn: string;
  subtitleTe: string;
  subtitleEn: string;
  lessonTitleTe: string;
  lessonTitleEn: string;
  transcriptTe: string;
  videoUrl?: string;
}): Course {
  const titleTe = input.titleTe.trim();
  const titleEn = input.titleEn.trim() || titleTe;
  if (titleTe.length < 3) {
    throw new Error("Telugu course title must be at least 3 characters.");
  }
  const baseSlug =
    titleEn
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "custom-course";
  const slug = `${baseSlug}-${Date.now().toString(36).slice(-4)}`;
  const lessonSlug = "lesson-1";
  const transcriptTe =
    input.transcriptTe.trim() ||
    "నమస్కారం! ఇది GS తెలుగు స్టూడియోలో రూపొందించబడిన స్వంత ఓపెన్-సోర్స్ పాఠం.";

  const course: Course = {
    slug,
    title: { te: titleTe, en: titleEn },
    subtitle: {
      te: input.subtitleTe.trim() || "GS తెలుగు స్టూడియో ద్వారా రూపొందించిన కోర్సు.",
      en: input.subtitleEn.trim() || "Original course created in GS Telugu Studio.",
    },
    level: "Beginner",
    accent: "violet",
    instructor: "GS Community Creator",
    license: "GS-Original",
    modules: [
      {
        id: `mod-${slug}`,
        title: { te: "మాడ్యూల్ 1: ఆరంభం", en: "Module 1: Getting Started" },
        lessons: [
          {
            id: `${slug}-${lessonSlug}`,
            slug: lessonSlug,
            title: {
              te: input.lessonTitleTe.trim() || "1.1 మొదటి తెలుగు పాఠం",
              en: input.lessonTitleEn.trim() || "1.1 First Telugu Lesson",
            },
            summary: {
              te: "సృష్టికర్త స్వంత స్క్రిప్ట్ మరియు తెలుగు సబ్‌టైటిల్స్‌తో పాఠం.",
              en: "Creator-authored lesson with Telugu script and captions.",
            },
            durationSeconds: 120,
            videoUrl: input.videoUrl?.trim() || undefined,
            license: "GS-Original",
            transcriptTe,
            transcriptEn: "Original creator lesson authored in GS Studio.",
            chapters: [
              {
                timeSeconds: 0,
                title: { te: "పరిచయం", en: "Introduction" },
                keyTakeaway: {
                  te: transcriptTe.slice(0, 90),
                  en: "Original Telugu curriculum module.",
                },
              },
            ],
            cues: [
              {
                id: `cue-${slug}-1`,
                startSeconds: 0,
                endSeconds: 15,
                textTe: transcriptTe.slice(0, 110),
                textEn: "Original GS Vidya lesson in Telugu.",
              },
            ],
            resources: [],
          },
        ],
      },
    ],
  };

  getStore().courses.push(course);
  return course;
}
