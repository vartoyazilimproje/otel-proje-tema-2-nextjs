import type { Amenity, Faq, GalleryImage, Room, RoomImage, SiteSettings } from "./types";

export const defaultSettings: SiteSettings = {
  id: 1,
  name: "Koğ Suit Otel",
  slogan: "Koğ Suit Otel’de Konforlu Bir Konaklama",
  short_description:
    "Varto’nun sakin dokusu içinde, modern suit konforunu güvenilir ve özenli hizmetle birleştiren şehir oteli.",
  about_title: "Varto’daki Evinize Hoş Geldiniz",
  about_body:
    "Koğ Suit Otel, iş ve dinlenme amaçlı konaklamalarda temiz, düzenli ve sessiz bir deneyim sunmak için tasarlandı. Geniş odalar, hızlı iletişim, merkezi konum ve sade premium atmosfer bir arada.",
  address: "Gümgüm Mahallesi, İnönü Caddesi No: 42, Varto / Muş",
  phone: "+90 436 212 00 00",
  whatsapp: "+90 555 123 45 67",
  email: "info@kogsuitotel.com",
  map_embed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d753.6665369629334!2d41.45640631797917!3d39.17333531662082!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x407276ea58e5991f%3A0x6369889ed72cd5c4!2zS2_EnyBPdGVs!5e0!3m2!1str!2str!4v1777889436568!5m2!1str!2str",
  hero_image:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDM19pkjwyvZ3w3UcNbooOoHQyk5QYs3r_aIOwzWHDFjCAq520U8mfZKqVRxe1UuOgmKSpowKxyf1zJEylo4_eojDcZMGJ_wwgdEEoahDRO_bQdDWP_bttynTtf5g1DGk6f5xGrTZAZmBuuJ02fyMwN7_EhxrwwvfxORNY24BsZL-XiqBCQmNOhXR3lnf2bFybPohK9S5ohibEwV55rAuG9y_DbQHELtRIUmXsHOe_NRsd5TfGE6629OtZ0wes37Dm4AlBFGilLKogA"
};

export const defaultRooms: Room[] = [
  {
    id: 1,
    slug: "standart-oda",
    title: "Standart Oda",
    type: "Konforlu Konaklama",
    description: "Kısa konaklamalar için ferah, temiz ve işlevsel oda.",
    long_description:
      "Standart Oda, sade çizgileri ve sakin renk paletiyle tek veya çift kişilik konaklamalar için rahat bir alan sunar. Gün ışığı alan düzen, hızlı internet ve çalışma köşesiyle şehir içi konaklamalara uygundur.",
    capacity: 2,
    size_m2: 24,
    bed_type: "Queen yatak",
    price_per_night: "1800",
    featured: true,
    active: true,
    sort_order: 1,
    hero_image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAISXhQZP8q8grkKN-q66CAPjVg4zFhNdRuYbAwIBsWMbXOhUCRUPDg2EVf0elPZhFNjKLkF8dgjjwCrZRm3Xdn2bjmmzz_YCgh8wMHa-EycHV-sYy6vwazx5LD-tSFpJOVrmyagEOtNo_Dj04ucIHTD_Az4hoAEq6VayNY4AyDkP3-Nqjb7wziLXyoGgKGRdRbATnpRutbeUGQCIt2Tp3JI2ShGEnjAQknsfGDNKsimoSYJaZumxjwgJN2BvG9gZbxhqxIv0FrsQb-"
  },
  {
    id: 2,
    slug: "suit-oda",
    title: "Suit Oda",
    type: "Geniş Yaşam Alanı",
    description: "Ayrı oturma alanı ve sıcak dekorasyonla uzun konaklamalara uygun suit.",
    long_description:
      "Suit Oda, yatak ve oturma alanını dengeli biçimde ayıran geniş planıyla daha fazla hareket alanı isteyen misafirler için hazırlandı. Yumuşak aydınlatma, ahşap dokular ve sessiz atmosfer öne çıkar.",
    capacity: 3,
    size_m2: 36,
    bed_type: "King yatak ve oturma alanı",
    price_per_night: "2600",
    featured: true,
    active: true,
    sort_order: 2,
    hero_image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBWKXNCJQETxFWwzFaakWqHdfEU-IS8LYH9Aflw2RXt9ikmgAwyJYhtOAQqPHGu8NAMoYMLwKTSRYF_5Wfj2MjNfG8NKMfMWYtK7VRuaUG2XaqwLCjhLyekPLw2LUoqtn2H98ukMy2elssoXsCbNQDlN7mGJgQIv0keudOxvZi5FMkWQxxalzyBlB-4hukP0RK8pVds3J1_SIomixJDrv-D5tT3stFS5BhotUx9mdBUqyWjGsCO7mgl7QIp8gBeMW60OSTQx8WADG5Z"
  },
  {
    id: 3,
    slug: "aile-odasi",
    title: "Aile Odası",
    type: "Aile Konforu",
    description: "Birden fazla yatak düzeniyle aileler için dengeli ve ferah oda.",
    long_description:
      "Aile Odası, birlikte konaklayan misafirlerin rahat hareket edebilmesi için açık ve düzenli bir plan sunar. Temiz çizgiler, doğal ışık ve pratik depolama alanları aile konaklamasını kolaylaştırır.",
    capacity: 4,
    size_m2: 42,
    bed_type: "Çift kişilik yatak ve ek yatak",
    price_per_night: "3100",
    featured: true,
    active: true,
    sort_order: 3,
    hero_image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuChfCpntXbBZrJXJ8AzUKnAJD2cLP5TaTR_WU4KPoGqXR0W2PCiUwcxWi0WOHR83PoxlqvqnyWs0vAbEmHpETsNTRIMsBRQw0cSnBIwdp5_RhkqLFAQEP88AT71h0RW3tPrY6Vdt9no0JNwBhXLgNUzHBLwDvUJ61xwbdAt-QoXCBi-n4S4OqWwi5gen8dbQf5g7RKf6Z-ozJcJxKfsIR5HeU3_pXYlX_VqQtBQA2FBEv80rdYU3FzpoOXqckI9sPGd2VGPCZzMaDYI"
  },
  {
    id: 4,
    slug: "premium-suit-oda",
    title: "Premium Suit Oda",
    type: "Premium Suit",
    description: "Geniş metrekare, çalışma alanı ve premium detaylarla otelin en seçkin odası.",
    long_description:
      "Premium Suit Oda, konaklamayı daha sakin ve üst segment bir deneyime dönüştüren geniş yaşam alanı, doğal ışık, konforlu oturma köşesi ve premium banyo detaylarıyla tasarlandı.",
    capacity: 3,
    size_m2: 48,
    bed_type: "King yatak",
    price_per_night: "3500",
    featured: true,
    active: true,
    sort_order: 4,
    hero_image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCngHF-bhC3Yaa582MTsRgXc3q8QF26USngvsym0sdNfObtV0jrh-VLw4rkh6RH6lLrPmsbNhvPJLF1ny0Y81ImXW67uzj2Sbf6bPbSn2E_dQID9zD0HDDnwRCz-3vrlOYjgQ3eKktjnQ3BH9slr2SNv6KNK2wxFVbcQ_iq7YHJRQ5esoZOlouqssMugQJbi7RMwYk0BRZYzmNJErZnrPeAjptJ8Cvx_-OnUXTsHC9xQ1tXDQXoTi20nsaa8qypDP0D5Q0yFxyjbssh"
  }
];

export const defaultAmenities: Amenity[] = [
  { id: 1, title: "Merkezi Konum", description: "Varto içindeki ulaşımı kolay konumuyla iş ve aile ziyaretlerine pratik başlangıç.", icon: "MapPin", active: true, sort_order: 1 },
  { id: 2, title: "WhatsApp İletişim", description: "Rezervasyon ve konaklama süreci boyunca hızlı, doğrudan ve Türkçe destek.", icon: "MessageCircle", active: true, sort_order: 2 },
  { id: 3, title: "Yüksek Hızlı İnternet", description: "Çalışma, toplantı ve günlük kullanım için güçlü kablosuz bağlantı.", icon: "Wifi", active: true, sort_order: 3 },
  { id: 4, title: "Güvenli Otopark", description: "Araçlı gelen misafirler için erişimi kolay ve güvenli park alanı.", icon: "Car", active: true, sort_order: 4 }
];

export const defaultGallery: GalleryImage[] = [
  { id: 1, title: "Otel Dış Cephe", category: "Otel", url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBHvAQS67AytoDwDJCxZ_87QcEHkZpeJazSNJ9pJct4E5tOZv2ApiYqRvGjO8arXhOYYMgsMzgqpF4cG2Bdgi9cmCLcZ6YL37LD9ibCzTi3Pixls9mB8XV0m_cP-5pGrCWQdtB8dHg2qDMw58yd2oDR6PWZSzyLnhwQ-h3aNnHaxiKZju1btLE-NfDYCUCRcg4kjNroVOKlmoY4DlqJdS_fXRoIU6foRAT5aoH5zvgr6loJrWDFSJhNshqVkRh5qExg1kLT9UkkdgGG", alt: "Modern otel dış cephe görünümü", featured: true, active: true, sort_order: 1 },
  { id: 2, title: "Suit Yaşam Alanı", category: "Odalar", url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCx3BHA18ZmNMVUsnZxCg5UWNy31WiaCxExqdE4TVHkeQaI35TYm1w7GBAlBI9maD1dFrzk-TdeU_OR4PH-SXhA0lNnLDrzaGGmakraJrhGr9oSepVl4I0v5LxHyFbPKjvoYUodK2A7xrGlJbycz7ojjBiYwTYmXcvuDKUMSj29U2LHLryWWl1wkzVhiY2RPlXaOre3jlNsrOQue2OAtIUDeIBy_00_y116DRP-YhCjPTDO-3IsTXCbYdou0j9b56bUPwLt9Q3AI2L5", alt: "Premium suit yaşam alanı", featured: true, active: true, sort_order: 2 },
  { id: 3, title: "Yatak Detayı", category: "Odalar", url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDP8WDQAhk1TxBEbhUN0MdKI4J8jSMlzdb13XSysDqTIZ-9MYLDQ3DhQ189IFs6_NPFRhI8oxOPVMmvdtdZZ_dT-1yBAtOc5pLeh-iZrpBGhhGXBcy74eT6IcCV5viZlWMGrui4CRy0dY1SapQBBXUM2jIlRWP1T-MnYg0Y6Ujij5PBvQDmwi7e7lhcI0qZh8QJMAFsVCJflNzsmG_6TaNi-A_RkzgCfAcHgsv7z9L5yfB7Nw5o2VjvMhcI60HVINACJaMLy2U3aR6u", alt: "Temiz beyaz yatak tekstili", featured: false, active: true, sort_order: 3 },
  { id: 4, title: "Lobi", category: "Otel", url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDWeIbGerdug8XDN_KWH4AH_BcgQtucissIgvULjqoX9JEBQbccYsv0MjP3pAGF4QyeTsSq4Y0Y2nfZxOAuFsk3jkfz0WFstM6bpyweOsq4CiUt5bXvBVzUn_ou4fNpIlr3oqQm-QoI8Jezyact_TugYmbu4UqEaimkl_oESQrwZoLos5SCCe7qsmh5MUztRWv0p7vScD6q6dvQ9c7diTr2TpukU7OHQHovx6pNdNr77XeRmac8woeo1DKrEGOarDdRCDr3LsAk98UA", alt: "Sade ve ferah otel lobisi", featured: false, active: true, sort_order: 4 },
  { id: 5, title: "Banyo", category: "Odalar", url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBO_cPDFh_rMhEPhn-r4rJe2E6Dayv0XYMfmlXumuRXdueELth_JVZMga7hapz9G-k5N_oqsOglF-XaHfyuf7W99GOaVeY-PG1okKbGtdHoklz5MsBHw2HCuPCb2KczTa9FTBoEvYF3LJlR0SMuJwsGhtNC6a4kl9V4krps_0dT_6X6XBgeHYn5Mei_f7YHt20hkXrpFRe8eZYpFfckOaSQJTEpCixlnmMWS3mDwXkIzIuvtDNh8ZCBpW2dM1It1-tPbczPj8B73kU_", alt: "Modern premium banyo", featured: false, active: true, sort_order: 5 },
  { id: 6, title: "Kahvaltı Alanı", category: "Yeme İçme", url: "https://lh3.googleusercontent.com/aida-public/AB6AXuD5slZoqYmhnTCL9rGaW-rZ_kCbJJGNTKWndm99HPNe4s9vgalmUo-tPc0iEDkiMxVsds-xlcDxMgyX9Ca-NpMnBqJQ5NdhSmz23WkP9y_crR0_4SN1IwbqMPRf6M3OeIwrPxpntLffP4YBSF_V6kWUz32fVjsG6OdcbLRDcCxkOoyVl5PIsaFJLDvGwcyWP7of1SdU4hxLCQM25m-2aVJhXAjo9c4LkTBkKg0bgKT8D35lxQXbF9JX90UNDzpYuKupDmamackO4Hwg", alt: "Sakin kahvaltı alanı", featured: false, active: true, sort_order: 6 }
];

export const defaultFaqs: Faq[] = [
  { id: 1, question: "Giriş ve çıkış saatleri nedir?", answer: "Giriş saati 14:00, çıkış saati 12:00’dir. Müsaitlik durumuna göre erken giriş veya geç çıkış için resepsiyonla iletişime geçebilirsiniz.", active: true, sort_order: 1 },
  { id: 2, question: "Rezervasyon nasıl onaylanır?", answer: "Web sitesinden ön rezervasyon oluşturduktan sonra ekibimiz WhatsApp veya telefon ile sizinle iletişime geçerek detayları netleştirir.", active: true, sort_order: 2 },
  { id: 3, question: "Otopark mevcut mu?", answer: "Evet, araçlı misafirlerimiz için güvenli otopark alanı bulunmaktadır.", active: true, sort_order: 3 },
  { id: 4, question: "Evcil hayvan kabul ediliyor mu?", answer: "Evcil hayvan politikası dönemsel olarak değişebilir. Rezervasyon öncesinde otel ile iletişime geçmenizi öneririz.", active: true, sort_order: 4 }
];

export const defaultRoomImages: RoomImage[] = [
  { id: 1, room_id: 4, url: defaultRooms[3].hero_image, alt: "Premium suit oda genel görünüm", sort_order: 1 },
  { id: 2, room_id: 4, url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBO_cPDFh_rMhEPhn-r4rJe2E6Dayv0XYMfmlXumuRXdueELth_JVZMga7hapz9G-k5N_oqsOglF-XaHfyuf7W99GOaVeY-PG1okKbGtdHoklz5MsBHw2HCuPCb2KczTa9FTBoEvYF3LJlR0SMuJwsGhtNC6a4kl9V4krps_0dT_6X6XBgeHYn5Mei_f7YHt20hkXrpFRe8eZYpFfckOaSQJTEpCixlnmMWS3mDwXkIzIuvtDNh8ZCBpW2dM1It1-tPbczPj8B73kU_", alt: "Premium suit banyo", sort_order: 2 },
  { id: 3, room_id: 4, url: "https://lh3.googleusercontent.com/aida-public/AB6AXuD1-vX7bvNswIOeTctyodIw7LjGj8GJ9LXHtvbPmWCxwmqEN-yUFuYNui2nCrYRqN165XNKu3AIuPNQLpJDjCHLbg5QXpEDuG7mXJQEaWIzVHoWAQVTpHxp-a-BLIZrv8-g3r02tPgVZDC8AUL7_kf_UwdzmzMZJvaP3Z-7VA-mPhU3S_3Z1r7baNSq9TcvWG9uziUOybbP-3zhiKvqZc9aKycqv9vZlb49hYGqIDN27WAyyoyqZ2k89o3BOHgNtGGobiS8GjzOYwvU", alt: "Premium suit oturma köşesi", sort_order: 3 }
];
