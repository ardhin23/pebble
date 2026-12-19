# Privacy and data inventory
The public board needs no sign-in and has no remote analytics. The host may log requests. The old online address and www check a fixed image on pebblesays.xyz before redirecting. The app sends no board contents, statistics or query parameters with that check. Review its policy before public deployment. Speech and keyboards can use external services. Speech is optional and explicitly enabled per page session. Avoid sensitive text. Use the visible message instead.

|Data|Location and lifetime|User control|
|---|---|---|
|Board, custom labels, saved phrases and preferences|Unencrypted browser localStorage, pebble6, until overwritten or cleared|Edit entries or clear site storage|
|v2–v5 state|Original origin and keys retained|Clear site data to remove|
|Drafts, visible message, drawings|Page memory|Clear, close draft or reload|
|Application assets|Browser cache after install|Clear site data while online to reinstall|


Partner questions and Body selections are temporary. Selecting a phrase replaces the current message and requests speech. Voice permission lasts until reload. There is no analytics or automatic sync.
