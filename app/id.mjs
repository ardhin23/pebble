const words = `Feelings|Perasaan
Needs|Kebutuhan
Everyday|Sehari-hari
Good feelings|Perasaan nyaman
Hard feelings|Perasaan sulit
Worries|Kekhawatiran
My mind|Pikiranku
My body|Tubuhku
Comfort|Kenyamanan
Senses|Indra
Talking|Berbicara
Choices|Pilihan
Activities|Kegiatan
Quick replies|Jawaban cepat
Reply bar|Baris jawaban
Play|Bermain
Snack|Camilan
Rest|Istirahat
Water|Air minum
Food|Makanan
Board|Papan
Draw|Gambar
Now & next|Sekarang & nanti
Plan|Rencana
Settings|Pengaturan
Choose a card|Pilih kartu
Clear message|Hapus pesan
Stop voice|Hentikan suara
Speak|Bacakan
Categories|Kategori
Partner mode|Mode pendamping
Joining cards|Sedang merangkai
Join cards|Rangkai kartu
Manage cards|Kelola kartu
Next|Berikutnya
Now|Sekarang
Select|Pilih
End without choosing|Akhiri tanpa memilih
Close|Tutup
Colour palette|Palet warna
Lilac|Ungu muda
Ocean|Laut
Forest|Hutan
Meadow|Padang rumput
Sunset|Senja
Paper|Kertas
Undo|Urungkan
Saved|Tersimpan
Restored|Ditampilkan
Hidden|Tersembunyi
Shown|Terlihat
Show|Tampilkan
Hide|Sembunyikan
Edit|Edit
Edit card|Edit kartu
Cancel edit|Batalkan perubahan
Close manager|Tutup pengelola
Your label|Labelmu
Card label|Label kartu
Speak reads these words aloud.|Bacakan akan mengucapkan teks ini.
Category|Kategori
Group|Kelompok
Quick replies replace the whole message.|Jawaban cepat menggantikan seluruh pesan.
Show on board|Tampilkan di papan
Choose an icon|Pilih ikon
Search icons, e.g. cat or water|Cari ikon, misalnya air atau cat
No matching icons. Try another word.|Ikon tidak ditemukan. Coba kata lain.
More icons|Ikon lainnya
Cancel|Batal
Save card|Simpan kartu
Search|Cari
Find a card|Cari kartu
All categories|Semua kategori
All groups|Semua kelompok
Visibility|Tampilan
All cards|Semua kartu
result|hasil
results|hasil
No matching cards. Clear the filters to see every card.|Tidak ada kartu yang cocok. Hapus filter untuk melihat semua kartu.
Last change undone.|Perubahan terakhir dibatalkan.
Done|Selesai
Enter a label for this card.|Isi label kartu ini.
Another card already has this label. Choose a different one.|Label sudah dipakai. Pilih label lain.
Pen|Pena
Circle|Lingkaran
Rectangle|Persegi panjang
Bucket|Ember
Clear|Hapus
Line|Garis
Fill|Isi
Custom colour|Warna lain
Custom line|Warna garis lain
Custom fill|Warna isi lain
Drawing paper|Kertas gambar
Ink|Tinta
Red|Merah
Orange|Jingga
Yellow|Kuning
Green|Hijau
Teal|Hijau kebiruan
Blue|Biru
Purple|Ungu
Pink|Merah muda
Brown|Cokelat
White|Putih
Message|Pesan
My message|Pesanku
Write a message|Tulis pesan
Save phrase|Simpan frasa
Saved phrases|Frasa tersimpan
Show message|Tampilkan pesan
Remove|Hapus
Privacy & usage|Privasi & penggunaan
Credits|Kredit
Board backup|Cadangan papan
Help|Bantuan
Voice privacy|Privasi suara
Download backup|Unduh cadangan
Replace board|Ganti papan
Reset board|Atur ulang papan
Basic board|Papan dasar
Automatic scan|Pindai otomatis
Pause|Jeda
Resume|Lanjutkan
Previous|Sebelumnya
Type|Ketik
Delete|Hapus
Keep board|Pertahankan papan
Colour|Warna
Backup|Cadangan
Board language|Bahasa papan
Usage report|Laporan penggunaan
Open message|Buka pesan
Language|Bahasa`;
const dictionary = Object.fromEntries(
  words.split("\n").map((x) => x.split("|")),
);
export const translator = (lang) => (s, id) =>
  lang === "id" ? (id ?? dictionary[s] ?? s) : s;
