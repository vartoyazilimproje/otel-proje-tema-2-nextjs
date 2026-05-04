import "server-only";

import { maybeQuery, query } from "./db";
import { getDevReservation, getDevReservations, isDevDbBypassEnabled } from "./dev-reservations";
import {
  defaultAmenities,
  defaultFaqs,
  defaultGallery,
  defaultRoomImages,
  defaultRooms,
  defaultSettings
} from "./static-data";
import type { Amenity, ContactMessage, Faq, GalleryImage, Reservation, Room, RoomImage, SiteSettings } from "./types";

export async function getSiteSettings() {
  const rows = await maybeQuery<SiteSettings>("select * from site_settings where id = 1", [], [defaultSettings]);
  return rows[0] ?? defaultSettings;
}

export async function getRooms({ includeInactive = false } = {}) {
  const rows = await maybeQuery<Room>(
    `select * from rooms ${includeInactive ? "" : "where active = true"} order by sort_order asc, id asc`,
    [],
    includeInactive ? defaultRooms : defaultRooms.filter((room) => room.active)
  );
  return rows;
}

export async function getFeaturedRooms() {
  const rows = await maybeQuery<Room>(
    "select * from rooms where active = true and featured = true order by sort_order asc, id asc limit 4",
    [],
    defaultRooms.filter((room) => room.featured)
  );
  return rows;
}

export async function getRoomBySlug(slug: string) {
  const rows = await maybeQuery<Room>("select * from rooms where slug = $1 and active = true limit 1", [slug], []);
  return rows[0] ?? defaultRooms.find((room) => room.slug === slug) ?? null;
}

export async function getRoomImages(roomId: number) {
  const rows = await maybeQuery<RoomImage>(
    "select * from room_images where room_id = $1 order by sort_order asc, id asc",
    [roomId],
    defaultRoomImages.filter((image) => image.room_id === roomId)
  );
  return rows;
}

export async function getAmenities({ includeInactive = false } = {}) {
  return maybeQuery<Amenity>(
    `select * from amenities ${includeInactive ? "" : "where active = true"} order by sort_order asc, id asc`,
    [],
    includeInactive ? defaultAmenities : defaultAmenities.filter((item) => item.active)
  );
}

export async function getGallery({ includeInactive = false } = {}) {
  return maybeQuery<GalleryImage>(
    `select * from gallery_images ${includeInactive ? "" : "where active = true"} order by sort_order asc, id asc`,
    [],
    defaultGallery
  );
}

export async function getFaqs({ includeInactive = false } = {}) {
  return maybeQuery<Faq>(
    `select * from faqs ${includeInactive ? "" : "where active = true"} order by sort_order asc, id asc`,
    [],
    includeInactive ? defaultFaqs : defaultFaqs.filter((item) => item.active)
  );
}

export async function getReservations() {
  if (isDevDbBypassEnabled) {
    return getDevReservations();
  }

  return maybeQuery<Reservation>(
    `select reservations.*, rooms.title as room_title
     from reservations
     left join rooms on rooms.id = reservations.room_id
     order by reservations.created_at desc`,
    [],
    []
  );
}

export async function getReservation(id: number) {
  if (isDevDbBypassEnabled) {
    return getDevReservation(id);
  }

  const rows = await maybeQuery<Reservation>(
    `select reservations.*, rooms.title as room_title
     from reservations
     left join rooms on rooms.id = reservations.room_id
     where reservations.id = $1`,
    [id],
    []
  );
  return rows[0] ?? null;
}

export async function getMessages() {
  return maybeQuery<ContactMessage>("select * from contact_messages order by created_at desc", [], []);
}

export async function getAdminStats() {
  if (isDevDbBypassEnabled) {
    const reservations = await getDevReservations();
    return { rooms: defaultRooms.length, reservations: reservations.length, messages: 0, faqs: defaultFaqs.length };
  }

  try {
    const [rooms, reservations, messages, faqs] = await Promise.all([
      query<{ count: string }>("select count(*) from rooms"),
      query<{ count: string }>("select count(*) from reservations"),
      query<{ count: string }>("select count(*) from contact_messages"),
      query<{ count: string }>("select count(*) from faqs")
    ]);
    return {
      rooms: Number(rooms.rows[0]?.count ?? 0),
      reservations: Number(reservations.rows[0]?.count ?? 0),
      messages: Number(messages.rows[0]?.count ?? 0),
      faqs: Number(faqs.rows[0]?.count ?? 0)
    };
  } catch {
    return { rooms: defaultRooms.length, reservations: 0, messages: 0, faqs: defaultFaqs.length };
  }
}
