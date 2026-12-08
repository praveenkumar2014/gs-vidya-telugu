import { CommunityFeedClient } from "@/components/CommunityFeedClient";
import { listCourses, listMembers, listPosts } from "@/lib/store";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const posts = listPosts();
  const members = listMembers();
  const courses = listCourses();

  return (
    <CommunityFeedClient
      initialPosts={posts}
      members={members}
      totalCourses={courses.length}
    />
  );
}
