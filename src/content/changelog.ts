// Every release, newest first, from the "Store notes" and What's New lines of the app repo's
// CHANGELOG.md and en Localizable.strings (read 1 Dec 2026). Dates are the day the version was
// created in App Store Connect. Internal-only lines (test subscriptions, maintenance on counting) are
// left out. Add the new version here whenever the app's CHANGELOG gets one, with a status of
// "In App Review" until Apple's lookup serves it, then drop the status.

export type Release = { version: string; date: string; status?: string; notes: string[] };

export const RELEASES: Release[] = [
  {
    version: "1.5.10",
    date: "2026-12-08",
    // whats_new_1_5_10_1 and _2, verbatim.
    notes: [
      "New name, same app. We're Studioo now, and your scripts and takes didn't go anywhere.",
      "Got a code from a creator? There's a little box for it at checkout now.",
    ],
  },
  {
    version: "1.5.9",
    date: "2026-12-04",
    // whats_new_1_5_9_1 and _2, verbatim.
    notes: [
      "Yearly is back in a few more countries. Fewer renewals to think about.",
      "Some quiet tidying behind the curtain. Your scripts didn't notice.",
    ],
  },
  {
    version: "1.5.8",
    date: "2026-12-04",
    // whats_new_1_5_8_1 to _6, verbatim.
    notes: [
      "Fix everything is now Finish my video. It always was, really.",
      "Your captions can be read, retyped, resized and dragged around. They don't mind.",
      "Bring your own photos and clips. They know to stay out of your face.",
      "Things on screen can glide now. Green backgrounds can quietly vanish.",
      "A stubborn export now gives up politely and lets you try again.",
      "Your phone now says when it's crooked. And when you're whispering.",
    ],
  },
  {
    version: "1.5.7",
    date: "2026-12-01",
    // whats_new_1_5_7_1 to _7, verbatim. Quirky by rule; it never says how a feature works.
    notes: [
      "Your timeline learned some new moves. Go on, drag something.",
      "Your script picked up a few new tricks. Some of them involve lines that go up.",
      "Captions now spell it the way you wrote it, even when you said it your way.",
      "Words on screen learned some manners. They give your face room to shine.",
      "Fix everything now thinks in one go, and only when you ask it to.",
      "Numbers, lines and lists are visuals now. One place to change them all.",
      "The AI suggests. You have the final word, on every card.",
    ],
  },
  {
    version: "1.5.6",
    date: "2026-11-28",
    // His rule (28 Nov 2026): What's New is quirky and never reveals how a feature works.
    notes: [
      "Your script now brings its own visuals. We'll let it introduce itself.",
      "Newcomers get a brand new hello. Don't tell the old one.",
      "Zen Premium got a glow-up. Less squinting, more knowing.",
      "We tidied up behind the scenes. Everything feels smoother, steadier and a little less dramatic.",
    ],
  },
  {
    version: "1.5.5",
    date: "2026-11-27",
    // The 30% first-period offer is left out on purpose: it is shown only to eligible people in the
    // app, and the site states no prices.
    notes: [
      "A new editor: your video on top, and your take as a line of words, story moments and sound. Tap a word to cut it.",
      "Fix everything shows each step on one screen as it finishes: Cut, Sound, Look, Story and Share.",
      "Key phrases pop up word by word as you say them, glowing in your style's colour.",
      "Press and hold a word to fix its spelling. Your name and your script's words are spelled right.",
      "A full-screen player, with captions the same size as in your video.",
      "Titles and pop-ups stay clear of your face.",
      "Follow my voice scrolls more smoothly, and is on from the start.",
      "Start shows both setups as pictures. Export shows the time left, and you can copy your post's words while it works.",
      "On iPad, the editor sits in a centred column and the full-screen player fits the screen.",
      "A softer zoom sound, and fixes for crashes on long takes.",
    ],
  },
  {
    version: "1.5.4",
    date: "2026-11-26",
    notes: [
      "Fix everything now finishes your video: music, a cover, captions and the words for your post.",
      "Zooms land on the lines that matter.",
      "An opening title and an ending in twelve themes the AI picks for your video.",
      "Story moments: your numbers, key lines and calls to action, shown in Slate or Glow.",
      "Karaoke captions by default.",
      "A warning before you record when the room is too dark.",
    ],
  },
  {
    version: "1.5.3",
    date: "2026-11-25",
    notes: [
      "Clear export with progress and Save to Photos.",
      "Every purchase problem explained, with a retry.",
      "Follow my voice listens in your script's language and scrolls to your last line.",
      "Eleven new languages, fourteen in all.",
      "Selections easier to see. Redo, captions and Learn fixes.",
    ],
  },
  {
    version: "1.5.1",
    date: "2026-11-21",
    notes: [
      "Learn tips show the mistake and the fix.",
      "Imported videos get captions from what you said.",
      "Zen AI writes post words on iPhones without on-device AI.",
      "Spanish labels. Subscribers recognised at launch.",
    ],
  },
  {
    version: "1.5.0",
    date: "2026-11-18",
    notes: [
      // Reworded 5 Dec 2026: the site states no trial length or schedule (owner's call).
      "A free trial, with everything unlocked.",
      "A new recording screen with your words under the camera.",
      "Import videos from Photos.",
      "Editor notes. Smoother scrolling.",
    ],
  },
  { version: "1.4.3", date: "2026-11-14", notes: ["Brazilian Portuguese.", "Auto zoom.", "Post words for each platform.", "The Apple Watch remote."] },
  { version: "1.4.2", date: "2026-11-13", notes: ["Faster search, library and editor.", "Recording stops and saves the take if the phone gets too hot."] },
  { version: "1.4.1", date: "2026-11-09", notes: ["Double-tap to change chapters while the prompter runs, or press twice on a Bluetooth remote.", "Themed panels."] },
  { version: "1.4", date: "2026-10-27", notes: ["The Slate: a new film-set look and icon.", "Standard and Mirrored merged into one Teleprompter mode."] },
  { version: "1.3.4", date: "2026-10-21", notes: ["Bluetooth teleprompter remotes.", "Settings redesign.", "Script marks: {notes} never read aloud, and timing cues."] },
  { version: "1.3.3", date: "2026-10-07", notes: ["New scripts open reliably after saving from Home or the library."] },
  { version: "1.3.2", date: "2026-10-06", notes: ["Subscription fixes."] },
  { version: "1.3.1", date: "2026-09-24", notes: ["Write to the Founder from Settings."] },
  { version: "1.3", date: "2026-09-21", notes: ["Glass prompter panel.", "One reading line everything agrees on.", "Honest reading speeds, 0.5x to 2x."] },
  { version: "1.2", date: "2026-09-17", notes: ["New Home and onboarding.", "iCloud sync across devices.", "One import flow."] },
  { version: "1.1", date: "2026-07-16", notes: ["Tabbed prompter settings.", "Recording Studio: music under your voice, jump cuts, auto-trim, captions and script overlay."] },
  { version: "1.0", date: "2026-04-07", notes: ["First release."] },
];

export const latestReleaseDate = () => RELEASES[0].date;
