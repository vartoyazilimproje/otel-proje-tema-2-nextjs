insert into site_settings (
  id, name, slogan, short_description, about_title, about_body, address, phone, whatsapp, email, map_embed, hero_image
) values (
  1,
  'Koğ Suit Otel',
  'Koğ Suit Otel’de Konforlu Bir Konaklama',
  'Varto’nun sakin dokusu içinde, modern suit konforunu güvenilir ve özenli hizmetle birleştiren şehir oteli.',
  'Varto’daki Evinize Hoş Geldiniz',
  'Koğ Suit Otel, iş ve dinlenme amaçlı konaklamalarda temiz, düzenli ve sessiz bir deneyim sunmak için tasarlandı. Geniş odalar, hızlı iletişim, merkezi konum ve sade premium atmosfer bir arada.',
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d753.6665369629334!2d41.45640631797917!3d39.17333531662082!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x407276ea58e5991f%3A0x6369889ed72cd5c4!2zS2_EnyBPdGVs!5e0!3m2!1str!2str!4v1777889436568!5m2!1str!2str',
  '+90 436 212 00 00',
  '+90 555 123 45 67',
  'info@kogsuitotel.com',
  'Gümgüm Mahallesi, İnönü Caddesi No: 42, Varto / Muş',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDM19pkjwyvZ3w3UcNbooOoHQyk5QYs3r_aIOwzWHDFjCAq520U8mfZKqVRxe1UuOgmKSpowKxyf1zJEylo4_eojDcZMGJ_wwgdEEoahDRO_bQdDWP_bttynTtf5g1DGk6f5xGrTZAZmBuuJ02fyMwN7_EhxrwwvfxORNY24BsZL-XiqBCQmNOhXR3lnf2bFybPohK9S5ohibEwV55rAuG9y_DbQHELtRIUmXsHOe_NRsd5TfGE6629OtZ0wes37Dm4AlBFGilLKogA'
) on conflict (id) do update set
  name = excluded.name,
  slogan = excluded.slogan,
  short_description = excluded.short_description,
  about_title = excluded.about_title,
  about_body = excluded.about_body,
  address = excluded.address,
  phone = excluded.phone,
  whatsapp = excluded.whatsapp,
  email = excluded.email,
  map_embed = excluded.map_embed,
  hero_image = excluded.hero_image,
  updated_at = now();

insert into rooms (slug, title, type, description, long_description, capacity, size_m2, bed_type, price_per_night, featured, active, sort_order, hero_image) values
('standart-oda', 'Standart Oda', 'Konforlu Konaklama', 'Kısa konaklamalar için ferah, temiz ve işlevsel oda.', 'Standart Oda, sade çizgileri ve sakin renk paletiyle tek veya çift kişilik konaklamalar için rahat bir alan sunar. Gün ışığı alan düzen, hızlı internet ve çalışma köşesiyle şehir içi konaklamalara uygundur.', 2, 24, 'Queen yatak', 1800, true, true, 1, 'https://lh3.googleusercontent.com/aida-public/AB6AXuAISXhQZP8q8grkKN-q66CAPjVg4zFhNdRuYbAwIBsWMbXOhUCRUPDg2EVf0elPZhFNjKLkF8dgjjwCrZRm3Xdn2bjmmzz_YCgh8wMHa-EycHV-sYy6vwazx5LD-tSFpJOVrmyagEOtNo_Dj04ucIHTD_Az4hoAEq6VayNY4AyDkP3-Nqjb7wziLXyoGgKGRdRbATnpRutbeUGQCIt2Tp3JI2ShGEnjAQknsfGDNKsimoSYJaZumxjwgJN2BvG9gZbxhqxIv0FrsQb-'),
('suit-oda', 'Suit Oda', 'Geniş Yaşam Alanı', 'Ayrı oturma alanı ve sıcak dekorasyonla uzun konaklamalara uygun suit.', 'Suit Oda, yatak ve oturma alanını dengeli biçimde ayıran geniş planıyla daha fazla hareket alanı isteyen misafirler için hazırlandı. Yumuşak aydınlatma, ahşap dokular ve sessiz atmosfer öne çıkar.', 3, 36, 'King yatak ve oturma alanı', 2600, true, true, 2, 'https://lh3.googleusercontent.com/aida-public/AB6AXuBWKXNCJQETxFWwzFaakWqHdfEU-IS8LYH9Aflw2RXt9ikmgAwyJYhtOAQqPHGu8NAMoYMLwKTSRYF_5Wfj2MjNfG8NKMfMWYtK7VRuaUG2XaqwLCjhLyekPLw2LUoqtn2H98ukMy2elssoXsCbNQDlN7mGJgQIv0keudOxvZi5FMkWQxxalzyBlB-4hukP0RK8pVds3J1_SIomixJDrv-D5tT3stFS5BhotUx9mdBUqyWjGsCO7mgl7QIp8gBeMW60OSTQx8WADG5Z'),
('aile-odasi', 'Aile Odası', 'Aile Konforu', 'Birden fazla yatak düzeniyle aileler için dengeli ve ferah oda.', 'Aile Odası, birlikte konaklayan misafirlerin rahat hareket edebilmesi için açık ve düzenli bir plan sunar. Temiz çizgiler, doğal ışık ve pratik depolama alanları aile konaklamasını kolaylaştırır.', 4, 42, 'Çift kişilik yatak ve ek yatak', 3100, true, true, 3, 'https://lh3.googleusercontent.com/aida-public/AB6AXuChfCpntXbBZrJXJ8AzUKnAJD2cLP5TaTR_WU4KPoGqXR0W2PCiUwcxWi0WOHR83PoxlqvqnyWs0vAbEmHpETsNTRIMsBRQw0cSnBIwdp5_RhkqLFAQEP88AT71h0RW3tPrY6Vdt9no0JNwBhXLgNUzHBLwDvUJ61xwbdAt-QoXCBi-n4S4OqWwi5gen8dbQf5g7RKf6Z-ozJcJxKfsIR5HeU3_pXYlX_VqQtBQA2FBEv80rdYU3FzpoOXqckI9sPGd2VGPCZzMaDYI'),
('premium-suit-oda', 'Premium Suit Oda', 'Premium Suit', 'Geniş metrekare, çalışma alanı ve premium detaylarla otelin en seçkin odası.', 'Premium Suit Oda, konaklamayı daha sakin ve üst segment bir deneyime dönüştüren geniş yaşam alanı, doğal ışık, konforlu oturma köşesi ve premium banyo detaylarıyla tasarlandı.', 3, 48, 'King yatak', 3500, true, true, 4, 'https://lh3.googleusercontent.com/aida-public/AB6AXuCngHF-bhC3Yaa582MTsRgXc3q8QF26USngvsym0sdNfObtV0jrh-VLw4rkh6RH6lLrPmsbNhvPJLF1ny0Y81ImXW67uzj2Sbf6bPbSn2E_dQID9zD0HDDnwRCz-3vrlOYjgQ3eKktjnQ3BH9slr2SNv6KNK2wxFVbcQ_iq7YHJRQ5esoZOlouqssMugQJbi7RMwYk0BRZYzmNJErZnrPeAjptJ8Cvx_-OnUXTsHC9xQ1tXDQXoTi20nsaa8qypDP0D5Q0yFxyjbssh')
on conflict (slug) do update set
  title = excluded.title, type = excluded.type, description = excluded.description,
  long_description = excluded.long_description, capacity = excluded.capacity, size_m2 = excluded.size_m2,
  bed_type = excluded.bed_type, price_per_night = excluded.price_per_night, featured = excluded.featured,
  active = excluded.active, sort_order = excluded.sort_order, hero_image = excluded.hero_image, updated_at = now();

insert into amenities (title, description, icon, active, sort_order) values
('Merkezi Konum', 'Varto içindeki ulaşımı kolay konumuyla iş ve aile ziyaretlerine pratik başlangıç.', 'MapPin', true, 1),
('WhatsApp İletişim', 'Rezervasyon ve konaklama süreci boyunca hızlı, doğrudan ve Türkçe destek.', 'MessageCircle', true, 2),
('Yüksek Hızlı İnternet', 'Çalışma, toplantı ve günlük kullanım için güçlü kablosuz bağlantı.', 'Wifi', true, 3),
('Güvenli Otopark', 'Araçlı gelen misafirler için erişimi kolay ve güvenli park alanı.', 'Car', true, 4)
on conflict do nothing;

insert into faqs (question, answer, active, sort_order) values
('Giriş ve çıkış saatleri nedir?', 'Giriş saati 14:00, çıkış saati 12:00’dir. Müsaitlik durumuna göre erken giriş veya geç çıkış için resepsiyonla iletişime geçebilirsiniz.', true, 1),
('Rezervasyon nasıl onaylanır?', 'Web sitesinden ön rezervasyon oluşturduktan sonra ekibimiz WhatsApp veya telefon ile sizinle iletişime geçerek detayları netleştirir.', true, 2),
('Otopark mevcut mu?', 'Evet, araçlı misafirlerimiz için güvenli otopark alanı bulunmaktadır.', true, 3),
('Evcil hayvan kabul ediliyor mu?', 'Evcil hayvan politikası dönemsel olarak değişebilir. Rezervasyon öncesinde otel ile iletişime geçmenizi öneririz.', true, 4)
on conflict do nothing;

insert into gallery_images (title, category, url, alt, featured, active, sort_order) values
('Otel Dış Cephe', 'Otel', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHvAQS67AytoDwDJCxZ_87QcEHkZpeJazSNJ9pJct4E5tOZv2ApiYqRvGjO8arXhOYYMgsMzgqpF4cG2Bdgi9cmCLcZ6YL37LD9ibCzTi3Pixls9mB8XV0m_cP-5pGrCWQdtB8dHg2qDMw58yd2oDR6PWZSzyLnhwQ-h3aNnHaxiKZju1btLE-NfDYCUCRcg4kjNroVOKlmoY4DlqJdS_fXRoIU6foRAT5aoH5zvgr6loJrWDFSJhNshqVkRh5qExg1kLT9UkkdgGG', 'Modern otel dış cephe görünümü', true, true, 1),
('Suit Yaşam Alanı', 'Odalar', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCx3BHA18ZmNMVUsnZxCg5UWNy31WiaCxExqdE4TVHkeQaI35TYm1w7GBAlBI9maD1dFrzk-TdeU_OR4PH-SXhA0lNnLDrzaGGmakraJrhGr9oSepVl4I0v5LxHyFbPKjvoYUodK2A7xrGlJbycz7ojjBiYwTYmXcvuDKUMSj29U2LHLryWWl1wkzVhiY2RPlXaOre3jlNsrOQue2OAtIUDeIBy_00_y116DRP-YhCjPTDO-3IsTXCbYdou0j9b56bUPwLt9Q3AI2L5', 'Premium suit yaşam alanı', true, true, 2),
('Banyo', 'Odalar', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBO_cPDFh_rMhEPhn-r4rJe2E6Dayv0XYMfmlXumuRXdueELth_JVZMga7hapz9G-k5N_oqsOglF-XaHfyuf7W99GOaVeY-PG1okKbGtdHoklz5MsBHw2HCuPCb2KczTa9FTBoEvYF3LJlR0SMuJwsGhtNC6a4kl9V4krps_0dT_6X6XBgeHYn5Mei_f7YHt20hkXrpFRe8eZYpFfckOaSQJTEpCixlnmMWS3mDwXkIzIuvtDNh8ZCBpW2dM1It1-tPbczPj8B73kU_', 'Modern premium banyo', false, true, 3)
on conflict do nothing;

insert into room_images (room_id, url, alt, sort_order)
select rooms.id, rooms.hero_image, rooms.title || ' genel görünüm', 1 from rooms
where not exists (select 1 from room_images where room_images.room_id = rooms.id);
