import type { Locale } from './villaMedia';

export type ReviewSource = 'Google' | 'Airbnb' | 'WhatsApp';

export interface VillaReview {
  id: string;
  author: string;
  origin: string;
  stayDate: Record<Locale, string>;
  stayType: Record<Locale, string>;
  source: ReviewSource;
  rating: number;
  quote: Record<Locale, string>;
}

export interface ReviewMetric {
  label: Record<Locale, string>;
  score: string;
  fillPercent: number;
}

/**
 * ============================================================================
 * VİLLA LİVA MİSAFİR YORUMLARI YÖNETİMİ
 * ============================================================================
 * Gerçek Google, Airbnb veya WhatsApp misafir yorumlarınızı eklemek için:
 * 1. `REVIEWS_SUMMARY.googleUrl` alanına Villa Liva'nın Google İşletme / Haritalar
 *    yorum sayfası linkini yapıştırın.
 * 2. `isSampleData` değerini `false` yapın ve `averageScore` / `totalCount`
 *    sayılarını gerçek profilinizle güncelleyin.
 * 3. `VILLA_REVIEWS` dizisindeki örnek alıntıları gerçek misafir mesajlarınızla
 *    değiştirin. Her yorum TR / EN / DE dillerinde ayrı metin taşır.
 * ============================================================================
 */
export const REVIEWS_SUMMARY = {
  isSampleData: true,
  averageScore: '4.9',
  totalCount: 24,
  googleUrl: 'https://www.google.com/maps?q=36.34842,29.39217',
  metrics: [
    {
      label: { tr: 'Havuz & Mahremiyet', en: 'Pool & Privacy', de: 'Pool & Sichtschutz' },
      score: '5.0',
      fillPercent: 100,
    },
    {
      label: { tr: 'Temizlik & Düzen', en: 'Cleanliness', de: 'Sauberkeit' },
      score: '4.9',
      fillPercent: 98,
    },
    {
      label: { tr: 'Ev Sahibi İlgisi', en: 'Host Hospitality', de: 'Gastfreundschaft' },
      score: '5.0',
      fillPercent: 100,
    },
  ] as ReviewMetric[],
};

export const VILLA_REVIEWS: VillaReview[] = [
  {
    id: 'rev-1',
    author: 'Zeynep & Emre K.',
    origin: 'İstanbul',
    stayDate: { tr: 'Eylül', en: 'September', de: 'September' },
    stayType: { tr: 'Balayı Çifti', en: 'Honeymoon Stay', de: 'Flitterwochen' },
    source: 'Google',
    rating: 5,
    quote: {
      tr: 'Havuz gerçekten dışarıdan hiç görünmüyor, bütün hafta tamamen rahat ettik. Oda içi jakuzi ve akşam havuz aydınlatması fotoğraflardakinden bile huzurluydu.',
      en: 'The pool deck is genuinely 100% private—we relaxed all week without a single sightline. The indoor jacuzzi and evening pool lighting felt even calmer than the photos.',
      de: 'Der Poolbereich ist wirklich zu 100 % blickgeschützt — wir konnten die ganze Woche völlig ungestört entspannen. Der Whirlpool im Schlafzimmer und die Abendbeleuchtung waren traumhaft.',
    },
  },
  {
    id: 'rev-2',
    author: 'Mert & Selin A.',
    origin: 'Ankara',
    stayDate: { tr: 'Ağustos', en: 'August', de: 'August' },
    stayType: { tr: 'Çocuklu Aile', en: 'Family Stay', de: 'Familienurlaub' },
    source: 'WhatsApp',
    rating: 5,
    quote: {
      tr: 'Çocukların odası çok ferahtı, bahçedeki kaydırak ve kapalı otopark işimizi çok kolaylaştırdı. Sabah Kaputaş’a inip akşam terasta barbekü yapmak harikaydı.',
      en: 'The twin room was spacious for the kids, and having a garden slide plus covered parking made everything easy. Morning swims at Kaputaş and poolside BBQ dinners were unforgettable.',
      de: 'Das Zweibettzimmer war ideal für die Kinder, und die Rutsche im Garten sowie der überdachte Parkplatz waren sehr praktisch. Morgens nach Kaputaş und abends Grillen am Pool — perfekt.',
    },
  },
  {
    id: 'rev-3',
    author: 'Lukas & Hannah W.',
    origin: 'München',
    stayDate: { tr: 'Ekim', en: 'October', de: 'Oktober' },
    stayType: { tr: 'Çift Konaklaması', en: 'Couple Retreat', de: 'Paarurlaub' },
    source: 'Airbnb',
    rating: 5,
    quote: {
      tr: 'Kalkan’ın gürültüsünden uzak ama araba ile Patara ve Kaş’a çok yakındı. Ev tertemiz teslim edildi, akşamları ses ve sessizlik mükemmeldi.',
      en: 'Quietly tucked away from Kalkan’s crowds yet a quick drive to Patara and Kaş. Spotless rooms on arrival and absolute stillness every evening.',
      de: 'Ruhig gelegen abseits des Trubels, aber mit dem Auto schnell in Patara und Kaş. Blitzsaubere Übergabe und eine wunderbare Stille am Abend.',
    },
  },
  {
    id: 'rev-4',
    author: 'Fatih & Derya T.',
    origin: 'İzmir',
    stayDate: { tr: 'Temmuz', en: 'July', de: 'Juli' },
    stayType: { tr: '4 Kişilik Aile', en: 'Family of 4', de: 'Familie (4 Pers.)' },
    source: 'Google',
    rating: 5,
    quote: {
      tr: 'Mutfak eşyasından havlusuna kadar hiçbir eksiği yoktu. İlk kez muhafazakâr villa tatilinde bu kadar ferah ve aydınlık bir salonla karşılaştık.',
      en: 'Everything from kitchenware to fresh linens was thoughtfully stocked. Rarely do secluded villas feature such a bright, spacious living room.',
      de: 'Von der Küchenausstattung bis zu den Handtüchern hat nichts gefehlt. Selten bietet eine blickgeschützte Villa ein so helles und großzügiges Wohnzimmer.',
    },
  },
];
