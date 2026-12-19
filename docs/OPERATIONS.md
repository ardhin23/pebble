# Maintainer and operator guide

## Production addresses

[Board](https://pebblesays.xyz/) · [Guide](https://pebblesays.xyz/handbook.html) · [Fallback](https://pebblesays.xyz/basic.html). Confirm DNS, HTTPS and a fresh unauthenticated visit before announcing any custom address as active. See the release and migration chapter.

## Local development

Use Node 24 with npm and Python 3. From the repository root run the following commands. The Python step builds the downloadable source in Credits. It takes files from an explicit list. Check the list if you add a component.

```sh
npm ci
npm test
node prepare.mjs
python3 source.py
npm run build
python3 -m http.server 8080 --bind 127.0.0.1 --directory out
```

Open http://127.0.0.1:8080/ in your browser. For everyday changes, npm run dev starts a development server. Use the production export to check offline behaviour. A service worker can retain a previous build. Use an isolated browser profile and a dedicated origin for testing.

## Where to make a change

|Concern|First files to inspect|Check before merging|
|---|---|---|
|Board and interactions|app/page.js, app/panels.js|Direct and assisted turns, speech cancellation, long messages|
|Default vocabulary|app/data.mjs, app/catalog.mjs, app/board.mjs|Keep IDs and language mappings aligned. Reordering can change stored meanings.|
|Localised interface|app/id.mjs and bilingual text in components|Both languages, narrow screens, correct speech locale|
|Caregiver edits|app/manager.js, app/board.mjs|Hide, restore, move and undo in both languages|
|Contact|app/contact.mjs, inbox constant|Address, subject, copy fallback and cancellation. Never attach board data.|
|Drawing|app/draw.js, app/fill.mjs|Pointer and position controls, undo, colour fill boundaries|
|Offline files|prepare.mjs, offline.mjs|Fresh installation, existing worker update and offline reopening|
|Documentation|docs, project policies, public/handbook.html|Regenerate using Python 3 and Pandoc with python3 handbook.py before packaging.|

## Test and publish

Use invented labels in every fixture. Run npm test first. The browser suite in tests/browser.mjs requires Playwright, Chromium and @axe-core/playwright. Follow the verification workflow for installation. With the built app served on port 8080, run node tests/browser.mjs. An automated pass cannot replace manual assistive technology testing.

Deploy the contents of out at the root of a dedicated HTTPS site. Relative GitHub Pages project paths need separate base path work. The GitHub repository and a live installation have separate access policies. Check the site audience before releasing. Confirm that the homepage, basic.html, handbook.html, pebble-source.zip and sw.js work. Test import on a clean destination browser before retiring an old domain.

## Recovery and succession

For a failed release, serve the last known good build. Ask users to close older tabs after saving a backup. Verify the active version and read a familiar message. Keep the newer board data intact. Old software may not understand a newer backup.

Before handing over, have a second maintainer build from a fresh checkout, regenerate the handbook, verify licences, serve from a test origin and rehearse recovery. Transfer domain and hosting ownership through the provider's own controls. Keep credentials and family data out of Git. Record who owns renewal, incident response, accessibility reviews and translated documentation.
