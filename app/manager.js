import { useState, useEffect, useRef } from "react";
import { Eye, EyeOff, ChevronRight, Undo2, X } from "lucide-react";
import { original, categories, sections, issue } from "./catalog.mjs";
import pics from "./pictures.json";
import keys from "./keywords.json";
const iconList = [
  ...new Set([...original.map((c) => c.icon), ...Object.keys(pics)]),
];
const path = (c) =>
  categories[c.tab] + (c.tab === 2 ? "" : " · " + sections[c.tab][c.group]);
const norm = (s) => s.toLowerCase().replaceAll("’", "'").trim();
export default function Manager({ all, apply, status, close }) {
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
      original.some((c) => c.icon === k && norm(c.label).includes(norm(term))),
  );
  const error = draft && issue(all, draft);
  function patch(change) {
    D({ ...draft, ...change });
  }
  function commit(card, action) {
    L(all.find((c) => c.id === card.id));
    apply(card);
    N(action + " “" + card.label + "”.");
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
        <h2 id="managerTitle">{draft ? "Edit card" : "Manage cards"}</h2>
        <button
          aria-label={draft ? "Cancel edit" : "Close manager"}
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
                {draft.label || "Your label"}
              </div>
              <label>
                Card label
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
                {error || "Speak reads these words aloud."}
              </small>
              <label>
                Category
                <select
                  value={draft.tab}
                  onChange={(e) => patch({ tab: +e.target.value, group: 0 })}
                >
                  {categories.map((a, i) => (
                    <option key={a} value={i}>
                      {a}
                    </option>
                  ))}
                </select>
              </label>
              {draft.tab !== 2 ? (
                <label>
                  Group
                  <select
                    value={draft.group}
                    onChange={(e) => patch({ group: +e.target.value })}
                  >
                    {sections[draft.tab].map((a, i) => (
                      <option key={a} value={i}>
                        {a}
                      </option>
                    ))}
                  </select>
                </label>
              ) : (
                <small>Quick replies replace the whole message.</small>
              )}
              <label className="checkline">
                <input
                  type="checkbox"
                  checked={!draft.hidden}
                  onChange={(e) => patch({ hidden: !e.target.checked })}
                />
                Show on board
              </label>
            </div>
            <div className="chooser">
              <label>
                Choose an icon
                <input
                  type="search"
                  placeholder="Search icons, e.g. cat or water"
                  value={term}
                  onChange={(e) => {
                    K(e.target.value);
                    B(36);
                  }}
                />
              </label>
              <small role="status">
                {icons.length
                  ? icons.length + " icons · Selected: " + keys[draft.icon][0]
                  : "No matching icons. Try another word."}
              </small>
              <div className="iconlist" key={term}>
                {icons.slice(0, limit).map((k) => (
                  <button
                    type="button"
                    key={k}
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
                    More icons
                  </button>
                )}
              </div>
            </div>
          </div>
          <div className="actions">
            <button
              type="button"
              onClick={() => {
                D(original.find((c) => c.id === draft.id));
                K("");
                B(36);
              }}
            >
              Use original
            </button>
            <button type="button" onClick={back}>
              Cancel
            </button>
            <button className="primary" disabled={!!error}>
              Save card
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="filterbar">
            <label>
              Search
              <input
                type="search"
                placeholder="Find a card"
                value={q}
                onChange={(e) => Q(e.target.value)}
              />
            </label>
            <label>
              Category
              <select
                value={cat}
                onChange={(e) => {
                  C(e.target.value);
                  G("");
                }}
              >
                <option value="">All categories</option>
                {categories.map((v, i) => (
                  <option value={i} key={v}>
                    {v}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Group
              <select
                value={sub}
                disabled={!cat || cat === "2"}
                onChange={(e) => G(e.target.value)}
              >
                <option value="">All groups</option>
                {sections[cat]?.map((v, i) => (
                  <option value={i} key={v}>
                    {v}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Visibility
              <select value={filter} onChange={(e) => F(e.target.value)}>
                <option value="">All cards</option>
                <option value="shown">Shown</option>
                <option value="hidden">Hidden</option>
              </select>
            </label>
          </div>
          <div className="summary">
            <small role="status">
              {results.length} {results.length === 1 ? "result" : "results"} ·{" "}
              {shown} shown · {all.length - shown} hidden
            </small>
            <button
              onClick={() => {
                Q("");
                C("");
                G("");
                F("");
              }}
            >
              Clear filters
            </button>
          </div>
          <div className="library" ref={list}>
            {results.map((c) => (
              <div key={c.id} className={"entry" + (c.hidden ? " faded" : "")}>
                <button
                  className="details"
                  data-card={c.id}
                  aria-label={"Edit " + c.label}
                  onClick={() => edit(c)}
                >
                  <img src={pics[c.icon]} alt="" />
                  <span>
                    {c.label}
                    <small>{path(c)}</small>
                  </span>
                  <ChevronRight />
                </button>
                <button
                  className="visibility"
                  aria-label={(c.hidden ? "Show " : "Hide ") + c.label}
                  onClick={() =>
                    commit(
                      { ...c, hidden: !c.hidden },
                      c.hidden ? "Restored" : "Hidden",
                    )
                  }
                >
                  {c.hidden ? <EyeOff /> : <Eye />}
                  {c.hidden ? "Show" : "Hide"}
                </button>
              </div>
            ))}
            {!results.length && (
              <p>No matching cards. Clear the filters to see every card.</p>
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
                  N("Last change undone.");
                }}
              >
                <Undo2 />
                Undo
              </button>
            )}
            <button className="primary" onClick={close}>
              Done
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
