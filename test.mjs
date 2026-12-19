import assert from "node:assert/strict";
import init from "sql.js";
import fs from "node:fs";
import { groups, cards, defaults, save, read, palettes } from "./app/data.mjs";
import { flood } from "./app/fill.mjs";
let icons = JSON.parse(fs.readFileSync("app/pictures.json"));
for (let [t, g] of groups.entries()) {
  let labels = new Set();
  for (let i = 0; i < Object.keys(g).length; i++) {
    let options = cards(t, i);
    assert.equal(options.length, 8);
    for (let { label, icon } of options) {
      assert(icons[icon]);
      assert(!labels.has(label));
      labels.add(label);
    }
  }
  console.log(labels.size, "cards verified");
}
let sql = await init(),
  db = new sql.Database();
assert.deepEqual(read(db), defaults);
for (let palette in palettes) {
  let next = { palette: +palette, plan: ["Water", "Food"] };
  assert.deepEqual(read(new sql.Database(save(db, next))), next);
}
const data = new Uint8ClampedArray(100).fill(255);
for (let i = 2; i < 25; i += 5) data.set([0, 0, 0], i * 4);
flood(data, 5, 5, 0, 1, "#ff0000");
for (let i = 0; i < 25; i++) assert.equal(data[i * 4 + 1], i % 5 > 2 ? 255 : 0);
assert(!flood(data, 5, 5, 1, 1, "#ff0000"));
console.log("SQLite and bucket tests passed");
import { catalog, visible, sections, issue, original } from "./app/catalog.mjs";
assert.equal(original.length, 108);
assert.equal(new Set(original.map((c) => c.id)).size, 108);
assert.equal(new Set(original.map((c) => c.label)).size, 108);
for (const c of original) {
  assert(icons[c.icon]);
  const tab = (c.tab + 1) % 3;
  const edit = {
    ...c,
    tab,
    group: sections[tab].length - 1,
    icon: "1f431",
    label: "Test " + c.id,
    hidden: true,
  };
  const custom = { ...defaults, edits: { [c.id]: edit } };
  const a = catalog(read(new sql.Database(save(db, custom))).edits);
  assert(!visible(a, edit.tab, edit.group).some((x) => x.id === c.id));
  assert(!visible(a, c.tab, c.group).some((x) => x.id === c.id));
  edit.hidden = false;
  assert.deepEqual(
    visible(catalog(custom.edits), edit.tab, edit.group).find(
      (x) => x.id === c.id,
    ),
    edit,
  );
  assert(issue(a, { ...c, label: "   " }));
  assert(issue(a, { ...c, label: original.find((x) => x.id !== c.id).label }));
}
assert.deepEqual(catalog(), original);
console.log(
  "108 edits, visibility changes, moves and validation checks passed",
);

import { localized, edited, check, parseBackup } from "./app/board.mjs";
const en = localized({ lang: "en" }),
  id = localized({ lang: "id" });
assert.equal(id.length, 108);
assert.equal(new Set(id.map((c) => c.label)).size, 108);
for (let [i, c] of id.entries()) {
  assert(c.label?.trim());
  assert.equal(c.id, en[i].id);
  let edits = edited({ lang: "id" }, { ...c, hidden: true });
  assert.equal(localized({ lang: "en", edits })[i].label, en[i].label);
  assert.equal(localized({ lang: "en", edits })[i].hidden, true);
}
let legacy = check(
  {
    ...defaults,
    edits: {
      reply0: { ...en[0], hidden: true },
      reply1: { ...en[1], label: "Never" },
    },
  },
  true,
);
assert.equal(localized({ ...legacy, lang: "id" })[0].label, id[0].label);
assert.equal(localized({ ...legacy, lang: "id" })[1].label, "Never");
let config = check({
  ...legacy,
  lang: "id",
  phrases: ["I need a break", "Help please"],
});
assert.deepEqual(check(read(new sql.Database(save(db, config)))), config);
assert.deepEqual(
  parseBackup(JSON.stringify({ pebble: 4, board: config })),
  config,
);
for (const bad of [
  { palette: -1 },
  { lang: "xx" },
  { phrases: ["a", "a"] },
  { phrases: ["a".repeat(221)] },
  { edits: { reply0: { ...en[0], icon: "__proto__" } } },
  { edits: { reply0: { ...en[0], tab: 3 } } },
  { edits: { reply1: { ...en[1], hidden: 1 } } },
  { edits: { other: en[0] } },
])
  assert.throws(() => check({ ...config, ...bad }));
assert.throws(() => parseBackup('{"pebble":5}'));
assert.deepEqual(parseBackup(JSON.stringify({pebble:4,board:{...config,plan:["Play","Snack"]}})),config);
assert.deepEqual(parseBackup(JSON.stringify({pebble:5,board:config})),config);
assert.throws(()=>parseBackup(JSON.stringify({pebble:7,board:config})));
console.log("Migration, localized labels and backup validation passed");
await import("./tests/redirect.mjs");
import { parsePack, packText } from "./app/pack.mjs";
assert.deepEqual(parsePack(packText(["Wait", "Wait","Stop"])),["Wait","Stop"]);
for (const invalid of [[],[" "],["abc\u202e"],[null],["x".repeat(221)],Array(25).fill("A")])
  assert.throws(()=>packText(invalid));
assert.throws(()=>parsePack(JSON.stringify({format:"pebble-phrases-1",phrases:["a"],board:config})));
assert.throws(()=>parsePack(JSON.stringify({pebble:6,board:config})));
assert.deepEqual(parseBackup(JSON.stringify({pebble:6,board:config})),config);
assert.throws(()=>check({...config,smallSet:"yes"}));
assert.throws(()=>check({...config,largePrint:4}));
const guide=fs.readFileSync("public/handbook.html","utf8");
assert(!/lang="id"|panduan|keluarga|bahasa|pesanmu|indonesia|basic\.html|mailto:|\b(?:yang|papan|atau|dengan|untuk)\b/i.test(guide));
console.log("Phrase exchange, layout preferences and handbook checks passed");
