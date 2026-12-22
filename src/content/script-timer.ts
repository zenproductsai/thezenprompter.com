// Numbers and copy for the script timer (/script-timer), shared by the page and the tool so the
// table, the FAQ and the live timer can never disagree.
// 130 wpm is the app's default Speaking pace (Pace tab, 60 to 240 in steps of 5; app repo 1.5.7
// release commit 39c6b04, as cited in posts.ts). 110 and 150 bracket the slow and conversational
// rates the "How many words is a 1-minute script" post sources (NCVS, Yuan, Liberman and Cieri 2006).

export const PACES = [
  { label: "Slow", wpm: 110 },
  { label: "Normal", wpm: 130 },
  { label: "Fast", wpm: 150 },
] as const;

export const TARGETS = [
  { label: "15 s", long: "15 seconds", secs: 15 },
  { label: "30 s", long: "30 seconds", secs: 30 },
  { label: "60 s", long: "60 seconds", secs: 60 },
  { label: "90 s", long: "90 seconds", secs: 90 },
  { label: "3 min", long: "3 minutes", secs: 180 },
] as const;

/** A word is any run of characters between spaces that holds a letter or a digit, so "—", "..."
 *  and the "___" blanks in the example hooks are not counted, and "follow-up" counts once. */
export const countWords = (text: string) => text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

export const secondsFor = (words: number, wpm: number) => (words / wpm) * 60;

/** The most words that fit in a length at a pace. */
export const wordsFor = (secs: number, wpm: number) => Math.floor((secs / 60) * wpm);

/** "0:42", "3:05". Rounded to the nearest second. */
export const fmtTime = (secs: number) => {
  const t = Math.round(secs);
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
};

export const TIMER_FAQ: { q: string; a: string }[] = [
  {
    q: "How do I work out how long my script is?",
    a: "Divide the word count by your speaking pace. At 130 words per minute, a 260-word script runs about 2 minutes, and a 65-word script about 30 seconds. The timer above does this as you type, at a slow (110), normal (130) or fast (150) pace.",
  },
  {
    q: "How many words fit in a 15, 30, 60 or 90 second Reel?",
    a: `At a normal 130 words per minute: about ${TARGETS.map((t) => `${wordsFor(t.secs, 130)} words for ${t.long}`).join(", ")}. Read slower and you fit fewer; on-screen text and pauses also take time, so leave a little room.`,
  },
  {
    q: "Which speaking pace should I pick?",
    a: "Normal (130 wpm) suits most scripts read to a camera. Pick slow for a calm, deliberate delivery or a script with long words, and fast for an energetic Reel. For your own number, read a script aloud for one minute and count the words you got through.",
  },
  {
    q: "What is a simple Reel script template?",
    a: "A hook, three points and one call to action. The hook is the first line, and it should lead with the result, the problem or the surprise. Each point is one idea in a sentence or two. The call to action asks for one thing, such as follow, save or comment. The Build a Reel script tab lays these out and times them as you write.",
  },
  {
    q: "Why does my recording run longer than the timer says?",
    a: "The timer counts spoken words only. Pauses, emphasis, retakes and the seconds before you start all add time. In Studioo, the AI edit cuts retakes and silences after the take, so the finished video lands closer to the spoken time.",
  },
  {
    q: "Is my script sent anywhere?",
    a: "No. The timer runs in your browser, and the last script is saved only in this browser's local storage so it is still there when you come back. Clear removes it.",
  },
  {
    q: "Can I read this script on a teleprompter?",
    a: "Yes. Copy it into Studioo on iPhone or iPad. The script sits on a reading line just under the camera, so your eyes stay near the lens, and Follow my voice scrolls it as you speak and waits when you stop.",
  },
];
