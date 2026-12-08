import { MembersClient } from "@/components/MembersClient";
import { listMembers } from "@/lib/store";

export const dynamic = "force-dynamic";

export default function MembersPage() {
  const members = listMembers();
  return <MembersClient members={members} />;
}
