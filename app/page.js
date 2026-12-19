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
  CalendarDays,
  HandHeart,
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
import Manager from "./manager";
import { visible } from "./catalog.mjs";
import Draw from "./draw";
import pics from "./pictures.json";
import { Art } from "./art";
import { localized, edited, activities, check, counts } from "./board.mjs";
import Panels from "./panels";
import { translator } from "./id.mjs";
export default function Home() {
  const [cfg, C] = useState(defaults),
    [tab, T] = useState(0),
    [msg, M] = useState(""),
    [modal, D] = useState(""),
    [scan, S] = useState(0),
    [status, F] = useState("Loading settings…"),
    [audio, A] = useState(""),
    [combine, B] = useState(false),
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
  const [metrics, setMetrics] = useState(null),
    [speed, setSpeed] = useState(0),
    [online, net] = useState(true),
    [ready, cache] = useState(false);
  const allowed = useRef(false),
    metricsRef = useRef(null),
    previous = useRef(null),
    voiceRef = useRef(null);
  const all = localized(cfg),
    replies = visible(all, 2, 0),
    items = visible(all, tab, group),
    choices = [
      ...replies,
      ...items,
      ...(cfg.phrases || []).map((label) => ({ label })),
    ],
    plan = cfg.plan,
    paint = palettes[cfg.palette];
  const display = useRef();
  useEffect(() => {
    if (display.current)
      display.current.scrollTop = display.current.scrollHeight;
  }, [msg, drawing]);
  function consent(enabled) {
    const next = enabled ? counts({}) : null;
    metricsRef.current = next;
    setMetrics(next);
    try {
      if (enabled) localStorage.setItem("pebbleTotals", JSON.stringify(next));
      else localStorage.removeItem("pebbleTotals");
    } catch {
      F(
        t(
          "Storage unavailable. Check site data.",
          "Penyimpanan tidak tersedia. Periksa data situs.",
        ),
      );
    }
  }
  function track(field) {
    if (!metricsRef.current) return;
    try {
      const raw = localStorage.getItem("pebbleTotals");
      if (!raw) {
        setMetrics(null);
        metricsRef.current = null;
        return;
      }
      const next = counts(JSON.parse(raw));
      next[field]++;
      localStorage.setItem("pebbleTotals", JSON.stringify(next));
      setMetrics(next);
      metricsRef.current = next;
    } catch {
      setMetrics(null);
      metricsRef.current = null;
    }
  }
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
    const sync = () => {
      try {
        const raw = localStorage.getItem("pebbleTotals");
        metricsRef.current = raw ? counts(JSON.parse(raw)) : null;
        setMetrics(metricsRef.current);
      } catch {}
    };
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener("online", updateNet);
    window.addEventListener("offline", updateNet);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("online", updateNet);
      window.removeEventListener("offline", updateNet);
    };
  }, []);
  function update(next) {
    const translate = translator(next.lang);
    started.current = true;
    C(next);
    try {
      if (!db.current || previous.current !== localStorage.getItem("pebble4"))
        throw Error();
      const bytes = save(db.current, check(next));
      let text = "";
      for (let offset = 0; offset < bytes.length; offset += 8192)
        text += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
      const value = btoa(text);
      localStorage.setItem("pebble4", value);
      previous.current = value;
      F(translate("Saved on this browser", "Disimpan di peramban ini"));
    } catch {
      F(
        translate(
          "Temporary changes. Download a backup before reload. Check storage and other tabs.",
          "Perubahan sementara. Unduh cadangan sebelum memuat ulang. Periksa penyimpanan dan tab lain.",
        ),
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
        previous.current = localStorage.getItem("pebble4");
        const raw =
          previous.current ||
          localStorage.getItem("pebble3") ||
          localStorage.getItem("pebble2");
        db.current = new SQL.Database(
          raw ? Uint8Array.from(atob(raw), (x) => x.charCodeAt(0)) : undefined,
        );
        let saved = check(read(db.current), !previous.current);
        if (started.current)
          F("Session started before loading. Save settings again.");
        else {
          C(saved);
          F(
            translator(saved.lang)(
              "Settings stay on this browser",
              "Pengaturan tersimpan di peramban ini",
            ),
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
  useEffect(() => {
    if (modal) dialog.current.showModal();
    else dialog.current.close();
  }, [modal]);
  function silence() {
    voiceRef.current = null;
    window.speechSynthesis?.cancel();
    A("");
  }
  function show(x) {
    silence();
    M(x);
    P([]);
  }
  function choose(x) {
    track("cards");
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
  function say() {
    if (!allowed.current) {
      open("Voice privacy");
      return;
    }
    track("voice");
    silence();
    try {
      let u = new SpeechSynthesisUtterance(msg);
      voiceRef.current = u;
      u.lang = lang === "id" ? "id-ID" : "en";
      u.onend = () => voiceRef.current === u && A("");
      u.onerror = () =>
        voiceRef.current === u &&
        A(
          t(
            "Voice unavailable. Show the message.",
            "Suara tidak tersedia. Tampilkan pesan.",
          ),
        );
      A("Speaking");
      speechSynthesis.speak(u);
    } catch {
      A(
        t(
          "Voice unavailable. Show the message.",
          "Suara tidak tersedia. Tampilkan pesan.",
        ),
      );
    }
  }
  function open(x) {
    if (x === "Partner mode") {
      track("partner");
      setSpeed(0);
    }
    silence();

    S(0);
    D(x);
  }
  function change(a) {
    update({ ...cfg, ...a });
  }
  return (
    <main
      className={cfg.palette === 4 ? "paper" : ""}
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
            if (!drawing) track("draw");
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
        <button onClick={() => open("Now & next")}>
          <CalendarDays />
          <span>{t("Now & next")}</span>
          <i>{t("Plan")}</i>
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
            onClick={audio === "Speaking" ? silence : say}
          >
            {audio === "Speaking" ? <Square /> : <Volume2 />}
            {t(audio === "Speaking" ? "Stop voice" : "Speak")}
          </button>
        </section>
        {audio && audio !== "Speaking" && <small role="status">{audio}</small>}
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
          {tabs.map((a, i) => {
            const Icon = i ? HandHeart : Smile;
            return (
              <button
                key={a}
                aria-pressed={tab === i}
                onClick={() => {
                  T(i);
                  G(0);
                }}
              >
                <Icon />
                {t(a)}
              </button>
            );
          })}
        </nav>
        <div className="groups" role="group" aria-label={t(tabs[tab])}>
          {Object.keys(groups[tab]).map((a, i) => (
            <button key={a} aria-pressed={group === i} onClick={() => G(i)}>
              {t(a)}
            </button>
          ))}
        </div>
        {!items.length && (
          <p className="noitems">
            {t(
              "No cards shown. Choose another group or manage cards.",
              "Tidak ada kartu. Pilih kelompok lain atau kelola kartu.",
            )}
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
        <footer>
          <button
            disabled={!choices.length}
            onClick={() => open("Partner mode")}
          >
            <Users />
            {t("Partner mode")}
          </button>
          <button
            aria-pressed={combine}
            onClick={() => {
              B(!combine);
              P(msg ? [msg] : []);
            }}
          >
            <Plus />
            {t(combine ? "Joining cards" : "Join cards")}
          </button>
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
        <a href="https://pebblesays.xyz/" target="_blank" rel="noopener noreferrer">pebblesays.xyz</a>
        <button onClick={() => open("Board backup")}>
          {t("Board backup")}
        </button>
        <button onClick={() => open("Privacy & usage")}>
          {t("Privacy & usage")}
        </button>
        <button onClick={() => open("Credits")}>{t("Credits")}</button>
        <a href="/handbook.html" target="_blank" rel="noopener noreferrer">{t("Handbook","Panduan")}</a>
        <a href="/basic.html">{t("Basic board")}</a>
        <span role="status">
          {!online
            ? t("Offline", "Luring")
            : ready
              ? t("Offline copy installed", "Salinan luring terpasang")
              : t(
                  "Offline copy unconfirmed",
                  "Salinan luring belum terverifikasi",
                )}
        </span>
      </div>
      {managing && (
        <Manager
          base={localized({ lang })}
          t={t}
          all={all}
          status={status}
          apply={(card) => change({ edits: edited(cfg, card) })}
          close={() => {
            manage(false);
            requestAnimationFrame(() => managerButton.current?.focus());
          }}
        />
      )}
      <dialog ref={dialog} aria-labelledby="heading" onCancel={() => D("")}>
        <div className="top">
          <h2 id="heading">{t(modal)}</h2>
          <button aria-label={t("Close")} onClick={() => D("")}>
            <X />
          </button>
        </div>
        <Panels
          key={modal}
          modal={modal}
          t={t}
          cfg={cfg}
          change={change}
          status={status}
          metrics={metrics}
          consent={consent}
          close={() => D("")}
          voice={() => {
            allowed.current = true;
            D("");
            say();
          }}
          show={(text) => {
            track("type");
            show(text);
            B(false);
            D("");
          }}
        />
        {modal === "Partner mode" && choices.length > 0 && (
          <>
            <p>
              {t(
                "Wait for the agreed signal. Silence means no selection. Ending keeps the previous message.",
                "Tunggu isyarat yang disepakati. Diam bukan pilihan. Mengakhiri sesi mempertahankan pesan sebelumnya.",
              )}
            </p>
            <div className="big" aria-live="polite">
              {choices[scan % choices.length].icon && (
                <img alt="" src={pics[choices[scan % choices.length].icon]} />
              )}
              {choices[scan % choices.length].label}
            </div>
            <div className="pair">
              <button onClick={() => S((scan + 1) % choices.length)}>
                {t("Next")} <ArrowRight />
              </button>
              <button
                className="primary"
                aria-label={
                  t("Select") + " " + choices[scan % choices.length].label
                }
                onClick={() => choose(choices[scan % choices.length].label)}
              >
                {t("Select")}
              </button>
            </div>
            <label className="scan">
              {t("Automatic scan")}
              <select value={speed} onChange={(e) => setSpeed(+e.target.value)}>
                {[0, 2500, 5000, 8000].map((n) => (
                  <option key={n} value={n}>
                    {n ? n / 1000 + " s" : t("Off", "Mati")}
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
        {modal === "Now & next" && (
          <>
            <div className="pair">
              {plan.map((a, i) => (
                <label key={i}>
                  {t(i ? "Next" : "Now")}
                  <Art name={t(a)} />
                  <select
                    value={t(a)}
                    onChange={(e) =>
                      change({
                        plan: plan.map((v, j) =>
                          j === i ? e.target.value : v,
                        ),
                      })
                    }
                  >
                    {activities.map((x) => (
                      <option key={x} value={x}>
                        {t(x)}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
            <p>
              {t(
                "Show what’s happening and what comes next. Change either picture together.",
                "Tunjukkan kegiatan sekarang dan berikutnya. Pilih gambar bersama.",
              )}
            </p>
            <small role="status">{status}</small>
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
              {t(
                "Your labels and messages stay as written. Help me shows a request here only.",
                "Label dan pesan pribadi tetap seperti yang ditulis. Tolong aku hanya menampilkan permintaan di sini.",
              )}
            </p>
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
            <small role="status">{status}</small>
          </>
        )}
      </dialog>
    </main>
  );
}
