"use client";
import { useState, useEffect, useRef } from "react";
import {
  Settings,
  MessageSquareText,
  Globe,
  Volume2,
  X,
  Check,
  PanelsTopLeft,
  HandHeart, PersonStanding,
  Smile,
  Users,
  ArrowRight,
  Pencil,
  ArrowLeft,
  Undo2,
  Plus,
  Square,
} from "lucide-react";
import { groups, palettes, tabs, defaults, read, save } from "./data.mjs";
import useDialog from "./useDialog";
import Manager from "./manager";
import { visible } from "./catalog.mjs";
import Draw from "./draw";
import pics from "./pictures.json";
import { Art } from "./art";
import { localized, edited, check } from "./board.mjs";
import { steps, bodyMessage } from "./body.mjs";
import { Body, Packs } from "./ways";
import Panels from "./panels";
import { translator } from "./id.mjs";
export default function Home() {
  const [cfg, C] = useState(defaults),
    [body, setBody] = useState([]),
    [tab, T] = useState(0),
    [msg, M] = useState(""),
    [modal, D] = useState(""),
    [scan, S] = useState(0),
    [status, F] = useState("Loading settings…"),
    [audio, A] = useState(""),
    [combine, B] = useState(false),
    [page, go] = useState(0),
    [question, ask] = useState(""),
    [group, G] = useState(0),
    [drawing, Z] = useState(false),
    [parts, P] = useState([]);
  const dialog = useRef(),
    db = useRef(),
    started = useRef(false);
  const [managing, manage] = useState(false),
    managerButton = useRef();
  const lang = cfg.lang || "en",
    t = translator(lang);
  const [speed, setSpeed] = useState(0),
    [online, net] = useState(true),
    [ready, cache] = useState(false);
  const allowed = useRef(false),
    previous = useRef(null),
    voiceRef = useRef(null);
  const all = localized(cfg),
    replies = visible(all, 2, 0),
    groupCards = tab===2 ? [] : visible(all, tab, group),
    pages = cfg.smallSet ? Math.max(1, Math.ceil(groupCards.length / 4)) : 1,
    position = Math.min(page, pages - 1),
    items = cfg.smallSet ? groupCards.slice(position*4, position*4+4) : groupCards,
    choices = [
      ...replies,
      ...(tab===2 ? (steps[body.length] || []).map((key,index)=>({label:t(key),index})) : items),
      ...(cfg.phrases || []).map((label) => ({ label })),
    ],
    paint = palettes[cfg.palette];
  const display = useRef();
  useEffect(() => {
    if (display.current)
      display.current.scrollTop = display.current.scrollHeight;
  }, [msg, drawing]);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  useEffect(() => {
    if (modal !== "Partner mode" || !speed || !choices.length) return;
    const interval = setInterval(() => {
      if (!document.hidden) S((i) => (i + 1) % choices.length);
    }, speed);
    return () => clearInterval(interval);
  }, [speed, modal, choices.length]);
  useEffect(() => {
    const updateNet = () => net(navigator.onLine);
    updateNet();
    try { localStorage.removeItem("pebbleTotals"); } catch {}
    window.addEventListener("online", updateNet);
    window.addEventListener("offline", updateNet);
    return () => {
      window.removeEventListener("online", updateNet);
      window.removeEventListener("offline", updateNet);
    };
  }, []);
  function update(next) {

    started.current = true;
    C(next);
    try {
      if (!db.current || previous.current !== localStorage.getItem("pebble6"))
        throw Error();
      const bytes = save(db.current, check(next));
      let text = "";
      for (let offset = 0; offset < bytes.length; offset += 8192)
        text += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
      const value = btoa(text);
      localStorage.setItem("pebble6", value);
      previous.current = value;
      F(translator(next.lang)("Saved on this browser"));
    } catch {
      F(
        "Temporary changes. Check storage and other tabs.",
      );
    }
  }
  useEffect(() => {
    let active = true;
    const s = document.createElement("script");
    s.src = "/sql-wasm-browser.js";
    const fail = () => F("Temporary settings only. Storage unavailable.");
    s.onerror = fail;
    s.onload = async () => {
      try {
        let SQL = await window.initSqlJs({
          locateFile: () => "/sql-wasm-browser.wasm",
        });
        if (!active) return;
        previous.current = localStorage.getItem("pebble6");
        const prior = previous.current || localStorage.getItem("pebble5") || localStorage.getItem("pebble4");
        const raw =
          prior ||
          localStorage.getItem("pebble3") ||
          localStorage.getItem("pebble2");
        db.current = new SQL.Database(
          raw ? Uint8Array.from(atob(raw), (x) => x.charCodeAt(0)) : undefined,
        );
        let saved = check(read(db.current), !prior);
        if (started.current)
          F("Session started before loading. Save settings again.");
        else {
          C(saved);
          F(
            translator(saved.lang)("Settings stay on this browser"),
          );
        }
      } catch {
        fail();
      }
    };
    document.body.append(s);
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator)
      navigator.serviceWorker
        .register("/sw.js")
        .then(() => navigator.serviceWorker.ready)
        .then(() => cache(true))
        .catch(() => cache(false));
    return () => {
      active = false;
      s.remove();
    };
  }, []);
  useDialog(dialog, Boolean(modal));
  useEffect(() => {
    if (modal !== "Partner mode") { ask(""); setSpeed(0); }
  }, [modal]);
  function silence() {
    voiceRef.current = null;
    window.speechSynthesis?.cancel();
    A("");
  }
  function show(x) {
    setBody([]);
    silence();
    M(x);
    P([]);
  }
  function choose(x) {
    if (combine && !replies.some((c) => c.label === x) && !modal) {
      let a = [...parts, x];
      P(a);
      M(a.join(". "));
      silence();
    } else {
      show(x);
      B(false);
    }
    D("");
  }
  function revise(path) {
    silence();
    setBody(path);
    M(bodyMessage(path,lang));
    B(false);
    P([]);
    D("");
  }
  function select(index) {
    revise([...body,index]);
  }
  function revealMessage() {
    requestAnimationFrame(()=>display.current?.scrollIntoView({block:"nearest"}));
  }
  function play(text) {
    show(text);
    B(false);
    D("");
    say(text);
    revealMessage();
  }
  function say(text=msg) {
    if (!allowed.current) {
      open("Voice privacy");
      return;
    }
    silence();
    try {
      let u = new SpeechSynthesisUtterance(text);
      voiceRef.current = u;
      u.lang = lang === "id" ? "id-ID" : "en";
      u.onend = () => voiceRef.current === u && A("");
      u.onerror = () =>
        voiceRef.current === u &&
        A(
          "Voice unavailable. Show the message.",
        );
      A("Speaking");
      speechSynthesis.speak(u);
    } catch {
      A(
        "Voice unavailable. Show the message.",
      );
    }
  }
  function open(x) {
    if (x === "Partner mode") {
      setSpeed(0);
    }
    silence();

    S(0);
    D(x);
  }
  function change(a) {
    if (a.lang && body.length) {
      silence();
      M(bodyMessage(body,a.lang));
    }
    update({ ...cfg, ...a });
  }
  return (
    <main
      className={(cfg.palette === 4 ? "paper " : "") + (cfg.largePrint ? "largePrint" : "")}
      style={Object.fromEntries(paint.slice(1).map((v, i) => ["--p" + i, v]))}
    >
      <header>
        <strong role="heading" aria-level="1">
          <Art name="Pebble" />
          Pebble
        </strong>
        <button
          className="drawButton"
          onClick={() => {
            silence();
            Z(!drawing);
          }}
        >
          {drawing ? (
            <>
              <ArrowLeft />
              {t("Board")}
            </>
          ) : (
            <>
              <Pencil />
              {t("Draw")}
            </>
          )}
        </button>
        <button aria-label={t("Settings")} onClick={() => open("Settings")}>
          <Settings />
        </button>
      </header>
      <div hidden={!drawing}>
        <Draw t={t} />
      </div>
      <div hidden={drawing}>
        <section className="message">
          <div
            ref={display}
            aria-live="polite"
            dir="auto"
            tabIndex={msg ? 0 : undefined}
            className={msg ? "" : "empty"}
          >
            {msg || t("Choose a card")}
          </div>
          <button
            className="typeButton"
            onClick={() => open("My message")}
            aria-label={t("Type") + " · " + t("My message")}
          >
            <MessageSquareText />
            <span>{t("Type")}</span>
          </button>
          <button
            aria-label={t("Clear message")}
            disabled={!msg}
            onClick={() => {
              show("");
              B(false);
            }}
          >
            <X />
          </button>
          <button
            className="primary"
            disabled={!msg}
            onClick={audio === "Speaking" ? silence : ()=>say()}
          >
            {audio === "Speaking" ? <Square /> : <Volume2 />}
            {t(audio === "Speaking" ? "Stop voice" : "Speak")}
          </button>
        </section>
        {audio && audio !== "Speaking" && <small role="status">{t(audio)}</small>}
        {replies.length > 0 && (
          <section
            aria-label={t("Quick replies")}
            className="answers"
            style={{ "--count": Math.min(replies.length, 4) }}
          >
            {replies.map((c) => (
              <button key={c.id} onClick={() => choose(c.label)}>
                <img alt="" src={pics[c.icon]} />
                {c.label}
              </button>
            ))}
          </section>
        )}
        <nav aria-label={t("Categories")}>
          {[...tabs,"Body"].map((a, i) => {
            const Icon = [Smile, HandHeart, PersonStanding][i];
            return (
              <button
                key={a}
                aria-pressed={tab === i}
                onClick={() => {
                  if (i!==tab) setBody([]);
                  if (i===2) { B(false); P([]); }
                  go(0); T(i);
                  G(0);
                }}
              >
                <Icon />
                {t(a)}
              </button>
            );
          })}
        </nav>
        {tab===2 ? <Body t={t} lang={lang} path={body} select={select} revise={revise}
          speaking={audio==="Speaking"} speak={audio==="Speaking"?silence:()=>say()} /> : <>
        <div className="groups" role="group" aria-label={t(tabs[tab])}>
          {Object.keys(groups[tab]).map((a, i) => (
            <button key={a} aria-pressed={group === i} onClick={() => {go(0); G(i)}}>
              {t(a)}
            </button>
          ))}
        </div>
        {pages > 1 && <div className="pager">
          <button disabled={!position} onClick={()=>go(position-1)}>{t("Previous")}</button>
          <span role="status">{position+1} / {pages}</span>
          <button disabled={position+1===pages} onClick={()=>go(position+1)}>{t("Next")}</button>
        </div>}
        {!items.length && (
          <p className="noitems">
            {t("No cards shown. Choose another group or manage cards.")}
          </p>
        )}
        <section
          className="cards"
          aria-label={t(Object.keys(groups[tab])[group])}
        >
          {items.map(({ label, icon, id }) => (
            <button
              key={id}
              aria-pressed={msg === label}
              onClick={() => choose(label)}
            >
              <img src={pics[icon]} alt="" draggable={false} />
              {label}
            </button>
          ))}
        </section>
        </>}
        <footer>
          <button
            disabled={!choices.length}
            onClick={() => open("Partner mode")}
          >
            <Users />
            {t("Partner mode")}
          </button>
          {tab!==2 && <button
            aria-pressed={combine}
            onClick={() => {
              B(!combine);
              P(msg ? [msg] : []);
            }}
          >
            <Plus />
            {t(combine ? "Joining cards" : "Join cards")}
          </button>}
          {combine && parts.length > 0 && (
            <button
              aria-label={t("Undo")}
              onClick={() => {
                silence();
                P(parts.slice(0, -1));
                M(parts.slice(0, -1).join(". "));
              }}
            >
              <Undo2 />
            </button>
          )}
          <button
            ref={managerButton}
            onClick={() => {
              silence();
              manage(true);
            }}
          >
            <PanelsTopLeft />
            {t("Manage cards")}
          </button>
        </footer>
      </div>
      <div className="utility">
        <button onClick={() => open("Phrase packs")}>{t("Phrase packs")}</button>
        <button onClick={() => open("Privacy")}>
          {t("Privacy")}
        </button>
        <button onClick={() => open("Credits")}>{t("Credits")}</button>
        <a href="/about.html" target="_blank" rel="noopener noreferrer">{t("AAC guide")}</a>
        <a href="/handbook.html" target="_blank" rel="noopener noreferrer">{t("Handbook")}</a>
        <span role="status">
          {!online
            ? t("Offline")
            : ready
              ? t("Offline copy installed")
              : t("Offline copy unconfirmed")}
        </span>
      </div>
      {managing && (
        <Manager
          base={localized({ lang })}
          t={t}
          all={all}
          status={t(status)}
          apply={(card) => change({ edits: edited(cfg, card) })}
          close={() => {
            manage(false);
            requestAnimationFrame(() => managerButton.current?.focus());
          }}
        />
      )}
      {modal && <dialog onKeyDown={e=>{
        if (modal!=="Partner mode" || !choices.length || e.target.tagName!=="BUTTON" || e.altKey || e.ctrlKey || e.metaKey) return;
        if (["ArrowRight","ArrowLeft"].includes(e.key)){
          e.preventDefault();
          setSpeed(0);
          if (!e.repeat) S(i=>(i+(e.key==="ArrowRight"?1:-1)+choices.length)%choices.length);
        }
      }} ref={dialog} aria-labelledby="heading" onCancel={e => { e.preventDefault(); D(""); }}>
        <div className="top">
          <h2 id="heading">{t(modal)}</h2>
          <button aria-label={t("Close")} onClick={() => D("")}>
            <X />
          </button>
        </div>
        {modal === "Phrase packs" && <Packs t={t} cfg={cfg} play={play} />}
        <Panels
          key={modal}
          modal={modal}
          t={t}
          cfg={cfg}
          change={change}
          status={t(status)}
          close={() => D("")}
          voice={() => {
            allowed.current = true;
            D("");
            say();
            revealMessage();
          }}
          show={(text) => {
            show(text);
            B(false);
            D("");
          }}
        />
        {modal === "Partner mode" && choices.length > 0 && (
          <>
            <p>
              {t("Wait for the agreed signal. Silence means no selection. Ending keeps the previous message.")}
            </p>
            <label className="ask">{t("Partner question (optional)")}
              <input autoComplete="off" value={question} maxLength={120} dir="auto" onChange={e=>ask(e.target.value)} />
            </label>
            {question.trim() && <p className="prompt" dir="auto">{question}</p>}
            <div className="big" aria-live="polite">
              {choices[scan % choices.length].icon && (
                <img alt="" src={pics[choices[scan % choices.length].icon]} />
              )}
              {choices[scan % choices.length].label}
            </div>
            <div className="pair">
              <button onClick={()=>{setSpeed(0); S((scan + choices.length - 1) % choices.length)}}>{t("Previous")}</button>
              <button onClick={() => {setSpeed(0); S((scan + 1) % choices.length)}}>
                {t("Next")} <ArrowRight />
              </button>
              <button
                className="primary"
                aria-label={
                  t("Select") + " " + choices[scan % choices.length].label
                }
                onClick={() => {
                  const item=choices[scan % choices.length];
                  if (item.index != null) select(item.index);
                  else choose(item.label);
                }}
              >
                {t("Select")}
              </button>
            </div>
            <p>{t("Use the left and right arrow keys to move. With Select focused, press Space to choose. Pause before confirming.")}</p>
            <label className="scan">
              {t("Automatic scan")}
              <select value={speed} onChange={(e) => setSpeed(+e.target.value)}>
                {[0, 2500, 5000, 8000].map((n) => (
                  <option key={n} value={n}>
                    {n ? n / 1000 + " s" : t("Off")}
                  </option>
                ))}
              </select>
            </label>
            {speed > 0 && (
              <button className="row" onClick={() => setSpeed(0)}>
                {t("Pause")}
              </button>
            )}
            <button className="row" onClick={() => D("")}>
              {t("End without choosing")}
            </button>
          </>
        )}
        {modal === "Settings" && (
          <>
            <label className="scan">
              <Globe />
              {t("Board language")}
              <select
                value={lang}
                onChange={(e) => change({ lang: e.target.value })}
              >
                <option lang="en" value="en">
                  English
                </option>
                <option lang="id" value="id">
                  Bahasa Indonesia
                </option>
              </select>
            </label>
            <p>
              {t("Your labels and messages stay as written. Help me shows a request here only.")}
            </p>
            <button className="row" aria-pressed={!!cfg.smallSet} onClick={()=>{go(0);change({smallSet: !cfg.smallSet})}}>
              {t("Four cards per page")} {cfg.smallSet && <Check/>}
            </button>
            <button className="row" aria-pressed={!!cfg.largePrint} onClick={()=>change({largePrint: !cfg.largePrint})}>
              {t("Larger card labels")} {cfg.largePrint && <Check/>}
            </button>
            <h3>{t("Colour palette")}</h3>
            {palettes.map(([name, ...colours], i) => (
              <button
                className="row"
                key={t(name)}
                aria-pressed={cfg.palette === i}
                onClick={() => change({ palette: i })}
              >
                {t(name)}
                <span className="samples">
                  {colours.slice(3).map((c, j) => (
                    <b key={j} style={{ background: c }} />
                  ))}
                </span>
                {cfg.palette === i && <Check />}
              </button>
            ))}
            <small role="status">{t(status)}</small>
          </>
        )}
      </dialog>}
    </main>
  );
}
