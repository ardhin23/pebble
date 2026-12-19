# System definition and requirements
The user owns the meaning. A caregiver controls the vocabulary. The two roles can share the device. The software presents choices and outputs the selection. A communication partner must interpret and respond. No external notification, diagnosis, emotion inference or school administration service is involved.

## Operational model
Before a turn the caregiver prepares a board. During a turn direct selection, assisted presentation, drawing and free text are alternatives. A choice can replace the message or extend a composition. A listener can confirm meaning. Correction, refusal and leaving without answering are successful paths. After a turn clear the screen on a shared device. An exhausted caregiver can use a short group and rely on an agreed pause signal.

~~~mermaid
stateDiagram-v2
  [*] --> Ready
  Ready --> Composing: Join or type
  Ready --> Offering: Partner
  Offering --> Offering: Next or timer
  Offering --> Ready: End without change
  Offering --> Display: Signal and Select
  Composing --> Display: Show
  Ready --> Display: Card
  Display --> Voice: Permission and Speak
  Voice --> Display: Stop or failure
  Display --> Ready: Clear
  Display --> Composing: Correct
~~~

## Architecture and decisions
- ADR 1. Keep a static Next.js export for global distribution without accounts. The host serves assets. React owns the transient message, drawing and interaction state. The user agent owns speech and may contact a voice provider. Remote sync and identity are out of scope.
- ADR 2. Retain sql.js for compatibility with v3. One settings row holds the JSON configuration. SQLite adds download and encoding cost versus plain JSON. It gives continuity with two existing schemas. The stable card ID is independent of language and label. Custom captions override language defaults. Layout can reflow when cards move or disappear. Fixed slots remain a research question.
- ADR 3. A v6 save serialises the settings row to base64 localStorage under pebble6. On first use, read v5, v4, v3 or v2 on the same origin. Keep older keys untouched for rollback. Reject invalid settings structure, unknown icons, sizes, groups and invalid IDs. Never import executable SQL. A stale writing tab falls back to session changes. Back up before refreshing.
- ADR 4. Precache the board at install with a content-derived cache version. Normal service worker activation waits for earlier tabs to close. The interactive board requires JavaScript. Keep an independent communication method available. Voice, battery, browser eviction, host authentication and first-time access remain external dependencies.
- ADR 5. Phrase packs replaces the display, cancels previous speech and requests one utterance after consent. Body tracks a temporary sequence of up to three indices. Each step updates the display and scan choices. Remote research needs a distinct ethical and technical review. The board has no analytics SDK, third-party advertising, automated diagnosis, AI-generated user utterances or paid entitlement system.

## Traceability
|Need|Implementation|Verification|Validation still needed|
|---|---|---|---|
|R01 Partly intelligible speech|page, cards, Join|Select, combine, undo|Speaker confirms listener understood|
|R02 Persistent emotion|Still angry, More time, Pause|Check both languages|Request honoured without demanding calm|
|R03 No speech|Partner manual, timed, end|Step, pause, exit without change|Signal reliable for intended user|
|R04 Caregiver control|manager, catalog, board|108 edits and group checks|Refusal and essential vocabulary retained|
|R05 Free expression|panels, draw|Show, save, delete, reload|Comfort and effort for users with DLD|
|R06 Language selection|id, board, speech locale|Label coverage and unchanged edits|Native review of vocabulary and voice|
|R07 Continuity|data, board, offline|Migration, invalid settings, cache, offline CI|Cold restart on real devices|
|R08 Privacy|panels, packs|Verify isolated drafts and removal of legacy counters|Informed caregiver understanding|
|R09 Open access|NOTICE, LICENSE, source.py|Rebuild from release source|Independent maintainer drill|
|R10 Accessibility|style, native controls, position sliders|Keyboard, axe, targeted manual review|WCAG audit and lived experience|

## Technical debt
Extract speech, storage and scanning from the page into dedicated adapters as interactions grow. Test low-memory limits of canvas undo. Evaluate dwell and hardware switch access with users before claiming support. Build per-language icon search dictionaries. Do not introduce accounts, multi-user identity, telemetry servers or cloud speech by default.
