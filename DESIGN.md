# Villa Liva — Design System & Real-Media Architecture

> Single-property protected private pool & jacuzzi villa showcase (`Antalya · Kalkan`).

## 1. Visual World: Nocturnal Amber & Warm Mediterranean

Defined in `src/styles/tokens.css`, derived directly from Villa Liva's signature photography (amber LED roofline + illuminated blue pool + warm cream/taupe/olive interiors):

| Token | Value | Role |
|---|---|---|
| `--bg-obsidian` | `#0B1018` | Deep night architectural ground (Hero, Exhibition Walkthrough, Booking, Footer) |
| `--bg-aegean-deep` | `#081C38` | Twilight Mediterranean cobalt (Region Beaches, FAQ, Glass Panels) |
| `--bg-limestone` | `#F4EFE6` | Warm sand/limestone matching the living room (Specs & Gallery) |
| `--bg-sand` | `#E8E0D2` | Frame surface inside Gallery |
| `--ink-primary` | `#111822` | Primary dark ink on limestone ground |
| `--ink-on-dark` | `#F7F4EE` | Primary warm ivory ink on dark/cobalt grounds |
| `--accent-amber` | `#E89B3C` | Real Villa Liva amber LED roofline accent (metrics, prices, focus rings) |
| `--accent-pool` | `#0E6CEB` | Illuminated pool blue glow |
| `--accent-olive` | `#5A6B4C` | Olive accent from the twin bedroom |

## 2. Typography

Loaded via Google Fonts with full Turkish (`latin-ext`) character support:

- **Display Serif (`--font-display`):** `Bodoni Moda` (`400–700`, normal & italic)
- **Body / UI Sans (`--font-sans`):** `Manrope` (`300–700`)
- **Specs & Distances (`--font-mono`):** `JetBrains Mono` (`tabular-nums`)

## 3. Curated Media Map (`public/media/liva/`)

Only clean, high-clarity assets are wired into `src/data/villaMedia.ts`:
- `night-pool-hero.jpeg` (1:1) & `night-pool-reel.mp4` (9:16)
- `region-beaches.mp4` (16:9 — Patara, Kaputaş, Saklıkent, Karadere, Kalkan-Kaş, Fethiye, Dalaman)
- `night-pergola-dining.jpeg` (1:1), `day-private-pool.jpeg` (1:1), `waterfall-pool-day.jpeg` (1:1)
- `living-room-wide.jpeg` (16:9), `living-room-angle.jpeg` (16:9), `twin-olive-bedroom.jpeg` (16:9)
- `master-jacuzzi-suite.jpeg` (9:16)

## 4. 4–5 Ay Sonra Profesyonel Çekimler Geldiğinde Güncelleme Rehberi

1. Yeni profesyonel fotoğraf (`.jpg`/`.webp`) ve videolarınızı (`public/media/liva/`) klasörüne kopyalayın.
2. `src/data/villaMedia.ts` içindeki `VILLA_MEDIA` kayıtlarının `src`, `aspect` (`'landscape' | 'square' | 'portrait'`) ve varsa `poster` alanlarını güncelleyin.
3. Sayfadaki tüm bölümler (`Hero`, `Mekân Turu`, `Bölge Videosu`, `Galeri` ve `Lightbox`) yeni oranlara otomatik uyum sağlar.
