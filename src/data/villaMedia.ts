export type Locale = 'tr' | 'en' | 'de';

export type MediaCategory = 'pool' | 'living' | 'bedrooms';

export type MediaAspect = 'landscape' | 'square' | 'portrait';

export type MediaId =
  | 'nightPoolHero'
  | 'nightPoolReel'
  | 'regionBeaches'
  | 'nightPergolaDining'
  | 'dayPrivatePool'
  | 'livingRoomWide'
  | 'livingRoomAngle'
  | 'masterJacuzziSuite'
  | 'twinOliveBedroom'
  | 'waterfallPoolDay';

export interface MediaAsset {
  id: MediaId;
  type: 'image' | 'video';
  src: string;
  poster?: string;
  aspect: MediaAspect;
  focalPoint: string;
  category: MediaCategory;
  alt: Record<Locale, string>;
  caption: Record<Locale, string>;
}

/**
 * ============================================================================
 * VİLLA LİVA MEDYA YÖNETİMİ (PROFESYONEL ÇEKİM GÜNCELLEME REHBERİ)
 * ============================================================================
 * 4-5 ay sonra gelecek profesyonel fotoğraf ve videoları eklemek için:
 * 1. Yeni dosyalarınızı `public/media/liva/` klasörüne atın (ör. `yeni-havuz.jpg`).
 * 2. Aşağıdaki `VILLA_MEDIA` objesinde ilgili slotun `src`, `aspect` ve varsa
 *    `poster` alanını güncelleyin.
 * 3. Sayfadaki tüm bölümler (Hero, Mekân Turu, Plaj Videosu, Galeri, Lightbox)
 *    otomatik olarak yeni dosyalarınızı ve oranlarını kullanacaktır.
 * ============================================================================
 */
export const VILLA_MEDIA: Record<MediaId, MediaAsset> = {
  nightPoolHero: {
    id: 'nightPoolHero',
    type: 'image',
    src: '/media/liva/night-pool-hero.jpeg',
    aspect: 'square',
    focalPoint: '50% 50%',
    category: 'pool',
    alt: {
      tr: 'Villa Liva gece amber LED aydınlatmalı özel havuz ve bahçe salıncağı',
      en: 'Villa Liva illuminated private pool at night with amber LED roofline and swing chair',
      de: 'Villa Liva beleuchteter Privatpool bei Nacht mit warmer LED-Dachlinie und Hängesessel',
    },
    caption: {
      tr: 'Gece Aydınlatmalı Özel Havuz — amber LED tavan ışığı ve salıncak köşesi',
      en: 'Nighttime Private Pool — warm amber roofline glow and swing lounge',
      de: 'Beleuchteter Privatpool — warmes LED-Ambiente und Lounge-Schaukel am Abend',
    },
  },
  nightPoolReel: {
    id: 'nightPoolReel',
    type: 'video',
    src: '/media/liva/night-pool-reel.mp4',
    poster: '/media/liva/night-pool-hero.jpeg',
    aspect: 'portrait',
    focalPoint: '50% 50%',
    category: 'pool',
    alt: {
      tr: 'Villa Liva gece havuz kenarı canlı video turu',
      en: 'Villa Liva live nighttime poolside walk video',
      de: 'Villa Liva Live-Abendrundgang am beleuchteten Pool',
    },
    caption: {
      tr: 'Gece Havuz Atmosferi — sakin ışık yansımaları ve özel veranda',
      en: 'Nighttime Pool Atmosphere — tranquil water reflections along the terrace',
      de: 'Abendliche Pool-Atmosphäre — ruhige Lichtreflexe auf der privaten Terrasse',
    },
  },
  regionBeaches: {
    id: 'regionBeaches',
    type: 'video',
    src: '/media/liva/region-beaches.mp4',
    poster: '/media/liva/day-private-pool.jpeg',
    aspect: 'landscape',
    focalPoint: '50% 50%',
    category: 'pool',
    alt: {
      tr: 'Patara, Kaputaş, Saklıkent, Kalkan, Kaş, Fethiye ve Dalaman mesafe videosu',
      en: 'Aerial travel-time showcase to Patara, Kaputaş, Saklıkent, Kalkan, Kaş, and Fethiye',
      de: 'Video der Küstenziele und Fahrzeiten nach Patara, Kaputaş, Saklıkent, Kalkan und Kaş',
    },
    caption: {
      tr: 'Bölge ve Plajlara Mesafeler — Kalkan, Kaş, Patara ve Kaputaş',
      en: 'Beaches & Coastal Landmarks — Kalkan, Kaş, Patara, and Kaputaş',
      de: 'Strände & Ausflugsziele — Kalkan, Kaş, Patara und Kaputaş',
    },
  },
  nightPergolaDining: {
    id: 'nightPergolaDining',
    type: 'image',
    src: '/media/liva/night-pergola-dining.jpeg',
    aspect: 'square',
    focalPoint: '50% 55%',
    category: 'pool',
    alt: {
      tr: 'Villa Liva gece havuz başı yemek masası ve gölgelikli veranda',
      en: 'Villa Liva nighttime poolside dining pergola and outdoor seating',
      de: 'Villa Liva überdachter Essbereich am Pool bei Nacht',
    },
    caption: {
      tr: 'Gölgelikli Akşam Sofrası — havuz başında barbekü ve açık hava yemeği',
      en: 'Shaded Evening Pergola — poolside dining and stone barbecue terrace',
      de: 'Überdachte Abendterrasse — Essen am Pool mit gemauertem Grill',
    },
  },
  dayPrivatePool: {
    id: 'dayPrivatePool',
    type: 'image',
    src: '/media/liva/day-private-pool.jpeg',
    aspect: 'square',
    focalPoint: '50% 50%',
    category: 'pool',
    alt: {
      tr: 'Villa Liva gündüz %100 korunaklı perdeli özel yüzme havuzu',
      en: 'Villa Liva secluded daytime private pool with privacy screening',
      de: 'Villa Liva 100 % blickgeschützter Privatpool bei Tageslicht',
    },
    caption: {
      tr: 'Tam Korunaklı Havuz Terası — dışarıdan görünmeyen huzurlu gün ışığı',
      en: '100% Secluded Sun Deck — private screened pool bathed in daylight',
      de: 'Blickgeschützte Sonnenterrasse — ruhiger Privatpool im Tageslicht',
    },
  },
  livingRoomWide: {
    id: 'livingRoomWide',
    type: 'image',
    src: '/media/liva/living-room-wide.jpeg',
    aspect: 'landscape',
    focalPoint: '50% 50%',
    category: 'living',
    alt: {
      tr: 'Villa Liva gün batımı ışığı alan geniş ve ferah oturma salonu',
      en: 'Villa Liva sunlit open-plan living lounge with warm neutral seating',
      de: 'Villa Liva lichtdurchflutetes Wohnzimmer mit zwei Sofagruppen',
    },
    caption: {
      tr: 'Gün Batımı Alan Salon — iki oturma grubu, ahşap detaylar ve geniş TV',
      en: 'Sunlit Living Lounge — dual plush sofas, timber accents, and media wall',
      de: 'Sonniger Wohnbereich — bequeme Sofas, Holzlamellen und Smart-TV',
    },
  },
  livingRoomAngle: {
    id: 'livingRoomAngle',
    type: 'image',
    src: '/media/liva/living-room-angle.jpeg',
    aspect: 'landscape',
    focalPoint: '50% 50%',
    category: 'living',
    alt: {
      tr: 'Villa Liva salon pencere ve oturma alanı geniş açı görünümü',
      en: 'Villa Liva wide-angle view of the bright living room and terrace doors',
      de: 'Villa Liva Weitwinkelansicht des hellen Wohnzimmers mit Terrassentüren',
    },
    caption: {
      tr: 'Ferah Yaşam Alanı — doğrudan havuz terasına açılan cam kapılar',
      en: 'Bright Living Space — tall glass doors opening straight onto the pool deck',
      de: 'Offener Wohnraum — direkte Glastüren auf die Poolterrasse',
    },
  },
  masterJacuzziSuite: {
    id: 'masterJacuzziSuite',
    type: 'image',
    src: '/media/liva/master-jacuzzi-suite.jpeg',
    aspect: 'portrait',
    focalPoint: '50% 58%',
    category: 'bedrooms',
    alt: {
      tr: 'Villa Liva ahşap kaplamalı oda içi jakuzili ebeveyn yatak odası',
      en: 'Villa Liva master bedroom featuring an indoor timber-clad jacuzzi',
      de: 'Villa Liva Hauptschlafzimmer mit eigenem holzverkleidetem Indoor-Whirlpool',
    },
    caption: {
      tr: 'Jakuzili Ebeveyn Odası — çift kişilik yatak ve oda içi ahşap jakuzi',
      en: 'Jacuzzi Master Suite — double bed and private indoor timber-clad spa tub',
      de: 'Master-Suite mit Whirlpool — Doppelbett und privater Indoor-Jacuzzi',
    },
  },
  twinOliveBedroom: {
    id: 'twinOliveBedroom',
    type: 'image',
    src: '/media/liva/twin-olive-bedroom.jpeg',
    aspect: 'landscape',
    focalPoint: '50% 50%',
    category: 'bedrooms',
    alt: {
      tr: 'Villa Liva zeytin yeşili tekstilli iki tek kişilik yataklı oda',
      en: 'Villa Liva twin bedroom styled with soft olive accents and natural light',
      de: 'Villa Liva Zweibettzimmer in sanften Olivtönen mit Tageslicht',
    },
    caption: {
      tr: 'Zeytin Tonlu İkiz Oda — çocuklar veya ikinci çift misafirler için ferah oda',
      en: 'Olive Twin Bedroom — tranquil two-bed room ideal for family or friends',
      de: 'Zweibettzimmer in Oliv — ideal für Kinder oder mitreisende Freunde',
    },
  },
  waterfallPoolDay: {
    id: 'waterfallPoolDay',
    type: 'image',
    src: '/media/liva/waterfall-pool-day.jpeg',
    aspect: 'square',
    focalPoint: '82% 62%',
    category: 'pool',
    alt: {
      tr: 'Villa Liva havuz şelalesi ve su akış detayı',
      en: 'Villa Liva stainless pool waterfall feature flowing into clear blue water',
      de: 'Villa Liva Pool-Wasserfall aus Edelstahl im klaren Wasser',
    },
    caption: {
      tr: 'Havuz Şelalesi — su sesi eşliğinde dinlendirici teras keyfi',
      en: 'Poolside Waterfall — soothing water cascade into the sunlit pool',
      de: 'Pool-Wasserfall — entspannendes Wasserspiel auf der Sonnenterrasse',
    },
  },
};

export const GALLERY_ITEMS: MediaAsset[] = [
  VILLA_MEDIA.nightPoolHero,
  VILLA_MEDIA.masterJacuzziSuite,
  VILLA_MEDIA.livingRoomWide,
  VILLA_MEDIA.nightPergolaDining,
  VILLA_MEDIA.dayPrivatePool,
  VILLA_MEDIA.twinOliveBedroom,
  VILLA_MEDIA.livingRoomAngle,
  VILLA_MEDIA.waterfallPoolDay,
];
