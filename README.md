# GS Vidya — Open-Source Telugu Community & Video Learning Platform

**GS Vidya** is an original, clean-room **MIT-licensed** community, classroom, and Telugu video learning platform built with **Next.js 15**, **TypeScript**, and **Tailwind CSS v4** under **GS** branding.

## Key Features
- **Bilingual Telugu (`తెలుగు`) & English (`EN`) UI** with instant switcher and `Noto Sans Telugu` typography.
- **Community Hub (`/`)**: Category filters, search, sorting, post composer, likes, and threaded comments.
- **Classroom & Telugu Video Player (`/classroom`)**: Progress tracking, chapter timeline, HTML5 `<video>` + `<track>` WebVTT Telugu subtitles, downloadable `.vtt` tracks, and `te-IN` Web Speech narration.
- **GS Telugu Studio (`/studio`)**: Publish new original/CC-BY Telugu courses and generate valid UTF-8 `.vtt` caption files.
- **Live Calendar (`/calendar`)**: Live cohort sessions with RSVP toggles and `.ics` calendar export.
- **Members & 9-Level Leaderboard (`/members`, `/leaderboard`)**: Community directory and progression tiers.
- **Workspec & URL Map (`/spec` & `/sitemap.xml`)**: Complete documented route inventory ([`docs/WORKSPEC.md`](docs/WORKSPEC.md)).

## Local Development

```bash
npm install
npm run dev
```

## Quality Checks & Production Build

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

## License
MIT © 2026 GS Vidya Contributors. All sample lessons and captions are copyright-safe (`GS-Original` / `CC-BY-4.0`).
