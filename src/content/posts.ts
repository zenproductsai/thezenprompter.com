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
  blocks: (Block | { type: "table"; head: string[]; rows: string[][]; mark?: number } | { type: "app"; line: string })[];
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
        ["Studioo's reading line", "8.9 mm", "1.7°", "1.1°", "0.8°"],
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
    shot: "/shots/selfie-take-1512.webp",
    blocks: [
      { type: "p", parts: ["A teleprompter on a phone is two things at once: the camera, and the words. The trick is making them feel like one. Here is the setup I would give a friend filming their first talking-head video tonight."] },
      { type: "h2", id: "setup", text: "Pick your setup" },
      { type: "list", items: [
        "Front camera, script on top. The simplest. Prop the phone at eye level, read the words on the screen, record. This is the Selfie-style prompter.",
        "Teleprompter glass. A beam-splitter rig in front of a camera or a second phone. The text has to be mirrored so it reads the right way in the glass. This is Teleprompter mode.",
      ] },
      { type: "shot", src: "/shots/selfie-take-1512.webp", alt: "The Selfie-style prompter during a take: the script in large words over the front camera's picture, the time recorded, and Done recording", caption: "Front camera, script on top." },
      { type: "h2", id: "place", text: "Put the phone at eye level, at arm's length" },
      { type: "p", parts: ["A phone looking up at you is the least flattering angle there is. Stack books, use a tripod, whatever puts the lens level with your eyes. Then go back to arm's length or a little further. Distance shrinks how far your eyes travel between the words and the lens: on an iPhone 17 Pro, a line in the middle of the screen turns your eyes 12.7° from the lens at 30 cm and 6.4° at 60 cm."] },
      { type: "p", parts: ["Where the line sits matters even more. Studioo keeps the line you are reading 8.9 mm under the lens, about 1° at arm's length. ", { text: "The full table", href: "/blog/read-a-script-without-looking-like-it" }, "."] },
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
    shot: "/shots/take-1512.webp",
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
      { type: "shot", src: "/shots/take-1512.webp", alt: "Your take, read: Cut, Sound and Finish list what Finish my video will change, 1:27 down to 1:26, with Finish my video and Edit it myself", caption: "A sample take, read before Finish my video runs." },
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
    shot: "/shots/captions-1512.webp",
    blocks: [
      { type: "p", parts: ["Captions let a video work with the sound off, and they help anyone who would rather read along. They also cover part of your picture, so they need to earn the space."] },
      { type: "h2", id: "style", text: "Karaoke or Normal" },
      { type: "p", parts: ["Karaoke lights up each word as you say it, which pulls the eye along with your voice. Normal shows the line plainly. Karaoke suits short vertical videos; Normal suits longer, calmer ones. ", { text: "Auto captions on iPhone, karaoke or plain", href: "/features/auto-captions" }, "."] },
      { type: "h2", id: "rules", text: "Four rules" },
      { type: "list", items: [
        "Short lines. Two lines at most on screen.",
        "Keep them clear of the app's buttons. Reels, TikTok and Shorts draw their own controls over the bottom and the right of the frame.",
        "Check names and numbers. Speech recognition can mishear a name it has never seen. In Studioo, press and hold the word to fix it.",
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
    shot: "/shots/studio-1512.webp",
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
  // Moved here from zenproducts.ai/posts/how-many-words-is-a-1-minute-script on 5 Dec 2026, so the
  // app's own site holds its guides (the old URL 308s here). Speaking-rate sources as the original,
  // checked 14 Nov 2026: NCVS (archived copy, the live page sits behind a bot check), Yuan, Liberman
  // and Cieri 2006 (Interspeech, LDC), Wingrove 2017 (abstract only), ACX, Spotify ad specs, Biteable.
  // App facts re-read from the 1.5.7 release commit of the app repo (39c6b04): Pace tab, Speaking
  // pace 60 to 240 wpm in steps of 5 (default 130), the "≈ 1:00 to read · 129 words at 130 wpm"
  // estimate, Show session timer, the editor's Delivery card, Script Studio fitted to your pace.
  // The old post's free-tier claim (five active scripts) is gone: the app has no free plan now.
  {
    slug: "how-many-words-is-a-1-minute-script",
    title: "How many words is a 1-minute script? A table for every length",
    seoTitle: "How Many Words Is a 1-Minute Script? (Table for Every Length)",
    description: "A 1-minute script is about 130 to 150 words at a conversational pace. Word counts for 15 seconds to 20 minutes at slow, normal and fast speaking rates, with sources.",
    tag: "Writing",
    published: "2026-11-14",
    modified: "2026-12-05",
    minutes: 7,
    shot: "/shots/script-158.webp",
    blocks: [
      { type: "p", parts: ["A 1-minute script is about 130 to 150 words read at a relaxed, conversational pace. A slow, deliberate read fits 110 to 120 words in a minute, and a fast, energetic one fits 160 to 180. If you need one planning number, write 140 words per minute, then time yourself reading it aloud, because your own pace beats any average."] },
      { type: "p", parts: ["The formula behind every number here is one line: words = minutes × words per minute. Run it backwards to time a draft you already have: minutes = words ÷ words per minute. A 700-word script read at 140 words per minute runs 5 minutes."] },
      { type: "h2", id: "where-the-numbers-come-from", text: "Where 130 to 150 comes from" },
      { type: "p", parts: ["There is no single correct speaking rate. What the research gives is a range. The ", { text: "National Center for Voice and Speech", href: "https://web.archive.org/web/20161125113801/http://www.ncvs.org/ncvs/tutorials/voiceprod/tutorial/quality.html" }, " puts the average for English speakers in the United States at about 150 words per minute, the figure most words-to-minutes calculators start from."] },
      { type: "p", parts: ["Conversation varies far more. In a ", { text: "University of Pennsylvania study of 2,438 recorded phone calls", href: "https://www.ldc.upenn.edu/sites/default/files/interspeech2006-towards-integrated-understanding.pdf" }, ", Yuan, Liberman and Cieri measured 196 words per minute overall, with single calls ranging from 111 to 291. A script read to a camera or a room lands slower than chat: you pause, you articulate, and you are reading. That is why scripted delivery clusters around 130 to 150."] },
      { type: "h2", id: "word-count-table", text: "Word count for every length, 15 seconds to 20 minutes" },
      { type: "p", parts: ["Find your length, then read across to your pace. If you don't know your pace yet, use the middle column and check it with the 60-second test below."] },
      { type: "table", head: ["Length", "Slow (110–120 wpm)", "Conversational (130–150 wpm)", "Fast (160–180 wpm)", "Plan for"], rows: [
        ["15 seconds", "28–30", "33–38", "40–45", "35"],
        ["30 seconds", "55–60", "65–75", "80–90", "70"],
        ["45 seconds", "83–90", "98–113", "120–135", "105"],
        ["60 seconds", "110–120", "130–150", "160–180", "140"],
        ["90 seconds", "165–180", "195–225", "240–270", "210"],
        ["2 minutes", "220–240", "260–300", "320–360", "280"],
        ["3 minutes", "330–360", "390–450", "480–540", "420"],
        ["5 minutes", "550–600", "650–750", "800–900", "700"],
        ["7 minutes", "770–840", "910–1,050", "1,120–1,260", "980"],
        ["10 minutes", "1,100–1,200", "1,300–1,500", "1,600–1,800", "1,400"],
        ["15 minutes", "1,650–1,800", "1,950–2,250", "2,400–2,700", "2,100"],
        ["20 minutes", "2,200–2,400", "2,600–3,000", "3,200–3,600", "2,800"],
      ], mark: 3 },
      { type: "p", parts: ["Words = minutes × words per minute, rounded. The last column is one planning number at 140 wpm. So a 30-second script is about 65 to 75 words, a 5-minute speech about 650 to 750, and a 10-minute YouTube script about 1,300 to 1,500."] },
      { type: "h2", id: "words-to-minutes", text: "Words to minutes: how long your draft runs" },
      { type: "table", head: ["Words", "At 120 wpm", "At 140 wpm", "At 160 wpm"], rows: [
        ["100", "0:50", "0:43", "0:38"],
        ["250", "2:05", "1:47", "1:34"],
        ["500", "4:10", "3:34", "3:08"],
        ["750", "6:15", "5:21", "4:41"],
        ["1,000", "8:20", "7:09", "6:15"],
        ["1,500", "12:30", "10:43", "9:22"],
        ["2,000", "16:40", "14:17", "12:30"],
        ["3,000", "25:00", "21:26", "18:45"],
      ] },
      { type: "h2", id: "by-format", text: "Speech, video, ad read and audiobook" },
      { type: "p", parts: ["The same minute holds a different number of words in each format, because each has its own pace and its own share of silence."] },
      { type: "table", head: ["Format", "Words per minute", "Source"], rows: [
        ["Casual conversation", "About 190 to 215", "Yuan et al. 2006"],
        ["Speech or presentation", "About 150", "NCVS"],
        ["Talking-head video", "Average 169 (128 to 203) in one sample", "Biteable"],
        ["Audio ad", "65 per 30 s, 100 per 60 s", "Spotify Advertising"],
        ["Audiobook narration", "About 155 (9,300 an hour)", "ACX"],
      ] },
      { type: "list", items: [
        "Talks: a live audience needs room for laughs, applause and slides. Write to 130 to 140 words a minute even if you rehearse faster. A 2017 study found TED talks noticeably faster than university lectures.",
        "YouTube and social video: jump cuts remove the breaths, so video often runs quicker. Biteable measured 100 videos by one narrator at an average of 169. One narrator, so treat it as the top of normal.",
        "Ad reads: Spotify asks for no more than 65 words in a 30-second audio ad and 100 in a 60-second one, leaving space for music and the call to action.",
        "Audiobooks: ACX, Audible's production marketplace, estimates about 9,300 words per finished hour, about 155 a minute.",
      ] },
      { type: "p", parts: ["Sources: ", { text: "Wingrove (2017) on TED talks", href: "https://research.chalmers.se/en/publication/547664" }, ", ", { text: "Biteable's video word count research", href: "https://biteable.com/blog/video-word-count/" }, ", ", { text: "Spotify audio ad specs", href: "https://ads.spotify.com/ad-specs/audio-ad-specs" }, " and ", { text: "ACX on audiobook length", href: "https://help.acx.com/s/article/how-long-will-my-narrated-audiobook-be" }, "."] },
      { type: "h2", id: "what-changes-the-count", text: "What makes a script run longer than its word count" },
      { type: "list", items: [
        "Numbers, dates and links. \"2027\" is one word on the page and three out loud. A web address or a phone number can be six.",
        "Long words. A script full of technical terms runs slower in words per minute than one in plain language.",
        "Planned pauses. Two seconds after each key point adds about 30 seconds to a 5-minute talk.",
        "Time with no words. A demo, B-roll, an intro or laughter take runtime with zero script.",
      ] },
      { type: "note", title: "Screenplays count in pages", body: "The rule of thumb there is about a page a minute, because the format pads dialogue with action lines. The numbers here are for spoken scripts: voice-over, talking-head video, talks and ads." },
      { type: "h2", id: "measure-your-pace", text: "Measure your own pace in 60 seconds" },
      { type: "steps", items: [
        { title: "Pick about 250 words", body: "Your own script is best, because your vocabulary changes your pace." },
        { title: "Read aloud for 60 seconds", body: "In the voice you will use: to camera, to a room, or into a microphone. Silent reading is faster than speech." },
        { title: "Count the words you got through", body: "That number is your words per minute." },
        { title: "Do it three times", body: "Average the three." },
      ] },
      { type: "p", parts: ["Or record a take, note its length and divide. A 420-word script that takes 2 minutes 50 seconds is 420 ÷ 2.83, about 148 words per minute."] },
      { type: "h2", id: "set-pace-in-app", text: "Set your pace once, see the runtime on every script" },
      { type: "p", parts: ["I make Studioo, and doing that division by hand for every draft is why this part exists. Every script shows its word count and an estimated runtime. In the prompter's Pace tab, set Speaking pace to your measured number, anywhere from 60 to 240 words per minute, and the estimate follows it: \"≈ 1:00 to read · 129 words at 130 wpm\"."] },
      { type: "shot", src: "/shots/script-158.webp", alt: "A script open in Studioo: runtime about 1:00, 129 words, one recording, above the readable script and Start teleprompter", caption: "129 words at 130 wpm: about a minute." },
      { type: "list", items: [
        "Show session timer puts elapsed time or time left on the prompter, so you know mid-read if you are running long.",
        "After a take, the editor's Delivery card shows your pace second by second, marks where you rushed or slowed, and counts the pauses over a second.",
        "AI Script Studio writes a draft to the length you pick, fitted to your reading pace.",
      ] },
      { type: "h2", id: "cut-a-long-script", text: "How to cut a script that runs long" },
      { type: "p", parts: ["Work out the overage in words first. A 5-minute slot, an 820-word draft and a pace of 140: the draft runs about 5:51, the slot fits about 700 words, so about 120 words go. Knowing the number stops you trimming adjectives and hoping."] },
      { type: "list", items: [
        "Cut whole sections before sentences. One example that can go is usually the 100 words you need.",
        "Delete the warm-up. \"Hi everyone, so today I want to talk about\" spends 10 seconds before the point.",
        "Keep the strongest item in a list. Three examples rarely beat one good one.",
        "Round numbers for the ear. \"Almost half\" beats \"forty-seven point three percent\".",
        "Drop hedges: \"I think\", \"basically\", \"kind of\".",
        "Read the cut version aloud and time it again.",
      ] },
      { type: "note", title: "Don't fix length by talking faster", body: "Squeezing 800 words into 5 minutes takes you from about 140 to 160 a minute. Viewers hear the rush, and the pauses that make a point land are the first thing to go. Cut words, keep your pace." },
      { type: "h2", id: "by-use", text: "Quick answers" },
      { type: "list", items: [
        "1-minute video or speech: 130 to 150 words. Write 140.",
        "30-second ad, intro or pitch: 65 to 75 words, or 65 or fewer for an audio ad with music.",
        "60-second Reel, Short or TikTok: 130 to 150 words, fewer with on-screen text or B-roll.",
        "5-minute speech: 650 to 750 words.",
        "10-minute YouTube video: 1,300 to 1,500 words, less if a demo carries part of it.",
        "20-minute talk: 2,600 to 3,000 words. Aim lower to leave room for the audience.",
      ] },
      { type: "p", parts: ["Writing a talk? ", { text: "A teleprompter for keynote and conference speakers", href: "/blog/teleprompter-for-keynote-speakers" }, ". Recording to camera? ", { text: "How to use a teleprompter on your iPhone", href: "/blog/how-to-use-a-teleprompter-on-iphone" }, ". Choosing an app? ", { text: "Teleprompter apps for iPhone, compared", href: "/compare/best-teleprompter-apps-iphone" }, "."] },
    ],
  },
  // Moved here from zenproducts.ai/for/speakers on 5 Dec 2026 (the old URL 308s here). Rewritten to
  // 1.5.7: the old page's "three run modes" are now two (Teleprompter, Selfie-style prompter), and
  // every claim below is from the help articles or the 1.5.7 app strings (Pace tab, Show session
  // timer, Flip horizontally, script marks, the Watch and Bluetooth remotes, on-device speech).
  {
    slug: "teleprompter-for-keynote-speakers",
    title: "A teleprompter for keynote speakers who cannot overrun",
    seoTitle: "Teleprompter App for Keynote and Conference Speakers",
    description: "Know the runtime before you walk on, read from an iPad on the lectern, and keep an unannounced talk on your own device. The week before, and the morning of.",
    tag: "Speaking",
    published: "2026-12-05",
    modified: "2026-12-05",
    minutes: 5,
    shot: "/shots/prompter-ready-1512.webp",
    blocks: [
      { type: "p", parts: ["A talk has one hard rule a video does not: you can't edit it afterwards, and you can't run over. A prompter helps on stage, but most of its value is in the week before, when it tells you the truth about length."] },
      { type: "h2", id: "what-goes-wrong", text: "What goes wrong on stage" },
      { type: "list", items: [
        "You don't know the real runtime until you are delivering it, and a twenty-minute slot is not a suggestion.",
        "The venue wifi is unusable, and the script lives in a document that needs a network to open.",
        "The talk has something unannounced in it, and it has sat in a shared cloud document since the first draft.",
        "An interruption knocks you off your place, and the page has nothing to find it again by.",
      ] },
      { type: "h2", id: "runtime", text: "Get the runtime honest first" },
      { type: "p", parts: ["Read it once, out loud, standing up, at the speed you speak on stage. Put that pace into the prompter's Pace tab, Speaking pace, and every script shows its runtime at your speed. A twenty-minute slot with a twenty-six-minute script is a problem best found in a hotel room. ", { text: "How many words fit each length", href: "/blog/how-many-words-is-a-1-minute-script" }, "."] },
      { type: "p", parts: ["Then cut to about ninety percent of the slot. Everyone slows down in front of an audience, and questions eat the end. A talk that fits exactly in rehearsal overruns in the room."] },
      { type: "h2", id: "marks", text: "Mark the breaths and the beats" },
      { type: "p", parts: ["Put {BEAT} or {PAUSE 2} where you mean to stop, and notes like {next slide} or {wait for the laugh} in braces. The prompter dims them and Follow my voice skips them. They double as the anchors you find your place by after an interruption. ", { text: "Script marks", href: "/help/script-marks" }, "."] },
      { type: "h2", id: "lectern", text: "On the lectern" },
      { type: "list", items: [
        "Use the iPad you rehearsed on, at the distance the lectern will put it. Rehearsing in a document and presenting from a prompter is how pacing goes wrong.",
        "Teleprompter mode starts mirrored, for teleprompter glass. On a plain iPad in front of you, turn off Flip horizontally in the … menu, or the text reads backwards.",
        "Turn on Show session timer for elapsed time or time left on the screen.",
        "Follow my voice moves the script when you speak and waits when you stop, so a pause for applause is a pause, not a scramble.",
        "Keep a remote in your hand. The Apple Watch app plays, pauses and jumps between sections. A Bluetooth teleprompter remote works too: press up or down twice to change chapter.",
      ] },
      { type: "shot", src: "/shots/watch.jpg", alt: "The Apple Watch remote playing a script", caption: "Play, pause and jump between sections from your wrist." },
      { type: "h2", id: "network", text: "No network needed" },
      { type: "p", parts: ["Scripts are stored on the device, and speech for Follow my voice is recognised on the device too. Venue wifi stops being your problem. There is no account to create; optional iCloud sync uses your own private iCloud. The AI features send words to our server only when you tap one. ", { text: "Privacy and AI", href: "/help/privacy-and-ai" }, "."] },
      { type: "h2", id: "not-for", text: "Where a prompter is the wrong tool" },
      { type: "list", items: [
        "You need slides, presenter notes and a clicker in one place. The prompter does not run slides; keep it beside your slide setup.",
        "The venue feeds a confidence monitor from its own desk, as many larger ones do.",
        "Your talk is improvised from bullet points. A prompter makes that worse, not better.",
      ] },
      { type: "p", parts: ["It suits a written talk, delivered by the person who wrote it, from their own iPad. ", { text: "How to use a teleprompter, step by step", href: "/blog/how-to-use-a-teleprompter-on-iphone" }, "."] },
    ],
  },
];

export const postHref = (p: { slug: string }) => `/blog/${p.slug}`;
export const findPost = (slug: string) => POSTS.find((p) => p.slug === slug);
