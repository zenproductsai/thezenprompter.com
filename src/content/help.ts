import { PRIVACY_URL } from "./site";

// Help centre. One task per article, for someone who has the app and wants to do something now.
// Every claim traces to the app repo (CHANGELOG.md, en Localizable.strings) or a real screenshot from
// the release capture (1 Dec 2026, 1.5.7). Re-check and bump `reviewed` when the app changes.

export type Inline = string | { text: string; href: string };
export type Block =
  | { type: "p"; parts: Inline[] }
  | { type: "h2"; id: string; text: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: { title: string; body: string }[] }
  | { type: "note"; title: string; body: string }
  /** A real screenshot from public/shots. Never a mock-up. */
  | { type: "shot"; src: string; alt: string; caption: string };

export type HelpCategory = "start" | "read" | "record" | "edit" | "remotes" | "account";

export type HelpArticle = {
  slug: string;
  category: HelpCategory;
  title: string;
  summary: string;
  /** The direct answer under the title. Answers the title on its own. */
  answer: string;
  blocks: Block[];
  reviewed: string;
};

export const HELP_CATEGORIES: { id: HelpCategory; name: string; icon: string }[] = [
  { id: "start", name: "Get started", icon: "device-mobile" },
  { id: "read", name: "Read", icon: "eye" },
  { id: "record", name: "Record", icon: "film-slate" },
  { id: "edit", name: "Fix and finish", icon: "sparkle" },
  { id: "remotes", name: "Remotes", icon: "watch" },
  { id: "account", name: "Plan, privacy, languages", icon: "lock-key" },
];

const R = "2026-11-26";
const R17 = "2026-12-01";
const R18 = "2026-12-04";

export const HELP: HelpArticle[] = [
  {
    slug: "first-take",
    category: "start",
    title: "Get started and record your first take",
    summary: "Write or import a script, open the prompter and record.",
    answer:
      "Open a script and tap Start teleprompter. Pick Teleprompter for glass or Selfie-style prompter for the front camera, then record. When the take is done, open it and tap Finish my video.",
    blocks: [
      { type: "h2", id: "script", text: "Get a script in" },
      {
        type: "list",
        items: [
          "Write one: Scripts, then + and New script. Start from a blank page or a template.",
          "Import one: Import text file takes Text, RTF, PDF or Markdown. From a web page pulls the article text from a link.",
          "Ask for one: Write with AI opens AI Script Studio, which writes to your length, tone and reading pace.",
        ],
      },
      { type: "shot", src: "/shots/import-1512.webp", alt: "The Add script sheet with New script, Import text file and From a web page", caption: "Scripts, then +." },
      { type: "h2", id: "read", text: "Read it to camera" },
      {
        type: "steps",
        items: [
          { title: "Open the script", body: "Tap it in Scripts or Recent scripts on Home." },
          { title: "Tap Start teleprompter", body: "Choose Teleprompter (mirrored for teleprompter glass) or Selfie-style prompter (front camera, script on top)." },
          { title: "Record", body: "Tap Record. A 3 second countdown runs, then the take starts." },
        ],
      },
      { type: "h2", id: "finish", text: "Finish it" },
      {
        type: "p",
        parts: ["Your take is saved in Recordings and under the script. Open it and tap Finish my video. ", { text: "What Finish my video changes", href: "/help/fix-everything" }, "."],
      },
    ],
    reviewed: R,
  },
  {
    slug: "teleprompter",
    category: "read",
    title: "Use the teleprompter",
    summary: "The reading line, speed, mirroring and text.",
    answer:
      "The line you are reading sits just under the camera, so your eyes stay close to the lens. Set the speed with minus and plus on the stage, from 0.5x to 2x in quarter steps, or turn on Follow my voice and let it move with you.",
    blocks: [
      { type: "shot", src: "/shots/selfie-take-1512.webp", alt: "The Selfie-style prompter during a take: the script in large words over the front camera's picture, the time recorded, and Done recording", caption: "The script starts right under the camera." },
      { type: "h2", id: "speed", text: "Speed" },
      { type: "p", parts: ["Tap minus or plus on the stage. 1x is the reading pace you set, and the range is 0.5x to 2x in quarter steps. Scrolling eases in over the first 3 seconds."] },
      { type: "h2", id: "mirror", text: "Teleprompter glass" },
      { type: "p", parts: ["Teleprompter mode opens mirrored, so the text reads correctly in the glass. One switch turns mirroring off if you read straight from the screen."] },
      { type: "shot", src: "/shots/prompter-ready-1512.webp", alt: "Teleprompter mode before Play: the script on the reading line, the level and voice bar, speed 2x, settings and more", caption: "Teleprompter mode with the flip off, reading straight from the screen." },
      { type: "h2", id: "level", text: "Level and voice bar" },
      { type: "p", parts: ["The small bar by the title shows two things. The level turns yellow when your phone is straight. The voice bar is yellow while you speak, and changes colour when you are too quiet or too loud. Turn it off with Level and voice bar in the settings."] },
      { type: "h2", id: "text", text: "Text" },
      { type: "list", items: ["Typeface: Inter, Literata or Lexend Deca.", "Alignment: centre, left or right. Right suits Arabic, Urdu and Hebrew scripts.", "Size and line height.", "Words you have said turn gold; the one you are on is bold.", "Long scripts stay smooth, however long they run."] },
      { type: "h2", id: "chapters", text: "Jump between chapters" },
      { type: "p", parts: ["Double-tap the top half of the stage for the previous chapter and the bottom half for the next. On a remote, press up or down twice."] },
    ],
    reviewed: R18,
  },
  {
    slug: "follow-my-voice",
    category: "read",
    title: "Let the script follow your voice",
    summary: "Speak and it moves. Stop and it waits.",
    answer:
      "Turn on Follow my voice in the prompter's settings. The script moves only when you speak and holds when you pause. Speech is recognised on your iPhone, and the audio is not sent anywhere.",
    blocks: [
      { type: "steps", items: [
        { title: "Open the prompter settings", body: "Tap the gear on the stage." },
        { title: "Turn on Follow my voice", body: "Allow speech recognition when iOS asks. It is needed to hear where you are." },
        { title: "Start reading", body: "The script scrolls to your last line, then stops." },
      ] },
      { type: "h2", id: "language", text: "Languages" },
      { type: "p", parts: ["It listens in your script's language, not your phone's. Where your iPhone cannot recognise a language on the device, the feature does not run."] },
      { type: "h2", id: "tips", text: "When it loses you" },
      { type: "list", items: ["Read the words as written. Numbers work as digits or words.", "Notes in curly braces are skipped, so stage directions never stall it."] },
      { type: "p", parts: [{ text: "Mark pauses and notes in a script", href: "/help/script-marks" }] },
    ],
    reviewed: R,
  },
  {
    slug: "script-marks",
    category: "read",
    title: "Mark pauses and notes in a script",
    summary: "Curly braces for anything you do but don't say.",
    answer:
      "Put anything you do but don't say in curly braces, like {smile} or {hold up the box}. The prompter dims it and Follow my voice skips it. Timing cues such as {PAUSE 2} or {BEAT} work the same way.",
    blocks: [
      { type: "h2", id: "cues", text: "The cues" },
      { type: "list", items: ["{note}: dimmed, never said.", "{PAUSE 2}: a pause of two seconds.", "{BEAT}: a short beat.", "{SLOW}, {FAST} and {NORMAL}: change pace from that point.", "[blank]: tinted, and read out."] },
      { type: "p", parts: ["Everything else, parentheses included, is speech. The { } button in the editor's toolbar opens the marks guide."] },
    ],
    reviewed: R,
  },
  {
    slug: "selfie-take",
    category: "record",
    title: "Record a selfie take",
    summary: "Front camera, script under the lens, one button.",
    answer:
      "Choose Selfie-style prompter, then tap Record. Your script starts right under the camera. Three seconds into a take the controls clear away, leaving Discard and Stop; tap the screen to bring them back.",
    blocks: [
      { type: "shot", src: "/shots/selfie-pace-1512.webp", alt: "Selfie prompter settings: the Record tab with Lock color while recording and the screen ring light", caption: "Settings: Record, Text, Reading." },
      { type: "h2", id: "before", text: "Before you record" },
      { type: "list", items: ["A warning shows when the room is too dark.", "Ring light: the screen edges add fill light. Off, Soft, Medium or Max.", "Flip between front and back camera before a take."] },
      { type: "h2", id: "during", text: "During a take" },
      { type: "list", items: ["A 3 second countdown, then recording starts.", "Discard throws the take away. Stop keeps it.", "The level and voice bar at the top says when your phone is crooked and when you are too quiet or too loud. Level and voice bar in the settings turns it off.", "If your iPhone gets too hot, recording stops and the take is saved."] },
      { type: "shot", src: "/shots/selfie-level-1512.webp", alt: "A selfie take at 0:47 with the level and voice bar at the top right, the script in large words, and Done recording", caption: "The level and voice bar, top right." },
      { type: "h2", id: "quality", text: "Quality" },
      { type: "p", parts: ["Settings, Recording quality: 720p, 1080p or 4K, at 30 or 60 fps, where your camera supports it. 1080p at 30 fps is the default."] },
      { type: "p", parts: ["Every take gets a number that never changes, even if you delete others."] },
    ],
    reviewed: R18,
  },
  {
    slug: "import-video",
    category: "record",
    title: "Import a video from Photos or Files",
    summary: "Bring in a video you filmed elsewhere and edit it.",
    answer:
      "Tap Edit a video on Home, or Import in Recordings, and pick a video from Photos or Files. It opens straight in the editor and is transcribed, so captions and Finish my video work on it too.",
    blocks: [
      { type: "steps", items: [
        { title: "Tap Edit a video or Import", body: "Home has Edit a video. Recordings has Import." },
        { title: "Pick the video", body: "From Photos, or from Files, including iCloud Drive and other apps. The app needs no access to your whole photo library." },
        { title: "Edit", body: "It opens in the editor. The app names it from its first sentence." },
      ] },
      { type: "note", title: "No script", body: "An imported video has no script, so retakes are found by the AI when you tap Finish my video, and post words are written from the transcript." },
    ],
    reviewed: R17,
  },
  {
    slug: "fix-everything",
    category: "edit",
    title: "What Finish my video changes",
    summary: "Every cut and every addition, and how to undo one.",
    answer:
      "Tap Finish my video and it reads the whole take in one go, works through Cut, Sound, Look, On screen and Share, and cuts retakes, silences and filler words, evens out your voice and finishes the video with captions, music, a cover, a title, zooms, visuals from your script and an ending card. It runs only when you tap it, and you can change everything it did.",
    blocks: [
      { type: "shot", src: "/shots/take-1512.webp", alt: "Your take, read: Cut, Sound and Finish list what Finish my video will change, 1:27 down to 1:26, with Finish my video and Edit it myself", caption: "Before you tap: what it will change, and the new length." },
      { type: "h2", id: "cut", text: "Cut" },
      { type: "list", items: ["Retakes. With a script, it follows your words through the script and keeps your last try. Without one, it asks the AI.", "Silences at both ends and long pauses.", "Filler words like um and uh."] },
      { type: "h2", id: "sound", text: "Sound" },
      { type: "list", items: ["Uneven level, evened out.", "Music picked for the mood, under your voice."] },
      { type: "h2", id: "finish", text: "Finish" },
      { type: "list", items: ["Karaoke captions.", "A cover from the best frame.", "An opening title and an ending card, in one of 12 styles.", "Zooms on the lines that matter, with a soft sound.", "Key phrases that pop up word by word as you say them.", "Visuals from your script: numbers that count up, line trends, lists, steps, quotes and more.", "Words on screen placed clear of your face.", "The words for your post, for Reels, TikTok and YouTube."] },
      { type: "h2", id: "kept", text: "What it leaves alone" },
      { type: "p", parts: ["A setting you already changed stays yours. Review shows the old and new length and lists every fix."] },
      { type: "h2", id: "undo", text: "Turn one change off" },
      { type: "p", parts: ["Review groups the fixes as Cut, Sound and Finish, each with its own switch. Turn one off and the rest stay. The editor's tools sit under the video: Captions, Style, Add, Look, Audio and More, and in the take itself you tap a word to cut it."] },
      { type: "h2", id: "edit", text: "Change what the AI suggested" },
      { type: "list", items: ["Tap a visual on the timeline to change its words, numbers or list items on its card.", "Drag a bar to move it. Drag a yellow end to trim it.", "Add, Visual makes a new one at the playhead. Type turns one visual into another kind.", "What you type stays yours, even when you run Finish my video again or tap Redo with AI."] },
      { type: "shot", src: "/shots/editor-more-1512.webp", alt: "The editor's More sheet: Trim, split and speed for clean up, dead air, retakes and fillers, then Script check, Jump to script and Delivery", caption: "More: trim, split and speed by hand." },
    ],
    reviewed: R17,
  },
  {
    slug: "captions",
    category: "edit",
    title: "Add captions",
    summary: "Normal or Karaoke, burned in or as a file.",
    answer:
      "Open a take, go to Captions and pick a style: Karaoke, where each word lights up as you say it, or Normal. Burn them into the video, or export an .srt file.",
    blocks: [
      { type: "shot", src: "/shots/captions-1512.webp", alt: "The Captions sheet: Off, Burn in or SRT file, and the script on the picture: None, Full script or Cue lines", caption: "Burn them in, or export an .srt file." },
      { type: "list", items: ["Captions come from what you said. With a script, words are spelled the way the script wrote them, even when you said them your own way.", "Karaoke is the default for new takes.", "Captions skip words that were cut, and stay in sync at any playback speed.", "Imported videos get captions from what you said.", "The full-screen player shows them at the size they export."] },
      { type: "h2", id: "spelling", text: "Fix a misheard word" },
      { type: "p", parts: ["Your script's spelling and your own name are used wherever the speech matches them. For anything else, press and hold the word on the track, type it right, and choose whether to fix it once or everywhere in the take. Captions, key phrases, titles and your post all change with it."] },
    ],
    reviewed: R17,
  },
  {
    slug: "photos-and-clips",
    category: "edit",
    title: "Add a photo or clip",
    summary: "Your own pictures over the take, kept off your face.",
    answer:
      "In the editor, tap Add, then Photo or clip, and pick one from Photos. It is placed at the playhead for 3 seconds. Drag it on the picture, pull its corner to resize it, or choose Full screen. Its row on the timeline moves and trims it.",
    blocks: [
      { type: "shot", src: "/shots/broll-1512.webp", alt: "The editor with a photo on the frame above the presenter, and its own row on the timeline under the words, 3.0 s long", caption: "The photo's row sits under the words." },
      { type: "steps", items: [
        { title: "Tap Add, then Photo or clip", body: "Pick a photo or a video. The app needs no access to your whole library." },
        { title: "Place it", body: "On the frame: drag it or pull its corner. Full screen: it covers the picture while your voice goes on." },
        { title: "Time it", body: "On its row, drag it to move it and drag an end to trim it. A clip can't run longer than itself." },
      ] },
      { type: "h2", id: "settings", text: "Its settings" },
      { type: "p", parts: ["Tap it on the row, then tap again, or tap Edit."] },
      { type: "list", items: ["Keep off my face: on from the start. Let go on your face or the captions and it moves to a clear spot.", "Motion: Zoom in, Zoom out, Pan, Pop or a fade.", "Add keyframe: move or resize it over time.", "Remove green: clears a green background.", "Remove: takes it out."] },
      { type: "shot", src: "/shots/photo-motion-1512.webp", alt: "The Photo or clip sheet: Add keyframe, Keep off my face on, Motion with None, Zoom in, Zoom out and Pan, and Remove green", caption: "The settings for one photo." },
      { type: "note", title: "Sound", body: "A clip plays muted. Its sound never reaches your video." },
    ],
    reviewed: R18,
  },
  {
    slug: "titles-and-story-moments",
    category: "edit",
    title: "Styles and visuals",
    summary: "Twelve styles, and visuals from your script.",
    answer:
      "One style draws the opening title, the visuals and the ending card, and there are 12. The first time you tap Finish my video you pick one, with the AI's pick marked, and later takes use it. Change it any time under Style. Visuals put your numbers, lists and key lines on screen as you say them, and you can edit every one.",
    blocks: [
      { type: "shot", src: "/shots/style-sheet-1512.webp", alt: "The Style sheet: styles Slate, Glow, Clapper and Outline with Slate picked, and colours", caption: "Style: one look, in its own colour or yours." },
      { type: "h2", id: "themes", text: "The 12 styles" },
      { type: "list", items: ["Slate, Glow, Clapper, Outline", "Highlighter, Lower third, Stack, Frosted", "Word by word, Paper, Pop, Terminal"] },
      { type: "h2", id: "moments", text: "Visuals" },
      { type: "p", parts: ["Your script brings its own visuals: numbers that count up, line trends and bar comparisons, lists and steps, quotes, versus, timelines and more. They sit on their own row of the timeline. Tap one to change its words on its card, drag it to move it, or drag an end to trim it. Add, Visual makes a new one at the playhead."] },
      { type: "note", title: "Only what you said or wrote", body: "A visual shows only words you said or wrote. Figures you did not say are never added, and what you type on a card stays yours." },
    ],
    reviewed: R17,
  },
  {
    slug: "export-and-post",
    category: "edit",
    title: "Export and copy your post words",
    summary: "Pick a shape, save to Photos, copy the post.",
    answer:
      "Open Export, pick a shape and tap Export video. It shows its progress and saves to Photos. The export sheet also shows the post words for Reels, TikTok and YouTube, each with Copy.",
    blocks: [
      { type: "h2", id: "shape", text: "Shapes" },
      { type: "list", items: ["Vertical: Reels, TikTok, Shorts.", "Wide: YouTube, courses.", "Square: Feed, LinkedIn.", "Original: as you recorded it."] },
      { type: "shot", src: "/shots/export-sheet-1512.webp", alt: "The Export sheet: Vertical, Wide, Square or Original, what is in the video, then Cover, Find my Short and Post copy", caption: "Pick where it is going, then Export video." },
      { type: "h2", id: "post", text: "Post words" },
      { type: "p", parts: ["They are written from the words the finished video keeps, with a caption and hashtags for each platform. Find my Short picks the strongest part of the take, upright with captions."] },
      { type: "h2", id: "trial", text: "During the free trial" },
      { type: "p", parts: ["Videos you export in the trial carry a small Zen badge in a corner and a short ending card. Subscribe and they go, and videos you made during the trial export clean."] },
    ],
    reviewed: R17,
  },
  {
    slug: "remotes",
    category: "remotes",
    title: "Use Apple Watch or a Bluetooth remote",
    summary: "Play, pause and change chapter from across the room.",
    answer:
      "Open the app on your Apple Watch to play, pause and jump between sections, and to see when a take is recording. For a Bluetooth remote, pair it, then open Settings, Remote to test it and set what each button does.",
    blocks: [
      { type: "shot", src: "/shots/watch.jpg", alt: "The Apple Watch remote playing a script", caption: "The Watch remote." },
      { type: "h2", id: "watch", text: "Apple Watch" },
      { type: "p", parts: ["The Watch app comes with the iPhone app and needs watchOS 10 or later. It controls whichever prompter is open."] },
      { type: "h2", id: "bluetooth", text: "Bluetooth remotes" },
      { type: "list", items: ["Bluetooth teleprompter remotes, including NEEWER's, connect from Settings, Remote.", "Settings, Remote shows the status and a live tester. Tap Change to set what a button does.", "Press up or down twice to change chapter."] },
    ],
    reviewed: R,
  },
  {
    slug: "subscription",
    category: "account",
    title: "Manage, restore or cancel your subscription",
    summary: "Cancel, restore, redeem a code, and the Zen mark.",
    // No prices, plans or trial schedule on the site (owner, 5 Dec 2026). The App Store shows each
    // person their own before they confirm, so this article only says where to manage it.
    answer:
      "Your subscription is billed through your Apple account, and the App Store shows your plan and price before you confirm. Cancel any time in your Apple account; restore a purchase or redeem a code from the plans screen.",
    blocks: [
      { type: "h2", id: "cancel", text: "Cancel or change plan" },
      { type: "p", parts: ["Settings on your iPhone, your name, Subscriptions, Studioo. Or in the app: open Zen Premium from Settings and tap Manage subscription."] },
      { type: "h2", id: "restore", text: "Restore" },
      { type: "p", parts: ["Tap Restore purchases on the plans screen. Purchases follow the Apple account used for the App Store, not iCloud."] },
      { type: "h2", id: "mark", text: "The Zen mark on trial videos" },
      { type: "p", parts: ["Videos exported during the trial carry a small Zen badge and a short ending card. Subscribing removes them."] },
      { type: "h2", id: "code", text: "Have a code?" },
      { type: "p", parts: ["Tap Have a code? on any plans screen. ", { text: "Redeem a promo code", href: "/help/promo-code" }, "."] },
      { type: "h2", id: "lapsed", text: "If your plan ends" },
      { type: "p", parts: ["My library stays open: read and copy your scripts, and save your videos to Photos."] },
    ],
    reviewed: R17,
  },
  {
    slug: "promo-code",
    category: "account",
    title: "Redeem a promo code",
    summary: "Have a code? on any plans screen.",
    answer:
      "Tap Have a code? on any plans screen in the app. Apple's code sheet opens: type or paste the code and confirm. The app unlocks as soon as Apple accepts it.",
    blocks: [
      { type: "steps", items: [
        { title: "Open a plans screen", body: "Zen Premium in Settings, the plans you see after setup, or the card shown on a locked feature." },
        { title: "Tap Have a code?", body: "Apple's own sheet for offer codes opens." },
        { title: "Enter the code", body: "Type or paste it and confirm with your Apple account. Zen Premium unlocks straight away." },
      ] },
      { type: "note", title: "If the code does not work", body: "Check it was typed exactly, and that it has not been used or expired. Codes belong to the Apple account that redeems them. Still stuck? Write to hello@zenproducts.ai." },
      { type: "p", parts: [{ text: "Manage, restore or cancel your subscription", href: "/help/subscription" }] },
    ],
    reviewed: R17,
  },
  {
    slug: "privacy-and-ai",
    category: "account",
    title: "Privacy and the AI features",
    summary: "What stays on your iPhone and what leaves it.",
    answer:
      "Your scripts and recordings stay on your device, with optional iCloud sync to your own private iCloud. Nothing is sent to the AI until you tap an AI feature, such as Finish my video or Write it, with one exception in version 1.5.16 and earlier: Today's idea on Home. Then only the words it needs go through our server and back. Our server keeps counts only, never the text.",
    blocks: [
      { type: "h2", id: "device", text: "On your device" },
      { type: "list", items: ["Scripts, stored on the device. iCloud sync, if on, uses your private iCloud.", "Recordings, until you export or save them.", "Speech recognition for Follow my voice and transcripts."] },
      { type: "h2", id: "leaves", text: "What leaves, and when" },
      { type: "p", parts: ["Only when you tap an AI feature, and only for that feature (Today's idea in 1.5.16 and earlier is the one exception, below):"] },
      { type: "list", items: ["AI Script Studio: your brief, or the script you ask to rework, with the length, tone and pace you chose.", "Finish my video, Redo with AI and Try again: the words of the take and its script. Never the video or the audio.", "Post copy: the words the finished video keeps."] },
      { type: "p", parts: ["Today's idea on Home: the topic you picked, the line you added about it, your language, and once you have 3 scripts, the title and first line of your 8 newest. In version 1.5.16 and earlier it asks by itself, at most once a day when Home shows. From 1.5.17 it asks only when you tap."] },
      { type: "p", parts: ["It goes to Zen Services, our server, which passes it to an AI service and returns the result. That service states it does not train on what is sent. The editor keeps the answer beside the recording, so tapping Finish my video again sends nothing, and it is deleted with the recording."] },
      { type: "h2", id: "kept", text: "What our server keeps" },
      { type: "p", parts: ["None of your text. It records an anonymous per-install number, how many times you used the feature this month, and the size and cost of the request."] },
      { type: "h2", id: "off", text: "Turn it off" },
      { type: "p", parts: ["Settings, Studio, AI, Use AI turns every AI request off, Today's idea included. Anonymous usage counts can be switched off in Settings too. ", { text: "Full privacy policy", href: PRIVACY_URL }, "."] },
    ],
    reviewed: "2026-12-22",
  },
  {
    slug: "languages",
    category: "account",
    title: "Languages",
    summary: "The 14 languages, and reading in others.",
    answer:
      "The app is in 14 languages: English, Spanish, Portuguese (Brazil), Arabic, Czech, Hungarian, Indonesian, Malay, Romanian, Russian, Thai, Turkish, Ukrainian and Vietnamese. It follows your iPhone's language.",
    blocks: [
      { type: "list", items: ["The app, the Watch app and the permission prompts are all translated.", "Follow my voice listens in your script's language, wherever your iPhone can recognise it on the device.", "Right alignment suits Arabic, Urdu and Hebrew scripts."] },
    ],
    reviewed: R,
  },
];

export const helpHref = (a: { slug: string }) => `/help/${a.slug}`;
export const findHelp = (slug: string) => HELP.find((a) => a.slug === slug);
export const helpIn = (c: HelpCategory) => HELP.filter((a) => a.category === c);
