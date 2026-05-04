"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { clearAdminSession, setAdminSession } from "./auth";
import { query } from "./db";
import { deleteDevReservation, isDevDbBypassEnabled, updateDevReservationStatus } from "./dev-reservations";

function value(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function bool(formData: FormData, key: string) {
  return formData.get(key) === "on";
}

export async function loginAdmin(formData: FormData) {
  const username = value(formData, "username");
  const password = value(formData, "password");
  if (username === (process.env.ADMIN_USERNAME ?? "admin") && password === (process.env.ADMIN_PASSWORD ?? "admin123")) {
    await setAdminSession();
    redirect("/admin");
  }
  redirect("/admin/login?error=1");
}

export async function logoutAdmin() {
  await clearAdminSession();
  redirect("/admin/login");
}

export async function saveSiteSettings(formData: FormData) {
  await query(
    `insert into site_settings (id, name, slogan, short_description, about_title, about_body, address, phone, whatsapp, email, map_embed, hero_image)
     values (1, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
     on conflict (id) do update set
       name = excluded.name, slogan = excluded.slogan, short_description = excluded.short_description,
       about_title = excluded.about_title, about_body = excluded.about_body, address = excluded.address,
       phone = excluded.phone, whatsapp = excluded.whatsapp, email = excluded.email,
       map_embed = excluded.map_embed, hero_image = excluded.hero_image, updated_at = now()`,
    [
      value(formData, "name"),
      value(formData, "slogan"),
      value(formData, "short_description"),
      value(formData, "about_title"),
      value(formData, "about_body"),
      value(formData, "address"),
      value(formData, "phone"),
      value(formData, "whatsapp"),
      value(formData, "email"),
      value(formData, "map_embed"),
      value(formData, "hero_image")
    ]
  );
  revalidatePath("/", "layout");
}

export async function saveRoom(formData: FormData) {
  const id = value(formData, "id");
  const params = [
    value(formData, "slug"),
    value(formData, "title"),
    value(formData, "type"),
    value(formData, "description"),
    value(formData, "long_description"),
    Number(value(formData, "capacity") || 1),
    Number(value(formData, "size_m2") || 1),
    value(formData, "bed_type"),
    Number(value(formData, "price_per_night") || 0),
    bool(formData, "featured"),
    bool(formData, "active"),
    Number(value(formData, "sort_order") || 100),
    value(formData, "hero_image")
  ];

  if (id) {
    await query(
      `update rooms set slug=$1, title=$2, type=$3, description=$4, long_description=$5, capacity=$6,
       size_m2=$7, bed_type=$8, price_per_night=$9, featured=$10, active=$11, sort_order=$12,
       hero_image=$13, updated_at=now() where id=$14`,
      [...params, Number(id)]
    );
  } else {
    await query(
      `insert into rooms (slug, title, type, description, long_description, capacity, size_m2, bed_type,
       price_per_night, featured, active, sort_order, hero_image)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)`,
      params
    );
  }
  revalidatePath("/", "layout");
}

export async function deleteRoom(formData: FormData) {
  await query("delete from rooms where id = $1", [Number(value(formData, "id"))]);
  revalidatePath("/", "layout");
}

export async function addRoomImage(formData: FormData) {
  await query("insert into room_images (room_id, url, alt, sort_order) values ($1, $2, $3, $4)", [
    Number(value(formData, "room_id")),
    value(formData, "url"),
    value(formData, "alt"),
    Number(value(formData, "sort_order") || 100)
  ]);
  revalidatePath("/admin/odalar");
}

export async function deleteRoomImage(formData: FormData) {
  await query("delete from room_images where id = $1", [Number(value(formData, "id"))]);
  revalidatePath("/admin/odalar");
}

export async function saveAmenity(formData: FormData) {
  const id = value(formData, "id");
  const params = [value(formData, "title"), value(formData, "description"), value(formData, "icon"), bool(formData, "active"), Number(value(formData, "sort_order") || 100)];
  if (id) {
    await query("update amenities set title=$1, description=$2, icon=$3, active=$4, sort_order=$5 where id=$6", [...params, Number(id)]);
  } else {
    await query("insert into amenities (title, description, icon, active, sort_order) values ($1,$2,$3,$4,$5)", params);
  }
  revalidatePath("/", "layout");
}

export async function deleteAmenity(formData: FormData) {
  await query("delete from amenities where id=$1", [Number(value(formData, "id"))]);
  revalidatePath("/", "layout");
}

export async function saveGalleryImage(formData: FormData) {
  const id = value(formData, "id");
  const params = [value(formData, "title"), value(formData, "category"), value(formData, "url"), value(formData, "alt"), bool(formData, "featured"), bool(formData, "active"), Number(value(formData, "sort_order") || 100)];
  if (id) {
    await query("update gallery_images set title=$1, category=$2, url=$3, alt=$4, featured=$5, active=$6, sort_order=$7 where id=$8", [...params, Number(id)]);
  } else {
    await query("insert into gallery_images (title, category, url, alt, featured, active, sort_order) values ($1,$2,$3,$4,$5,$6,$7)", params);
  }
  revalidatePath("/", "layout");
}

export async function deleteGalleryImage(formData: FormData) {
  await query("delete from gallery_images where id=$1", [Number(value(formData, "id"))]);
  revalidatePath("/", "layout");
}

export async function saveFaq(formData: FormData) {
  const id = value(formData, "id");
  const params = [value(formData, "question"), value(formData, "answer"), bool(formData, "active"), Number(value(formData, "sort_order") || 100)];
  if (id) {
    await query("update faqs set question=$1, answer=$2, active=$3, sort_order=$4 where id=$5", [...params, Number(id)]);
  } else {
    await query("insert into faqs (question, answer, active, sort_order) values ($1,$2,$3,$4)", params);
  }
  revalidatePath("/", "layout");
}

export async function deleteFaq(formData: FormData) {
  await query("delete from faqs where id=$1", [Number(value(formData, "id"))]);
  revalidatePath("/", "layout");
}

export async function updateReservationStatus(formData: FormData) {
  if (isDevDbBypassEnabled) {
    await updateDevReservationStatus(Number(value(formData, "id")), value(formData, "status"));
    revalidatePath("/admin");
    revalidatePath("/admin/rezervasyonlar");
    return;
  }

  await query("update reservations set status=$1, updated_at=now() where id=$2", [value(formData, "status"), Number(value(formData, "id"))]);
  revalidatePath("/admin/rezervasyonlar");
}

export async function deleteReservation(formData: FormData) {
  if (isDevDbBypassEnabled) {
    await deleteDevReservation(Number(value(formData, "id")));
    revalidatePath("/admin");
    revalidatePath("/admin/rezervasyonlar");
    return;
  }

  await query("delete from reservations where id=$1", [Number(value(formData, "id"))]);
  revalidatePath("/admin/rezervasyonlar");
}

export async function updateMessageStatus(formData: FormData) {
  await query("update contact_messages set status=$1, updated_at=now() where id=$2", [value(formData, "status"), Number(value(formData, "id"))]);
  revalidatePath("/admin/mesajlar");
}

export async function deleteMessage(formData: FormData) {
  await query("delete from contact_messages where id=$1", [Number(value(formData, "id"))]);
  revalidatePath("/admin/mesajlar");
}
