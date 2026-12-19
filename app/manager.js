import { useState, useEffect, useRef } from "react";
import { Eye, EyeOff, ChevronRight, Undo2, X } from "lucide-react";
import { original, categories, sections, issue } from "./catalog.mjs";
import pics from "./pictures.json";
import keys from "./keywords.json";
const iconList = [
  ...new Set([...original.map((c) => c.icon), ...Object.keys(pics)]),
];
const path = (c, t) =>
  t(categories[c.tab]) +
  (c.tab === 2 ? "" : " · " + t(sections[c.tab][c.group]));
const norm = (s) => s.toLowerCase().replaceAll("’", "'").trim();
export default function Manager({ base, t, all, apply, status, close }) {
  const [q, Q] = useState(""),
    [cat, C] = useState(""),
    [sub, G] = useState(""),
    [filter, F] = useState(""),
    [draft, D] = useState(null),
    [term, K] = useState(""),
    [last, L] = useState(null),
    [notice, N] = useState(""),
    [limit, B] = useState(36);
  const box = useRef(),
    list = useRef(),
    focusId = useRef(),
    scroll = useRef(0);
  const shown = all.filter((c) => !c.hidden).length;
  const results = all.filter(
    (c, i) =>
      (!cat || cat === String(c.tab)) &&
      (!sub || sub === String(c.group)) &&
      (!filter || filter === (c.hidden ? "hidden" : "shown")) &&
      norm(c.label + " " + original[i].label).includes(norm(q)),
  );
  const icons = iconList.filter(
    (k) =>
      norm(keys[k].join(" ")).includes(norm(term)) ||
      all.some((c) => c.icon === k && norm(c.label).includes(norm(term))),
  );
  const error = draft && issue(all, draft);
  function patch(change) {
    D({ ...draft, ...change });
  }
  function commit(card, action) {
    L(all.find((c) => c.id === card.id));
    apply(card);
    N(t(action) + " “" + card.label + "”.");
    D(null);
  }
  function edit(card) {
    scroll.current = list.current.scrollTop;
    focusId.current = card.id;
    K("");
    B(36);
    D(card);
  }
  useEffect(() => {
    box.current.showModal();
  }, []);
  useEffect(() => {
    if (draft) {
      box.current.scrollTop = 0;
      box.current.querySelector("input").focus();
    } else if (list.current) {
      list.current.scrollTop = scroll.current;
      (
        list.current.querySelector('[data-card="' + focusId.current + '"]') ||
        box.current.querySelector("input")
      ).focus({ preventScroll: true });
    }
  }, [!!draft]);
  function back() {
    draft ? D(null) : close();
  }
  return (
    <dialog
      className="manager"
      aria-labelledby="managerTitle"
      ref={box}
      onCancel={(e) => {
        e.preventDefault();
        back();
      }}
    >
      <div className="top">
        <h2 id="managerTitle">{t(draft ? "Edit card" : "Manage cards")}</h2>
        <button
          aria-label={t(draft ? "Cancel edit" : "Close manager")}
          onClick={back}
        >
          <X />
        </button>
      </div>
      {draft ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!error)
              commit({ ...draft, label: draft.label.trim() }, "Saved");
          }}
        >
          <div className="editgrid">
            <div className="fields">
              <div className="sample">
                <img src={pics[draft.icon]} alt="" />
                {draft.label || t("Your label")}
              </div>
              <label>
                {t("Card label")}
                <input
                  maxLength={60}
                  value={draft.label}
                  required
                  onChange={(e) => patch({ label: e.target.value })}
                  aria-invalid={!!error}
                  aria-describedby="problem"
                />
              </label>
              <small id="problem" role="status">
                {t(error || "Speak reads these words aloud.")}
              </small>
              <label>
                {t("Category")}
                <select
                  value={draft.tab}
                  onChange={(e) => patch({ tab: +e.target.value, group: 0 })}
                >
                  {categories.map((a, i) => (
                    <option key={t(a)} value={i}>
                      {t(a)}
                    </option>
                  ))}
                </select>
              </label>
              {draft.tab !== 2 ? (
                <label>
                  {t("Group")}
                  <select
                    value={draft.group}
                    onChange={(e) => patch({ group: +e.target.value })}
                  >
                    {sections[draft.tab].map((a, i) => (
                      <option key={t(a)} value={i}>
                        {t(a)}
                      </option>
                    ))}
                  </select>
                </label>
              ) : (
                <small>{t("Quick replies replace the whole message.")}</small>
              )}
              <label className="checkline">
                <input
                  type="checkbox"
                  checked={!draft.hidden}
                  onChange={(e) => patch({ hidden: !e.target.checked })}
                />
                {t("Show on board")}
              </label>
            </div>
            <div className="chooser">
              <label>
                {t("Choose an icon")}
                <input
                  type="search"
                  placeholder={t("Search icons, e.g. cat or water")}
                  value={term}
                  onChange={(e) => {
                    K(e.target.value);
                    B(36);
                  }}
                />
              </label>
              <small role="status">
                {icons.length
                  ? icons.length +
                    t(" icons · Selected: ", " ikon · Dipilih: ") +
                    keys[draft.icon][0]
                  : t("No matching icons. Try another word.")}
              </small>
              <div className="iconlist" key={term}>
                {icons.slice(0, limit).map((k) => (
                  <button
                    type="button"
                    key={k}
                    lang="en"
                    aria-label={keys[k][0]}
                    title={keys[k][0]}
                    aria-pressed={k === draft.icon}
                    onClick={() => patch({ icon: k })}
                  >
                    <img src={pics[k]} alt="" />
                  </button>
                ))}
                {icons.length > limit && (
                  <button
                    type="button"
                    className="load"
                    onClick={() => B(limit + 36)}
                  >
                    {t("More icons")}
                  </button>
                )}
              </div>
            </div>
          </div>
          <div className="actions">
            <button
              type="button"
              onClick={() => {
                D(base.find((c) => c.id === draft.id));
                K("");
                B(36);
              }}
            >
              {t("Use original", "Gunakan bawaan")}
            </button>
            <button type="button" onClick={back}>
              {t("Cancel")}
            </button>
            <button className="primary" disabled={!!error}>
              {t("Save card")}
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="filterbar">
            <label>
              {t("Search")}
              <input
                type="search"
                placeholder={t("Find a card")}
                value={q}
                onChange={(e) => Q(e.target.value)}
              />
            </label>
            <label>
              {t("Category")}
              <select
                value={cat}
                onChange={(e) => {
                  C(e.target.value);
                  G("");
                }}
              >
                <option value="">{t("All categories")}</option>
                {categories.map((v, i) => (
                  <option value={i} key={t(v)}>
                    {t(v)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {t("Group")}
              <select
                value={sub}
                disabled={!cat || cat === "2"}
                onChange={(e) => G(e.target.value)}
              >
                <option value="">{t("All groups")}</option>
                {sections[cat]?.map((v, i) => (
                  <option value={i} key={t(v)}>
                    {t(v)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {t("Visibility")}
              <select value={filter} onChange={(e) => F(e.target.value)}>
                <option value="">{t("All cards")}</option>
                <option value="shown">{t("Shown")}</option>
                <option value="hidden">{t("Hidden")}</option>
              </select>
            </label>
          </div>
          <div className="summary">
            <small role="status">
              {results.length} {t(results.length === 1 ? "result" : "results")}{" "}
              · {shown} {t("Shown")} · {all.length - shown} {t("Hidden")}
            </small>
            <button
              onClick={() => {
                Q("");
                C("");
                G("");
                F("");
              }}
            >
              {t("Clear filters", "Hapus filter")}
            </button>
          </div>
          <div className="library" ref={list}>
            {results.map((c) => (
              <div key={c.id} className={"entry" + (c.hidden ? " faded" : "")}>
                <button
                  className="details"
                  data-card={c.id}
                  aria-label={t("Edit") + " " + c.label}
                  onClick={() => edit(c)}
                >
                  <img src={pics[c.icon]} alt="" />
                  <span>
                    {c.label}
                    <small>{path(c, t)}</small>
                  </span>
                  <ChevronRight />
                </button>
                <button
                  className="visibility"
                  aria-label={t(c.hidden ? "Show" : "Hide") + " " + c.label}
                  onClick={() =>
                    commit(
                      { ...c, hidden: !c.hidden },
                      c.hidden ? "Restored" : "Hidden",
                    )
                  }
                >
                  {c.hidden ? <EyeOff /> : <Eye />}
                  {t(c.hidden ? "Show" : "Hide")}
                </button>
              </div>
            ))}
            {!results.length && (
              <p>
                {t("No matching cards. Clear the filters to see every card.")}
              </p>
            )}
          </div>
          <div className="actions">
            <small role="status">
              {notice} {status}
            </small>
            {last && (
              <button
                onClick={() => {
                  apply(last);
                  L(null);
                  N(t("Last change undone."));
                }}
              >
                <Undo2 />
                {t("Undo")}
              </button>
            )}
            <button className="primary" onClick={close}>
              {t("Done")}
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
