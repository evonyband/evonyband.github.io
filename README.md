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

## Update runbook (for each content update)

1. Update content files:
   - News: `src/data/news.ts`
   - Music: `src/data/releases.ts`
   - Images/assets: under `public/`
2. Verify locally:
   - `npm run build`
   - `npm run preview` and check key pages (`/`, `/news`, `/music`, `/about`)
3. Review changes:
   - `git status`
   - `git diff`
4. Publish:
   - `git add -A`
   - `git commit -m "content: update news/releases (YYYY-MM-DD)"`
   - `git push origin main`
5. Confirm deployment:
   - GitHub Actions workflow `Deploy to GitHub Pages` is successful
   - Confirm the latest content is visible on production

## Pre-publish checklist

Copy this checklist into your PR/issue or personal memo and check each item.

- [ ] Dates are in `YYYY-MM-DD` format
- [ ] `id` values are unique and slug style
- [ ] `published` is set correctly (`true` only for items to show now)
- [ ] All links (`streamingUrl`, `youtubeUrl`, external links) open correctly
- [ ] Image paths exist under `public/` and load correctly
- [ ] `npm run build` passes with no errors
- [ ] Desktop and mobile layouts are checked on `/`, `/news`, `/music`, `/about`
- [ ] GitHub Actions `Deploy to GitHub Pages` completed successfully after push

## Version tag (optional milestone freeze)

When you want to freeze a milestone (for example first release), tag it:

```bash
git tag -a v1.0.0 -m "First stable release"
git push origin v1.0.0
```
