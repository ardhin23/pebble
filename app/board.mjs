import { original, sections } from "./catalog.mjs";
import { palettes } from "./data.mjs";
import icons from "./pictures.json" with { type: "json" };
export const activities = ["Play", "Snack", "Rest", "Water", "Toilet", "Food"];
const bahasa = `Ya|Tidak|Belum yakin|Berhenti
Aku senang|Aku sedih|Aku marah|Aku takut|Aku khawatir|Aku lelah|Aku tenang|Terlalu banyak
Bersemangat|Merasa disayang|Bangga|Ingin bercanda|Gembira|Bersyukur|Merasa aman|Lega
Frustrasi|Masih marah|Kecewa|Sakit hati|Sedih sekali|Cemburu|Merasa tersisih|Kesepian
Gugup|Takut sekali|Malu|Malu bertemu orang|Tidak nyaman|Kaget|Tertekan|Aku rindu seseorang
Sedang berpikir|Bingung|Terkejut|Bosan|Penasaran|Kewalahan|Rasanya sulit beranjak|Aku tidak tahu
Kepanasan|Kedinginan|Aku kurang sehat|Ada yang sakit|Aku mual|Pusing|Lapar|Haus
Tolong aku|Aku perlu jeda|Toilet|Air minum|Makanan|Perlu waktu lagi|Tolong tenang|Temani aku
Peluk aku|Jangan sentuh aku|Aku perlu ruang sendiri|Mainan kesukaanku|Berbaring|Selimutku|Duduk bersamaku|Pulang
Headphone|Terlalu berisik|Redupkan lampu|Tambah cahaya|Kipas angin|Udara segar|Bau itu menggangguku|Ganti baju
Bantu redakan sakitku|Sesuatu yang dingin|Sesuatu yang hangat|Tisu|Cuci tangan|Mandi|Sikat gigi|Aku perlu dokter
Sulit bicara|Aku tidak bisa bicara|Tunjukkan padaku|Bicara pelan-pelan|Aku tidak mengerti|Tolong ulangi|Jangan bicara dulu|Aku ingin menggambar
Giliranku|Tunggu aku|Dengarkan aku|Biar aku coba|Yang lain|Tambah lagi|Sudah selesai|Aku siap
Bermain|Membaca|Musik|Keluar rumah|Jalan kaki|Bergerak|Teka-teki|Tidur`
  .trim()
  .split(/[|\n]/);
export const labels = Object.fromEntries(
  original.map((c, i) => [c.id, bahasa[i]]),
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
      palettes[cfg.palette] &&
      Array.isArray(cfg.plan) &&
      cfg.plan.length === 2 &&
      cfg.plan.every((x) => activities.includes(x)),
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
  return { lang, phrases, edits: clean, plan: cfg.plan, palette: cfg.palette };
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
  if (file?.pebble !== 4) throw Error("Unsupported version");
  return check(file.board);
}
export const fields = ["cards", "type", "voice", "partner", "draw"];
export function counts(data) {
  return Object.fromEntries(
    fields.map((k) => [
      k,
      Number.isSafeInteger(data?.[k]) && data[k] >= 0 ? data[k] : 0,
    ]),
  );
}
