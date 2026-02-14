# evony official site

## News update flow (single file)

Update `src/data/news.ts` only.

1. Add a new item to `newsItems`.
2. Set:
   - `id`: unique slug style ID (example: `2026-02-10-site-renewal`)
   - `title`
   - `date`: `YYYY-MM-DD`
   - `summary`
   - `category`: `Announcement`, `Studio`, `Message`, or any custom label
   - `published`: `true` to show, `false` to hide
3. Save and run `npm run build` to verify.

Both `/news` and home `LATEST NEWS` use this file.

## Music update flow (single file)

Update `src/data/releases.ts` only.

1. Add a new item to `releaseItems`.
2. Set:
   - `id`: unique slug style ID (example: `2026-01-31-harbor-lines`)
   - `title`
   - `releaseDate`: `YYYY-MM-DD`
   - `format`: `single`, `ep`, `album`, `video`
   - `summary`
   - `cover`: path under `public/` (example: `/images/covers/harbor-lines.svg`)
   - `catalog`: optional
   - `streamingUrl`: optional
   - `youtubeUrl`: optional
   - `published`: `true` to show, `false` to hide
3. Save and run `npm run build` to verify.

`/music`, home `LATEST RELEASE`, and `about` page latest listen button use this file.

## Commands

| Command           | Action                               |
| :---------------- | :----------------------------------- |
| `npm install`     | Install dependencies                 |
| `npm run dev`     | Start local server (`localhost:4321`) |
| `npm run build`   | Build production output to `dist/`   |
| `npm run preview` | Preview production build             |
