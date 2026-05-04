"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { query } from "./db";
import { createDevReservation, isDevDbBypassEnabled } from "./dev-reservations";

const reservationSchema = z.object({
  guest_name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(8),
  room_id: z.coerce.number().optional(),
  check_in: z.string().min(8),
  check_out: z.string().min(8),
  guests: z.coerce.number().min(1).max(12),
  notes: z.string().optional()
});

export async function createReservation(formData: FormData) {
  const entries = Object.fromEntries(formData);
  const firstName = typeof entries.first_name === "string" ? entries.first_name : "";
  const lastName = typeof entries.last_name === "string" ? entries.last_name : "";
  const existingGuestName = typeof entries.guest_name === "string" ? entries.guest_name : "";
  const guestName = existingGuestName.trim() || `${firstName} ${lastName}`.trim();
  const data = reservationSchema.parse({ ...entries, guest_name: guestName });

  if (isDevDbBypassEnabled) {
    const reservation = await createDevReservation(data);
    revalidatePath("/admin");
    revalidatePath("/admin/rezervasyonlar");
    redirect(`/rezervasyon/onay?id=${reservation.id}&dev=1`);
  }

  const result = await query<{ id: number }>(
    `insert into reservations (guest_name, email, phone, room_id, check_in, check_out, guests, notes)
     values ($1, $2, $3, $4, $5, $6, $7, $8)
     returning id`,
    [
      data.guest_name,
      data.email,
      data.phone,
      data.room_id || null,
      data.check_in,
      data.check_out,
      data.guests,
      data.notes || null
    ]
  );
  revalidatePath("/admin/rezervasyonlar");
  redirect(`/rezervasyon/onay?id=${result.rows[0].id}`);
}

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  subject: z.string().min(2),
  message: z.string().min(10)
});

export async function createContactMessage(formData: FormData) {
  const data = contactSchema.parse(Object.fromEntries(formData));
  await query(
    `insert into contact_messages (name, email, phone, subject, message)
     values ($1, $2, $3, $4, $5)`,
    [data.name, data.email, data.phone || null, data.subject, data.message]
  );
  revalidatePath("/admin/mesajlar");
  redirect("/iletisim?durum=gonderildi");
}
