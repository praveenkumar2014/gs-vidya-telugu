import { CalendarClient } from "@/components/CalendarClient";
import { listEvents } from "@/lib/store";

export const dynamic = "force-dynamic";

export default function CalendarPage() {
  const events = listEvents();
  return <CalendarClient initialEvents={events} />;
}
