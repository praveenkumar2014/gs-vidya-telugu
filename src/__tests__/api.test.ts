import { beforeEach, describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { GET as healthGet } from "@/app/api/health/route";
import { GET as postsGet, POST as postsPost, PATCH as postsPatch } from "@/app/api/posts/route";
import { GET as coursesGet, POST as coursesPost } from "@/app/api/courses/route";
import { resetStoreForTests } from "@/lib/store";

describe("API Route Handlers", () => {
  beforeEach(() => {
    resetStoreForTests();
  });

  it("GET /api/health returns GS Vidya metadata", async () => {
    const res = await healthGet();
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.ok).toBe(true);
    expect(data.brand).toBe("GS Vidya");
  });

  it("POST and PATCH /api/posts work end-to-end", async () => {
    const createReq = new NextRequest("http://localhost/api/posts", {
      method: "POST",
      body: JSON.stringify({
        title: "API టెస్ట్ పోస్ట్",
        body: "తెలుగు కమ్యూనిటీ కోసం ఒక ఆటోమేటెడ్ API టెస్ట్.",
        category: "resources",
      }),
    });
    const createRes = await postsPost(createReq);
    expect(createRes.status).toBe(201);
    const created = await createRes.json();

    const likeReq = new NextRequest("http://localhost/api/posts", {
      method: "PATCH",
      body: JSON.stringify({ postId: created.post.id, action: "like" }),
    });
    const likeRes = await postsPatch(likeReq);
    expect(likeRes.status).toBe(200);

    const listRes = await postsGet();
    const listData = await listRes.json();
    expect(listData.posts.length).toBeGreaterThan(0);
  });

  it("POST /api/courses validates input and returns 201", async () => {
    const badReq = new NextRequest("http://localhost/api/courses", {
      method: "POST",
      body: JSON.stringify({ titleTe: "A" }),
    });
    const badRes = await coursesPost(badReq);
    expect(badRes.status).toBe(400);

    const goodReq = new NextRequest("http://localhost/api/courses", {
      method: "POST",
      body: JSON.stringify({
        titleTe: "టైప్‌స్క్రిప్ట్ తెలుగులో",
        titleEn: "TypeScript in Telugu",
        transcriptTe: "టైప్ సేఫ్టీ వల్ల కోడ్ నాణ్యత పెరుగుతుంది.",
      }),
    });
    const goodRes = await coursesPost(goodReq);
    expect(goodRes.status).toBe(201);

    const listRes = await coursesGet();
    const listData = await listRes.json();
    expect(
      listData.courses.some(
        (c: { title: { te: string } }) => c.title.te === "టైప్‌స్క్రిప్ట్ తెలుగులో"
      )
    ).toBe(true);
  });
});
