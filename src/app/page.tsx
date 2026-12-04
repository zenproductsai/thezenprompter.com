import type { Metadata } from "next";
import Link from "next/link";
import { FAQ, LANGUAGES, PLAN } from "@/content/site";
import { pageMeta } from "@/lib/meta";
import { appNode, graph, websiteNode } from "@/lib/schema";
import { LANG_ALTERNATES } from "@/content/intl";
import { Faq, GetApp, Icon, JsonLd, Rail, Wave, faqLd } from "@/components/ui";
import { PhoneShot } from "@/components/devices";
import { Cycle, HeroTake, RenderPicker, ScrollStory, type StoryStep } from "@/components/motion";

// The page follows one arc: the evening editing eats (problem), one tap (relief), a finished
// video ready to post (pride). Every product line is checked against the app repo; the example
// take is labelled as one.

// The title leads with what people search ("teleprompter app for iPhone" is the top Google
// suggestion for "teleprompter app", 26 Nov 2026) and keeps the App Store name.
const DESCRIPTION = `A teleprompter app for iPhone and iPad that follows your voice. Then one tap cuts retakes, silences and ums, and adds captions, music and a title. ${PLAN.trialDays} days free.`;

export const metadata: Metadata = pageMeta({
  absoluteTitle: "Zen Teleprompter: Teleprompter App and Video Editor for iPhone",
  description: DESCRIPTION,
  path: "/",
  languages: LANG_ALTERNATES,
});

/** A line whose words light up in turn, the way the prompter turns spoken words gold. */
function Kara({ text, as: Tag = "h2", className = "" }: { text: string; as?: "h1" | "h2" | "p"; className?: string }) {
  return (
    <Tag className={`kara ${className}`} aria-label={text}>
      {text.split(" ").map((w, i) => <span key={i} aria-hidden="true" style={{ ["--i" as string]: i }}>{w} </span>)}
    </Tag>
  );
}

const CHORES = [
  "Scrub the take for stumbles",
  "Cut every um and uh",
  "Trim the dead air",
  "Type the captions",
  "Find music that fits",
  "Design a title",
  "Pick a cover frame",
  "Write the post, three times",
];

const STEPS: StoryStep[] = [
  {
    key: "cut", tc: "00:00:31 · Cut", title: "Stumbles out.",
    body: "It reads the whole take, then cuts what you would have cut. Your last try of every line stays.",
    items: ["Retakes", "Silence at both ends, long pauses", "Um, uh and the rest"],
    screen: { kind: "img", src: "/shots/editor-more-158.webp", alt: "The editor's More sheet: Trim, split and speed for clean up, dead air, retakes and fillers, then Script check, Jump to script and Delivery" },
  },
  {
    key: "sound", tc: "00:00:44 · Sound", title: "Sounds like you, on a good day.",
    body: "Your voice evened out, and music picked for the mood, sitting under it.",
    items: ["Uneven level, fixed", "Music under your voice", "Zooms on the lines that matter"],
    screen: { kind: "video", src: "/video/presenter-loop.mp4", alt: "The presenter's take, playing" },
  },
  {
    key: "finish", tc: "00:00:58 · Finish", title: "Looks finished.",
    body: "Karaoke captions, key phrases, a cover, an opening title, visuals from your script and an ending card. Words on screen keep clear of your face. Each one has its own switch.",
    items: ["Charts, numbers and lists from your script", "Key phrases that pop as you say them", "A title in one of 12 styles"],
    screen: { kind: "render", src: "/renders/story-slate-number.jpg", alt: "A Slate visual: a full-screen number, drawn by the app" },
  },
  {
    key: "post", tc: "00:01:12 · Post", title: "Ready to post.",
    body: "The words for your post, written from what the video keeps, for each platform. Copy, share, done.",
    items: ["Reels", "TikTok", "YouTube"],
    screen: { kind: "img", src: "/shots/export-sheet-158.webp", alt: "The Export sheet: Vertical, Wide, Square or Original, what is in the video, then Cover, Find my Short and Post copy" },
  },
];

const WATCH = [
  { src: "/watch/watch-01-playing-device.webp", alt: "Apple Watch remote, playing a script at 1.2x", label: "Playing" },
  { src: "/watch/watch-02-paused-device.webp", alt: "Apple Watch remote, paused", label: "Paused" },
  { src: "/watch/watch-03-recording-device.webp", alt: "Apple Watch remote while a take records", label: "Recording" },
  { src: "/watch/watch-04-sections-device.webp", alt: "Apple Watch remote, jumping between sections", label: "Sections" },
];

const PROUD = [
  { src: "/renders/theme-09-wordByWord-title.jpg", alt: "Opening title, Word by word style", label: "Opening title" },
  { src: "/renders/story-glow-keyword.jpg", alt: "A Glow visual: a key word behind the presenter", label: "Visual" },
  { src: "/renders/story-slate-list.jpg", alt: "A Slate visual: a checked list", label: "Visual" },
  { src: "/renders/theme-02-slate-ending.jpg", alt: "Ending card, Slate style", label: "Ending card" },
];

export default function Home() {
  return (
    <div className="wrap">
      <JsonLd data={graph(websiteNode, appNode(DESCRIPTION))} />
      <JsonLd data={faqLd(FAQ)} />

      <section className="hero" aria-labelledby="hero-h">
        <div className="hero-copy">
          <h1 id="hero-h">
            <span className="tc y hero-kicker">Teleprompter app and video editor for iPhone</span>
            <span className="disp d1">Record once. <s>Edit all night.</s> One tap.</span>
          </h1>
          <p className="lede">
            Read your script right under the camera. Then Finish my video cuts the stumbles and the dead air, and finishes the video: captions, music, a title and the words for your post.
          </p>
          <div className="ctas">
            <GetApp />
            <Link className="ghost" href="/help/fix-everything">What it changes <Icon name="arrow-right" /></Link>
          </div>
          <p className="note">{PLAN.trialDays} days free, then monthly or yearly. iPhone and iPad.</p>
        </div>
        <HeroTake />
      </section>

      <section className="rail rv" aria-labelledby="evening-h">
        <div className="mark"><span className="tc y">00:00:12</span><span className="lbl">The evening</span></div>
        <div className="evening">
          <div className="head">
            <h2 className="disp d3" id="evening-h">The part nobody films.</h2>
            <p>Recording is the quick part. Then comes everything after it.</p>
          </div>
          <ol className="strike-list">
            {CHORES.map((c, i) => <li key={c} style={{ ["--i" as string]: i }}><span>{c}</span></li>)}
          </ol>
          <Kara text="One tap does all of it." className="disp d3 relief" />
        </div>
      </section>

      <section className="rail rv" aria-labelledby="fix-h">
        <div className="mark"><span className="tc y">00:00:31</span><span className="lbl">Finish my video</span></div>
        <div style={{ minWidth: 0 }}>
          <div className="head">
            <h2 className="disp d3" id="fix-h">One tap. Four jobs done.</h2>
            <p>It runs only when you tap it. Each change has its own switch, and anything you already set stays yours.</p>
          </div>
          <ScrollStory steps={STEPS} />
        </div>
      </section>

      <section className="rail rv" aria-labelledby="edit-h">
        <div className="mark"><span className="tc y">00:01:05</span><span className="lbl">The editor</span></div>
        <div style={{ minWidth: 0 }}>
          <div className="head">
            <h2 className="disp d3" id="edit-h">Your take, as words.</h2>
            <p>The video sits on top and the timeline runs under it. Drag a visual to move it, drag an end to trim it, and change the words on any card. Add your own photos and clips, and every option has an icon. The AI suggests; you have the final word. On iPhone and iPad.</p>
          </div>
          <div className="devices">
            <div className="dev rv" style={{ ["--d" as string]: 0 }}><PhoneShot src="/shots/style-sheet-158.webp" alt="The Style sheet: styles Word by word, Paper, Pop and Terminal with the AI's pick marked, and colours" /><p className="cap">One style for title, visuals and ending.</p></div>
            <div className="dev rv" style={{ ["--d" as string]: 1 }}><PhoneShot src="/shots/captions-158.webp" alt="The Captions sheet: Off, Burn in or SRT file, and the script on the picture: None, Full script or Cue lines" /><p className="cap">Captions spelled the way your script wrote them.</p></div>
            <div className="dev rv" style={{ ["--d" as string]: 2 }}><PhoneShot src="/shots/broll-158.webp" alt="The editor with a photo on the frame above the presenter, and its own row on the timeline under the words, 3.0 s long" /><p className="cap">Your photos and clips, off your face.</p></div>
          </div>
        </div>
      </section>

      <Rail tc="00:01:20" label="Make it yours" title="Twelve looks. Your words." lead="Tap a style. Every picture below was drawn by the app over a real take." id="looks">
        <RenderPicker />
      </Rail>

      <section className="rail rv" aria-labelledby="read-h">
        <div className="mark"><span className="tc y">00:01:44</span><span className="lbl">Teleprompter</span></div>
        <div style={{ minWidth: 0 }}>
          <div className="head">
            <h2 className="disp d3" id="read-h">Read without looking away.</h2>
            <p>The line you are reading sits just under the camera, so your eyes stay on the lens.</p>
          </div>
          <div className="devices">
            <div className="dev rv" style={{ ["--d" as string]: 0 }}><PhoneShot src="/shots/script-158.webp" alt="A script open and ready to read, with Start teleprompter" /><p className="cap">Your script, ready to read.</p></div>
            <div className="dev rv" style={{ ["--d" as string]: 1 }}><PhoneShot src="/shots/prompter-ready-158.webp" alt="The teleprompter before Play: the script on the reading line, the level and voice bar by the title, speed 1.25x" /><p className="cap">It scrolls as you speak.</p></div>
            <div className="dev rv" style={{ ["--d" as string]: 2 }}><Cycle device="watch" frames={WATCH} sizes="200px" /></div>
          </div>
          <div className="kv" style={{ marginTop: 32 }}>
            <div><b>Follow my voice</b><span>Glides when you speak, waits when you stop. On from the start, recognised on your iPhone.</span></div>
            <div><b>Level and voice</b><span>A small bar says when your phone is crooked and when you are too quiet or too loud. On the prompter and the camera.</span></div>
            <div><b>Speed</b><span>0.5x to 2x in quarter steps.</span></div>
            <div><b>Long scripts</b><span>Stay smooth, however long they run.</span></div>
            <div><b>Remotes</b><span>Apple Watch, and Bluetooth teleprompter remotes. Press twice to change chapter.</span></div>
            <div><b>Languages</b><span><b className="count" data-count={LANGUAGES.length}>{LANGUAGES.length}</b>, and it listens in your script&apos;s language.</span></div>
          </div>
          <Wave seed={21} cuts={[[18, 26], [52, 57]]} height={44} live />
        </div>
      </section>

      <section className="rail rv" aria-labelledby="write-h">
        <div className="mark"><span className="tc y">00:02:05</span><span className="lbl">Write</span></div>
        <div style={{ minWidth: 0 }}>
          <div className="head">
            <h2 className="disp d3" id="write-h">Start from a page, or from a line.</h2>
          </div>
          <div className="writes">
            <div className="rv"><PhoneShot src="/shots/import-158.webp" alt="The Add script sheet: New script, Import text file, From a web page" /></div>
            <div className="rv write-copy" style={{ ["--d" as string]: 1 }}>
              <h3><Icon name="book-open" />Import</h3>
              <p className="muted">Text, RTF, PDF or Markdown, or the article from a web page.</p>
              <h3><Icon name="sparkle" />AI Script Studio</h3>
              <p className="muted">Say what you are writing, pick a length and a tone, and get a script fitted to your reading pace. It runs only when you ask, and Settings can turn AI off.</p>
            </div>
            <div className="rv" style={{ ["--d" as string]: 2 }}><PhoneShot src="/shots/studio-158.webp" alt="AI Script Studio with a brief, a length and a tone" /></div>
          </div>
        </div>
      </section>

      <section className="proud rv" aria-labelledby="proud-h">
        <div className="proud-copy">
          <span className="tc y">00:02:31 · Wrap</span>
          <Kara text="Your next take, finished tonight." as="h2" className="disp d2" />
          <p className="lede" id="proud-h">Captioned, titled, with music and the words for your post. All on your phone.</p>
          <div className="platforms"><span>Reels</span><span>TikTok</span><span>YouTube</span></div>
          <div className="ctas"><GetApp /></div>
        </div>
        <Cycle device="phone" frames={PROUD} contain interval={2400} sizes="(max-width: 600px) 60vw, 280px" />
      </section>

      <Rail tc="00:02:48" label="Pricing" title={`${PLAN.trialDays} days free.`} id="pricing">
        <div className="grid2">
          <div className="plan best rv"><span className="lbl">Best value</span><div className="price">Yearly</div><p className="muted">Paid once a year after the trial. Less than twelve months of monthly.</p></div>
          <div className="plan rv" style={{ ["--d" as string]: 1 }}><span className="lbl">Most flexible</span><div className="price">Monthly</div><p className="muted">Paid each month after the trial. The App Store shows your price.</p></div>
        </div>
        <div className="timeline rv">
          <div><b>Today</b><span>Everything unlocked</span></div>
          <div><b>Day 2</b><span>We remind you</span></div>
          <div><b>Day 3</b><span>Your plan starts</span></div>
        </div>
        <p style={{ marginTop: 12 }}><Link href="/pricing" style={{ color: "var(--fill)" }}>See what&apos;s included <Icon name="arrow-right" /></Link></p>
      </Rail>

      <Rail tc="00:03:00" label="FAQ" title="Questions." id="faq">
        <Faq items={FAQ} />
      </Rail>
    </div>
  );
}
