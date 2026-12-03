// One source for facts that appear on several pages, so a price or a link changes in one place.
// Every product fact here was checked against the app repo (zen-teleprompter: CHANGELOG.md through
// 1.5.7, the en Localizable.strings) on 1 Dec 2026.

export const SITE_URL = "https://thezenprompter.com";
export const SITE_NAME = "Zen Teleprompter: Video Editor";
export const APP_ID = "6761758929";
// The full listing URL from Apple's lookup API (26 Nov 2026). On zenpasswords.com the short form
// (apps.apple.com/app/id…) showed "An Error Occurred" in Chrome, so the full one is used here too.
export const APP_STORE_URL = `https://apps.apple.com/us/app/zen-teleprompter-video-editor/id${APP_ID}`;
export const SUPPORT_EMAIL = "hello@zenproducts.ai";

// The founder, named on every blog post, feature and comparison page, and on /about. Profiles are
// the ones his own site lists in its Person markup (thekgaurav.com, read 26 Nov 2026); X and
// Dribbble answered 200 with his name that day, LinkedIn sits behind a login wall.
export const FOUNDER = {
  name: "Kumar Gaurav",
  page: "/about",
  profiles: [
    { label: "thekgaurav.com", href: "https://www.thekgaurav.com" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/itsmekgaurav/" },
    { label: "X", href: "https://x.com/itsmekgaurav" },
    { label: "Dribbble", href: "https://dribbble.com/itsmekgaurav" },
  ],
} as const;
// Legal text lives on zenproducts.ai (the URLs the App Store listing points at); this site does not
// carry its own copy, so there is one version to keep correct.
export const PRIVACY_URL = "https://www.zenproducts.ai/apps/zen-teleprompter/privacy";
export const TERMS_URL = "https://www.zenproducts.ai/apps/zen-teleprompter/terms";
export const APPLE_EULA_URL = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";

// The site never states a price (the owner's call, 1 Dec 2026): prices differ by country, and some
// countries get the monthly plan only. The App Store shows each person their own price. There are
// deliberately no price fields here, so a page cannot print one without adding it back on purpose.
export const PLAN = {
  trialDays: 3,
} as const;

// The fourteen app languages (App Store lookup, languageCodesISO2A, 26 Nov 2026).
export const LANGUAGES = [
  "English", "Spanish", "Portuguese (Brazil)", "Arabic", "Czech", "Hungarian", "Indonesian",
  "Malay", "Romanian", "Russian", "Thai", "Turkish", "Ukrainian", "Vietnamese",
] as const;

// The twelve styles, as the app names them (video_style_* strings). Since 1.5.5 one style draws the
// title, the visuals and the ending; the old title themes (Glass, Serif, Sticker, Typewriter) are gone.
export const THEMES = [
  "Slate", "Glow", "Clapper", "Outline", "Highlighter", "Lower third",
  "Stack", "Frosted", "Word by word", "Paper", "Pop", "Terminal",
] as const;

// Finish my video, grouped the way the app groups it: Cut, Sound, Finish (1.5.7).
export const FIX = {
  cut: [
    { t: "Retakes", d: "Lines you said twice. Your last try stays." },
    { t: "Silences", d: "Dead air at the start, the end and in long pauses." },
    { t: "Filler words", d: "Um, uh and the rest." },
  ],
  sound: [
    { t: "Uneven level", d: "Your voice evened out." },
    { t: "Music", d: "Picked for the mood, under your voice." },
  ],
  finish: [
    { t: "Karaoke captions", d: "Each word lights up as you say it." },
    { t: "A cover", d: "The best frame of the take." },
    { t: "An opening title", d: "In one of 12 styles." },
    { t: "Zooms", d: "On the lines that matter." },
    { t: "Key phrases", d: "Your words that matter pop up as you say them." },
    { t: "Visuals from your script", d: "Charts, numbers and lists, each one yours to edit." },
    { t: "An ending card", d: "To close the video." },
  ],
  write: [
    { t: "Reels", d: "Post words" },
    { t: "TikTok", d: "Post words" },
    { t: "YouTube", d: "Post words" },
  ],
} as const;

export const FAQ: { q: string; a: string }[] = [
  {
    q: "Can people tell I'm reading?",
    a: "The script sits on a reading line just under the camera, so your eyes stay close to the lens while you read.",
  },
  {
    q: "What does Finish my video change?",
    a: "It cuts retakes, silences and filler words, evens out your voice, then adds captions, music, a cover, a title, zooms, visuals from your script and an ending card, and writes your post. It runs only when you tap it. Each change has its own switch, every visual can be edited, and anything you already set stays as you set it.",
  },
  {
    q: "Does it follow my voice?",
    a: "Yes. Turn on Follow my voice and the script moves when you speak and waits when you stop. Speech is recognised on your iPhone.",
  },
  {
    q: "Do I need a teleprompter rig?",
    a: "No. Use the front camera with your script on top, or the Teleprompter mode, mirrored for teleprompter glass.",
  },
  {
    q: "How does the free trial work?",
    a: "You get 3 days with everything unlocked. Videos you export during the trial carry a small Zen mark; subscribe and it goes. We remind you on day 2. Cancel in your Apple account before the trial ends and you pay nothing.",
  },
  {
    q: "What does it run on?",
    a: "iPhone and iPad with iOS 17 or later, and Apple Watch as a remote. The app is in 14 languages.",
  },
];

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
/** House date style: "26 NOV 2026". Spelled out by hand so September never reads "SEPT". */
export const fmtDate = (d: string) => {
  const [y, m, day] = d.slice(0, 10).split("-");
  return `${Number(day)} ${MONTHS[Number(m) - 1]} ${y}`;
};
