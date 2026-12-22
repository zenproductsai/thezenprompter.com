"use client";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { APP_STORE_URL } from "@/content/site";
import { Icon } from "./ui";
import { PACES, TARGETS, countWords, fmtTime, secondsFor, wordsFor } from "@/content/script-timer";

// The script timer on /script-timer. Everything runs in this browser: nothing is sent anywhere,
// and the last script is kept in localStorage so a reload does not lose it.

const KEY = "studioo-script-timer-v1";
type Mode = "paste" | "build";
type Saved = { mode: Mode; text: string; hook: string; points: [string, string, string]; cta: string; wpm: number };
const EMPTY: Saved = { mode: "paste", text: "", hook: "", points: ["", "", ""], cta: "", wpm: 130 };

// Openers with a blank to fill. Each one leads with the result, the problem or the surprise,
// the three openings the "Write an opening line" post recommends.
const HOOKS = [
  "Stop doing ___ if you want ___.",
  "Here's how I ___ in under ___ minutes.",
  "Most people get ___ wrong. Here's the fix.",
  "I tried ___ for 30 days. This is what changed.",
  "3 things I wish I knew before I started ___.",
  "If you ___, watch this before you ___.",
];

const assemble = (s: Saved) => [s.hook, ...s.points, s.cta].map((t) => t.trim()).filter(Boolean).join("\n\n");

export default function ScriptTimer() {
  const [s, setS] = useState<Saved>(EMPTY);
  const [loaded, setLoaded] = useState(false);
  const [copied, setCopied] = useState(false);
  const hookRef = useRef<HTMLTextAreaElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  // Read the saved script after mount, so the server HTML and the first client render agree.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const v = JSON.parse(raw) as Partial<Saved>;
        setS({
          mode: v.mode === "build" ? "build" : "paste",
          text: typeof v.text === "string" ? v.text : "",
          hook: typeof v.hook === "string" ? v.hook : "",
          points: Array.isArray(v.points) && v.points.length === 3 ? (v.points.map((p) => (typeof p === "string" ? p : "")) as Saved["points"]) : ["", "", ""],
          cta: typeof v.cta === "string" ? v.cta : "",
          wpm: PACES.some((p) => p.wpm === v.wpm) ? v.wpm! : 130,
        });
      }
    } catch { /* storage blocked or bad JSON: start empty */ }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* private mode: nothing kept */ }
  }, [s, loaded]);

  const set = (patch: Partial<Saved>) => setS((prev) => ({ ...prev, ...patch }));
  const script = s.mode === "paste" ? s.text : assemble(s);
  const words = useMemo(() => countWords(script), [script]);
  const secs = secondsFor(words, s.wpm);

  const pickTab = (m: Mode, focus = false) => {
    set({ mode: m });
    if (focus) tabs.current[m === "paste" ? 0 : 1]?.focus();
  };
  const onTabKey = (e: React.KeyboardEvent) => {
    if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) {
      e.preventDefault();
      const next: Mode = e.key === "Home" ? "paste" : e.key === "End" ? "build" : s.mode === "paste" ? "build" : "paste";
      pickTab(next, true);
    }
  };

  const pickHook = (h: string) => {
    // Rendered at once so the caret can go straight onto the first blank, ready to type over it.
    flushSync(() => set({ hook: h }));
    const el = hookRef.current;
    if (!el) return;
    el.focus();
    const at = h.indexOf("___");
    if (at >= 0) el.setSelectionRange(at, at + 3);
  };

  const copy = () => {
    if (!script) return;
    navigator.clipboard?.writeText(script).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); }, () => {});
  };

  const clear = () => {
    if (s.mode === "paste") set({ text: "" });
    else set({ hook: "", points: ["", "", ""], cta: "" });
  };

  const sendToTimer = () => set({ mode: "paste", text: assemble(s) });

  const summary = words === 0
    ? "Type or paste a script to time it."
    : `${words.toLocaleString("en-US")} ${words === 1 ? "word" : "words"}, about ${fmtTime(secs)} at ${s.wpm} words per minute.`;

  return (
    <div className="stool">
      <div className="stabs" role="tablist" aria-label="How to start">
        {(["paste", "build"] as const).map((m, i) => (
          <button key={m} type="button" role="tab" id={`${id}-tab-${m}`} aria-controls={`${id}-panel`} aria-selected={s.mode === m}
            tabIndex={s.mode === m ? 0 : -1} ref={(el) => { tabs.current[i] = el; }} onClick={() => pickTab(m)} onKeyDown={onTabKey}>
            <Icon name={m === "paste" ? "text-aa" : "list-checks"} />
            {m === "paste" ? "Time my script" : "Build a Reel script"}
          </button>
        ))}
      </div>

      <div className="sgrid">
        <div className="sedit" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${s.mode}`}>
          {s.mode === "paste" ? (
            <label className="sfield">
              <span className="lbl">Your script</span>
              <textarea value={s.text} onChange={(e) => set({ text: e.target.value })} rows={12} spellCheck
                placeholder="Paste or type your script here. The timer updates as you type." />
            </label>
          ) : (
            <div className="sbuild">
              <label className="sfield">
                <span className="lbl"><span className="tc y">01</span> Hook</span>
                <textarea ref={hookRef} value={s.hook} onChange={(e) => set({ hook: e.target.value })} rows={2}
                  placeholder="The first line: the result, the problem or the surprise." />
              </label>
              <div className="shooks">
                <span className="lbl" id={`${id}-hooks`}>Start from a hook</span>
                <ul aria-labelledby={`${id}-hooks`}>
                  {HOOKS.map((h) => <li key={h}><button type="button" onClick={() => pickHook(h)}>{h}</button></li>)}
                </ul>
              </div>
              {s.points.map((p, i) => (
                <label className="sfield" key={i}>
                  <span className="lbl"><span className="tc y">{String(i + 2).padStart(2, "0")}</span> Point {i + 1}</span>
                  <textarea value={p} rows={2} placeholder={["The first thing they need to know.", "The second, building on the first.", "The third, or the payoff."][i]}
                    onChange={(e) => { const points = [...s.points] as Saved["points"]; points[i] = e.target.value; set({ points }); }} />
                </label>
              ))}
              <label className="sfield">
                <span className="lbl"><span className="tc y">05</span> Call to action</span>
                <textarea value={s.cta} onChange={(e) => set({ cta: e.target.value })} rows={2}
                  placeholder="One ask: follow for part 2, save this, comment a word." />
              </label>
            </div>
          )}
          <div className="sacts">
            <button type="button" className="copy" onClick={copy} disabled={!script}>
              <Icon name={copied ? "check" : "copy"} /><span aria-live="polite">{copied ? "Copied" : "Copy script"}</span>
            </button>
            {s.mode === "build" && (
              <button type="button" className="copy" onClick={sendToTimer} disabled={!script}>
                <Icon name="text-aa" />Edit as one script
              </button>
            )}
            <button type="button" className="copy" onClick={clear} disabled={!script}><Icon name="x" />Clear</button>
          </div>
          {/* Phones stack the read-out below the editor, so a slim bar keeps the time in view while typing. */}
          <div className="smini" aria-hidden="true">
            <b>{fmtTime(secs)}</b><span>{words.toLocaleString("en-US")} words · {s.wpm} wpm</span>
            <span className="smini-fit">{words === 0 ? "" : (() => { const t = TARGETS.find((x) => secs <= x.secs); return t ? `fits ${t.label}` : "over 3 min"; })()}</span>
          </div>
          {s.mode === "build" && script && (
            <details className="spreview">
              <summary>See the assembled script</summary>
              <p>{script}</p>
            </details>
          )}
        </div>

        <aside className="sread" aria-label="Timing">
          <fieldset className="space">
            <legend className="lbl">Speaking pace</legend>
            <div>
              {PACES.map((p) => (
                <label key={p.wpm}>
                  <input type="radio" name={`${id}-pace`} value={p.wpm} checked={s.wpm === p.wpm} onChange={() => set({ wpm: p.wpm })} />
                  <span><b>{p.label}</b>{p.wpm} wpm</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="stotal">
            <div><span className="lbl">Speaking time</span><b className="disp">{fmtTime(secs)}</b></div>
            <div><span className="lbl">Words</span><b className="disp">{words.toLocaleString("en-US")}</b></div>
          </div>
          <p className="sr-only" aria-live="polite" aria-atomic="true">{summary}</p>

          <ul className="sfits" aria-label="Fits these lengths">
            {TARGETS.map((t) => {
              const max = wordsFor(t.secs, s.wpm);
              const fits = words > 0 && secs <= t.secs;
              const over = secs > t.secs;
              const state = words === 0 ? `up to ${max} words` : fits ? `fits, ${max - words} ${max - words === 1 ? "word" : "words"} to spare` : `over by ${words - max} ${words - max === 1 ? "word" : "words"}`;
              return (
                <li key={t.secs} data-state={words === 0 ? "empty" : over ? "over" : "fits"}>
                  <div className="srow">
                    <b>{t.label}</b>
                    <span>{words > 0 && <Icon name={over ? "x" : "check"} />}{state}</span>
                  </div>
                  <div className="sbar" aria-hidden="true"><i style={{ width: `${Math.min(100, (secs / t.secs) * 100)}%` }} /></div>
                </li>
              );
            })}
          </ul>
          <p className="muted snote">Spoken words only. Pauses and emphasis add time, so leave a few seconds spare.</p>

          <div className="scta">
            <b>Read it under the lens</b>
            <p className="muted">Paste this script into Studioo. It sits on a reading line just under the camera and scrolls as you speak. After the take, AI cuts retakes and silences and adds captions.</p>
            <a className="key sm" href={APP_STORE_URL} target="_blank" rel="noopener"><Icon name="download-simple" />Get Studioo</a>
          </div>
        </aside>
      </div>
    </div>
  );
}
