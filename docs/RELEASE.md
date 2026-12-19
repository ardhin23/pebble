# Release decision • Pebble 6.1 public beta
The owner has authorised public access for evaluation. The full validation programme remains open. The public source repository is available for review. Do not infer public readiness, WCAG conformance or clinical efficacy. A previous audit does not cover this version.

## Release checks

Run the production export and browser tests at narrow and wide widths. Confirm single phrase speech, Body composition, voluntary answers and operation without persistent storage. Check older local settings, language selection, offline reload and both handbook paths. Review [CI evidence](https://github.com/ardhin23/pebble/actions) for the exact revision.

Manual assistive technology testing, independent security review and participant trials remain open.

## Release gates
|Gate and accountable role|Required evidence before broad release|
|---|---|
|Build maintainer|Clean clone, install, tests and build. Rebuild downloaded source and compare behaviour. Release hash, versioned rollback and fresh-site rehearsal.|
|Accessibility lead|WCAG 2.2 A and AA evaluation across all screens and complete tasks, documented exceptions and retests. Keyboard, switch, screen reader, 200% text, 320 CSS pixels, forced colours and every palette.|
|Device lead|Android low-cost phone, iPhone and iPad, Windows, Chromebook, slow data, private mode, storage full, voice absent, service worker eviction and offline relaunch. Record OS/browser/version and actual failures.|
|Safety lead|Demonstrate correction, refusal, no response, speech interruption, no emergency dispatch assumption, hidden critical vocabulary recovery and a fallback method for each participant.|
|Privacy lead|Review request logs, outbound traffic, speech providers, local settings, third-party licences, local laws and intended claims in each launch market. No private content in issues.|
|Community lead|Complete formative pilot, fluent language review, contributor route and second maintainer recovery drill.|
|Operator|Measure first load and warm interactions on low-end devices, estimate bandwidth from transfer size and expected visits, test update overlap and rollback. Document host quotas. Confirm deployed source link, handbook and no sign-in on the public beta.|

Proposed initial performance budgets on agreed reference hardware: interactive within five seconds on a defined mobile test connection and local card feedback within 200 ms at the 95th percentile. Record device, network profile, run count and percentiles. These targets are unmeasured. Block rollout for loss of communication, unintended disclosure, altered message meaning, broken recovery or unresolved critical accessibility barriers.

## Failure modes and controls
|Failure|Consequence|Control and residual risk|
|---|---|---|
|Speech absent or wrong language|Listener misses message|Visible text, stop and partner confirmation. Test device voices.|
|Mistap, timed scan moves|Wrong intent|Manual default, pause, clear and reselect. Confirm with user before action.|
|All cards hidden|No familiar route|Manage cards, show or Type. Review essential options before handover.|
|Power loss|No screen|Agreed physical or unaided backup. No software guarantee.|
|Storage unavailable or damaged|Custom board lost|Temporary use, recreate custom cards when storage returns.|
|Shared browser|Private labels exposed|One shared board, no secrets. Separate OS/browser contexts where appropriate.|
|Update or domain change|Old state or stale assets|Keep the old browser available. Verify local settings after an update. Recreate them on a new origin.|
|Host outage|First use impossible|Install before need, agree on an independent communication method. Remote voices may fail without a network.|
|Operator disappears|Maintenance stops|Git bundle, licence, source archive, two maintainers and handover drill.|

## Operations
Test on a separate origin first. Promote a reviewed tag after gates. Verify the live root, cache status, offline relaunch, speech fallback, language, manager, single phrase playback and custom phrase. Revert a bad build to the last verified version, close all old tabs and check the active worker after a fresh navigation. A maintainer must test rollback before public release.

Report incidents without child data. Stop rollout for severe failures, help families use their agreed alternatives, notify affected users through the project page, correct and retest. Keep a dated decision log. If retired, announce migration and archive source, licences, and guide before losing domain control.
