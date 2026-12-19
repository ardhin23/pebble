# Privacy and data inventory
The public board needs no sign-in and has no remote analytics. The host may log requests. The old online address and www check a fixed image on pebblesays.xyz before redirecting. The app sends no board contents, statistics or query parameters with that check. Review its policy before public deployment. Speech and keyboards can use external services. Speech is optional and explicitly enabled per page session. Avoid sensitive text. Use the visible message instead.

|Data|Location and lifetime|User control|
|---|---|---|
|Board, custom labels, saved phrases, plan and preferences|Unencrypted browser localStorage, pebble4, until overwritten or cleared|Backup JSON, replace, reset or clear site storage|
|v2/v3 state|Original origin and keys retained|Clear site data after backup to remove|
|Drafts, visible message, drawings|Page memory|Clear, close draft or reload|
|Optional aggregate counts|pebbleTotals on this browser until disabled or cleared|Off by default, review, export or withdraw|
|Application assets|Browser cache after install|Clear site data while online to reinstall|
|Export files|User-selected downloads independent of the app|Manage and delete copies manually|

Totals include only selection, typed/saved display, speech request, partner session and drawing session counts. Assisted selections also count as selections. No timestamps, identifiers, content or outcomes. Turning off cannot erase separately downloaded reports. No centralized collection or automatic upload. One shared browser means one shared choice of counter setting. Avoid enabling it on shared devices without appropriate agreement.
