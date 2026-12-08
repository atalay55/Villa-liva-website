import type { Locale, MediaId } from './villaMedia';

export const VILLA_COORDS = {
  lat: 36.34842,
  lng: 29.39217,
  display: '36.34842° N · 29.39217° E',
  mapsUrl: 'https://www.google.com/maps?q=36.34842,29.39217',
  embedUrl: 'https://maps.google.com/maps?q=36.34842,29.39217&z=13&output=embed',
} as const;

export interface ChapterMeta {
  id: string;
  theme: 'dark' | 'light';
  label: Record<Locale, string>;
}

export const CHAPTERS: ChapterMeta[] = [
  { id: 'hero', theme: 'light', label: { tr: 'Giriş', en: 'Arrival', de: 'Auftakt' } },
  { id: 'walkthrough', theme: 'light', label: { tr: 'Mekânlar', en: 'Spaces', de: 'Räume' } },
  { id: 'region', theme: 'dark', label: { tr: 'Plajlar & Konum', en: 'Location', de: 'Lage & Strände' } },
  { id: 'gallery', theme: 'light', label: { tr: 'Özellikler & Galeri', en: 'Gallery', de: 'Galerie' } },
  { id: 'reviews', theme: 'light', label: { tr: 'Yorumlar', en: 'Reviews', de: 'Bewertungen' } },
  { id: 'faq', theme: 'dark', label: { tr: 'Sorular', en: 'Questions', de: 'Fragen' } },
  { id: 'reservation', theme: 'dark', label: { tr: 'Rezervasyon', en: 'Reserve', de: 'Anfrage' } },
];

export interface WalkthroughStop {
  id: string;
  mediaId: MediaId;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  metric: Record<Locale, string>;
}

export const WALKTHROUGH_STOPS: WalkthroughStop[] = [
  {
    id: 'day-pool',
    mediaId: 'dayPrivatePool',
    title: {
      tr: 'Tam Korunaklı Güneşli Havuz',
      en: 'Sun-Drenched Private Pool',
      de: 'Blickgeschützter Sonnenpool',
    },
    description: {
      tr: 'Dışarıdan tamamen gizlenen perdeli terasa açılan mavi yüzme havuzu, şezlonglar ve dinlenme salıncağıyla gün boyu mutlak mahremiyet.',
      en: 'A sunlit private swimming pool enclosed by high privacy screening, cushioned loungers, and a woven swing chair.',
      de: 'Ein sonniger Privatpool hinter hohem Sichtschutz, ergänzt durch bequeme Sonnenliegen und einen Hängesessel für ungestörte Tage.',
    },
    metric: {
      tr: '%100 Korunaklı Havuz · Şelale & Teras',
      en: '100% Secluded Pool · Waterfall & Deck',
      de: '100 % Blickgeschützt · Wasserfall & Terrasse',
    },
  },
  {
    id: 'living-room',
    mediaId: 'livingRoomWide',
    title: {
      tr: 'Gün Batımı Alan Geniş Salon',
      en: 'Sunlit Open-Plan Lounge',
      de: 'Lichtdurchfluteter Wohnbereich',
    },
    description: {
      tr: 'Sıcak vizon ve krem tonlarında iki ayrı oturma grubu, tam donanımlı mutfak bölümü ve havuz terasına doğrudan açılan cam kapılar.',
      en: 'Warm taupe and cream sofas, timber wall accents, a fully equipped kitchen, and wide doors opening directly to the pool deck.',
      de: 'Zwei gemütliche Sofagruppen in warmen Naturtönen, eine voll ausgestattete Küche und große Glastüren direkt zur Poolterrasse.',
    },
    metric: {
      tr: 'Geniş Salon · Açık Mutfak · Klima & TV',
      en: 'Open Lounge · Full Kitchen · A/C & Smart TV',
      de: 'Offener Wohnraum · Einbauküche · Klima & TV',
    },
  },
  {
    id: 'jacuzzi-suite',
    mediaId: 'masterJacuzziSuite',
    title: {
      tr: 'Ahşap Kaplı Oda İçi Jakuzi',
      en: 'Indoor Timber Jacuzzi Suite',
      de: 'Suite mit Indoor-Whirlpool',
    },
    description: {
      tr: 'Ebeveyn yatak odasının içinde yer alan ahşap giydirmeli özel jakuzi, yılın her döneminde sıcak su ve balayı konforu sunar.',
      en: 'A private timber-clad jacuzzi tucked right inside the master bedroom, built for year-round relaxation and honeymoon stays.',
      de: 'Ein holzverkleideter Whirlpool direkt im Hauptschlafzimmer — ideal für entspannte Abende zu zweit zu jeder Jahreszeit.',
    },
    metric: {
      tr: 'Ebeveyn Odası · Oda İçi Özel Jakuzi',
      en: 'Master Bedroom · Private Indoor Jacuzzi',
      de: 'Hauptschlafzimmer · Privater Whirlpool',
    },
  },
  {
    id: 'twin-bedroom',
    mediaId: 'twinOliveBedroom',
    title: {
      tr: 'Zeytin Tonlu İkiz Yatak Odası',
      en: 'Olive Twin Bedroom',
      de: 'Zweibettzimmer in Oliv',
    },
    description: {
      tr: 'İki tek kişilik yatağı, doğal gün ışığı alan penceresi ve sakin zeytin yeşili dokusuyla çocuklar veya arkadaş grupları için ferah ikinci oda.',
      en: 'Two comfortable single beds with soft olive styling and daylight windows—ideal for families with children or friends.',
      de: 'Zwei komfortable Einzelbetten mit ruhigen Oliv-Akzenten und hellem Fenster — perfekt für Kinder oder mitreisende Freunde.',
    },
    metric: {
      tr: '2 Tek Kişilik Yatak · Klima & Gardırop',
      en: '2 Single Beds · A/C & Wardrobe',
      de: '2 Einzelbetten · Klimaanlage & Kleiderschrank',
    },
  },
  {
    id: 'night-pool-live',
    mediaId: 'nightPoolReel',
    title: {
      tr: 'Gece Işıltısında Havuz & Canlı Tur',
      en: 'Nighttime Pool & Live Walk',
      de: 'Nachtpool & Live-Rundgang',
    },
    description: {
      tr: 'Akşam çöktüğünde çatı hattını saran sıcak amber LED ışıkları ve su altı aydınlatmalı havuzla veranda bambaşka bir atmosfere bürünür.',
      en: 'As dusk settles, warm amber roofline LEDs and illuminated pool water transform the terrace into a tranquil evening sanctuary.',
      de: 'Bei Einbruch der Dämmerung tauchen warme LED-Lichtleisten und Unterwasserstrahler die Terrasse in eine ruhige Abendstimmung.',
    },
    metric: {
      tr: 'Canlı Gece Videosu · Amber LED & Barbekü',
      en: 'Live Night Video · Amber LED & BBQ',
      de: 'Live-Nachtvideo · Warmes LED & Grill',
    },
  },
];

export interface RegionDestination {
  name: Record<Locale, string>;
  time: Record<Locale, string>;
  note: Record<Locale, string>;
}

export const REGION_DESTINATIONS: RegionDestination[] = [
  {
    name: { tr: 'Patara Plajı', en: 'Patara Beach', de: 'Patara-Strand' },
    time: { tr: '25 dk', en: '25 min', de: '25 Min.' },
    note: {
      tr: '18 km altın kumul ve antik kent',
      en: '18 km golden dunes & Lycian ruins',
      de: '18 km langer Sandstrand & lykische Ruinen',
    },
  },
  {
    name: { tr: 'Kaputaş Plajı', en: 'Kaputaş Beach', de: 'Kaputaş-Bucht' },
    time: { tr: '25 dk', en: '25 min', de: '25 Min.' },
    note: {
      tr: 'Kanyon ağzında turkuaz koy',
      en: 'Iconic turquoise canyon cove',
      de: 'Berühmte türkisfarbene Schluchtbucht',
    },
  },
  {
    name: { tr: 'Saklıkent Kanyonu', en: 'Saklıkent Canyon', de: 'Saklıkent-Schlucht' },
    time: { tr: '25 dk', en: '25 min', de: '25 Min.' },
    note: {
      tr: 'Yaz sıcağında serin kanyon yürüyüşü',
      en: 'Cool alpine river canyon trail',
      de: 'Kühle Flusswanderung an heißen Sommertagen',
    },
  },
  {
    name: { tr: 'Karadere Plajı', en: 'Karadere Beach', de: 'Karadere-Strand' },
    time: { tr: '28 dk', en: '28 min', de: '28 Min.' },
    note: {
      tr: 'Sakin ve kalabalıktan uzak sahil',
      en: 'Quiet uncrowded shoreline',
      de: 'Ruhiger Küstenabschnitt abseits der Massen',
    },
  },
  {
    name: { tr: 'Kalkan & Kaş Merkez', en: 'Kalkan & Kaş', de: 'Kalkan & Kaş Zentrum' },
    time: { tr: '20–40 dk', en: '20–40 min', de: '20–40 Min.' },
    note: {
      tr: 'Marina, taş sokaklar ve restoranlar',
      en: 'Harbor dining & coastal town charm',
      de: 'Yachthafen, Altstadtgassen & Restaurants',
    },
  },
  {
    name: { tr: 'Fethiye', en: 'Fethiye', de: 'Fethiye' },
    time: { tr: '50 dk', en: '50 min', de: '50 Min.' },
    note: {
      tr: 'Koylar ve tekne turları',
      en: 'Bays & private boat charters',
      de: 'Buchten & private Bootstouren',
    },
  },
  {
    name: { tr: 'Dalaman Havalimanı (DLM)', en: 'Dalaman Airport (DLM)', de: 'Flughafen Dalaman (DLM)' },
    time: { tr: '1 sa 30 dk', en: '1h 30m', de: '1 Std. 30 Min.' },
    note: {
      tr: 'Konforlu karayolu ulaşımı',
      en: 'Direct coastal highway access',
      de: 'Bequeme Anreise über die Küstenstraße',
    },
  },
];

export interface VillaSpecRow {
  label: Record<Locale, string>;
  value: Record<Locale, string>;
}

export const VILLA_SPECS: VillaSpecRow[] = [
  {
    label: { tr: 'Konum', en: 'Location', de: 'Lage' },
    value: {
      tr: 'Antalya · Kalkan Bölgesi',
      en: 'Antalya · Kalkan Region',
      de: 'Antalya · Region Kalkan',
    },
  },
  {
    label: { tr: 'Yatak Odaları & Kapasite', en: 'Bedrooms & Capacity', de: 'Schlafzimmer & Kapazität' },
    value: {
      tr: '2 Yatak Odası · 4–5 Misafir',
      en: '2 Bedrooms · 4–5 Guests',
      de: '2 Schlafzimmer · 4–5 Gäste',
    },
  },
  {
    label: { tr: 'Özel Korunaklı Havuz', en: 'Private Secluded Pool', de: 'Blickgeschützter Privatpool' },
    value: {
      tr: '%100 Perdeli Mahremiyet · Şelale & Gece LED',
      en: '100% Screened Privacy · Waterfall & LED',
      de: '100 % Sichtschutz · Wasserfall & Nacht-LED',
    },
  },
  {
    label: { tr: 'Jakuzi Keyfi', en: 'Indoor Spa', de: 'Wellness im Haus' },
    value: {
      tr: 'Ebeveyn Odasında Ahşap Kaplı Özel Jakuzi',
      en: 'Private Timber-Clad Jacuzzi in Master Suite',
      de: 'Privater Indoor-Whirlpool in der Master-Suite',
    },
  },
  {
    label: { tr: 'Dış Mekân & Barbekü', en: 'Outdoor Living', de: 'Außenbereich & Grill' },
    value: {
      tr: 'Gölgelikli Yemek Terası · Taş Barbekü · Salıncak',
      en: 'Shaded Dining Terrace · Stone BBQ · Swing',
      de: 'Überdachte Ess-Terrasse · Steingrill · Schaukel',
    },
  },
  {
    label: { tr: 'Konfor & Otopark', en: 'Comfort & Parking', de: 'Komfort & Parkplatz' },
    value: {
      tr: 'Tüm Odalarda Klima · Ücretsiz Wi-Fi · Kapalı Otopark',
      en: 'Full A/C · Free Wi-Fi · Covered Private Parking',
      de: 'Klimaanlage in allen Räumen · WLAN · Überdachter Parkplatz',
    },
  },
];

export interface FaqItem {
  id: string;
  question: Record<Locale, string>;
  answer: Record<Locale, string>;
}

export const VILLA_FAQS: FaqItem[] = [
  {
    id: 'privacy',
    question: {
      tr: 'Havuz ve bahçe alanı dışarıdan tamamen korunaklı mı?',
      en: 'Are the swimming pool and terrace completely secluded from outside view?',
      de: 'Sind Pool und Terrasse von außen vollständig blickgeschützt?',
    },
    answer: {
      tr: 'Evet. Havuz çevresi yüksek perdeleme ve taş duvarlarla %100 korunaklı hale getirilmiştir; muhafazakâr aileler ve tam mahremiyet arayan balayı çiftleri için uygundur.',
      en: 'Yes. High perimeter privacy screening and stone walls shield the entire pool deck from outside view, ideal for privacy-focused families and honeymooners.',
      de: 'Ja. Hoher Sichtschutz und Natursteinmauern schirmen die gesamte Poolterrasse zu 100 % ab — ideal für Familien und Paare, die absolute Privatsphäre wünschen.',
    },
  },
  {
    id: 'discount',
    question: {
      tr: '5 gece ve üzeri konaklamalarda özel fiyat avantajı var mı?',
      en: 'Is there a multi-night discount for stays of 5 nights or longer?',
      de: 'Gibt es ab 5 Nächten einen Rabatt für längere Aufenthalte?',
    },
    answer: {
      tr: 'Evet. 5 gece ve üzeri rezervasyonlarda sezonluk konaklama tutarına otomatik %15 uzun konaklama indirimi uygulanır. Aşağıdaki hesaplayıcıdan tarihinize göre net tutarı görebilirsiniz.',
      en: 'Yes. Stays of 5 nights or more automatically receive a 15% long-stay reduction on the nightly villa rate, visible live in the reservation calculator below.',
      de: 'Ja. Ab 5 Nächten wird automatisch ein Langzeitrabatt von 15 % auf den saisonalen Übernachtungspreis im Preisrechner unten abgezogen.',
    },
  },
  {
    id: 'jacuzzi-family',
    question: {
      tr: 'Oda içi jakuzi ve çocuklu aileler için olanaklar nelerdir?',
      en: 'What amenities are provided for honeymooners and families with children?',
      de: 'Welche Ausstattung gibt es für Paare und Familien mit Kindern?',
    },
    answer: {
      tr: 'Ebeveyn yatak odasında ahşap kaplamalı özel jakuzi bulunur. İkinci odada iki tek kişilik yatak, çim bahçe alanında çocuk kaydırağı ve talep üzerine ücretsiz bebek yatağı / mama sandalyesi sağlanır.',
      en: 'The master suite features an indoor timber-clad jacuzzi. The second room has two single beds, the garden includes a children’s slide, and a baby cot or high chair is available free upon request.',
      de: 'Im Hauptschlafzimmer steht ein privater Indoor-Whirlpool. Das zweite Zimmer bietet zwei Einzelbetten, im Garten gibt es eine Kinderrutsche sowie auf Wunsch kostenlos Babybett und Hochstuhl.',
    },
  },
  {
    id: 'beaches-parking',
    question: {
      tr: 'Denize ve plajlara ulaşım nasıl, aracımız için park yeri var mı?',
      en: 'How far are the beaches and does the villa have private parking?',
      de: 'Wie weit sind die Strände entfernt und gibt es einen Privatparkplatz?',
    },
    answer: {
      tr: 'Patara Plajı, Kaputaş Plajı ve Saklıkent Kanyonu yaklaşık 25 dakika; Kalkan ve Kaş merkezleri 20–40 dakika mesafededir. Villa girişinde aracınız için gölgelikli kapalı özel otopark mevcuttur.',
      en: 'Patara Beach, Kaputaş Beach, and Saklıkent Canyon are ~25 minutes away, with Kalkan and Kaş 20–40 minutes by car. Covered private parking is right at the villa gate.',
      de: 'Patara-Strand, Kaputaş und die Saklıkent-Schlucht sind ca. 25 Minuten entfernt, Kalkan und Kaş 20–40 Minuten. Direkt an der Einfahrt steht ein überdachter Privatparkplatz bereit.',
    },
  },
  {
    id: 'booking-terms',
    question: {
      tr: 'Minimum konaklama süresi ve giriş-çıkış saatleri nasıldır?',
      en: 'What are the minimum stay requirement and check-in / check-out hours?',
      de: 'Wie lange ist der Mindestaufenthalt und wann sind Check-in & Check-out?',
    },
    answer: {
      tr: 'Minimum konaklama 3 gecedir. Giriş 15:00 sonrası, çıkış 10:30 öncesidir. Tarih talebinizi ilettikten sonra müsaitlik durumunu doğrulayıp hızlıca dönüş yapıyoruz.',
      en: 'Minimum stay is 3 nights. Check-in starts at 15:00 and check-out is by 10:30. Once you send your dates, we confirm live calendar availability promptly.',
      de: 'Der Mindestaufenthalt beträgt 3 Nächte. Check-in ist ab 15:00 Uhr, Check-out bis 10:30 Uhr. Nach Ihrer Anfrage prüfen wir die Verfügbarkeit umgehend.',
    },
  },
];

export const UI_COPY = {
  tr: {
    brandName: 'Villa Liva',
    locationTag: 'Antalya · Kalkan',
    reserveBtn: 'Rezervasyon',
    heroTitle: 'Kalkan’ın güneşinde, yalnızca size ait korunaklı bir sığınak.',
    heroSub: 'Oda içi jakuzisi, %100 korunaklı özel havuzu ve Kaputaş ile Patara’ya 25 dakika mesafesiyle aileler ve balayı çiftleri için aydınlık bir Akdeniz kaçamağı.',
    heroScrollCue: 'Mekânları Keşfet',
    heroSpecsLine: 'Antalya, Kalkan · 2 Yatak Odası · Özel Havuz & Jakuzi',
    heroDayLabel: 'Gündüz Havuz',
    heroNightLabel: 'Gece Videosu',
    heroReelCaption: 'Canlı Gece Turu · Havuz Başı',
    walkthroughTitle: 'Mekânlar Arası Tur',
    walkthroughLead: 'Her odayı ve terası kendi gerçek kadrajında inceleyin; ister kaydırın ister oklarla geçin.',
    regionTitle: 'Akdeniz’in En Özel Koylarına Dakikalar İçinde',
    regionLead: 'Doğa içinde korunaklı huzurdan ödün vermeden Patara, Kaputaş ve Kalkan’a kolayca ulaşın.',
    regionVideoTab: 'Bölge Videosu',
    regionMapTab: 'Canlı Harita',
    openInGoogleMaps: 'Google Haritalar’da Aç',
    soundOn: 'Sesi Aç',
    soundOff: 'Sesi Kapat',
    specsTitle: 'Villa Künyesi & Olanaklar',
    galleryTitle: 'Villadan Gerçek Kareler',
    galleryFilters: {
      all: 'Tümü',
      pool: 'Havuz & Gece',
      living: 'Yaşam Alanı',
      bedrooms: 'Yatak Odaları',
    },
    reviewsTitle: 'Misafirlerimiz Ne Diyor?',
    reviewsLead: 'Aileler ve balayı çiftlerinin konaklama sonrası paylaştığı deneyimler.',
    reviewsSampleNotice: 'Örnek taslak yorumlar · Gerçek Google/Airbnb yorumlarınızı src/data/villaReviews.ts dosyasına ekleyebilirsiniz.',
    reviewsViewMap: 'Harita & Profili Gör',
    reviewsPrev: 'Önceki yorum',
    reviewsNext: 'Sonraki yorum',
    reviewsCountSuffix: 'misafir değerlendirmesi',
    faqTitle: 'Sıkça Sorulan Sorular',
    bookingTitle: 'Konaklamanızı Planlayın',
    bookingSub: 'Giriş ve çıkış tarihlerinizi seçin; 5 gece ve üzeri %15 uzun konaklama indirimiyle tahmini tutarı anında görün.',
    demoNotice: 'Sezonluk gecelik ücretler döneme göre güncellenmektedir; kesin müsaitlik ve özel teklif için formu gönderin.',
    stickyPrefix: 'Gecelik',
    stickyDiscountHint: '5+ gece %15',
    stickyJump: 'Tarih & Fiyat',
    checkIn: 'Giriş Tarihi',
    checkOut: 'Çıkış Tarihi',
    guests: 'Misafir Sayısı',
    extrasTitle: 'Konaklama Tercihleri',
    extraLabels: {
      honeymoonDecor: 'Balayı Karşılama & Oda Süslemesi',
      babySet: 'Bebek Yatağı & Mama Sandalyesi',
      airportTransferNote: 'Dalaman Havalimanı Transfer Bilgisi',
    },
    freeLabel: 'Ücretsiz',
    quoteLabel: 'Teklif Al',
    flatFee: 'tek sefer',
    summaryTitle: 'Konaklama Özeti',
    nightsUnit: 'gece',
    baseStayLabel: 'Konaklama Bedeli',
    longStayDiscountLabel: '5+ Gece İndirimi (%15)',
    extrasCostLabel: 'Seçilen Ekstralar',
    totalEstimateLabel: 'Tahmini Toplam',
    guestInfoTitle: 'Rezervasyon Talebi',
    fullName: 'Ad Soyad',
    fullNamePlaceholder: 'Örn. Burhan Kaya',
    email: 'E-posta',
    emailPlaceholder: 'ornek@eposta.com',
    phone: 'Telefon / WhatsApp',
    phonePlaceholder: '+90 532 000 00 00',
    notes: 'Özel İstekler (isteğe bağlı)',
    notesPlaceholder: 'Balayı notu, varış saati veya çocuklu aile talebi...',
    submitBtn: 'Müsaitlik Talebi Gönder',
    whatsappBtn: 'WhatsApp ile Sor',
    successTitle: 'Talebiniz Alındı',
    successBody: 'Tarihlerinizin güncel takvim müsaitliğini kontrol edip en kısa sürede telefon veya WhatsApp üzerinden size dönüş yapacağız.',
    copySummary: 'Özeti Kopyala',
    copiedSummary: 'Kopyalandı',
    newRequest: 'Tarihleri Değiştir',
    footerTagline: 'Antalya Kalkan’da %100 korunaklı özel havuzlu, jakuzili ve aile dostu konaklama.',
    footerNote: 'Gerçek villa fotoğraf ve videoları kullanılmıştır; yeni profesyonel çekimler eklendiğinde tek medya dosyasından güncellenebilir.',
  },
  en: {
    brandName: 'Villa Liva',
    locationTag: 'Antalya · Kalkan',
    reserveBtn: 'Reserve',
    heroTitle: 'A sun-drenched private sanctuary in the hills of Kalkan.',
    heroSub: 'Featuring a 100% private screened pool, an indoor master-suite jacuzzi, and 25-minute access to Patara and Kaputaş beaches.',
    heroScrollCue: 'Explore the Villa',
    heroSpecsLine: 'Antalya, Kalkan · 2 Bedrooms · Private Pool & Jacuzzi',
    heroDayLabel: 'Daylight Pool',
    heroNightLabel: 'Night Video',
    heroReelCaption: 'Live Night Walk · Poolside',
    walkthroughTitle: 'Inside Villa Liva',
    walkthroughLead: 'Scroll or use the arrows to explore every room and terrace in its true frame.',
    regionTitle: 'Minutes From the Turquoise Coast’s Best Coves',
    regionLead: 'Enjoy total hillside privacy while staying effortlessly close to Patara, Kaputaş, and Kalkan harbor.',
    regionVideoTab: 'Region Video',
    regionMapTab: 'Live Map',
    openInGoogleMaps: 'Open in Google Maps',
    soundOn: 'Sound On',
    soundOff: 'Mute',
    specsTitle: 'Specifications & Amenities',
    galleryTitle: 'Real Spaces & Atmosphere',
    galleryFilters: {
      all: 'All',
      pool: 'Pool & Night',
      living: 'Living Lounge',
      bedrooms: 'Bedrooms',
    },
    reviewsTitle: 'Guest Impressions',
    reviewsLead: 'Verified reflections shared by families and honeymoon guests after their stay.',
    reviewsSampleNotice: 'Illustrative sample reviews · Swap in your real Google/Airbnb quotes in src/data/villaReviews.ts.',
    reviewsViewMap: 'View Map & Listing',
    reviewsPrev: 'Previous review',
    reviewsNext: 'Next review',
    reviewsCountSuffix: 'guest stays',
    faqTitle: 'Frequently Asked Questions',
    bookingTitle: 'Plan Your Stay',
    bookingSub: 'Choose your dates to view an instant seasonal estimate—stays of 5+ nights automatically unlock a 15% discount.',
    demoNotice: 'Seasonal nightly rates vary by month; submit your inquiry for live calendar confirmation.',
    stickyPrefix: 'From',
    stickyDiscountHint: '15% off 5+ nights',
    stickyJump: 'Dates & Rates',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    guests: 'Guests',
    extrasTitle: 'Stay Preferences',
    extraLabels: {
      honeymoonDecor: 'Honeymoon Welcome & Floral Setup',
      babySet: 'Baby Cot & High Chair',
      airportTransferNote: 'Dalaman Airport Transfer Info',
    },
    freeLabel: 'Complimentary',
    quoteLabel: 'On Request',
    flatFee: 'flat',
    summaryTitle: 'Stay Estimate',
    nightsUnit: 'nights',
    baseStayLabel: 'Nightly Stay',
    longStayDiscountLabel: '5+ Night Discount (15%)',
    extrasCostLabel: 'Selected Extras',
    totalEstimateLabel: 'Estimated Total',
    guestInfoTitle: 'Availability Request',
    fullName: 'Full Name',
    fullNamePlaceholder: 'e.g. Emre Kaya',
    email: 'Email',
    emailPlaceholder: 'name@domain.com',
    phone: 'Phone / WhatsApp',
    phonePlaceholder: '+90 532 000 00 00',
    notes: 'Special Requests (optional)',
    notesPlaceholder: 'Arrival time, honeymoon setup, or family needs...',
    submitBtn: 'Request Availability',
    whatsappBtn: 'Ask on WhatsApp',
    successTitle: 'Request Logged',
    successBody: 'We will verify live calendar availability for your selected dates and reach back via phone or WhatsApp shortly.',
    copySummary: 'Copy Summary',
    copiedSummary: 'Copied',
    newRequest: 'Change Dates',
    footerTagline: '100% secluded private pool and indoor jacuzzi villa living in Kalkan, Antalya.',
    footerNote: 'Powered by real Villa Liva media; upcoming professional shoots swap in via a single registry file.',
  },
  de: {
    brandName: 'Villa Liva',
    locationTag: 'Antalya · Kalkan',
    reserveBtn: 'Anfragen',
    heroTitle: 'Ihr sonniger, blickgeschützter Rückzugsort über Kalkan.',
    heroSub: '100 % privater Sichtschutz-Pool, eigener Indoor-Whirlpool und nur 25 Minuten zu den Traumstränden Patara und Kaputaş — ideal für Familien und Paare.',
    heroScrollCue: 'Räume entdecken',
    heroSpecsLine: 'Antalya, Kalkan · 2 Schlafzimmer · Privatpool & Whirlpool',
    heroDayLabel: 'Pool bei Tag',
    heroNightLabel: 'Nachtvideo',
    heroReelCaption: 'Live-Abendtour · Am Pool',
    walkthroughTitle: 'Rundgang durch die Villa',
    walkthroughLead: 'Scrollen Sie entspannt oder nutzen Sie die Pfeile, um jeden Raum im Originalformat zu betrachten.',
    regionTitle: 'In wenigen Minuten an den schönsten Buchten der Türkischen Riviera',
    regionLead: 'Genießen Sie ruhige Hanglage mit voller Privatsphäre — und erreichen Sie Patara, Kaputaş sowie Kalkan im Handumdrehen.',
    regionVideoTab: 'Regionsvideo',
    regionMapTab: 'Live-Karte',
    openInGoogleMaps: 'In Google Maps öffnen',
    soundOn: 'Ton an',
    soundOff: 'Ton aus',
    specsTitle: 'Ausstattung & Eckdaten',
    galleryTitle: 'Echte Einblicke aus der Villa',
    galleryFilters: {
      all: 'Alle',
      pool: 'Pool & Abend',
      living: 'Wohnbereich',
      bedrooms: 'Schlafzimmer',
    },
    reviewsTitle: 'Stimmen unserer Gäste',
    reviewsLead: 'Erfahrungen von Familien und Paaren nach ihrem Aufenthalt in der Villa Liva.',
    reviewsSampleNotice: 'Beispielbewertungen · Echte Google-/Airbnb-Bewertungen können direkt in src/data/villaReviews.ts gepflegt werden.',
    reviewsViewMap: 'Standort & Profil ansehen',
    reviewsPrev: 'Vorherige Bewertung',
    reviewsNext: 'Nächste Bewertung',
    reviewsCountSuffix: 'Gästebewertungen',
    faqTitle: 'Häufig gestellte Fragen',
    bookingTitle: 'Aufenthalt planen',
    bookingSub: 'Wählen Sie Ihre Reisedaten — ab 5 Nächten erhalten Sie automatisch 15 % Langzeitrabatt auf den Übernachtungspreis.',
    demoNotice: 'Die Nachtpreise richten sich nach der Saison; senden Sie uns Ihre Anfrage für ein verbindliches Angebot.',
    stickyPrefix: 'Ab',
    stickyDiscountHint: '15 % ab 5 Nächten',
    stickyJump: 'Daten & Preis',
    checkIn: 'Anreise',
    checkOut: 'Abreise',
    guests: 'Gäste',
    extrasTitle: 'Zusatzwünsche',
    extraLabels: {
      honeymoonDecor: 'Flitterwochen-Willkommen & Dekoration',
      babySet: 'Babybett & Hochstuhl',
      airportTransferNote: 'Flughafentransfer Dalaman (Info)',
    },
    freeLabel: 'Kostenlos',
    quoteLabel: 'Auf Anfrage',
    flatFee: 'pauschal',
    summaryTitle: 'Preisübersicht',
    nightsUnit: 'Nächte',
    baseStayLabel: 'Unterkunft',
    longStayDiscountLabel: 'Rabatt ab 5 Nächten (15 %)',
    extrasCostLabel: 'Gewählte Extras',
    totalEstimateLabel: 'Geschätzter Gesamtpreis',
    guestInfoTitle: 'Unverbindliche Buchungsanfrage',
    fullName: 'Vor- und Nachname',
    fullNamePlaceholder: 'z. B. Lukas Weber',
    email: 'E-Mail-Adresse',
    emailPlaceholder: 'name@beispiel.de',
    phone: 'Telefon / WhatsApp',
    phonePlaceholder: '+49 170 0000000',
    notes: 'Besondere Wünsche (optional)',
    notesPlaceholder: 'Ankunftszeit, Flitterwochen-Überraschung oder Familienwünsche...',
    submitBtn: 'Verfügbarkeit anfragen',
    whatsappBtn: 'Per WhatsApp fragen',
    successTitle: 'Anfrage vorgemerkt',
    successBody: 'Wir prüfen die aktuelle Verfügbarkeit für Ihren Wunschzeitraum und melden uns kurzfristig per Telefon oder WhatsApp.',
    copySummary: 'Zusammenfassung kopieren',
    copiedSummary: 'Kopiert',
    newRequest: 'Daten ändern',
    footerTagline: '100 % blickgeschützter Privatpool, Indoor-Whirlpool und ruhiges Familienflair in Kalkan.',
    footerNote: 'Präsentiert mit echten Fotos und Videos der Villa Liva; professionelle Aufnahmen lassen sich zentral austauschen.',
  },
} as const;
