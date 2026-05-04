export type SiteSettings = {
  id: number;
  name: string;
  slogan: string;
  short_description: string;
  about_title: string;
  about_body: string;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  map_embed: string;
  hero_image: string;
};

export type Room = {
  id: number;
  slug: string;
  title: string;
  type: string;
  description: string;
  long_description: string;
  capacity: number;
  size_m2: number;
  bed_type: string;
  price_per_night: string;
  featured: boolean;
  active: boolean;
  sort_order: number;
  hero_image: string;
};

export type RoomImage = {
  id: number;
  room_id: number;
  url: string;
  alt: string;
  sort_order: number;
};

export type Amenity = {
  id: number;
  title: string;
  description: string;
  icon: string;
  active: boolean;
  sort_order: number;
};

export type GalleryImage = {
  id: number;
  title: string;
  category: string;
  url: string;
  alt: string;
  featured: boolean;
  active: boolean;
  sort_order: number;
};

export type Faq = {
  id: number;
  question: string;
  answer: string;
  active: boolean;
  sort_order: number;
};

export type Reservation = {
  id: number;
  guest_name: string;
  email: string;
  phone: string;
  room_id: number | null;
  room_title?: string | null;
  check_in: string;
  check_out: string;
  guests: number;
  notes: string | null;
  status: string;
  total_price: string | null;
  created_at: string;
};

export type ContactMessage = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: string;
  created_at: string;
};
