import { ClassroomClient } from "@/components/ClassroomClient";
import { listCourses } from "@/lib/store";

export const dynamic = "force-dynamic";

export default function ClassroomPage() {
  const courses = listCourses();
  return <ClassroomClient courses={courses} />;
}
