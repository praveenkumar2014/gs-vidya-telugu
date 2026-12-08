import { NextRequest, NextResponse } from "next/server";
import { listEvents, toggleEventRsvp } from "@/lib/store";

export async function GET() {
  return NextResponse.json({ events: listEvents() });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const eventId = String(body.eventId ?? "");
    if (!eventId) {
      return NextResponse.json({ error: "eventId is required" }, { status: 400 });
    }
    const event = toggleEventRsvp(eventId);
    if (!event) {
      return NextResponse.json({ error: "Event not found" }, { status: 404 });
    }
    return NextResponse.json({ event });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
