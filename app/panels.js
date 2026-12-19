import { inbox, draftAddress } from "./contact.mjs";
import { useState } from "react";
import { check, parseBackup } from "./board.mjs";
import { Trash2, Bookmark, Download } from "lucide-react";
import { defaults } from "./data.mjs";
function download(file, obj) {
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = file;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
}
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
    [notice, notify] = useState(""),
    [pending, stage] = useState(null),
    [remove, del] = useState(-1);
  const phrases = cfg.phrases || [],
    text = draft.replace(/[\u0000-\u001f\u202a-\u202e]+/g, " ").trim();
  if (modal === "Contact") return <Contact t={t} />;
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
            placeholder={t("I need a moment…", "Aku perlu waktu…")}
            autoComplete="off"
            spellCheck={false}
          />
        </label>
        <small>
          {draft.length}/220 ·{" "}
          {t(
            "Showing replaces the current message. Only saved phrases stay in this browser.",
            "Pesan baru menggantikan pesan saat ini. Hanya frasa yang disimpan akan tetap di peramban ini.",
          )}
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
        <p>
          {t(
            "Your browser may send this message to an online voice service. Use the screen alone to keep it out of speech services.",
            "Peramban bisa mengirim pesan ini ke layanan suara daring. Gunakan tampilan teks saja agar pesan tidak dikirim ke layanan suara.",
          )}
        </p>
        <button className="primary" onClick={voice}>
          {t("Allow speech this session", "Izinkan suara selama sesi ini")}
        </button>
        <button onClick={close}>{t("Cancel")}</button>
      </div>
    );
  if (modal === "Privacy")
    return (
      <div className="panel">
        <h3>{t("Before you use Pebble", "Sebelum memakai Pebble")}</h3>
        <p>
          {t(
            "This board helps you communicate. It cannot diagnose, call for help or alert someone remotely. Agree on a backup signal or board.",
            "Papan ini membantu komunikasi. Papan ini tidak dapat mendiagnosis, menelepon, atau mengirim peringatan. Siapkan isyarat atau papan cadangan.",
          )}
        </p>
        <p>
          {t(
            "No account or ads. This browser stores the shared board, language and saved phrases without encryption. Anyone using it can see them. Clearing site data removes them. Backups contain them too.",
            "Tanpa akun atau iklan. Peramban menyimpan papan bersama, bahasa dan frasa tanpa enkripsi. Pengguna lain bisa melihatnya. Menghapus data situs akan menghapusnya. Cadangan juga memuatnya.",
          )}
        </p>
        <p>
          {t(
            "Drafts and drawings last only in memory. Contact opens your email app with the form text. You decide whether to send it. The host can log page requests including IP addresses. Speech may use an online service. Your keyboard may process typed text.",
            "Draf dan gambar hanya ada di memori. Kontak membuka draf di aplikasi email. Anda menentukan apakah akan mengirimnya. Penyedia situs bisa mencatat permintaan halaman dan alamat IP. Suara bisa memakai layanan daring. Papan ketik bisa memproses teks.",
          )}
        </p>
        <small role="status">{status}</small>
      </div>
    );
  if (modal === "Credits")
    return (
      <div className="panel">
        <h3>Pebble 5 · {t("Free forever", "Selamanya gratis")}</h3>
        <p>
          {t(
            "Created by Muhammad Ardhin, PMP, CTT+, CPACC, together with ChatGPT by OpenAI. Muhammad is a consultant and educator focused on accessibility and a parent of three children with special needs.",
            "Dibuat oleh Muhammad Ardhin, PMP, CTT+, CPACC, bersama ChatGPT dari OpenAI. Muhammad adalah konsultan dan pendidik yang berfokus pada aksesibilitas serta orang tua dari tiga anak berkebutuhan khusus.",
          )}
        </p>
        <p>
          {t(
            "Our mission is to help caregivers offer free communication support to anyone who needs it. All communication features are free, with no accounts or paid tiers.",
            "Misi kami adalah membantu pendamping menyediakan dukungan komunikasi gratis bagi siapa pun yang membutuhkannya. Semua fitur komunikasi gratis, tanpa akun atau paket berbayar.",
          )}
        </p>
        <p>
          {t(
            "Open source under GPLv3. Keep the original creator credit and licence notices when redistributing. Share corresponding source under the same terms. Third-party assets have separate licences.",
            "Sumber terbuka dengan GPLv3. Pertahankan kredit pencipta asli dan pemberitahuan lisensi saat mendistribusikan ulang. Sertakan kode sumber dengan ketentuan yang sama. Aset pihak ketiga memiliki lisensi tersendiri.",
          )}
        </p>
        <a href="https://github.com/ardhin23/pebble" target="_blank" rel="noopener noreferrer">GitHub · ardhin23/pebble</a>
        <a href="/pebble-source.zip" download>
          {t("Download source code", "Unduh kode sumber")}
        </a>
        <a href="/LICENSE.txt" target="_blank" rel="noreferrer">
          GPLv3
        </a>
        <a href="/credits.txt" target="_blank" rel="noreferrer">
          {t("Twemoji and other credits", "Twemoji dan kredit lainnya")}
        </a>
      </div>
    );
  if (modal === "Board backup")
    return (
      <div className="panel">
        <p>
          {t(
            "Save a private copy before changing browser, device or domain. Copy includes saved phrases and card edits. It excludes drawings and current messages.",
            "Simpan salinan pribadi sebelum berganti peramban, perangkat atau domain. Salinan berisi frasa tersimpan dan perubahan kartu, tanpa gambar dan pesan saat ini.",
          )}
        </p>
        <button
          className="primary"
          onClick={() =>
            download("pebble-board.json", { pebble: 5, board: check(cfg) })
          }
        >
          <Download />
          {t("Download backup")}
        </button>
        <label>
          {t("Preview a Pebble 4 or 5 backup", "Pratinjau cadangan Pebble 4 atau 5")}
          <input
            type="file"
            accept="application/json,.json"
            onChange={async (e) => {
              const file = e.target.files[0];
              stage(null);
              notify("");
              if (!file) return;
              try {
                if (file.size > 160000) throw Error();
                stage(parseBackup(await file.text()));
              } catch {
                notify(
                  t(
                    "Invalid backup. No changes made.",
                    "Cadangan tidak valid. Papan tetap sama.",
                  ),
                );
              }
            }}
          />
        </label>
        <button onClick={() => stage(check({ ...defaults, lang: cfg.lang }))}>
          {t("Reset board")}
        </button>
        {pending && (
          <div className="review">
            <p>
              {t(
                "Replace all settings, cards and phrases with this board? Download the current board first.",
                "Ganti semua pengaturan, kartu dan frasa dengan papan ini? Unduh papan saat ini dulu.",
              )}
            </p>
            <p>
              {pending.lang.toUpperCase()} · {Object.keys(pending.edits).length}{" "}
              {t("edited cards", "kartu diubah")} · {pending.phrases.length}{" "}
              {t("phrases", "frasa")}
            </p>
            <button onClick={() => stage(null)}>{t("Keep board")}</button>
            <button
              onClick={() => {
                change(pending);
                stage(null);
              }}
            >
              {t("Replace board")}
            </button>
          </div>
        )}
        <small role="status">{notice || status}</small>
      </div>
    );
  return null;
}

function Contact({ t }) {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [status, setStatus] = useState("");
  const title = subject.trim() || t("Pebble feedback", "Masukan Pebble");
  const message = body.trim();
  const address = draftAddress(title, message);
  async function copy() {
    try {
      await navigator.clipboard.writeText([inbox, title, message].join("\n\n"));
      setStatus(t("Copied. Paste into your email app.", "Disalin. Tempel di aplikasi email."));
    } catch {
      setStatus(t("Select and copy the address and text manually.", "Pilih dan salin alamat dan teks secara manual."));
    }
  }
  return (
    <form className="panel contact" autoComplete="off" onSubmit={e => {
      e.preventDefault();
      if (!message) return;
      if (address.length > 1900) {
        setStatus(t("This draft is long. Copy it into your email app instead.", "Draf panjang. Salin ke aplikasi email."));
        return;
      }
      setStatus(t("Send from your email app. If it did not open, use the copy button.", "Kirim dari aplikasi email. Jika tidak terbuka, salin rincian di bawah."));
      window.location.href = address;
    }}>
      <p>{t("Share feedback or report an accessibility issue. Leave out names, medical details and private messages.", "Kirim masukan atau laporkan masalah aksesibilitas. Hindari nama, informasi medis dan pesan pribadi.")}</p>
      <p>{t("To", "Kepada")} <strong>{inbox}</strong></p>
      <label>{t("Subject (optional)", "Subjek (opsional)")}
        <input maxLength={80} value={subject} onChange={e=>{setSubject(e.target.value);setStatus("")}} />
      </label>
      <label>{t("Message (required)", "Pesan (wajib)")}
        <textarea required dir="auto" rows={5} maxLength={800} value={body} onChange={e=>{setBody(e.target.value);setStatus("")}} />
      </label>
      <small>{body.length}/800 · {t("Review and send in your email app. No board content is attached.", "Hanya isian ini yang diteruskan ke aplikasi email. Periksa dan kirim di sana.")}</small>
      <button type="submit" className="primary" disabled={!message}>{t("Open email draft", "Buka draf email")}</button>
      <button type="button" disabled={!message} onClick={copy}>{t("Copy contact details and message", "Salin alamat dan pesan")}</button>
      <small role="status">{status}</small>
    </form>
  );
}
