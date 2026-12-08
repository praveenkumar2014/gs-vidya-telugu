import { Locale, LocalizedText } from "./types";

const UI_STRINGS = {
  brandName: { te: "GS విద్యా", en: "GS Vidya" },
  brandTagline: {
    te: "తెలుగులో ఓపెన్-సోర్స్ కమ్యూనిటీ & వీడియో లెర్నింగ్",
    en: "Open-Source Telugu Community & Video Learning",
  },
  navCommunity: { te: "కమ్యూనిటీ", en: "Community" },
  navClassroom: { te: "తరగతి గది", en: "Classroom" },
  navCalendar: { te: "క్యాలెండర్", en: "Calendar" },
  navMembers: { te: "సభ్యులు", en: "Members" },
  navLeaderboard: { te: "లీడర్‌బోర్డ్", en: "Leaderboard" },
  navStudio: { te: "తెలుగు స్టూడియో", en: "Telugu Studio" },
  navSpec: { te: "వర్క్‌స్పెక్ & URLs", en: "Workspec & URLs" },
  searchPlaceholder: {
    te: "కోర్సులు, పోస్టులు, సభ్యులను వెతకండి...",
    en: "Search courses, posts, members...",
  },
  createPost: { te: "కొత్త పోస్ట్ రాయండి", en: "Write a post" },
  postTitlePlaceholder: {
    te: "శీర్షిక (ఉదా: నా మొదటి తెలుగు వెబ్ యాప్ లైవ్ అయ్యింది!)",
    en: "Post title (e.g. Launched my first Telugu web app!)",
  },
  postBodyPlaceholder: {
    te: "మీ ప్రశ్న, విజయం లేదా వనరును కమ్యూనిటీతో పంచుకోండి...",
    en: "Share your question, win, or open-source resource...",
  },
  publishPost: { te: "పోస్ట్ ప్రచురించు", en: "Publish post" },
  categoryAll: { te: "అన్నీ", en: "All" },
  categoryAnnouncements: { te: "ప్రకటనలు", en: "Announcements" },
  categoryQa: { te: "సందేహాలు", en: "Q&A" },
  categoryWins: { te: "విజయాలు", en: "Wins" },
  categoryResources: { te: "వనరులు", en: "Resources" },
  sortHot: { te: "ట్రెండింగ్", en: "Trending" },
  sortNew: { te: "కొత్తవి", en: "Newest" },
  sortTop: { te: "అత్యధిక లైకులు", en: "Top" },
  pinnedBadge: { te: "పిన్ చేసినది", en: "Pinned" },
  commentsLabel: { te: "వ్యాఖ్యలు", en: "Comments" },
  addCommentPlaceholder: { te: "వ్యాఖ్య రాయండి...", en: "Write a comment..." },
  submitComment: { te: "పంపు", en: "Reply" },
  markComplete: { te: "పూర్తయినట్లు గుర్తించు", en: "Mark complete" },
  completedBadge: { te: "పూర్తయింది", en: "Completed" },
  playTeluguVoice: { te: "తెలుగు వాయిస్ వినండి", en: "Play Telugu voice" },
  stopTeluguVoice: { te: "వాయిస్ ఆపండి", en: "Stop voice" },
  downloadVtt: { te: "తెలుగు .VTT డౌన్‌లోడ్", en: "Download Telugu .VTT" },
  subtitlesOn: { te: "తెలుగు సబ్‌టైటిల్స్: ఆన్", en: "Telugu CC: ON" },
  subtitlesOff: { te: "తెలుగు సబ్‌టైటిల్స్: ఆఫ్", en: "Telugu CC: OFF" },
  rsvpButton: { te: "హాజరవుతాను (RSVP)", en: "Going (RSVP)" },
  rsvpedButton: { te: "నమోదు పూర్తయింది ✓", en: "Registered ✓" },
  downloadIcs: { te: "క్యాలెండర్‌కు (.ics) జతచేయి", en: "Add to calendar (.ics)" },
  copyrightSafeNote: {
    te: "100% స్వంత & ఓపెన్-లైసెన్స్ (MIT / CC-BY) తెలుగు కంటెంట్ — కాపీరైట్ సమస్యలు లేవు.",
    en: "100% original & open-licensed (MIT / CC-BY) Telugu curriculum — zero copyright risk.",
  },
} as const;

export type UiKey = keyof typeof UI_STRINGS;

export function t(locale: Locale, key: UiKey): string {
  return UI_STRINGS[key][locale];
}

export function pickText(locale: Locale, text: LocalizedText): string {
  return locale === "te" ? text.te : text.en;
}
