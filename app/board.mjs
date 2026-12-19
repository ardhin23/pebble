import { original, sections } from "./catalog.mjs";
import { palettes } from "./data.mjs";
import icons from "./pictures.json" with { type: "json" };
import { cardLabels } from "./id.mjs";
export const labels = Object.fromEntries(
  original.map((c, i) => [c.id, cardLabels[i]]),
);
export function localized(cfg) {
  return original.map((c) => ({
    ...c,
    label: cfg.lang === "id" ? labels[c.id] : c.label,
    ...cfg.edits?.[c.id],
  }));
}
export function check(cfg, legacy = false) {
  const require = (ok) => {
    if (!ok) throw Error("Invalid board");
  };
  const obj = (v) => v && typeof v === "object" && !Array.isArray(v);
  const valid = (s, max) =>
    typeof s === "string" &&
    s.trim() &&
    s.length <= max &&
    !/[\u0000-\u001f\u202a-\u202e]/.test(s);
  require(
    obj(cfg) &&
      Number.isInteger(cfg.palette) &&
      palettes[cfg.palette],
  );
  const { lang = "en", phrases = [], edits = {} } = cfg;
  require(
    ["en", "id"].includes(lang) &&
      Array.isArray(phrases) &&
      phrases.length <= 24 &&
      phrases.every((x) => valid(x, 220)) &&
      new Set(phrases).size === phrases.length &&
      obj(edits),
  );
  const clean = {};
  for (const [id, v] of Object.entries(edits)) {
    const c = original.find((x) => x.id === id);
    require(
      c &&
        obj(v) &&
        Number.isInteger(v.tab) &&
        Number.isInteger(v.group) &&
        sections[v.tab]?.[v.group] &&
        Object.hasOwn(icons, v.icon) &&
        typeof v.hidden === "boolean",
    );
    const e = { icon: v.icon, tab: v.tab, group: v.group, hidden: v.hidden };
    if (v.label !== undefined && (!legacy || v.label !== c.label)) {
      require(valid(v.label, 60));
      e.label = v.label;
    }
    clean[id] = e;
  }
  const { smallSet = false, largePrint = false } = cfg;
  require(typeof smallSet === "boolean" && typeof largePrint === "boolean");
  return { lang, phrases, edits: clean, palette: cfg.palette, smallSet, largePrint };
}
export function edited(cfg, card) {
  const { id, label, icon, tab, group, hidden } = card;
  const base = localized({ lang: cfg.lang }).find((x) => x.id === id);
  const e = { icon, tab, group, hidden };
  if (label !== base.label) e.label = label;
  return { ...cfg.edits, [id]: e };
}
export function parseBackup(text) {
  const file = JSON.parse(text);
  if (![4, 5, 6].includes(file?.pebble)) throw Error("Unsupported version");
  return check(file.board);
}
