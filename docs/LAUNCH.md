# Pebble Says • Public beta and domain move

[Communication board](https://pebblesays.xyz/) · [Handbook](https://pebblesays.xyz/handbook.html) · [Basic board](https://pebblesays.xyz/basic.html) · [Source and support](https://github.com/ardhin23/pebble)

This beta is free to use without an account. Check access and speech on your own device before relying on it. Keep a familiar alternative available. “Help me” displays a message and cannot call emergency services. The project makes no diagnostic or therapeutic claim.

## Moving a board you already use

Site storage is separate for each browser and address. Your personalised board does not move automatically. On the old address, open the root with **?local=1** appended immediately after the slash. This bypasses forwarding for that visit. Use Board backup → Download backup. Store this readable file privately. At pebblesays.xyz, first back up any existing destination board, then preview the file, replace the board and check a few familiar cards. Local totals, drawings and the current message do not transfer.

## Memindahkan papan

Papan tersimpan di masing-masing alamat dan peramban. Buka alamat lama dengan menambahkan **?local=1** setelah garis miring terakhir di halaman utama. Pilih Cadangan papan lalu Unduh cadangan. Simpan berkas secara pribadi. Di pebblesays.xyz, cadangkan dulu papan tujuan, periksa berkas lama, pilih Ganti papan, lalu periksa kartu yang biasa digunakan. Statistik, gambar dan pesan saat ini tidak ikut pindah.

## Availability during the move

The previous site and www use a browser redirect after a short reachability check for a specific Pebble asset on the primary HTTPS address. The board stays put if the asset cannot load, the browser reports offline mode or you start interacting before the check finishes. The move preserves recognised page paths and simple chapter anchors. It drops query parameters. Offline files and independent installations stay local. An older cached build may need all tabs closed and a fresh online visit. This is client-side forwarding, not an HTTP 301.

## Scope of the review

The build includes catalogue and migration checks, import validation, speech fallback and privacy controls, redirect tests, and a browser suite covering both languages, offline navigation and selected automated accessibility checks. See [the CI history](https://github.com/ardhin23/pebble/actions) for each run. Release status is separate from the DNS, certificate and reachability of each hostname. Manual WCAG evaluation, user trials, complete device coverage and independent security review remain open. Report problems using fictional examples only.
