import {
  CalendarEvent,
  CommunityPost,
  Course,
  Member,
  PlatformRoute,
} from "@/lib/types";

export const SEED_COURSES: Course[] = [
  {
    slug: "web-dev-telugu",
    title: {
      te: "ఆధునిక వెబ్ డెవలప్‌మెంట్ (తెలుగు)",
      en: "Modern Web Development in Telugu",
    },
    subtitle: {
      te: "HTML, TypeScript, Next.js మరియు Tailwind CSS తో ప్రొడక్షన్ యాప్‌లు నిర్మించండి.",
      en: "Build production apps with HTML, TypeScript, Next.js, and Tailwind CSS.",
    },
    level: "Beginner",
    accent: "gold",
    instructor: "GS Mentor Team",
    license: "CC-BY-4.0",
    modules: [
      {
        id: "mod-web-1",
        title: {
          te: "మాడ్యూల్ 1: వెబ్ ఫౌండేషన్స్ & సెమాంటిక్ HTML",
          en: "Module 1: Web Foundations & Semantic HTML",
        },
        lessons: [
          {
            id: "html-telugu-intro",
            slug: "html-telugu-intro",
            title: {
              te: "1.1 సెమాంటిక్ HTML & యాక్సెసిబిలిటీ",
              en: "1.1 Semantic HTML & Accessibility",
            },
            summary: {
              te: "స్క్రీన్ రీడర్లు, SEO మరియు క్లీన్ డాక్యుమెంట్ స్ట్రక్చర్ గురించి తెలుగులో పూర్తి అవగాహన.",
              en: "Clean document structure, SEO landmarks, and accessible markup explained in Telugu.",
            },
            durationSeconds: 180,
            license: "GS-Original",
            transcriptTe:
              "నమస్కారం! GS విద్యాకు స్వాగతం. ఈ పాఠంలో మనం సెమాంటిక్ HTML ట్యాగ్‌లు అయిన header, nav, main, article మరియు footer లను ఎందుకు వాడాలో తెలుసుకుందాం. సెమాంటిక్ HTML వల్ల సెర్చ్ ఇంజిన్లకు మరియు స్క్రీన్ రీడర్లకు వెబ్‌సైట్ నిర్మాణం స్పష్టంగా అర్థమవుతుంది.",
            transcriptEn:
              "Welcome to GS Vidya! In this lesson we explore why semantic HTML landmarks like header, nav, main, article, and footer matter for accessibility and SEO.",
            chapters: [
              {
                timeSeconds: 0,
                title: { te: "పరిచయం & GS రోడ్‌మ్యాప్", en: "Intro & GS Roadmap" },
                keyTakeaway: {
                  te: "బ్రౌజర్ DOM ను ఎలా చదువుతుందో అర్థం చేసుకోవడం.",
                  en: "Understand how browsers parse the semantic DOM tree.",
                },
              },
              {
                timeSeconds: 60,
                title: { te: "ల్యాండ్‌మార్క్ ట్యాగ్‌లు", en: "Landmark Elements" },
                keyTakeaway: {
                  te: "div లకు బదులుగా main, section, nav వాడండి.",
                  en: "Prefer main, section, and nav over generic div wrappers.",
                },
              },
              {
                timeSeconds: 120,
                title: { te: "యాక్సెసిబిలిటీ చెక్‌లిస్ట్", en: "Accessibility Checklist" },
                keyTakeaway: {
                  te: "ప్రతి చిత్రానికి alt టెక్స్ట్ మరియు కీబోర్డ్ ఫోకస్ ఇవ్వండి.",
                  en: "Include descriptive alt attributes and keyboard focus states.",
                },
              },
            ],
            cues: [
              {
                id: "cue-1",
                startSeconds: 0,
                endSeconds: 12,
                textTe: "నమస్కారం! GS విద్యా ఆధునిక వెబ్ కోర్సు మొదటి పాఠానికి స్వాగతం.",
                textEn: "Welcome to lesson 1 of the GS Vidya Modern Web course.",
              },
              {
                id: "cue-2",
                startSeconds: 12,
                endSeconds: 26,
                textTe: "సెమాంటిక్ HTML ద్వారా వెబ్ పేజీకి స్పష్టమైన అర్థం మరియు నిర్మాణం వస్తుంది.",
                textEn: "Semantic HTML gives your web page clear meaning and structure.",
              },
              {
                id: "cue-3",
                startSeconds: 26,
                endSeconds: 45,
                textTe: "ప్రతి ప్రధాన కంటెంట్‌ను <main> ట్యాగ్‌లో ఉంచడం మంచి అలవాటు.",
                textEn: "Wrapping primary content inside <main> improves assistive navigation.",
              },
            ],
            resources: [
              {
                label: { te: "MDN HTML గైడ్ (ఓపెన్ డాక్స్)", en: "MDN Semantic HTML Guide" },
                href: "https://developer.mozilla.org/en-US/docs/Glossary/Semantics",
              },
            ],
          },
          {
            id: "nextjs-app-router",
            slug: "nextjs-app-router",
            title: {
              te: "1.2 Next.js App Router & సర్వర్ కాంపోనెంట్లు",
              en: "1.2 Next.js App Router & Server Components",
            },
            summary: {
              te: "ఫైల్-బేస్డ్ రూటింగ్, లేఅవుట్‌లు మరియు ఫాస్ట్ లోడింగ్ ఆర్కిటెక్చర్.",
              en: "File-based routing, nested layouts, and fast server-first rendering.",
            },
            durationSeconds: 210,
            license: "GS-Original",
            transcriptTe:
              "ఈ పాఠంలో Next.js App Router ఎలా పనిచేస్తుందో చూద్దాం. app ఫోల్డర్‌లో ప్రతి ఫోల్డర్ ఒక URL రూట్ అవుతుంది. layout.tsx ద్వారా అన్ని పేజీలకు ఒకే GS నావిగేషన్‌ను పంచుకోవచ్చు.",
            transcriptEn:
              "In this lesson we examine how Next.js App Router maps folders under app/ directly to clean URLs while sharing layouts.",
            chapters: [
              {
                timeSeconds: 0,
                title: { te: "ఫోల్డర్ రూటింగ్ నిర్మాణం", en: "Folder-based Routing" },
                keyTakeaway: {
                  te: "page.tsx ఫైల్‌తో కొత్త URL క్రియేట్ చేయండి.",
                  en: "Create new URL routes with page.tsx conventions.",
                },
              },
              {
                timeSeconds: 105,
                title: { te: "సర్వర్ vs క్లయింట్ కాంపోనెంట్లు", en: "Server vs Client Components" },
                keyTakeaway: {
                  te: "ఇంటరాక్షన్ ఉన్న చోట మాత్రమే 'use client' వాడండి.",
                  en: "Keep components server-first and add 'use client' only for interactivity.",
                },
              },
            ],
            cues: [
              {
                id: "cue-nr-1",
                startSeconds: 0,
                endSeconds: 15,
                textTe: "Next.js App Router తో SEO ఫ్రెండ్లీ మరియు వేగవంతమైన యాప్‌లు తయారవుతాయి.",
                textEn: "Next.js App Router builds fast, SEO-friendly applications.",
              },
              {
                id: "cue-nr-2",
                startSeconds: 15,
                endSeconds: 32,
                textTe: "డైనమిక్ రూట్‌ల కోసం [slug] ఫోల్డర్‌లను ఉపయోగిస్తాము.",
                textEn: "Use [slug] folders to map dynamic course and lesson URLs.",
              },
            ],
            resources: [
              {
                label: { te: "Next.js డాక్యుమెంటేషన్", en: "Next.js App Router Docs" },
                href: "https://nextjs.org/docs/app",
              },
            ],
          },
        ],
      },
      {
        id: "mod-web-2",
        title: {
          te: "మాడ్యూల్ 2: టైప్‌స్క్రిప్ట్ & API డిజైన్",
          en: "Module 2: TypeScript & API Design",
        },
        lessons: [
          {
            id: "rest-api-validation",
            slug: "rest-api-validation",
            title: {
              te: "2.1 సేఫ్ API రూట్‌లు & ఇన్‌పుట్ వాలిడేషన్",
              en: "2.1 Safe API Routes & Input Validation",
            },
            summary: {
              te: "ప్రొడక్షన్ API ఎండ్‌పాయింట్లలో ఎర్రర్ హ్యాండ్లింగ్ మరియు టైప్ సేఫ్టీ.",
              en: "Input validation, status codes, and resilient serverless handlers.",
            },
            durationSeconds: 195,
            license: "GS-Original",
            transcriptTe:
              "ప్రతి API ఎండ్‌పాయింట్‌లో యూజర్ పంపే డేటాను ముందుగా వాలిడేట్ చేయాలి. సరైన HTTP స్టేటస్ కోడ్‌లు (200, 201, 400) తిరిగి పంపడం వల్ల ఫ్రంటెండ్ డిబగ్గింగ్ సులభం అవుతుంది.",
            transcriptEn:
              "Validate every incoming API payload before mutating state and return clear HTTP status codes like 200, 201, and 400.",
            chapters: [
              {
                timeSeconds: 0,
                title: { te: "రిక్వెస్ట్ వాలిడేషన్", en: "Payload Validation" },
                keyTakeaway: {
                  te: "ఖాళీ లేదా తప్పు డేటాకు 400 Bad Request ఇవ్వండి.",
                  en: "Reject malformed payloads early with 400 Bad Request.",
                },
              },
              {
                timeSeconds: 95,
                title: { te: "సర్వర్‌లెస్ సేఫ్టీ", en: "Serverless Safety" },
                keyTakeaway: {
                  te: "రీడ్-ఓన్లీ ఫైల్‌సిస్టమ్‌పై ఆధారపడకుండా డిజైన్ చేయండి.",
                  en: "Design handlers safely for read-only serverless runtimes.",
                },
              },
            ],
            cues: [
              {
                id: "cue-api-1",
                startSeconds: 0,
                endSeconds: 18,
                textTe: "API రూట్‌లలో ఇన్‌పుట్ వాలిడేషన్ బగ్స్ మరియు సెక్యూరిటీ లోపాలను నివారిస్తుంది.",
                textEn: "Validating inputs prevents bugs and security vulnerabilities.",
              },
            ],
            resources: [
              {
                label: { te: "HTTP స్టేటస్ కోడ్‌లు", en: "HTTP Status Reference" },
                href: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "ai-engineering-telugu",
    title: {
      te: "AI & తెలుగు కంటెంట్ స్టూడియో (AI & Telugu Media)",
      en: "Applied AI & Telugu Content Studio",
    },
    subtitle: {
      te: "మీ స్వంత స్క్రిప్ట్‌లతో తెలుగు వాయిస్-ఓవర్, WebVTT సబ్‌టైటిల్స్ మరియు AI టూల్స్.",
      en: "Create original Telugu voiceovers, WebVTT captions, and AI workflows cleanly.",
    },
    level: "Intermediate",
    accent: "cyan",
    instructor: "GS AI Guild",
    license: "CC-BY-4.0",
    modules: [
      {
        id: "mod-ai-1",
        title: {
          te: "మాడ్యూల్ 1: తెలుగు సబ్‌టైటిల్స్ & ఆడియో వర్క్‌ఫ్లో",
          en: "Module 1: Telugu Captions & Audio Workflows",
        },
        lessons: [
          {
            id: "webvtt-telugu-captions",
            slug: "webvtt-telugu-captions",
            title: {
              te: "1.1 WebVTT తో తెలుగు సబ్‌టైటిల్స్ తయారీ",
              en: "1.1 Authoring Telugu Subtitles with WebVTT",
            },
            summary: {
              te: "టైమ్‌కోడ్‌లు, UTF-8 యూనికోడ్ తెలుగు మరియు HTML5 <track> ట్యాగ్ వినియోగం.",
              en: "Timecodes, UTF-8 Telugu Unicode rendering, and HTML5 <track> integration.",
            },
            durationSeconds: 165,
            license: "GS-Original",
            transcriptTe:
              "మీరు స్వంతంగా రికార్డ్ చేసిన లేదా CC-BY లైసెన్స్ ఉన్న వీడియోలకు WebVTT ఫైల్ ద్వారా సులభంగా తెలుగు సబ్‌టైటిల్స్ జతచేయవచ్చు. ఇది SEO మరియు అభ్యాసకులకు ఎంతో ఉపయోగపడుతుంది.",
            transcriptEn:
              "Attach UTF-8 WebVTT subtitle files to your own recorded or CC-BY licensed videos so learners can read along in Telugu.",
            chapters: [
              {
                timeSeconds: 0,
                title: { te: "WebVTT ఫార్మాట్ నియమాలు", en: "WebVTT Syntax Rules" },
                keyTakeaway: {
                  te: "HH:MM:SS.mmm ఫార్మాట్‌లో టైమ్‌స్టాంప్ రాయండి.",
                  en: "Format cue timestamps using HH:MM:SS.mmm.",
                },
              },
              {
                timeSeconds: 80,
                title: { te: "కాపీరైట్-సేఫ్ మీడియా నియమాలు", en: "Copyright-Safe Licensing" },
                keyTakeaway: {
                  te: "ఎల్లప్పుడూ స్వంత కంటెంట్ లేదా CC-BY / CC0 మాత్రమే వాడండి.",
                  en: "Only publish original scripts or explicitly permissive CC-BY / CC0 works.",
                },
              },
            ],
            cues: [
              {
                id: "cue-vtt-1",
                startSeconds: 0,
                endSeconds: 16,
                textTe: "WebVTT అనేది అన్ని ఆధునిక బ్రౌజర్‌లు సపోర్ట్ చేసే ఓపెన్ సబ్‌టైటిల్ ఫార్మాట్.",
                textEn: "WebVTT is the open subtitle standard supported by all modern browsers.",
              },
              {
                id: "cue-vtt-2",
                startSeconds: 16,
                endSeconds: 32,
                textTe: "GS స్టూడియోలో మీరు నేరుగా తెలుగు క్యూలను ఎడిట్ చేసి .vtt గా డౌన్‌లోడ్ చేయవచ్చు.",
                textEn: "In GS Studio you can author Telugu cues and export valid .vtt files.",
              },
            ],
            resources: [
              {
                label: { te: "W3C WebVTT స్పెసిఫికేషన్", en: "W3C WebVTT Spec" },
                href: "https://www.w3.org/TR/webvtt1/",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "cloud-deploy-telugu",
    title: {
      te: "గిట్‌హబ్ & ఉచిత క్లౌడ్ డిప్లాయ్‌మెంట్",
      en: "GitHub & Free Cloud Deployment",
    },
    subtitle: {
      te: "ఓపెన్-సోర్స్ రిపోజిటరీలు, ఆటోమేటెడ్ టెస్టులు మరియు Vercel CI/CD.",
      en: "Open-source repositories, automated tests, and Vercel CI/CD pipelines.",
    },
    level: "Intermediate",
    accent: "emerald",
    instructor: "GS Cloud Team",
    license: "CC-BY-4.0",
    modules: [
      {
        id: "mod-cloud-1",
        title: {
          te: "మాడ్యూల్ 1: ప్రొడక్షన్ బిల్డ్ & డిప్లాయ్",
          en: "Module 1: Production Build & Deploy",
        },
        lessons: [
          {
            id: "github-vercel-ci",
            slug: "github-vercel-ci",
            title: {
              te: "1.1 GitHub Actions & Vercel ప్రీవ్యూ డిప్లాయ్‌లు",
              en: "1.1 GitHub Actions & Vercel Preview Deploys",
            },
            summary: {
              te: "ప్రతి పుష్‌కు టెస్టులు, టైప్‌చెక్ మరియు ఆటోమేటిక్ లైవ్ URL పొందడం ఎలా?",
              en: "Run typechecks and unit tests on every push before going live on Vercel.",
            },
            durationSeconds: 150,
            license: "GS-Original",
            transcriptTe:
              "GitHub లో మీ ఓపెన్-సోర్స్ కోడ్‌ను ఉంచి, ప్రతి commit కు Vitest టెస్టులు మరియు Next.js బిల్డ్ రన్ చేయడం ద్వారా ప్రొడక్షన్ లో ఎర్రర్లు లేకుండా చూసుకోవచ్చు.",
            transcriptEn:
              "Host your open-source repo on GitHub and gate every release with Vitest unit tests and Next.js production builds.",
            chapters: [
              {
                timeSeconds: 0,
                title: { te: "CI పైప్‌లైన్ దశలు", en: "CI Pipeline Stages" },
                keyTakeaway: {
                  te: "Lint → Typecheck → Test → Build క్రమాన్ని పాటించండి.",
                  en: "Follow the Lint → Typecheck → Test → Build release gate.",
                },
              },
            ],
            cues: [
              {
                id: "cue-ci-1",
                startSeconds: 0,
                endSeconds: 15,
                textTe: "ప్రొడక్షన్ డిప్లాయ్‌కు ముందు అన్ని టెస్టులు పాస్ అవ్వడం అత్యంత ముఖ్యం.",
                textEn: "Passing automated tests before deploying guarantees reliability.",
              },
            ],
            resources: [
              {
                label: { te: "Vercel డాక్యుమెంటేషన్", en: "Vercel Deployment Docs" },
                href: "https://vercel.com/docs/deployments",
              },
            ],
          },
        ],
      },
    ],
  },
];

export const SEED_MEMBERS: Member[] = [
  {
    id: "mem-gs",
    name: "GS Founder",
    handle: "@gs-founder",
    role: "Founder",
    bio: {
      te: "తెలుగు టెక్ అభ్యాసకుల కోసం ఉచిత ఓపెన్-సోర్స్ కమ్యూనిటీ నిర్మాత.",
      en: "Building an open-source Telugu learning community under the GS banner.",
    },
    points: 2640,
    joinedAt: "2026-01-10",
    location: "Hyderabad, IN",
    initials: "GS",
  },
  {
    id: "mem-ananya",
    name: "Ananya Reddy",
    handle: "@ananya_dev",
    role: "Mentor",
    bio: {
      te: "ఫుల్-స్టాక్ ఇంజనీర్ • తెలుగులో టైప్‌స్క్రిప్ట్ & Next.js పాఠాలు.",
      en: "Full-stack engineer mentoring learners in TypeScript and Next.js.",
    },
    points: 1890,
    joinedAt: "2026-02-04",
    location: "Visakhapatnam, IN",
    initials: "AR",
  },
  {
    id: "mem-karthik",
    name: "Karthik Varma",
    handle: "@karthik_ai",
    role: "Builder",
    bio: {
      te: "తెలుగు వాయిస్-ఓవర్ & WebVTT సబ్‌టైటిల్ ఆటోమేషన్ బిల్డర్.",
      en: "Building Telugu voiceover workflows and open WebVTT caption tools.",
    },
    points: 940,
    joinedAt: "2026-03-19",
    location: "Vijayawada, IN",
    initials: "KV",
  },
  {
    id: "mem-sravani",
    name: "Sravani K",
    handle: "@sravani_ui",
    role: "Builder",
    bio: {
      te: "యాక్సెసిబుల్ UI డిజైన్ & Tailwind సిస్టమ్స్ పై ఆసక్తి.",
      en: "Focused on accessible design systems and clean Tailwind layouts.",
    },
    points: 560,
    joinedAt: "2026-04-12",
    location: "Tirupati, IN",
    initials: "SK",
  },
  {
    id: "mem-ravi",
    name: "Ravi Teja",
    handle: "@ravi_cloud",
    role: "Learner",
    bio: {
      te: "మొదటి ఓపెన్-సోర్స్ ప్రాజెక్ట్ GitHub & Vercel లో లాంచ్ చేస్తున్నాను.",
      en: "Shipping my first open-source project on GitHub and Vercel.",
    },
    points: 210,
    joinedAt: "2026-06-01",
    location: "Warangal, IN",
    initials: "RT",
  },
];

export const SEED_POSTS: CommunityPost[] = [
  {
    id: "post-welcome-gs",
    title: "GS విద్యా కమ్యూనిటీకి స్వాగతం! (Welcome to GS Vidya Open-Source Telugu Hub)",
    body: "ఈ ప్లాట్‌ఫారమ్ 100% స్వంత ఓపెన్-సోర్స్ కోడ్ మరియు కాపీరైట్-సేఫ్ తెలుగు పాఠ్యప్రణాళికతో నిర్మించబడింది. మీరు తరగతి గదిలో పాఠాలు చూడవచ్చు, తెలుగు స్టూడియోలో మీ స్వంత వీడియోలకు తెలుగు సబ్‌టైటిల్స్ (.vtt) తయారు చేయవచ్చు, మరియు మీ ప్రాజెక్టులను కమ్యూనిటీలో పంచుకోవచ్చు.",
    category: "announcements",
    authorId: "mem-gs",
    authorName: "GS Founder",
    authorHandle: "@gs-founder",
    authorRole: "Founder",
    createdAt: "2026-12-07T09:00:00.000Z",
    pinned: true,
    likes: 48,
    comments: [
      {
        id: "cmt-1",
        authorId: "mem-ananya",
        authorName: "Ananya Reddy",
        authorHandle: "@ananya_dev",
        createdAt: "2026-12-07T10:15:00.000Z",
        body: "అద్భుతమైన ఆరంభం! తెలుగులో WebVTT సబ్‌టైటిల్స్ మరియు వాయిస్ సపోర్ట్ చాలా ఉపయోగకరంగా ఉంది.",
      },
    ],
    tags: ["GS-Vidya", "Telugu", "OpenSource"],
  },
  {
    id: "post-win-deploy",
    title: "నా మొదటి Next.js పోర్ట్‌ఫోలియో Vercel లో లైవ్ అయ్యింది!",
    body: "GS తరగతి గదిలోని మాడ్యూల్ 1 & 2 పూర్తి చేసి, GitHub Actions లో అన్ని టెస్టులు పాస్ చేసి ఉచితంగా Vercel పై డిప్లాయ్ చేశాను. సందేహాలు ఉన్నవారు తప్పకుండా అడగండి.",
    category: "wins",
    authorId: "mem-ravi",
    authorName: "Ravi Teja",
    authorHandle: "@ravi_cloud",
    authorRole: "Learner",
    createdAt: "2026-12-07T15:30:00.000Z",
    likes: 27,
    comments: [],
    tags: ["Win", "Vercel", "NextJS"],
  },
  {
    id: "post-qa-vtt",
    title: "స్వంత తెలుగు వీడియోలకు .VTT సబ్‌టైటిల్స్ ఎలా జతచేయాలి?",
    body: "నా దగ్గర నేను స్వయంగా రికార్డ్ చేసిన MP4 ట్యుటోరియల్ ఉంది. దానికి తెలుగు సబ్‌టైటిల్స్ తయారు చేసి ప్లేయర్‌లో చూపించడానికి బెస్ట్ విధానం ఏమిటి?",
    category: "qa",
    authorId: "mem-sravani",
    authorName: "Sravani K",
    authorHandle: "@sravani_ui",
    authorRole: "Builder",
    createdAt: "2026-12-08T05:20:00.000Z",
    likes: 19,
    comments: [
      {
        id: "cmt-2",
        authorId: "mem-karthik",
        authorName: "Karthik Varma",
        authorHandle: "@karthik_ai",
        createdAt: "2026-12-08T06:00:00.000Z",
        body: "పైన ఉన్న 'తెలుగు స్టూడియో' (/studio) పేజీలోకి వెళ్లి మీ టైమ్‌కోడ్‌లు, తెలుగు టెక్స్ట్ ఎంటర్ చేసి .vtt డౌన్‌లోడ్ చేసుకోండి. HTML5 <track> ట్యాగ్ నేరుగా సపోర్ట్ చేస్తుంది!",
      },
    ],
    tags: ["WebVTT", "TeluguCC", "Studio"],
  },
  {
    id: "post-resource-cc",
    title: "కాపీరైట్ సమస్యలు లేకుండా తెలుగు ఎడ్యుకేషన్ కంటెంట్ రూపొందించే చెక్‌లిస్ట్",
    body: "1) మీ స్వంత స్క్రిప్ట్ & స్క్రీన్ రికార్డింగ్ వాడండి. 2) మూడవ పక్ష వీడియోలను అనుమతి లేకుండా రీ-అప్‌లోడ్ చేయకండి. 3) CC0 లేదా CC-BY-4.0 వనరులను వాడితే తప్పనిసరిగా ఆథర్ పేరు (Attribution) ఇవ్వండి.",
    category: "resources",
    authorId: "mem-ananya",
    authorName: "Ananya Reddy",
    authorHandle: "@ananya_dev",
    authorRole: "Mentor",
    createdAt: "2026-12-08T07:10:00.000Z",
    likes: 34,
    comments: [],
    tags: ["CopyrightSafe", "CC-BY", "Guidelines"],
  },
];

export const SEED_EVENTS: CalendarEvent[] = [
  {
    id: "evt-telugu-web-jam",
    title: {
      te: "వీకెండ్ తెలుగు వెబ్ బిల్డ్ జామ్ (Live)",
      en: "Weekend Telugu Web Build Jam (Live)",
    },
    description: {
      te: "Next.js & Tailwind తో ఒక లైవ్ ఓపెన్-సోర్స్ ఫీచర్‌ను కలిసి నిర్మిద్దాం.",
      en: "Ship a live open-source Next.js + Tailwind feature together in Telugu.",
    },
    startsAtIso: "2026-12-12T13:30:00.000Z",
    durationMinutes: 90,
    host: "Ananya Reddy (@ananya_dev)",
    mode: "Live Telugu Stream",
    joinUrl: "https://github.com/praveenkumar2014",
    rsvpCount: 64,
  },
  {
    id: "evt-studio-workshop",
    title: {
      te: "GS తెలుగు స్టూడియో & WebVTT వర్క్‌షాప్",
      en: "GS Telugu Studio & WebVTT Workshop",
    },
    description: {
      te: "మీ స్వంత పాఠాలకు తెలుగు క్యాప్షన్లు & వాయిస్-ఓవర్ జోడించే ప్రాక్టికల్ సెషన్.",
      en: "Hands-on session for adding Telugu captions and narration to original lessons.",
    },
    startsAtIso: "2026-12-15T14:00:00.000Z",
    durationMinutes: 60,
    host: "Karthik Varma (@karthik_ai)",
    mode: "Workshop",
    joinUrl: "https://github.com/praveenkumar2014",
    rsvpCount: 41,
  },
  {
    id: "evt-office-hours",
    title: {
      te: "GS ఓపెన్ ఆఫీస్ అవర్స్ & కోడ్ రివ్యూ",
      en: "GS Open Office Hours & Code Review",
    },
    description: {
      te: "మీ GitHub PRలు, Vercel డిప్లాయ్‌మెంట్లు మరియు కెరీర్ సందేహాలకు ప్రత్యక్ష సమాధానాలు.",
      en: "Live answers for your GitHub PRs, Vercel deploys, and architecture questions.",
    },
    startsAtIso: "2026-12-18T15:00:00.000Z",
    durationMinutes: 60,
    host: "GS Founder (@gs-founder)",
    mode: "Open Office Hours",
    joinUrl: "https://github.com/praveenkumar2014",
    rsvpCount: 52,
  },
];

export const PLATFORM_ROUTES: PlatformRoute[] = [
  {
    path: "/",
    title: { te: "కమ్యూనిటీ ఫీడ్", en: "Community Feed" },
    kind: "Page",
    description: {
      te: "పోస్టులు, వర్గాలు, లైకులు, వ్యాఖ్యలు మరియు శోధనతో ప్రధాన కమ్యూనిటీ హబ్.",
      en: "Primary community hub with categories, likes, comments, and search.",
    },
  },
  {
    path: "/classroom",
    title: { te: "తరగతి గది (కోర్సుల జాబితా)", en: "Classroom Course Catalog" },
    kind: "Page",
    description: {
      te: "GS తెలుగు వీడియో కోర్సులు, ప్రోగ్రెస్ ట్రాకింగ్ మరియు లైసెన్స్ వివరాలు.",
      en: "GS Telugu course catalog with completion progress and license tags.",
    },
  },
  {
    path: "/classroom/[courseSlug]",
    title: { te: "కోర్సు అవలోకనం", en: "Course Overview" },
    kind: "Dynamic",
    description: {
      te: "మాడ్యూల్స్, పాఠాలు మరియు నేరుగా ప్లేయర్‌లోకి వెళ్లే లింక్‌లు.",
      en: "Module breakdown and direct entry into lesson player.",
    },
  },
  {
    path: "/classroom/[courseSlug]/[lessonId]",
    title: { te: "తెలుగు వీడియో లెసన్ ప్లేయర్", en: "Telugu Video Lesson Player" },
    kind: "Dynamic",
    description: {
      te: "చాప్టర్లు, WebVTT తెలుగు సబ్‌టైటిల్స్, వాయిస్ నెరేషన్ మరియు ట్రాన్స్‌క్రిప్ట్.",
      en: "Chapters, WebVTT Telugu captions, voice narration, and full transcript.",
    },
  },
  {
    path: "/calendar",
    title: { te: "లైవ్ సెషన్ క్యాలెండర్", en: "Live Sessions Calendar" },
    kind: "Page",
    description: {
      te: "రాబోయే తెలుగు లైవ్ సెషన్లు, RSVP మరియు .ics ఎక్స్‌పోర్ట్.",
      en: "Upcoming Telugu live sessions with RSVP toggle and .ics download.",
    },
  },
  {
    path: "/members",
    title: { te: "సభ్యుల డైరెక్టరీ", en: "Members Directory" },
    kind: "Page",
    description: {
      te: "రోల్స్, ప్రాంతం మరియు పాయింట్లతో సభ్యుల శోధన.",
      en: "Searchable directory of founders, mentors, builders, and learners.",
    },
  },
  {
    path: "/leaderboard",
    title: { te: "లీడర్‌బోర్డ్ & స్థాయిలు", en: "Leaderboard & Levels" },
    kind: "Page",
    description: {
      te: "9-స్థాయిల GS గేమిఫికేషన్ మరియు ర్యాంకింగ్స్.",
      en: "9-tier GS progression levels and community rankings.",
    },
  },
  {
    path: "/studio",
    title: { te: "GS తెలుగు స్టూడియో", en: "GS Telugu Studio" },
    kind: "Page",
    description: {
      te: "స్వంత కోర్సులు, తెలుగు క్యాప్షన్లు (.vtt) మరియు వాయిస్ ప్రివ్యూ సృష్టికర్త టూల్.",
      en: "Create original courses, author Telugu .vtt captions, and preview audio.",
    },
  },
  {
    path: "/spec",
    title: { te: "వర్క్‌స్పెక్ & URL మ్యాప్", en: "Workspec & URL Map" },
    kind: "Page",
    description: {
      te: "ప్లాట్‌ఫారమ్ ఆర్కిటెక్చర్, అన్ని URL రూట్‌లు, API కాంట్రాక్ట్ మరియు లైసెన్స్ డాక్స్.",
      en: "Platform architecture, complete URL map, API contract, and MIT docs.",
    },
  },
  {
    path: "/api/health",
    title: { te: "హెల్త్ చెక్ API", en: "Health Check API" },
    kind: "API",
    description: {
      te: "డిప్లాయ్‌మెంట్ స్థితి మరియు వెర్షన్ తనిఖీ.",
      en: "Deployment health and uptime verification endpoint.",
    },
  },
  {
    path: "/api/posts",
    title: { te: "కమ్యూనిటీ పోస్టుల API", en: "Community Posts API" },
    kind: "API",
    description: {
      te: "GET / POST / PATCH కమ్యూనిటీ పోస్టులు, లైకులు మరియు వ్యాఖ్యలు.",
      en: "GET / POST / PATCH community posts, likes, and comments.",
    },
  },
  {
    path: "/api/courses",
    title: { te: "కోర్సుల API", en: "Courses API" },
    kind: "API",
    description: {
      te: "GET / POST GS విద్యా ఓపెన్-సోర్స్ తెలుగు కోర్సులు.",
      en: "GET / POST GS Vidya open-source Telugu courses.",
    },
  },
  {
    path: "/api/events",
    title: { te: "ఈవెంట్స్ & RSVP API", en: "Events & RSVP API" },
    kind: "API",
    description: {
      te: "GET / POST క్యాలెండర్ ఈవెంట్‌లు మరియు RSVP స్థితి.",
      en: "GET / POST calendar events and RSVP toggles.",
    },
  },
  {
    path: "/sitemap.xml",
    title: { te: "XML సైట్‌మ్యాప్", en: "Dynamic XML Sitemap" },
    kind: "SEO",
    description: {
      te: "అన్ని కోర్సులు మరియు పాఠాల కోసం ఆటోమేటిక్ SEO సైట్‌మ్యాప్.",
      en: "Auto-generated SEO sitemap covering every course and lesson URL.",
    },
  },
];
