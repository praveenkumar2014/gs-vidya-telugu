# GS Vidya — Complete Platform Workspec (`WORKSPEC.md`)

## 1. Executive Summary

**GS Vidya** (`gs-vidya`) is an original, clean-room, **MIT-licensed** open-source Telugu-first learning community and video classroom platform built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4** under **GS** branding.

### Copyright & Content Policy
- **100% Original & Open-Licensed:** All curriculum, UI code, WebVTT Telugu captions, and sample transcripts are original (`GS-Original` / `CC-BY-4.0`) and safe from third-party copyright infringement.
- **No Unauthorized Scraping or Re-dubbing:** The platform does not scrape or redistribute proprietary third-party platforms or copyrighted creator videos. Instead, **GS Telugu Studio** (`/studio`) lets creators upload/link their own or CC-BY/CC0 videos, write Telugu scripts, preview `te-IN` speech narration, and export valid UTF-8 `.vtt` subtitle tracks.

---

## 2. System Architecture

| Layer | Technology | Responsibility |
| --- | --- | --- |
| Frontend & SSR | Next.js 15 App Router, React 19 | Bilingual Telugu (`te`) & English (`en`) UI, GS design system |
| Styling | Tailwind CSS v4 + Google Fonts (`Noto Sans Telugu`, `Plus Jakarta Sans`) | Accessible dark obsidian + GS gold (`#F59E0B`) surface system |
| Media & Captions | HTML5 `<video>` + `<track kind="subtitles">`, WebVTT generator, Web Speech API (`te-IN`) | Interactive Telugu lesson player with chapter markers & `.vtt` export |
| API & Store | Next.js Route Handlers (`src/app/api/*`) + serverless-safe in-memory store | Validated CRUD for posts, comments, likes, courses, events, and lesson progress |
| SEO & Routing | Dynamic `sitemap.ts` + `robots.ts` + `/spec` route map | Full URL discovery across all courses and lessons |
| Quality Gate | Vitest, React Testing Library, TypeScript (`tsc --noEmit`), ESLint | Automated verification before GitHub push & Vercel deployment |

---

## 3. Complete URL & Route Map

### Page Routes
| URL | Component / File | Description |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | Community feed with category filters, sorting, likes, comments, and post composer |
| `/classroom` | `src/app/classroom/page.tsx` | Course catalog with progress tracking and open-source license badges |
| `/classroom/[courseSlug]` | `src/app/classroom/[courseSlug]/page.tsx` | Module & lesson syllabus overview |
| `/classroom/[courseSlug]/[lessonId]` | `src/app/classroom/[courseSlug]/[lessonId]/page.tsx` | Telugu video player, chapters, WebVTT subtitles, voice narration, transcript |
| `/calendar` | `src/app/calendar/page.tsx` | Live Telugu session calendar with RSVP toggle and `.ics` export |
| `/members` | `src/app/members/page.tsx` | Searchable member directory with role filters |
| `/leaderboard` | `src/app/leaderboard/page.tsx` | Member rankings and 9-tier GS progression levels |
| `/studio` | `src/app/studio/page.tsx` | GS Telugu Studio: create courses, author `.vtt` captions, preview `te-IN` audio |
| `/spec` | `src/app/spec/page.tsx` | Interactive Workspec & live URL registry |

### API & SEO Endpoints
| Endpoint | Methods | Description |
| --- | --- | --- |
| `/api/health` | `GET` | Health probe returning brand, license, and catalog counts |
| `/api/posts` | `GET`, `POST`, `PATCH` | List posts, publish posts, toggle likes, and append comments |
| `/api/courses` | `GET`, `POST` | List courses and publish custom courses from `/studio` |
| `/api/events` | `GET`, `POST` | List calendar events and toggle RSVP status |
| `/api/progress` | `GET`, `POST` | Read and toggle completed lesson IDs |
| `/sitemap.xml` | `GET` | Dynamic XML sitemap covering every static, course, and lesson URL |
| `/robots.txt` | `GET` | Crawler rules referencing `/sitemap.xml` |

---

## 4. Gamification Level Matrix (9 Tiers)

| Level | Min Points | Telugu Title | English Title |
| --- | --- | --- | --- |
| 1 | 0 | ఆరంభం | Starter |
| 2 | 50 | అన్వేషకుడు | Explorer |
| 3 | 150 | నిర్మాత | Builder |
| 4 | 300 | సహకారి | Contributor |
| 5 | 500 | మార్గదర్శి | Guide |
| 6 | 800 | శిల్పి | Architect |
| 7 | 1200 | ఆచార్య | Mentor |
| 8 | 1800 | విద్వాన్ | Scholar |
| 9 | 2500 | గురువు | Master |

---

## 5. Verification & CI/CD Runbook

Run all local checks before deploying:

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

Every push and pull request on `main` can use the CI workflow template in [`docs/ci-workflow.example.yml`](ci-workflow.example.yml) (copy to `.github/workflows/ci.yml` with `workflow` scope), running typechecking, ESLint, Vitest unit/component/API tests, and a full `next build`.
