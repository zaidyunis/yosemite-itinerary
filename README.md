# YoseTahoe

Trip site for **Irvine → Yosemite → Lake Tahoe** (Aug 8–13, 2026). Map, gallery, Google Calendar, weather, packing list, and logistics — scrapbook / park-poster / road-atlas vibes.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Edit trip content

All editable content lives in `src/data/`:

| File | What to change |
|------|----------------|
| `trip.ts` | Name, dates, calendar embed URL |
| `lodging.ts` | Airbnb details |
| `itinerary.ts` | Day-by-day plan |
| `pins.ts` | Map pins (lat/lng, type, day tags) |
| `packing.ts` | Packing checklist defaults |
| `gallery.ts` | Pre-trip mood board images |

Redeploy (or refresh locally) after edits.

## Google Calendar

The calendar page embeds the shared calendar from `trip.calendarEmbedUrl`. Edit events in Google Calendar; the site is read-only.

## Cloudinary gallery (free)

Uploads and the shared “trip roll” use Cloudinary.

1. Create a free account at [cloudinary.com](https://cloudinary.com).
2. **Settings → Upload → Upload presets → Add upload preset**
   - Signing mode: **Unsigned**
   - Folder: `yosetahoe`
   - Optionally set **Tags** to `yosetahoe`
3. **Settings → Security**
   - Enable **Resource list** (allows `image/list/{tag}.json` so everyone can see the shared roll)
4. Copy `.env.example` → `.env.local` and set:

```env
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=your_unsigned_preset
```

Without these, the mood board still works; uploads stay disabled.

## Weather

[Open-Meteo](https://open-meteo.com/) — no API key. Forecasts for Ahwahnee / Yosemite and Tahoe Vista.

## Map

Leaflet + OpenStreetMap — no API key.

## Deploy on Vercel (free)

1. Push this repo to GitHub.
2. Import the project on [vercel.com](https://vercel.com).
3. Add the two `NEXT_PUBLIC_CLOUDINARY_*` env vars in the Vercel project settings.
4. Deploy. Share the public URL with the group.

```bash
npm run build
```

## Scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm run start` — serve production build
- `npm run lint` — ESLint
