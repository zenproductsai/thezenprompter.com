import type { Block } from "./help";

// Blog posts. Practical, for people who film alone. No statistics unless measured or sourced:
// the eye-line table is the app repo's own measurement (CLAUDE.md, "The reading line is the
// eye-line"), from Apple's published iPhone 17 Pro screen size. A comparison with BIGVU was left
// out on purpose: it would need every fact checked against their current site first.

export type Post = {
  slug: string;
  title: string;
  /** The <title>, when the search wording differs from the headline. */
  seoTitle?: string;
  description: string;
  tag: string;
  published: string;
  modified: string;
  minutes: number;
  shot: string;
  blocks: (Block | { type: "table"; head: string[]; rows: string[][]; mark?: number })[];
};

export const POSTS: Post[] = [
  {
    slug: "read-a-script-without-looking-like-it",
    title: "How to read a script without looking like it",
    // "how to read a script while looking into the camera" is Google's first suggestion for
    // "how to read a script" (US autocomplete, 26 Nov 2026).
    seoTitle: "How to read a script while looking at the camera",
    description: "Why your eyes give you away, how far below the lens is too far, and five habits that make a read sound like you mean it.",
    tag: "Craft",
    published: "2026-11-26",
    modified: "2026-11-26",
    minutes: 5,
    shot: "/shots/script-158.webp",
    blocks: [
      { type: "p", parts: ["People read faces before they hear words. When your eyes drop to find the next line, the viewer sees it, even if they can't say what felt off. Two things fix it: where the words sit, and how they are written."] },
      { type: "h2", id: "distance", text: "Put the words next to the lens" },
      { type: "p", parts: ["The further the line you're reading sits below the camera, the further your eyes turn away from it. On an iPhone 17 Pro, with the phone at arm's length, the difference is large:"] },
      { type: "table", head: ["Where the line sits", "Below the lens", "At 30 cm", "At 45 cm", "At 60 cm"], rows: [
        ["Centre of the screen", "67.5 mm", "12.7°", "8.5°", "6.4°"],
        ["A third of the way down", "38.5 mm", "7.3°", "4.9°", "3.7°"],
        ["Zen Teleprompter's reading line", "8.9 mm", "1.7°", "1.1°", "0.8°"],
      ], mark: 2 },
      { type: "p", parts: ["Distances measured from the iPhone 17 Pro's 2622 pixel, 460 ppi screen. The angle is how far your eyes turn from the lens."] },
      { type: "p", parts: ["Holding the phone further away helps too: every row gets smaller with distance. The cost of a high line is that you see less of what you have already said, which is fine. You need what is coming. ", { text: "Reading while you record on iPhone", href: "/features/selfie-teleprompter" }, "."] },
      { type: "h2", id: "write", text: "Write for the ear" },
      { type: "list", items: [
        "Short sentences. One idea each. A long sentence on a prompter makes you hunt for the end of it.",
        "Contractions. \"It's\" and \"you'll\" sound like speech; \"it is\" sounds like reading.",
        "Mark your breaths. {BEAT} or {PAUSE 2} in a script tells you where to stop, and the prompter never shows them as words to say.",
        "Stage directions in braces. {smile} or {hold up the box} stay visible and dimmed, and voice follow skips them.",
      ] },
      { type: "h2", id: "pace", text: "Let the script wait for you" },
      { type: "p", parts: ["A script that scrolls at a fixed speed makes you race it. Follow my voice moves the script only when you speak, so a pause is a pause, not a scramble to catch up. ", { text: "How Follow my voice works", href: "/features/teleprompter-that-follows-your-voice" }, "."] },
      { type: "h2", id: "once", text: "Read it once out loud first" },
      { type: "p", parts: ["Before the first take, read the script aloud once without recording. You will find the sentence you can't say, and it is cheaper to fix it in the script than in the edit."] },
    ],
  },
  {
    slug: "how-to-use-a-teleprompter-on-iphone",
    title: "How to use a teleprompter on your iPhone",
    // Searched as "how to use a teleprompter on iphone", "on your phone" and "for youtube videos"
    // (US autocomplete, 26 Nov 2026).
    description: "No rig needed. Where to put the phone, how fast to scroll, how to write for the prompter, and how to record a take you will not have to fix.",
    tag: "Craft",
    published: "2026-11-26",
    modified: "2026-11-27",
    minutes: 6,
    shot: "/shots/selfie-take-158.webp",
    blocks: [
      { type: "p", parts: ["A teleprompter on a phone is two things at once: the camera, and the words. The trick is making them feel like one. Here is the setup I would give a friend filming their first talking-head video tonight."] },
      { type: "h2", id: "setup", text: "Pick your setup" },
      { type: "list", items: [
        "Front camera, script on top. The simplest. Prop the phone at eye level, read the words on the screen, record. This is the Selfie-style prompter.",
        "Teleprompter glass. A beam-splitter rig in front of a camera or a second phone. The text has to be mirrored so it reads the right way in the glass. This is Teleprompter mode.",
      ] },
      { type: "shot", src: "/shots/selfie-take-158.webp", alt: "The Selfie-style prompter during a take: the script in large words over the front camera's picture, the time recorded, and Stop", caption: "Front camera, script on top." },
      { type: "h2", id: "place", text: "Put the phone at eye level, at arm's length" },
      { type: "p", parts: ["A phone looking up at you is the least flattering angle there is. Stack books, use a tripod, whatever puts the lens level with your eyes. Then go back to arm's length or a little further. Distance shrinks how far your eyes travel between the words and the lens: on an iPhone 17 Pro, a line in the middle of the screen turns your eyes 12.7° from the lens at 30 cm and 6.4° at 60 cm."] },
      { type: "p", parts: ["Where the line sits matters even more. Zen Teleprompter keeps the line you are reading 8.9 mm under the lens, about 1° at arm's length. ", { text: "The full table", href: "/blog/read-a-script-without-looking-like-it" }, "."] },
      { type: "h2", id: "speed", text: "Set the speed, or let it follow you" },
      { type: "p", parts: ["A fixed speed works if you rehearse. Start at 1x, which is your reading pace, and nudge it in quarter steps between 0.5x and 2x. If you pause to think, or slow down for the important line, turn on Follow my voice instead: the script moves when you speak and waits when you stop. ", { text: "How voice scrolling works", href: "/features/teleprompter-that-follows-your-voice" }, "."] },
      { type: "h2", id: "write", text: "Write for the prompter, not the page" },
      { type: "list", items: [
        "Short sentences. Each one should fit in a breath.",
        "Say it the way you talk. Contractions, plain words.",
        "Mark the pauses. {BEAT} or {PAUSE 2} in the script tells you where to stop, and the prompter never shows them as words to say.",
        "Notes to yourself go in braces: {smile}, {hold up the box}. They stay dimmed and are skipped by voice scrolling.",
      ] },
      { type: "h2", id: "text", text: "Make the text easy to find" },
      { type: "p", parts: ["Bigger text means fewer words per line and less hunting. Pick a typeface you read fast. Words you have already said turn gold and the word you are on is bold, so if you look away you land back in the right place."] },
      { type: "h2", id: "record", text: "Record so the edit is easy" },
      { type: "list", items: [
        "Read the script out loud once before you record. The sentence you trip over is cheaper to fix now.",
        "When you stumble, don't stop. Pause, and say the whole sentence again.",
        "Use a remote. An Apple Watch or a Bluetooth teleprompter remote starts, pauses and skips without you reaching for the phone.",
      ] },
      { type: "h2", id: "after", text: "After the take" },
      { type: "p", parts: ["Because the app knows your script, Finish my video can tell your retakes from your lines. It keeps the last try of every sentence, drops the silences and the ums, and adds captions, music and a title. ", { text: "What it cuts, and how to check", href: "/features/remove-filler-words-and-silences" }, "."] },
    ],
  },
  {
    slug: "cut-retakes-and-dead-air",
    title: "Cut retakes and dead air without an evening of editing",
    description: "Record so the edit is easy, then let the cuts happen in one pass and check them before you post.",
    tag: "Editing",
    published: "2026-11-26",
    modified: "2026-11-27",
    minutes: 4,
    shot: "/shots/take-158.webp",
    blocks: [
      { type: "p", parts: ["The slow part of a talking-head video is rarely the recording. It is scrubbing through it afterwards to find the stumbles, the false starts and the gap while you remembered the next line."] },
      { type: "h2", id: "record", text: "Record so the cut is obvious" },
      { type: "list", items: [
        "When you stumble, don't stop. Pause, then say the whole sentence again from its start.",
        "Keep the pause. A clear gap before the retry is what makes the join clean.",
        "Don't apologise on camera. \"Sorry, again\" is one more thing to cut.",
      ] },
      { type: "h2", id: "how", text: "How the cuts are found" },
      { type: "p", parts: ["With a script, Finish my video follows your words through it. When you jump back to a line you already said, the earlier try goes and the last one stays. A repeat that is written in the script, like \"We will win. We will win.\", is never cut. Without a script, the AI finds the false starts when you tap Finish my video. ", { text: "Removing filler words, retakes and silences", href: "/features/remove-filler-words-and-silences" }, "."] },
      { type: "p", parts: ["Silence at both ends goes, and so do long pauses. Filler words like um and uh go too."] },
      { type: "h2", id: "check", text: "Check before you post" },
      { type: "p", parts: ["Review shows the new length and every fix, grouped Cut, Sound and Finish, each with its own switch. If a pause was on purpose, turn that cut off. Everything else stays. ", { text: "What Finish my video changes", href: "/help/fix-everything" }, "."] },
      { type: "shot", src: "/shots/take-158.webp", alt: "Your take, read: Cut, Sound and Finish list what Finish my video will change, 1:27 down to 1:26, with Finish my video and Edit it myself", caption: "A sample take, read before Finish my video runs." },
    ],
  },
  {
    slug: "captions-that-keep-viewers",
    title: "Captions that keep people watching",
    description: "Karaoke or plain, burned in or as a file, and the mistakes that make captions harder to read than no captions.",
    tag: "Captions",
    published: "2026-11-26",
    modified: "2026-11-27",
    minutes: 4,
    shot: "/shots/captions-158.webp",
    blocks: [
      { type: "p", parts: ["Captions let a video work with the sound off, and they help anyone who would rather read along. They also cover part of your picture, so they need to earn the space."] },
      { type: "h2", id: "style", text: "Karaoke or Normal" },
      { type: "p", parts: ["Karaoke lights up each word as you say it, which pulls the eye along with your voice. Normal shows the line plainly. Karaoke suits short vertical videos; Normal suits longer, calmer ones. ", { text: "Auto captions on iPhone, karaoke or plain", href: "/features/auto-captions" }, "."] },
      { type: "h2", id: "rules", text: "Four rules" },
      { type: "list", items: [
        "Short lines. Two lines at most on screen.",
        "Keep them clear of the app's buttons. Reels, TikTok and Shorts draw their own controls over the bottom and the right of the frame.",
        "Check names and numbers. Speech recognition can mishear a name it has never seen. In Zen Teleprompter, press and hold the word to fix it.",
        "Captions should match the cut. If a word was removed from the video, it should not be on screen.",
      ] },
      { type: "h2", id: "burn", text: "Burned in, or a file" },
      { type: "p", parts: ["Burned-in captions are part of the picture and show everywhere. An .srt file is a separate track, for platforms that take a caption file and let viewers switch it off. ", { text: "How to add captions", href: "/help/captions" }, "."] },
    ],
  },
  {
    slug: "write-an-opening-line",
    title: "Write an opening line that earns the next one",
    description: "The first sentence decides whether anyone hears the second. How to write it, and how to check it before you record.",
    tag: "Writing",
    published: "2026-11-26",
    modified: "2026-11-26",
    minutes: 4,
    shot: "/shots/studio-158.webp",
    blocks: [
      { type: "p", parts: ["Most scripts start with a warm-up: hello, a name, what the video is about. The viewer has not decided to stay yet, and the warm-up gives them nothing to stay for."] },
      { type: "h2", id: "start", text: "Start where the value is" },
      { type: "list", items: [
        "Lead with the result. \"This is how I film a week of videos in one afternoon.\"",
        "Or the problem, in the viewer's words. \"You know the script. You still look like you're reading it.\"",
        "Or the surprising part. Save the context for line two.",
      ] },
      { type: "h2", id: "test", text: "Test it" },
      { type: "p", parts: ["Read only the first line out loud. If it would make sense as the whole video's title, it is doing its job. If it only makes sense after the second line, swap them."] },
      { type: "h2", id: "title", text: "Put it on screen too" },
      { type: "p", parts: ["An opening title says the promise in words while you say it in voice. Finish my video writes one from your take, in one of 12 styles, along with a tip for a stronger start. ", { text: "Styles and visuals", href: "/help/titles-and-story-moments" }, "."] },
      { type: "h2", id: "script", text: "Let the first draft be fast" },
      { type: "p", parts: ["AI Script Studio drafts a script to your length, tone and reading pace from a one-line brief. Rewrite the first line yourself. It is the one line that should sound most like you. Then ", { text: "write the rest for the prompter", href: "/blog/how-to-use-a-teleprompter-on-iphone" }, "."] },
    ],
  },
];

export const postHref = (p: { slug: string }) => `/blog/${p.slug}`;
export const findPost = (slug: string) => POSTS.find((p) => p.slug === slug);
