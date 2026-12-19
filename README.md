# Pebble 3
Open the family manual in this package for the board, drawing tools and card manager.

## Run
Use Node 24 with npm. From the package root run npm ci, npm test, npm run build and npm start (npx retrieves serve). For development use npm run dev. Production output is included in out, ready to serve from the root of a dedicated HTTPS origin or localhost. Opening index.html directly does not work. Close older tabs and reopen after an upgrade if the previous service worker is still active.

## Model
The catalogue contains 108 stable IDs. app/data.mjs supplies default groups, palettes and parameterized SQLite statements. app/catalog.mjs assigns IDs independently of user labels, validates changes and filters by location. app/manager.js handles the list and draft editor. app/page.js builds the shared board and assisted choices. app/draw.js and app/fill.mjs provide the in-memory canvas. app/pictures.json and app/keywords.json contain bundled Twemoji and English search metadata. See public/credits.txt and licenses.

## Privacy and persistence
The browser loads sql.js and stores a base64 SQLite database under pebble3. The single settings row holds JSON for palette, plan and edited cards keyed by ID. When no v3 value exists, a v2 database on the same origin seeds palette and plan. Version 2 data remains untouched. Changes are local and unencrypted. Use one tab at a time. A saved copy of this package contains the default vocabulary only. Clearing site storage loses customizations. Speech services may transmit text. Drawings and composed messages are held in memory only. No hosted credentials, personal records or user settings are bundled.

## Verification
npm test checks images, uniqueness, card editing, hiding, category changes, database round trips, palettes and bucket boundaries. Test each device independently for speech, offline availability and access needs. Earlier audits do not certify version 3.
