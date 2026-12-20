# Maintainer and operator guide

## Production addresses

[Board](https://pebblesays.xyz/) · [Guide](https://pebblesays.xyz/handbook.html). Confirm DNS, HTTPS and a fresh unauthenticated visit before announcing any custom address as active. See the release and migration chapter.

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
|Localised interface|app/id.mjs for optional labels only|Both languages, narrow screens, correct speech locale|
|Caregiver edits|app/manager.js, app/board.mjs|Hide, restore, move and undo in both languages|
|Drawing|app/draw.js, app/fill.mjs|Pointer and position controls, undo, colour fill boundaries|
|Offline files|prepare.mjs, offline.mjs|Fresh installation, existing worker update and offline reopening|
|Documentation|docs, project policies, public/handbook.html|Regenerate using Python 3 and Pandoc with python3 handbook.py before packaging.|

## Test and publish

Use invented labels in every fixture. Run npm test first. The browser suite in tests/browser.mjs requires Playwright, Chromium and @axe-core/playwright. Follow the verification workflow for installation. With the built app served on port 8080, run node tests/browser.mjs. An automated pass cannot replace manual assistive technology testing.

Deploy the contents of out at the root of a dedicated HTTPS site. Relative GitHub Pages project paths need separate base path work. The GitHub repository and a live installation have separate access policies. Check the site audience before releasing. Confirm that the homepage, handbook.html, pebble-source.zip and sw.js work. Test first use on a clean destination browser before retiring an old domain.

## Recovery and succession

For a failed release, serve the last known good build. Ask users to close older tabs once a conversation is finished. Verify the active version and read a familiar message. Keep the newer board data intact. Old software may not understand newer settings.

Before handing over, have a second maintainer build from a fresh checkout, regenerate the handbook, verify licences, serve from a test origin and rehearse recovery. Transfer domain and hosting ownership through the provider's own controls. Keep credentials and family data out of Git. Record who owns renewal, incident response, accessibility reviews and translated documentation.

## Shared-device pilot

1. Assign a custodian and a backup maintainer. Use a dedicated browser profile per communicator when devices are shared. Verify the school or organisation permits locally stored vocabulary.
2. Start with invented phrases. Confirm speech, refusal, correction and exit with the communicator. Keep an independent signal available. Test offline after a successful online install.
3. Check the voice privacy notice before speaking. Confirm the device stops the previous phrase when another is chosen.
4. At handover, agree which words need to be recreated first. Remove the dedicated profile and local downloads under the organisation’s retention rules. Do not clear a shared profile without checking other users.
5. For continuity, document release ownership, renewal costs and access recovery. Have a second maintainer reproduce the build and rehearse rollback. Keep deployment instructions and release evidence in the repository.

## Search and voluntary support

Verify pebblesays.xyz as a domain property in Google Search Console. Preserve all existing DNS entries when adding the verification TXT value. Submit https://pebblesays.xyz/sitemap.xml and inspect the board, guide and handbook. Keep URL inspection results separate from ranking claims.

Bing Webmaster Tools verifies the homepage through the public msvalidate.01 tag in app/layout.js. Keep it in the exported HTML and submit the same sitemap to Bing. Check that each listed URL loads at its canonical address. For a failed sitemap report, check the XML returned by the live URL test and inspect each page individually.

For guide statistics, one consented page load should produce a single config command. GA4 sends the page view automatically. Avoid adding another page_view event. Compare the guide path in Realtime before and after an authorized test and withdraw consent afterward.

Only public identifiers belong in public/information.js. Before setting measurementId, disable enhanced measurement, Google signals, advertising features and user-provided data collection in the GA4 property. Review the privacy notice and audience first. Use a clean session and test decline, consent and withdrawal on both guides. Verify that the communication board never requests a Google tag, including after a visit to an opted-in guide.

Enable sponsorsActive only once the public GitHub Sponsors profile for ardhin23 accepts support. Add verified handles to .github/FUNDING.yml and check the repository sponsor button. Never put payment credentials in the repository.

### Mobile dialog regression

On a narrow phone, select Needs, join cards, and pick a comfort item. Open Partner mode, start automatic scanning and scroll to the bottom. The board behind the dialog must stay still. Test Close, Android Back or Escape, and End without choosing separately. Confirm focus returns, the prior message survives, the board scrolls, and no question or instructions remain. Repeat with a selection and confirm the new message. Check both board languages, landscape and portrait, and the installed offline app. Test touch scrolling on real Android devices as well as keyboard navigation.

If visual streaks persist, show the current message to the partner before reloading. Close all Pebble tabs and the installed app, then reopen online to pick up a waiting update. Unsaved messages and drawings are temporary. Keep site data intact to preserve custom cards and saved phrases. Record the device, browser version, launch method and steps using sample vocabulary only.
