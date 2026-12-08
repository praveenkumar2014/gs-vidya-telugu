import { LeaderboardClient } from "@/components/LeaderboardClient";
import { listMembers } from "@/lib/store";

export const dynamic = "force-dynamic";

export default function LeaderboardPage() {
  const members = listMembers();
  return <LeaderboardClient members={members} />;
}
