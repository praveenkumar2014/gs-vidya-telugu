"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  MessageCircle,
  Pin,
  Plus,
  ShieldCheck,
  Sparkles,
  Trophy,
} from "lucide-react";
import { CommunityPost, Member, PostCategory } from "@/lib/types";
import { useApp } from "./AppContext";
import { t } from "@/lib/i18n";
import { getLevelForPoints } from "@/lib/vtt";

interface CommunityFeedClientProps {
  initialPosts: CommunityPost[];
  members: Member[];
  totalCourses: number;
}

export function CommunityFeedClient({
  initialPosts,
  members,
  totalCourses,
}: CommunityFeedClientProps) {
  const { locale, searchQuery, completedLessons } = useApp();
  const [posts, setPosts] = useState<CommunityPost[]>(initialPosts);
  const [category, setCategory] = useState<"all" | PostCategory>("all");
  const [sortBy, setSortBy] = useState<"hot" | "new" | "top">("hot");
  const [composerOpen, setComposerOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newBody, setNewBody] = useState("");
  const [newCategory, setNewCategory] = useState<PostCategory>("qa");
  const [newAuthor, setNewAuthor] = useState("GS Member");
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [openComments, setOpenComments] = useState<Record<string, boolean>>({});
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});

  const categories: Array<{ id: "all" | PostCategory; label: string }> = [
    { id: "all", label: t(locale, "categoryAll") },
    { id: "announcements", label: t(locale, "categoryAnnouncements") },
    { id: "qa", label: t(locale, "categoryQa") },
    { id: "wins", label: t(locale, "categoryWins") },
    { id: "resources", label: t(locale, "categoryResources") },
  ];

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = posts.filter((post) => {
      if (category !== "all" && post.category !== category) return false;
      if (!query) return true;
      return (
        post.title.toLowerCase().includes(query) ||
        post.body.toLowerCase().includes(query) ||
        post.authorName.toLowerCase().includes(query) ||
        post.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    });

    return [...list].sort((a, b) => {
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      if (sortBy === "top") return b.likes - a.likes;
      if (sortBy === "new") {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      return (
        b.likes + b.comments.length * 2 - (a.likes + a.comments.length * 2)
      );
    });
  }, [posts, category, searchQuery, sortBy]);

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTitle,
          body: newBody,
          category: newCategory,
          authorName: newAuthor,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFormError(data.error || "Could not create post");
      } else {
        setPosts((prev) => [data.post, ...prev]);
        setNewTitle("");
        setNewBody("");
        setComposerOpen(false);
      }
    } catch {
      setFormError("Network error while publishing post.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleLike = async (postId: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              likes: post.likedByViewer
                ? Math.max(0, post.likes - 1)
                : post.likes + 1,
              likedByViewer: !post.likedByViewer,
            }
          : post
      )
    );
    try {
      await fetch("/api/posts", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postId, action: "like" }),
      });
    } catch {
      // Optimistic state kept
    }
  };

  const handleAddComment = async (postId: string) => {
    const draft = (commentDrafts[postId] || "").trim();
    if (draft.length < 2) return;
    try {
      const res = await fetch("/api/posts", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          postId,
          action: "comment",
          body: draft,
          authorName: newAuthor || "GS Learner",
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setPosts((prev) =>
          prev.map((p) => (p.id === postId ? data.post : p))
        );
        setCommentDrafts((prev) => ({ ...prev, [postId]: "" }));
      }
    } catch {
      // ignore
    }
  };

  const topMembers = useMemo(
    () => [...members].sort((a, b) => b.points - a.points).slice(0, 4),
    [members]
  );

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="gs-card relative overflow-hidden p-6 sm:p-8">
        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:items-center">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              {locale === "te"
                ? "GS విద్యా • ఓపెన్-సోర్స్ తెలుగు లెర్నింగ్"
                : "GS Vidya • Open-Source Telugu Learning"}
            </span>
            <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {locale === "te" ? (
                <>
                  తెలుగులో నేర్చుకోండి,{" "}
                  <span className="bg-gradient-to-r from-amber-300 to-cyan-300 bg-clip-text text-transparent">
                    ఓపెన్-సోర్స్ ప్రాజెక్టులు
                  </span>{" "}
                  నిర్మించండి.
                </>
              ) : (
                <>
                  Learn together in Telugu,{" "}
                  <span className="bg-gradient-to-r from-amber-300 to-cyan-300 bg-clip-text text-transparent">
                    ship open-source projects
                  </span>
                  .
                </>
              )}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              {locale === "te"
                ? "కాపీరైట్ సమస్యలు లేని 100% స్వంత తెలుగు వీడియో పాఠాలు, WebVTT సబ్‌టైటిల్స్, కమ్యూనిటీ చర్చలు మరియు లైవ్ బిల్డ్ సెషన్లు అన్నీ ఒకే GS వేదికపై."
                : "100% original copyright-safe Telugu lessons, WebVTT caption studio, community Q&A, and live build sessions inside one clean-room GS platform."}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/classroom"
                className="gs-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm"
              >
                <span>
                  {locale === "te"
                    ? "తరగతి గదిలోకి వెళ్ళండి"
                    : "Explore Classroom"}
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/studio"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-zinc-100 hover:border-amber-400/50 transition-colors"
              >
                <span>
                  {locale === "te"
                    ? "తెలుగు స్టూడియో తెరవండి"
                    : "Open Telugu Studio"}
                </span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs text-zinc-400">
                {locale === "te" ? "కోర్సులు" : "Courses"}
              </p>
              <p className="mt-1 text-2xl font-semibold text-white">
                {totalCourses}
              </p>
              <p className="mt-1 text-[11px] text-amber-300">CC-BY / GS-Original</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs text-zinc-400">
                {locale === "te" ? "పూర్తయిన పాఠాలు" : "Completed"}
              </p>
              <p className="mt-1 text-2xl font-semibold text-white">
                {completedLessons.length}
              </p>
              <p className="mt-1 text-[11px] text-emerald-300">Telugu CC Ready</p>
            </div>
            <div className="col-span-2 rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-4 flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-emerald-300 shrink-0 mt-0.5" />
              <p className="text-xs leading-relaxed text-emerald-100">
                {t(locale, "copyrightSafeNote")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Community Feed + Bento Sidebar */}
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-4">
          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    category === cat.id
                      ? "bg-amber-400 text-zinc-950 font-semibold"
                      : "border border-white/10 bg-white/5 text-zinc-300 hover:border-amber-400/40"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as "hot" | "new" | "top")
                }
                aria-label="Sort community posts"
                className="rounded-xl border border-white/10 bg-[#12141C] px-3 py-1.5 text-xs text-zinc-200 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
              >
                <option value="hot">{t(locale, "sortHot")}</option>
                <option value="new">{t(locale, "sortNew")}</option>
                <option value="top">{t(locale, "sortTop")}</option>
              </select>

              <button
                type="button"
                onClick={() => setComposerOpen((prev) => !prev)}
                className="gs-btn-primary inline-flex items-center gap-1.5 px-4 py-1.5 text-xs"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{t(locale, "createPost")}</span>
              </button>
            </div>
          </div>

          {/* Composer */}
          {composerOpen && (
            <form
              onSubmit={handlePublish}
              className="gs-card p-5 space-y-3 border-amber-400/30"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  placeholder="Your name"
                  className="rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm text-white focus:border-amber-400/60 focus:outline-none"
                />
                <select
                  value={newCategory}
                  onChange={(e) =>
                    setNewCategory(e.target.value as PostCategory)
                  }
                  className="rounded-xl border border-white/15 bg-[#12141C] px-3 py-2 text-sm text-white focus:border-amber-400/60 focus:outline-none"
                >
                  <option value="qa">{t(locale, "categoryQa")}</option>
                  <option value="wins">{t(locale, "categoryWins")}</option>
                  <option value="resources">
                    {t(locale, "categoryResources")}
                  </option>
                  <option value="announcements">
                    {t(locale, "categoryAnnouncements")}
                  </option>
                </select>
              </div>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder={t(locale, "postTitlePlaceholder")}
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm text-white focus:border-amber-400/60 focus:outline-none"
              />
              <textarea
                required
                rows={3}
                value={newBody}
                onChange={(e) => setNewBody(e.target.value)}
                placeholder={t(locale, "postBodyPlaceholder")}
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm text-white focus:border-amber-400/60 focus:outline-none"
              />
              {formError && (
                <p className="text-xs text-rose-400">{formError}</p>
              )}
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setComposerOpen(false)}
                  className="rounded-full border border-white/15 px-4 py-1.5 text-xs text-zinc-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="gs-btn-primary px-5 py-1.5 text-xs disabled:opacity-50"
                >
                  {submitting ? "Publishing..." : t(locale, "publishPost")}
                </button>
              </div>
            </form>
          )}

          {/* Posts list */}
          <div className="space-y-4">
            {filteredPosts.map((post) => {
              const commentsOpen = Boolean(openComments[post.id]);
              return (
                <article
                  key={post.id}
                  className="gs-card gs-card-hover p-5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400/20 to-cyan-400/20 border border-white/15 text-xs font-bold text-amber-300">
                        {post.authorName.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-white">
                            {post.authorName}
                          </span>
                          <span className="text-xs text-zinc-400">
                            {post.authorHandle}
                          </span>
                        </div>
                        <p className="text-[11px] text-zinc-400">
                          {post.authorRole} •{" "}
                          {new Date(post.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {post.pinned && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-400/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                          <Pin className="h-3 w-3" />
                          {t(locale, "pinnedBadge")}
                        </span>
                      )}
                      <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] capitalize text-zinc-300">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  <h2 className="text-base font-semibold tracking-tight text-white sm:text-lg">
                    {post.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    {post.body}
                  </p>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] text-zinc-400"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 border-t border-white/10 pt-3">
                    <button
                      type="button"
                      onClick={() => void handleToggleLike(post.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                        post.likedByViewer
                          ? "bg-rose-500/15 text-rose-300 border border-rose-400/30"
                          : "bg-white/5 text-zinc-300 border border-white/10 hover:border-rose-400/30"
                      }`}
                    >
                      <Heart className="h-3.5 w-3.5" />
                      <span>{post.likes}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setOpenComments((prev) => ({
                          ...prev,
                          [post.id]: !prev[post.id],
                        }))
                      }
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-300 hover:border-amber-400/40"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>
                        {post.comments.length} {t(locale, "commentsLabel")}
                      </span>
                    </button>
                  </div>

                  {commentsOpen && (
                    <div className="space-y-3 border-t border-white/10 pt-3">
                      {post.comments.map((cmt) => (
                        <div
                          key={cmt.id}
                          className="rounded-xl border border-white/10 bg-black/30 p-3"
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-amber-300">
                              {cmt.authorName}
                            </span>
                            <span className="text-zinc-500">
                              {cmt.authorHandle}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-zinc-200">
                            {cmt.body}
                          </p>
                        </div>
                      ))}

                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={commentDrafts[post.id] || ""}
                          onChange={(e) =>
                            setCommentDrafts((prev) => ({
                              ...prev,
                              [post.id]: e.target.value,
                            }))
                          }
                          placeholder={t(locale, "addCommentPlaceholder")}
                          className="flex-1 rounded-xl border border-white/15 bg-black/40 px-3 py-1.5 text-xs text-white focus:border-amber-400/60 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => void handleAddComment(post.id)}
                          className="gs-btn-primary px-4 py-1.5 text-xs"
                        >
                          {t(locale, "submitComment")}
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-4">
          <div className="gs-card p-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 font-bold text-zinc-950">
                GS
              </div>
              <div>
                <h2 className="text-base font-semibold text-white">
                  GS Vidya Telugu Hub
                </h2>
                <p className="text-xs text-zinc-400">
                  {members.length} Active Builders • Free &amp; Open Source
                </p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-zinc-300">
              {locale === "te"
                ? "తెలుగులో వెబ్, AI మరియు క్లౌడ్ స్కిల్స్ నేర్చుకునే ఉచిత కమ్యూనిటీ. ప్రతి కోర్సు ఓపెన్-సోర్స్ మరియు కాపీరైట్-సురక్షితం."
                : "Free community to learn web, AI, and cloud engineering in Telugu. Every lesson is open-source and copyright-safe."}
            </p>
            <Link
              href="/spec"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 py-2 text-xs font-semibold text-amber-300 hover:border-amber-400/50 transition-colors"
            >
              <span>
                {locale === "te"
                  ? "పూర్తి URL మ్యాప్ & వర్క్‌స్పెక్ చూడండి"
                  : "View Full URL Map & Workspec"}
              </span>
            </Link>
          </div>

          <div className="gs-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                <Trophy className="h-4 w-4 text-amber-400" />
                <span>
                  {locale === "te" ? "టాప్ సభ్యులు" : "Top Builders"}
                </span>
              </h3>
              <Link
                href="/leaderboard"
                className="text-xs text-amber-300 hover:underline"
              >
                View all
              </Link>
            </div>
            <div className="space-y-2.5">
              {topMembers.map((member, idx) => {
                const lvl = getLevelForPoints(member.points);
                return (
                  <div
                    key={member.id}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs text-zinc-400">
                        #{idx + 1}
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-white">
                          {member.name}
                        </p>
                        <p className="text-[11px] text-zinc-400">
                          Lv.{lvl.level} •{" "}
                          {locale === "te" ? lvl.title.te : lvl.title.en}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-semibold text-amber-300">
                      {member.points} pts
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
