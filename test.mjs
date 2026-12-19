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
