import { useState } from "react";
import { check, parseBackup, fields } from "./board.mjs";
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
  metrics,
  consent,
  msg,
  voice,
}) {
  const [draft, set] = useState(""),
    [notice, notify] = useState(""),
    [pending, stage] = useState(null),
    [remove, del] = useState(-1);
  const phrases = cfg.phrases || [],
    text = draft.replace(/[\u0000-\u001f\u202a-\u202e]+/g, " ").trim();
  const countNames = [
    t("Card choices", "Pilihan kartu"),
    t("Typed or saved messages", "Pesan tertulis atau tersimpan"),
    t("Speech requests", "Permintaan suara"),
    t("Partner sessions", "Sesi pendamping"),
    t("Drawing sessions", "Sesi menggambar"),
  ];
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
  if (modal === "Privacy & usage")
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
            "No account or ads. This browser stores the shared board, plan, language and saved phrases without encryption. Anyone using it can see them. Clearing site data removes them. Backups contain them too.",
            "Tanpa akun atau iklan. Peramban menyimpan papan bersama, rencana, bahasa dan frasa tanpa enkripsi. Pengguna lain bisa melihatnya. Menghapus data situs akan menghapusnya. Cadangan juga memuatnya.",
          )}
        </p>
        <p>
          {t(
            "Drafts and drawings last only in memory. The host can log page requests including IP addresses. Speech may use an online service. Your keyboard may process typed text.",
            "Draf dan gambar hanya ada di memori. Penyedia situs bisa mencatat permintaan halaman dan alamat IP. Suara bisa memakai layanan daring. Papan ketik bisa memproses teks.",
          )}
        </p>
        <h3>{t("Usage report")}</h3>
        <p>
          {t(
            "Optional totals on this browser only. No words, card identities, people or timestamps. Nothing is uploaded by this counter. Switching it off erases these totals. Share a report only if you choose.",
            "Jumlah opsional hanya di peramban ini. Tanpa isi pesan, identitas kartu, orang atau waktu. Penghitung ini tidak mengunggah data. Matikan untuk menghapus jumlah. Bagikan laporan hanya jika ingin.",
          )}
        </p>
        <label className="tick">
          <input
            type="checkbox"
            checked={!!metrics}
            onChange={(e) => consent(e.target.checked)}
          />
          {t(
            "Count usage on this browser",
            "Hitung penggunaan di peramban ini",
          )}
        </label>
        {metrics && (
          <>
            <dl>
              {fields.map((k, i) => (
                <div key={k} className="stat">
                  <dt>{countNames[i]}</dt>
                  <dd>{metrics[k]}</dd>
                </div>
              ))}
            </dl>
            <button
              onClick={() =>
                download("pebble-usage.json", { version: 4, totals: metrics })
              }
            >
              <Download />
              {t("Download totals", "Unduh jumlah")}
            </button>
          </>
        )}
        <small role="status">{status}</small>
      </div>
    );
  if (modal === "Credits")
    return (
      <div className="panel">
        <h3>Pebble 4 · {t("Free forever", "Selamanya gratis")}</h3>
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
        <a href="https://pebblesays.xyz/" target="_blank" rel="noopener noreferrer">Pebble Says · pebblesays.xyz</a>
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
            "Save a private copy before changing browser, device or domain. Copy includes saved phrases and card edits. It excludes usage, drawings and current messages.",
            "Simpan salinan pribadi sebelum berganti peramban, perangkat atau domain. Salinan berisi frasa tersimpan dan perubahan kartu, tanpa statistik, gambar dan pesan saat ini.",
          )}
        </p>
        <button
          className="primary"
          onClick={() =>
            download("pebble-board.json", { pebble: 4, board: check(cfg) })
          }
        >
          <Download />
          {t("Download backup")}
        </button>
        <label>
          {t("Preview a Pebble 4 backup", "Pratinjau cadangan Pebble 4")}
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
