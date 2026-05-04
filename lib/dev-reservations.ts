import "server-only";

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { defaultRooms } from "./static-data";
import type { Reservation } from "./types";

const storePath = path.join(process.cwd(), ".next", "dev-reservations.json");

export const isDevDbBypassEnabled = process.env.NODE_ENV !== "production";

type DevReservationInput = {
  guest_name: string;
  email: string;
  phone: string;
  room_id?: number | null;
  check_in: string;
  check_out: string;
  guests: number;
  notes?: string | null;
};

async function readReservations() {
  try {
    const raw = await readFile(storePath, "utf8");
    return JSON.parse(raw) as Reservation[];
  } catch {
    return [];
  }
}

async function writeReservations(reservations: Reservation[]) {
  await mkdir(path.dirname(storePath), { recursive: true });
  await writeFile(storePath, JSON.stringify(reservations, null, 2), "utf8");
}

export async function getDevReservations() {
  const reservations = await readReservations();
  return reservations.sort((a, b) => Number(b.id) - Number(a.id));
}

export async function getDevReservation(id: number) {
  const reservations = await readReservations();
  return reservations.find((reservation) => reservation.id === id) ?? null;
}

export async function createDevReservation(input: DevReservationInput) {
  const reservations = await readReservations();
  const room = defaultRooms.find((item) => item.id === input.room_id);
  const reservation: Reservation = {
    id: Date.now(),
    guest_name: input.guest_name,
    email: input.email,
    phone: input.phone,
    room_id: input.room_id ?? null,
    room_title: room?.title ?? null,
    check_in: input.check_in,
    check_out: input.check_out,
    guests: input.guests,
    notes: input.notes ?? null,
    status: "Yeni",
    total_price: null,
    created_at: new Date().toISOString()
  };

  await writeReservations([reservation, ...reservations]);
  return reservation;
}

export async function updateDevReservationStatus(id: number, status: string) {
  const reservations = await readReservations();
  await writeReservations(reservations.map((reservation) => (reservation.id === id ? { ...reservation, status } : reservation)));
}

export async function deleteDevReservation(id: number) {
  const reservations = await readReservations();
  await writeReservations(reservations.filter((reservation) => reservation.id !== id));
}
