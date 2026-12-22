import type { Metadata } from "next";
import Link from "next/link";
import ScriptTimer from "@/components/ScriptTimer";
import { Crumbs, Faq, GetApp, Icon, JsonLd, faqLd } from "@/components/ui";
import { PACES, TARGETS, TIMER_FAQ, wordsFor } from "@/content/script-timer";
import { SITE_URL } from "@/content/site";
import { APP_ID_REF, ORG_ID, SITE_ID } from "@/lib/schema";
import { pageMeta } from "@/lib/meta";

// A free tool page, aimed at "script timer", "words to minutes", "how long is my script",
// "reel script template" and "speech timer". The tool runs in the browser; this page is static.

const PATH = "/script-timer";
const DESC = "Free script timer: paste a script to see its word count and speaking time at 110, 130 or 150 words per minute, and whether it fits a 15, 30, 60 or 90 second Reel.";

export const metadata: Metadata = pageMeta({ title: "Script timer: how long is my script? Words to minutes", description: DESC, path: PATH });

const appLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "@id": `${SITE_URL}${PATH}#tool`,
  name: "Reel script timer and builder",
  url: `${SITE_URL}${PATH}`,
  description: DESC,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript",
  isAccessibleForFree: true,
  inLanguage: "en",
  isPartOf: { "@id": SITE_ID },
  publisher: { "@type": "Organization", "@id": ORG_ID, name: "Zen Products", url: "https://www.zenproducts.ai/" },
  mentions: { "@id": APP_ID_REF },
  featureList: [
    "Word count and speaking time as you type",
    "Slow, normal and fast speaking pace (110, 130, 150 words per minute)",
    "Fit check for 15, 30, 60 and 90 second and 3 minute videos",
    "Reel script builder: hook, three points, call to action",
    "Saves the last script in your browser",
  ],
};

export default function ScriptTimerPage() {
  return (
    <div className="wrap">
      <JsonLd data={appLd} />
      <JsonLd data={faqLd(TIMER_FAQ)} />
      <div className="phead">
        <Crumbs items={[{ name: "Script timer", href: PATH }]} />
        <span className="tc y">Free tool · Words to minutes</span>
        <h1 className="disp d2">Reel script timer</h1>
        <p className="lede">How long is my script? Paste it to see the words, the speaking time and which video lengths it fits. Or build a Reel script from a hook, three points and a call to action. It all runs in your browser.</p>
      </div>

      <div style={{ marginTop: 32 }}>
        <ScriptTimer />
      </div>

      <div className="doc stdoc">
        <article className="prose">
          <h2 id="how-to">How to time a script</h2>
          <ol className="steps">
            <li><b>Paste or type the script</b><span>The word count and speaking time update with every word. Only spoken words count, so dashes and blanks don&apos;t.</span></li>
            <li><b>Pick your pace</b><span>Normal is 130 words per minute, the pace Studioo starts at. Slow is 110, fast is 150.</span></li>
            <li><b>Check the lengths</b><span>Each bar shows how much of a 15, 30, 60 or 90 second or 3 minute video the script fills, and how many words you have to spare or to cut.</span></li>
            <li><b>Read it aloud once</b><span>Your own pace beats any average. If a read runs long, set the pace to fast or slow until the timer matches you.</span></li>
          </ol>

          <h2 id="template">A Reel script template</h2>
          <p>Short videos that hold attention tend to follow one shape. The builder tab lays it out and times it as you write.</p>
          <ol className="steps">
            <li><b>Hook</b><span>The first line. Lead with the result, the problem or the surprise, and save the context for line two.</span></li>
            <li><b>Three points</b><span>One idea each, in a sentence or two. Three is enough to feel complete and short enough for 30 to 60 seconds.</span></li>
            <li><b>Call to action</b><span>One ask: follow, save, or comment a word. Two asks split the answer.</span></li>
          </ol>
          <p>More on the first line in <Link href="/blog/write-an-opening-line">Write an opening line that earns the next one</Link>.</p>

          <h2 id="words-to-minutes">Words to minutes</h2>
          <p>The most words that fit each length at each pace. Words = seconds ÷ 60 × words per minute, rounded down.</p>
          <div className="tbl"><table>
            <thead><tr><th scope="col">Length</th>{PACES.map((p) => <th key={p.wpm} scope="col">{p.label} ({p.wpm} wpm)</th>)}</tr></thead>
            <tbody>{TARGETS.map((t) => <tr key={t.secs}><td>{t.long}</td>{PACES.map((p) => <td key={p.wpm}>{wordsFor(t.secs, p.wpm)}</td>)}</tr>)}</tbody>
          </table></div>
          <p>Where these rates come from, with sources and longer lengths: <Link href="/blog/how-many-words-is-a-1-minute-script">How many words is a 1-minute script?</Link></p>

          <h2 id="record">Record it without looking like you&apos;re reading</h2>
          <p>Studioo puts the script on a reading line just under the camera, so your eyes stay near the lens. <Link href="/help/follow-my-voice">Follow my voice</Link> scrolls it as you speak and waits when you stop. After the take, one tap cuts retakes, silences and filler words, evens out your voice and adds karaoke captions. Export saves the finished video to Photos, upright for Reels, TikTok and Shorts.</p>
          <div className="ctas"><GetApp label="Get Studioo for iPhone" /><Link href="/features" style={{ color: "var(--fill)", fontWeight: 600, textDecoration: "none" }}>See every feature <Icon name="arrow-right" /></Link></div>

          <h2 id="faq">Questions</h2>
          <Faq items={TIMER_FAQ} />
        </article>
      </div>
    </div>
  );
}
