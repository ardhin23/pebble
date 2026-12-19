> **Archive • version 1 only.** These findings describe the historical interface. [Current accessibility status](../../ACCESSIBILITY.md)

Pebble accessibility audit

<div class="section">

<div>

PEBBLE   /   WCAG 2.2 • LEVELS A AND AA • 18 DECEMBER 2026

</div>

# Accessibility audit

**Decision: AA conformance is not established.** Five criteria have confirmed failures. Correct the board selector, custom entry field and activity confirmation before making an accessibility claim. Keep a familiar communication option available during trials.

This review covers the English Pebble 1.0 export for Sunny, River and Star. Every WCAG 2.2 A and AA criterion has a disposition on pages 5–9. The assessment covers the application inside the sign-in gate. The external authentication flow and hosted environment were outside the test boundary.

| Result    | What it means                                                                                                            |
|-----------|--------------------------------------------------------------------------------------------------------------------------|
| Pass · 21 | No failure identified in the reviewed implementation and sampled interactions. This is limited to the evidence recorded. |
| Fail · 5  | A reproducible barrier is documented on page 2. One defect can affect multiple criteria.                                 |
| Check · 6 | Evidence is insufficient for a pass. Complete the stated checks on a target device.                                      |
| N/A · 23  | The triggering content, component or interaction is absent or outside the one-page scope.                                |

### What matters most for each child

**Sunny.** One tap displays a complete message. Several different messages reuse similar pictures. Check that the child recognises each one without reading.

**River.** Stop overrides a composed message. The Now & next confirmation is visual only, and a long message may conceal its newest words on a small display.

**Star.** A partner can leave without choosing. The first option is Yes, and Select commits immediately. Train the partner to wait for a clear signal. There is no built-in switch or gaze tracking.

### Audit boundary

This is a technical and communication-access review of an existing build. No changes were made to the app. No child, caregiver or screen-reader user was recruited. This report makes no claim about clinical outcomes.

Pebble accessibility audit   •   v1.0       1 / 10

</div>

<div class="section">

<div>

PEBBLE   /   FINDINGS • PRIORITY ORDER

</div>

## Confirmed barriers and fixes

### A01 / Active board is visual only

**High · 1.3.1 A and 4.1.2 A.** Open Sunny, then inspect Choose a board. The current row has a checkmark. The accessibility tree gives three plain buttons with names and descriptions. None exposes its current state. The name in the header is outside the modal.

**Fix and verify.** In app/page.js expose aria-current="true" on exactly the active row, or include visually hidden “current board” text. Switch to River and reopen. Confirm that only River is announced as current, then repeat for Star.

### A02 / Extra-card field is hard to identify

**Medium · 1.4.11 AA.** Open Settings, save text and move focus away. The input has no border. Its \#F1F1F9 fill on white gives 1.12:1. The filled value reads much like ordinary text. The field’s shape is the visual cue for editing. The blue focus ring only appears after keyboard focus.

**Fix and verify.** In app/style.css use a persistent 2 px solid \#555B76 border. Keep the focus ring separate. Check empty, filled, focused and unfocused states against adjacent colours. Require 3:1 or better.

### A03 / Placeholder contrast is too low

**Medium · 1.4.3 AA.** On the empty field, Chromium rendered “Add your own words” in \#757575 on \#F1F1F9. Contrast was 4.10:1. At 18 CSS px and weight 800 this is below the 14 pt bold large-text cutoff. The required ratio is 4.5:1.

**Fix and verify.** Use \#50546B for ::placeholder at full opacity. Measure the final rendered result. Keep the existing visible label.

### A04 / A changed plan has no announced status

**High · 4.1.3 AA.** In a fresh session change Next from Snack to Toilet. “Settings stay on this browser” changes to “Saved on this browser” inside a plain small element. It has no live status semantics. The equivalent Settings status has role="status".

**Fix and verify.** Maintain a mounted role="status" region in the plan dialog. Announce the changed pair or the failure. Verify consecutive changes with a screen reader while focus stays on the menu.

Pebble accessibility audit   •   v1.0       2 / 10

</div>

<div class="section">

<div>

PEBBLE   /   BEYOND THE CONFIRMED WCAG FAILURES

</div>

## Communication and access risks

These observations guide design improvements. They are separate from the five failed criteria. An aid can satisfy technical checks and still be difficult to use under distress.

| Observed risk          | Reproduction and recommended change                                                                                                                                                                                                         |
|------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| First option bias      | Partner mode opens on Yes. Pressing Select commits it immediately. Add a clear “Option only” caption and dynamically name the action “Select Yes”, “Select No” and so on. Retain the no-choice exit.                                        |
| Duplicate response     | Save “Yes” as an extra card. Open Partner mode and press Next 12 times. The final Yes has zero SVGs because the reply icon array is indexed by scan position. Use unique IDs and card types. Test every reserved reply and duplicate label. |
| Long messages          | At 320 × 256, joining seven copies of Talking is hard yielded 168 px of text inside 59 px, with scrollTop still 0. Reveal the newest part and show that more text is available. Preserve manual scrolling and verify keyboard review.       |
| Focus versus selection | After choosing Help me, Tab away and back. The 3 px purple selection outline stays the same. Only its offset changes from 0 to 2 px. Use a separate selection mark and a high-contrast outer focus ring. Recheck forced colours.            |
| Similar pictures       | No talking, Talking is hard and I can’t speak use similar artwork. Some other concepts share a face or a generic star. Test meaning with the child. Allow individual symbol replacement before depending on pictures alone.                 |
| Paper fallback         | Default Quick picks and a short custom version printed on one A4 page each. The board name is omitted. Include the name in print and test longer labels, greyscale and physical page margins.                                               |
| Hard-to-reach controls | Partner mode follows all cards in keyboard order and sits below the grid. Offer an optional shortcut near the top. Keep the child’s fixed responses in place and avoid automatically rearranging vocabulary.                                |

A communication partner should accept a refusal at any time. The technical test for an unanswered turn is an empty message. A child does not need to demonstrate any particular response to pass a trial.

Pebble accessibility audit   •   v1.0       3 / 10

</div>

<div class="section">

<div>

PEBBLE   /   REPRODUCIBILITY

</div>

## Test method and evidence

**Baseline.** Pebble_NextJS_SQLite.zip, exported production directory out plus source review of app/page.js, app/data.mjs, app/art.js, app/style.css and offline.mjs. Chromium 158.0.8127.0, Playwright and axe-core 4.14.1. Automated requests were served from the local export. No personal data was entered.

<span class="small">Archive SHA-256  
44041a6567b5e87d6b70c64546c489caecb21a6783201f326996e9da46830a9f</span>

### Automated sample

22 axe runs returned zero reported violations and zero incomplete rule groups. The tags covered WCAG A and AA rules through 2.2. The same rules recur across states. This is not a count of criteria passed. Computed styles and accessibility-tree review identified A01–A04 independently.

| Sample            | States                                                                                                                      |
|-------------------|-----------------------------------------------------------------------------------------------------------------------------|
| 12 category views | Three boards × Quick picks, Feelings, Needs and More words.                                                                 |
| 4 dialogs         | Board chooser, Now & next, Settings and Partner mode.                                                                       |
| 6 variants        | Joined message, softer colours with extra card, 320 × 640 and 320 × 256 after Stop, narrow empty board and narrow Settings. |

### Interaction checks

All four dialogs retained focus after ten Tab presses and allowed Escape. Tested Tab, Shift+Tab, Space on Stop, card composition, Undo, Clear, assisted No and exit without a choice. Removing the speech API produced “Voice unavailable. Show the message.” Actual sound quality was not assessed.

Sampled widths of 320, 390, 568, 768 and 1280 CSS pixels. At 320 px all four dialogs had matching client and scroll widths. Standard text-spacing overrides preserved page width but split short labels across lines. A separate computed-size doubling test yielded 326 px content at 320 px. It is a stress test, not a substitute for real browser zoom.

### Source of criteria

[W3C Web Content Accessibility Guidelines 2.2](https://www.w3.org/TR/WCAG22/) and the [W3C Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/). The matrix covers 55 A/AA criteria. The obsolete 4.1.1 Parsing criterion is excluded. AAA and external account screens are outside scope.

Pebble accessibility audit   •   v1.0       4 / 10

</div>

<div class="section">

<div>

PEBBLE   /   CRITERIA 01–11 OF 55

</div>

## Perceivable content

| Criterion and level                     | Result | Basis in this build                                                                                                             |
|-----------------------------------------|--------|---------------------------------------------------------------------------------------------------------------------------------|
| 1.1.1 Non-text content · A              | Pass   | Illustrations duplicate card text. Icon-only controls have names. The missing current-state relationship is recorded under A01. |
| 1.2.1 Audio or video only · A           | N/A    | No prerecorded media. Speech is generated from displayed words.                                                                 |
| 1.2.2 Captions · A                      | N/A    | No prerecorded synchronised content.                                                                                            |
| 1.2.3 Description or alternative · A    | N/A    | No prerecorded video.                                                                                                           |
| 1.2.4 Live captions · AA                | N/A    | No streamed synchronised media.                                                                                                 |
| 1.2.5 Audio description · AA            | N/A    | No prerecorded video.                                                                                                           |
| 1.3.1 Information and relationships · A | Fail   | A01. The current-board relationship shown by a checkmark is missing from the chooser’s accessible structure.                    |
| 1.3.2 Meaningful sequence · A           | Pass   | DOM order follows header, message, replies, categories, cards and tools. Now precedes Next.                                     |
| 1.3.3 Sensory characteristics · A       | Pass   | Choice labels are given in words. Instructions do not rely solely on colour, shape or direction.                                |
| 1.3.4 Orientation · AA                  | Pass   | No orientation lock. Portrait and landscape layouts were exercised.                                                             |
| 1.3.5 Identify input purpose · AA       | N/A    | The custom phrase and plan do not collect a listed personal information purpose.                                                |

### Additional check for Star

Test the chooser with the real device’s screen reader. The user should be able to discover the active board from inside the dialog without dismissing it or remembering the last choice. A card label can be accessible to software yet unfamiliar to a child.

Pebble accessibility audit   •   v1.0       5 / 10

</div>

<div class="section">

<div>

PEBBLE   /   CRITERIA 12–20 OF 55

</div>

## Contrast, size and reflow

| Criterion and level                | Result | Basis in this build                                                                                                                |
|------------------------------------|--------|------------------------------------------------------------------------------------------------------------------------------------|
| 1.4.1 Use of colour · A            | Pass   | Replies have text and distinct icons. Selection also uses an outline, shape or checkmark.                                          |
| 1.4.2 Audio control · A            | N/A    | No automatically started audio. Speak requires deliberate activation.                                                              |
| 1.4.3 Minimum contrast · AA        | Fail   | A03. The custom text placeholder measures 4.10:1 at 18 px bold.                                                                    |
| 1.4.4 Resize text · AA             | Check  | Computed font doubling showed slight extra width at 320 px. Confirm no clipping or loss with actual 200% text zoom on all dialogs. |
| 1.4.5 Images of text · AA          | Pass   | Messages and labels are real text. Decorative symbols do not replace labels.                                                       |
| 1.4.10 Reflow · AA                 | Pass   | Default board at 320 CSS px uses vertical scrolling. No horizontal page overflow observed. All four dialogs fit at that width.     |
| 1.4.11 Non-text contrast · AA      | Fail   | A02. Input boundary is 1.12:1 against the surrounding white surface.                                                               |
| 1.4.12 Text spacing · AA           | Pass   | Tested 1.5 line height, 2 em paragraph spacing, .12 em letter and .16 em word spacing. Labels wrap heavily but remain available.   |
| 1.4.13 Hover or focus content · AA | N/A    | No hover-only popovers or supplementary focus content.                                                                             |

### Contrast samples

| Pair                 | Measured ratio and interpretation                                                      |
|----------------------|----------------------------------------------------------------------------------------|
| \#737589 on white    | 4.53:1 for the empty message. A narrow margin for normal text. Avoid reducing opacity. |
| White on \#5342AE    | 7.61:1 for primary buttons in their default state.                                     |
| \#262B47 on \#FFF0CA | 12.22:1 for the first illustrated card in its default state.                           |

Pebble accessibility audit   •   v1.0       6 / 10

</div>

<div class="section">

<div>

PEBBLE   /   CRITERIA 21–34 OF 55

</div>

## Keyboard and navigation

| Criterion and level            | Result | Basis in this build                                                                                                                   |
|--------------------------------|--------|---------------------------------------------------------------------------------------------------------------------------------------|
| 2.1.1 Keyboard · A             | Check  | Native buttons and menus work in sampled paths. Verify internal long-message scrolling and every dynamic control with keyboard alone. |
| 2.1.2 No keyboard trap · A     | Pass   | Escape returned from all four dialogs. The modal focus boundary is intentional.                                                       |
| 2.1.4 Character shortcuts · A  | N/A    | No character-only shortcuts.                                                                                                          |
| 2.2.1 Timing adjustable · A    | N/A    | No timed responses or automatic scanning.                                                                                             |
| 2.2.2 Pause, stop, hide · A    | N/A    | No automatic movement or recurring content updates.                                                                                   |
| 2.3.1 Flashes · A              | Pass   | No flashing sequences in the app.                                                                                                     |
| 2.4.1 Bypass blocks · A        | N/A    | One application page. No repeated blocks across multiple pages. A partner shortcut is still useful.                                   |
| 2.4.2 Page titled · A          | Pass   | Title identifies Pebble and its communication board.                                                                                  |
| 2.4.3 Focus order · A          | Check  | Default order and dialog return worked. Retest after removal of Undo and after Clear disables itself.                                 |
| 2.4.4 Link purpose · A         | N/A    | No user-facing navigation links inside this app.                                                                                      |
| 2.4.5 Multiple ways · AA       | N/A    | Single page, no set of app pages.                                                                                                     |
| 2.4.6 Headings and labels · AA | Pass   | Dialog titles, activity menus and phrase label describe their purposes. A clearer Select label is recommended.                        |
| 2.4.7 Focus visible · AA       | Check  | Selected-card focus changes outline offset only. Verify distinguishability on device and in high contrast.                            |
| 2.4.11 Focus not obscured · AA | Check  | Reverse traversal did not reveal complete obstruction. Retest sticky text at zoom with virtual keyboards and long phrases.            |

Pebble accessibility audit   •   v1.0       7 / 10

</div>

<div class="section">

<div>

PEBBLE   /   CRITERIA 35–45 OF 55

</div>

## Pointer and predictable use

| Criterion and level              | Result | Basis in this build                                                                                                     |
|----------------------------------|--------|-------------------------------------------------------------------------------------------------------------------------|
| 2.5.1 Pointer gestures · A       | Pass   | All app actions use single-point selection. No drawn paths or multi-finger requirements.                                |
| 2.5.2 Pointer cancellation · A   | Pass   | Buttons use click activation. Pointer down flags interaction during setup but does not commit a message.                |
| 2.5.3 Label in name · A          | Pass   | Visible button text supplies its name. The mobile Plan and desktop Now & next variants expose their displayed labels.   |
| 2.5.4 Motion actuation · A       | N/A    | No device motion or camera gesture input.                                                                               |
| 2.5.7 Dragging · AA              | N/A    | No drag-only functions.                                                                                                 |
| 2.5.8 Target size · AA           | Pass   | Sampled main board targets at least 44 CSS px per dimension. Dialog controls meet the 24 px minimum in reviewed styles. |
| 3.1.1 Page language · A          | Pass   | The document declares English.                                                                                          |
| 3.1.2 Language of parts · AA     | N/A    | No authored passages in a second language. Custom phrases are read with English voice settings.                         |
| 3.2.1 On focus · A               | Pass   | Tabbing does not commit a message or open a dialog.                                                                     |
| 3.2.2 On input · A               | Pass   | Plan changes update in place. Text edits use an explicit save. No automatic navigation.                                 |
| 3.2.3 Consistent navigation · AA | N/A    | One page. The four category buttons retain order as an additional design benefit.                                       |

### Motor access beyond the minimum

The standard target-size minimum does not establish suitability for an individual child. Try the actual tablet in its stand and observe accidental neighbour selections. For partner-assisted use, confirm the adult can reach Next and Select without covering the illustrated choice.

Pebble accessibility audit   •   v1.0       8 / 10

</div>

<div class="section">

<div>

PEBBLE   /   CRITERIA 46–55 OF 55

</div>

## Input, errors and software access

| Criterion and level                  | Result | Basis in this build                                                                                                                        |
|--------------------------------------|--------|--------------------------------------------------------------------------------------------------------------------------------------------|
| 3.2.4 Consistent identification · AA | Pass   | Shared controls retain their roles and terminology across boards. The short plan label depends on viewport width.                          |
| 3.2.6 Consistent help · A            | N/A    | No repeated site help mechanism. Help me is a child’s message, not a support service.                                                      |
| 3.3.1 Error identification · A       | N/A    | No automatic input validation errors. Blank text intentionally deletes an extra card.                                                      |
| 3.3.2 Labels or instructions · A     | Pass   | Inputs have associated visible labels. The effect of blank input is explained.                                                             |
| 3.3.3 Error suggestion · AA          | N/A    | No automatically detected input mistakes. Storage failure is a system condition.                                                           |
| 3.3.4 Error prevention · AA          | Check  | Blank Save removes an existing phrase without confirmation or undo. Review the stored-data scope and add recovery for accidental deletion. |
| 3.3.7 Redundant entry · A            | N/A    | No multi-step process requires re-entry of earlier information.                                                                            |
| 3.3.8 Accessible authentication · AA | N/A    | No in-app authentication. The private hosting gate requires a separate review.                                                             |
| 4.1.2 Name, role, value · A          | Fail   | A01. The active choice is visually indicated but lacks an equivalent current state.                                                        |
| 4.1.3 Status messages · AA           | Fail   | A04. Plan save feedback changes in a plain element without a programmatic status role.                                                     |

### Why the save messages differ

Settings has a status region. Now & next uses plain text for the same feedback. In both locations, saving twice can produce the same string. A reliable retest should include two successive changes and a storage failure, without moving focus to the status.

Pebble accessibility audit   •   v1.0       9 / 10

</div>

<div class="section">

<div>

PEBBLE   /   RELEASE AND FIELD CHECKLIST

</div>

## Retest before everyday reliance

Apply the four documented corrections first. Then rerun the automated sample and test the tasks below with a fresh browser profile and the intended devices. Record operating system, browser, input method, result and any support needed. Keep names and message history out of test notes.

| Test setup          | Acceptance evidence                                                                                                                                                                                                    |
|---------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Keyboard and switch | Use only keys to open each dialog, compose, Undo to empty, Clear, Stop and leave. Focus stays visible and predictable. Verify scanning with the specific switch setup if used.                                         |
| Screen readers      | Run NVDA with Chrome or Firefox, VoiceOver with Safari and TalkBack with Chrome as applicable. Confirm current board, selected category, message, partner option, save result and errors. Listen for double speech.    |
| Low vision          | Try 200% text enlargement and 400% page zoom from 1280 px. Verify narrow portrait, landscape, forced colours, virtual keyboard, long labels and a full joined message. No words or essential actions should disappear. |
| Storage and privacy | Try a blank save on an existing card, blocked storage, repeated plan changes and a refresh. Require a safe recovery route and accurate feedback. Check the owner sign-in separately.                                   |
| Voice and fallback  | Try one offline voice, a missing voice, cancellation and device mute. Warm-load and reopen offline. Confirm that an adult can still see the message or use a printed board.                                            |
| Individual access   | In a calm, voluntary trial, offer Sunny a need, River a request for time and Star an assisted refusal. Check understanding without coaching a specific answer. Accept silence or withdrawal.                           |

**Exit condition.** Resolve or explicitly disposition every Check, close the five failed criteria, and repeat affected tasks without a workaround. Until then, describe Pebble as a prototype with known barriers.

<span class="small">Reference links: [non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) · [status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html) · [name, role, value](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html) · [stored-data safeguards](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html).</span>

Pebble accessibility audit   •   v1.0       10 / 10

</div>
