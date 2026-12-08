import { NextRequest, NextResponse } from "next/server";
import {
  addPostComment,
  createPost,
  listPosts,
  togglePostLike,
} from "@/lib/store";

export async function GET() {
  return NextResponse.json({ posts: listPosts() });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const post = createPost({
      title: String(body.title ?? ""),
      body: String(body.body ?? ""),
      category: String(body.category ?? "qa"),
      authorName: body.authorName ? String(body.authorName) : undefined,
      tags: Array.isArray(body.tags) ? body.tags.map(String) : undefined,
    });
    return NextResponse.json({ post }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Invalid request";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const postId = String(body.postId ?? "");
    const action = String(body.action ?? "");

    if (!postId) {
      return NextResponse.json({ error: "postId is required" }, { status: 400 });
    }

    if (action === "like") {
      const updated = togglePostLike(postId);
      if (!updated) {
        return NextResponse.json({ error: "Post not found" }, { status: 404 });
      }
      return NextResponse.json({ post: updated });
    }

    if (action === "comment") {
      const updated = addPostComment(
        postId,
        String(body.body ?? ""),
        body.authorName ? String(body.authorName) : undefined
      );
      if (!updated) {
        return NextResponse.json({ error: "Post not found" }, { status: 404 });
      }
      return NextResponse.json({ post: updated });
    }

    return NextResponse.json({ error: "Unsupported action" }, { status: 400 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Invalid request";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
