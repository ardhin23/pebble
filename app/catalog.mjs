import { groups, cards, answers, tabs } from "./data.mjs";
export const categories = [...tabs, "Quick replies"];
export const sections = groups.map(Object.keys).concat([["Reply bar"]]);
export const original = [
  ...answers.map((label, i) => ({
    id: "reply" + i,
    label,
    icon: ["2705", "274c", "2753", "1f6d1"][i],
    tab: 2,
    group: 0,
    hidden: false,
  })),
  ...groups.flatMap((g, tab) =>
    Object.keys(g).flatMap((_, group) =>
      cards(tab, group).map((c, i) => ({
        ...c,
        id: [tab, group, i].join("-"),
        tab,
        group,
        hidden: false,
      })),
    ),
  ),
];
export const catalog = (edits = {}) =>
  original.map((card) => ({ ...card, ...edits[card.id], id: card.id }));
export function visible(all, tab, group) {
  return all.filter((c) => !c.hidden && c.tab === tab && c.group === group);
}
export function issue(all, card) {
  const key = (s) =>
    s.trim().toLowerCase().replaceAll("’", "'").replace(/\s+/g, " ");
  if (!key(card.label)) return "Enter a label for this card.";
  if (all.some((c) => c.id !== card.id && key(c.label) === key(card.label)))
    return "Another card already has this label. Choose a different one.";
  return "";
}
