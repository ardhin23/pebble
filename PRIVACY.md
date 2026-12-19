# Privacy and data inventory
The public board needs no sign-in and has no remote analytics. The host may log requests. The old online address and www check a fixed image on pebblesays.xyz before redirecting. The app sends no board contents, statistics or query parameters with that check. Review its policy before public deployment. Speech and keyboards can use external services. Speech is optional and explicitly enabled per page session. Avoid sensitive text. Use the visible message instead.

|Data|Location and lifetime|User control|
|---|---|---|
|Board, custom labels, saved phrases and preferences|Unencrypted browser localStorage, pebble5, until overwritten or cleared|Backup JSON, replace, reset or clear site storage|
|v2–v4 state|Original origin and keys retained|Clear site data after backup to remove|
|Drafts, visible message, drawings|Page memory|Clear, close draft or reload|
|Contact draft|Held in memory until closed. Opening a draft passes the form to your email app. Copying writes it to the clipboard.|Review before sending. Manage copies in your email app and clipboard.|
|Application assets|Browser cache after install|Clear site data while online to reinstall|
|Export files|User-selected downloads independent of the app|Manage and delete copies manually|

Contact is addressed to ardhin23@gmail.com. Recipients can see your sender address and whatever you choose to send. No board data is attached. Avoid sensitive details. Pebble does not record communications or activity. Version 5 clears old local counters when storage is available.
