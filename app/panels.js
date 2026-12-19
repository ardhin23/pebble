import { useState } from "react";
import { Trash2, Bookmark } from "lucide-react";
export default function Panels({
  modal,
  t,
  cfg,
  change,
  status,
  show,
  close,
  msg,
  voice,
}) {
  const [draft, set] = useState(""),
    [remove, del] = useState(-1);
  const phrases = cfg.phrases || [],
    text = draft.replace(/[\u0000-\u001f\u202a-\u202e]+/g, " ").trim();
  if (modal === "My message")
    return (
      <div className="panel">
        <label>
          {t("Write a message")}
          <textarea
            dir="auto"
            value={draft}
            onChange={(e) => set(e.target.value)}
            rows={3}
            maxLength={220}
            placeholder={"I need a moment…"}
            autoComplete="off"
            spellCheck={false}
          />
        </label>
        <small lang="en">
          {draft.length}/220 ·{" "}
          {"Showing replaces the current message. Only saved phrases stay in this browser."}
        </small>
        <div className="pair">
          <button
            className="primary"
            disabled={!text}
            onClick={() => show(text)}
          >
            {t("Show message")}
          </button>
          <button
            disabled={!text || phrases.includes(text) || phrases.length >= 24}
            onClick={() => {
              change({ phrases: [...phrases, text] });
              set("");
            }}
          >
            <Bookmark />
            {t("Save phrase")}
          </button>
        </div>
        <h3>
          {t("Saved phrases")} · {phrases.length}/24
        </h3>
        {phrases.map((p, i) => (
          <div className="phrase" key={p}>
            <button onClick={() => show(p)} dir="auto">
              {p}
            </button>
            <button
              aria-label={t("Remove") + " " + p}
              onClick={() => {
                if (remove === i) {
                  change({ phrases: phrases.filter((x) => x !== p) });
                  del(-1);
                } else del(i);
              }}
            >
              {remove === i ? t("Delete") : <Trash2 />}
            </button>
          </div>
        ))}
        <small role="status">{status}</small>
      </div>
    );
  if (modal === "Voice privacy")
    return (
      <div className="panel">
        <p lang="en">
          {"Your browser may send this message to an online voice service. Use the screen alone to keep it out of speech services."}
        </p>
        <button className="primary" onClick={voice}>
          {t("Allow speech this session")}
        </button>
        <button onClick={close}>{t("Cancel")}</button>
      </div>
    );
  if (modal === "Privacy")
    return (
      <div className="panel">
        <h3>{t("Before you use Pebble")}</h3>
        <p lang="en">
          {"This board helps you communicate. It cannot diagnose, call for help or alert someone remotely. Agree on another signal you can use."}
        </p>
        <p lang="en">
          {"No account or ads. This browser stores the shared board, language and saved phrases without encryption. Anyone using it can see them. Clearing site data removes them."}
        </p>
        <p lang="en">
          {"Drafts and drawings last only in memory. The host can log page requests including IP addresses. Speech may use an online service. Your keyboard may process typed text."}
        </p>
        <small role="status">{status}</small>
      </div>
    );
  if (modal === "Credits")
    return (
      <div className="panel">
        <h3>Pebble 6.2 · {t("Free forever")}</h3>
        <p lang="en">
          {"Created by Muhammad Ardhin, PMP, CTT+, CPACC, together with ChatGPT by OpenAI. Muhammad is a consultant and educator focused on accessibility and a parent of three children with special needs."}
        </p>
        <p lang="en">
          {"Our mission is to help caregivers offer free communication support to anyone who needs it. All communication features are free, with no accounts or paid tiers."}
        </p>
        <p lang="en">
          {"Open source under GPLv3. Keep the original creator credit and licence notices when redistributing. Share corresponding source under the same terms. Third-party assets have separate licences."}
        </p>
        <a href="/about.html#support" target="_blank" rel="noopener noreferrer">{t("Support Pebble")}</a>
        <a href="https://github.com/ardhin23/pebble" target="_blank" rel="noopener noreferrer">GitHub · ardhin23/pebble</a>
        <a href="/pebble-source.zip" download>
          {t("Download source code")}
        </a>
        <a href="/LICENSE.txt" target="_blank" rel="noreferrer">
          GPLv3
        </a>
        <a href="/credits.txt" target="_blank" rel="noreferrer">
          {t("Twemoji and other credits")}
        </a>
      </div>
    );
  return null;
}
