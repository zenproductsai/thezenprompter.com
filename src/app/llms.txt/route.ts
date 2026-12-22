import { APP_STORE_URL, FAQ, FOUNDER, FIX, LANGUAGES, PRIVACY_URL, SITE_URL, SUPPORT_EMAIL, THEMES } from "@/content/site";
import { HELP, helpHref } from "@/content/help";
import { POSTS, postHref } from "@/content/posts";
import { GUIDES, guideHref } from "@/content/guides";

export const dynamic = "force-static";

// A plain-text summary for AI assistants (llmstxt.org), built from the same facts as the pages.
// Kept because it costs nothing, not because it is known to work: Google says AI Overviews need no
// "AI text files", and no major engine has said it reads llms.txt (checked 26 Nov 2026).
export function GET() {
  const body = `# Studioo: Prompter & AI Video

> Studioo (formerly Zen Teleprompter) is a teleprompter and one-tap video editor for iPhone and iPad. The script sits on a reading line just under the camera, and Follow my voice moves it as you speak. After the take, Finish my video cuts retakes, silences and filler words, evens out the voice, and adds karaoke captions, music, a cover, an opening title (${THEMES.length} styles), zooms, visuals from the script (numbers, charts, lists, steps, quotes) and an ending card, then writes the post for Reels, TikTok and YouTube. It runs only when the user taps it. Each change has its own switch, and every visual can be moved, trimmed and edited on the timeline: the AI suggests, the user has the final word.

- App Store: ${APP_STORE_URL}
- Subscription: billed through the App Store, which shows each person their plan and price (this site states none). Promo codes: "Have a code?" on any plans screen.
- Requires: iOS or iPadOS 17 or later. Apple Watch remote on watchOS 10 or later.
- Languages (${LANGUAGES.length}): ${LANGUAGES.join(", ")}
- AI: nothing is sent until the user taps an AI feature (one exception up to version 1.5.16: Today's idea on Home asks once a day by itself with the chosen topic and the titles and first lines of up to 8 scripts; from 1.5.17 it waits for a tap), and Settings > Studio > AI > Use AI turns it off. Only the words a feature needs go through the developer's server and back; the server keeps counts, not text.
- Privacy policy: ${PRIVACY_URL}
- Support: ${SUPPORT_EMAIL}, answered within 24 hours
- Made by: ${FOUNDER.name}, founder of Zen Products (${SITE_URL}${FOUNDER.page}). He writes the posts and guides on this site.

## What Finish my video does
- Cut: ${FIX.cut.map((f) => f.t).join(", ")}
- Sound: ${FIX.sound.map((f) => f.t).join(", ")}
- Finish: ${FIX.finish.map((f) => f.t).join(", ")}
- Writes: post words for ${FIX.write.map((f) => f.t).join(", ")}

## Pages
- [Home](${SITE_URL}/)
- [Em português](${SITE_URL}/pt-br)
- [En español](${SITE_URL}/es)
- [Features](${SITE_URL}/features)
- [Script timer: words to minutes and a Reel script builder](${SITE_URL}/script-timer)
- [Compare teleprompter, editor and caption apps](${SITE_URL}/compare)
- [Help centre](${SITE_URL}/help)
- [Blog](${SITE_URL}/blog)
- [What's new](${SITE_URL}/changelog)
- [Contact](${SITE_URL}/contact)
- [About the founder](${SITE_URL}/about)

## Features and comparisons
${GUIDES.map((g) => `- [${g.h1}](${SITE_URL}${guideHref(g)}): ${g.answer}`).join("\n")}

## Help
${HELP.map((a) => `- [${a.title}](${SITE_URL}${helpHref(a)}): ${a.answer}`).join("\n")}

## Blog
${POSTS.map((p) => `- [${p.title}](${SITE_URL}${postHref(p)}): ${p.description}`).join("\n")}

## FAQ
${FAQ.map((f) => `- ${f.q} ${f.a}`).join("\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
