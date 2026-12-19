"use client";
import { useState, useEffect, useRef } from "react";
import {
  Settings,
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
import { catalog, visible } from "./catalog.mjs";
import Draw from "./draw";
import pics from "./pictures.json";
import { Art } from "./art";
const activities = ["Play", "Snack", "Rest", "Water", "Toilet", "Food"];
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
  const all = catalog(cfg.edits),
    replies = visible(all, 2, 0),
    items = visible(all, tab, group),
    choices = [...replies, ...items],
    plan = cfg.plan,
    paint = palettes[cfg.palette];
  const display = useRef();
  useEffect(() => {
    if (display.current)
      display.current.scrollTop = display.current.scrollHeight;
  }, [msg, drawing]);
  function update(next) {
    started.current = true;
    C(next);
    try {
      if (!db.current) throw Error();
      localStorage.setItem(
        "pebble3",
        btoa(String.fromCharCode(...save(db.current, next))),
      );
      F(
        "Saved on this browser. " +
          (next.edits !== cfg.edits
            ? "Cards updated"
            : next.plan !== cfg.plan
              ? "Now " + next.plan[0] + ", next " + next.plan[1]
              : palettes[next.palette][0]),
      );
    } catch {
      F("Temporary settings only. Check browser storage.");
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
        const raw =
          localStorage.getItem("pebble3") || localStorage.getItem("pebble2");
        db.current = new SQL.Database(
          raw ? Uint8Array.from(atob(raw), (x) => x.charCodeAt(0)) : undefined,
        );
        let saved = read(db.current);
        if (started.current)
          F("Session started before loading. Save settings again.");
        else {
          C(saved);
          F("Settings stay on this browser");
        }
      } catch {
        fail();
      }
    };
    document.body.append(s);
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator)
      navigator.serviceWorker.register("/sw.js").catch(() => {});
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
    window.speechSynthesis?.cancel();
    A("");
  }
  function show(x) {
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
  function say() {
    silence();
    try {
      let u = new SpeechSynthesisUtterance(msg);
      u.lang = "en";
      u.onend = () => A("");
      u.onerror = () => A("Voice unavailable. Show the message.");
      A("Speaking");
      speechSynthesis.speak(u);
    } catch {
      A("Voice unavailable. Show the message.");
    }
  }
  function open(x) {
    if (x === "Partner mode") {
      show("");
      B(false);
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
        <strong>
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
              Board
            </>
          ) : (
            <>
              <Pencil />
              Draw
            </>
          )}
        </button>
        <button onClick={() => open("Now & next")}>
          <CalendarDays />
          <span>Now & next</span>
          <i>Plan</i>
        </button>
        <button aria-label="Settings" onClick={() => open("Settings")}>
          <Settings />
        </button>
      </header>
      <div hidden={!drawing}>
        <Draw />
      </div>
      <div hidden={drawing}>
        <section className="message">
          <div ref={display} aria-live="polite" className={msg ? "" : "empty"}>
            {msg || "Choose a card"}
          </div>
          <button
            aria-label="Clear message"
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
            {audio === "Speaking" ? "Stop voice" : "Speak"}
          </button>
        </section>
        {audio && audio !== "Speaking" && <small role="status">{audio}</small>}
        {replies.length > 0 && (
          <section
            aria-label="Quick replies"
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
        <nav aria-label="Categories">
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
                {a}
              </button>
            );
          })}
        </nav>
        <div className="groups" role="group" aria-label={tabs[tab] + " groups"}>
          {Object.keys(groups[tab]).map((a, i) => (
            <button key={a} aria-pressed={group === i} onClick={() => G(i)}>
              {a}
            </button>
          ))}
        </div>
        {!items.length && (
          <p className="noitems">
            No cards shown in this group. Choose another group or open Manage
            cards.
          </p>
        )}
        <section className="cards" aria-label={Object.keys(groups[tab])[group]}>
          {items.map(({ label, icon }) => (
            <button
              key={label}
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
            Partner mode
          </button>
          <button
            aria-pressed={combine}
            onClick={() => {
              B(!combine);
              P(msg ? [msg] : []);
            }}
          >
            <Plus />
            {combine ? "Joining cards" : "Join cards"}
          </button>
          {combine && parts.length > 0 && (
            <button
              aria-label="Undo"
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
            Manage cards
          </button>
          <a
            className="credits"
            href="/credits.txt"
            target="_blank"
            rel="noreferrer"
          >
            Twemoji credits
          </a>
        </footer>
      </div>
      {managing && (
        <Manager
          all={all}
          status={status}
          apply={(card) => change({ edits: { ...cfg.edits, [card.id]: card } })}
          close={() => {
            manage(false);
            requestAnimationFrame(() => managerButton.current?.focus());
          }}
        />
      )}
      <dialog ref={dialog} aria-labelledby="heading" onCancel={() => D("")}>
        <div className="top">
          <h2 id="heading">{modal}</h2>
          <button aria-label="Close" onClick={() => D("")}>
            <X />
          </button>
        </div>
        {modal === "Partner mode" && (
          <>
            <p>
              Point to one option at a time. Wait for the agreed signal. Silence
              means no selection. Stop if needed.
            </p>
            <div className="big" aria-live="polite">
              <img alt="" src={pics[choices[scan].icon]} />
              {choices[scan].label}
            </div>
            <div className="pair">
              <button onClick={() => S((scan + 1) % choices.length)}>
                Next <ArrowRight />
              </button>
              <button
                className="primary"
                aria-label={"Select " + choices[scan].label}
                onClick={() => choose(choices[scan].label)}
              >
                Select
              </button>
            </div>
            <button className="row" onClick={() => D("")}>
              End without choosing
            </button>
          </>
        )}
        {modal === "Now & next" && (
          <>
            <div className="pair">
              {plan.map((a, i) => (
                <label key={i}>
                  {i ? "Next" : "Now"}
                  <Art name={a} />
                  <select
                    value={a}
                    onChange={(e) =>
                      change({
                        plan: plan.map((v, j) =>
                          j === i ? e.target.value : v,
                        ),
                      })
                    }
                  >
                    {activities.map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
            <p>
              Show what’s happening and what comes next. Change either picture
              together.
            </p>
            <small role="status">{status}</small>
          </>
        )}
        {modal === "Settings" && (
          <>
            <h3>Colour palette</h3>
            {palettes.map(([name, ...colours], i) => (
              <button
                className="row"
                key={name}
                aria-pressed={cfg.palette === i}
                onClick={() => change({ palette: i })}
              >
                {name}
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
