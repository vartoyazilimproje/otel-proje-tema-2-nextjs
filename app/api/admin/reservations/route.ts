import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getReservations } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const reservations = await getReservations();
  const latest = reservations[0] ?? null;

  return NextResponse.json({
    count: reservations.length,
    latest: latest
      ? {
          id: latest.id,
          guest_name: latest.guest_name,
          room_title: latest.room_title,
          created_at: latest.created_at
        }
      : null
  });
}
