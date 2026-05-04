create table if not exists site_settings (
  id integer primary key default 1 check (id = 1),
  name text not null,
  slogan text not null,
  short_description text not null,
  about_title text not null,
  about_body text not null,
  address text not null,
  phone text not null,
  whatsapp text not null,
  email text not null,
  map_embed text not null,
  hero_image text not null,
  updated_at timestamptz not null default now()
);

create table if not exists rooms (
  id serial primary key,
  slug text not null unique,
  title text not null,
  type text not null,
  description text not null,
  long_description text not null,
  capacity integer not null default 2,
  size_m2 integer not null default 24,
  bed_type text not null,
  price_per_night numeric(10, 2) not null default 0,
  featured boolean not null default false,
  active boolean not null default true,
  sort_order integer not null default 100,
  hero_image text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists room_images (
  id serial primary key,
  room_id integer not null references rooms(id) on delete cascade,
  url text not null,
  alt text not null,
  sort_order integer not null default 100
);

create table if not exists amenities (
  id serial primary key,
  title text not null,
  description text not null,
  icon text not null default 'Sparkles',
  active boolean not null default true,
  sort_order integer not null default 100
);

create table if not exists gallery_images (
  id serial primary key,
  title text not null,
  category text not null,
  url text not null,
  alt text not null,
  featured boolean not null default false,
  active boolean not null default true,
  sort_order integer not null default 100
);

create table if not exists faqs (
  id serial primary key,
  question text not null,
  answer text not null,
  active boolean not null default true,
  sort_order integer not null default 100
);

create table if not exists reservations (
  id serial primary key,
  guest_name text not null,
  email text not null,
  phone text not null,
  room_id integer references rooms(id) on delete set null,
  check_in date not null,
  check_out date not null,
  guests integer not null default 1,
  notes text,
  status text not null default 'Yeni',
  total_price numeric(10, 2),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists contact_messages (
  id serial primary key,
  name text not null,
  email text not null,
  phone text,
  subject text not null,
  message text not null,
  status text not null default 'Yeni',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_rooms_active_sort on rooms(active, sort_order);
create index if not exists idx_gallery_active_sort on gallery_images(active, sort_order);
create index if not exists idx_faqs_active_sort on faqs(active, sort_order);
create index if not exists idx_reservations_status_created on reservations(status, created_at desc);
