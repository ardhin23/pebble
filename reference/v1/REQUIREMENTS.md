# Archived v1 requirements and design review

Historical design only. Personal context removed. [Current guide](../../docs/GUIDE.md)

**01 / PRODUCT BRIEF**

# Pebble / Three ways to be heard

A child can ask for help, refuse, request time or say nothing. The board keeps those choices available when speech is hard to use. A successful turn ends when the child’s intent is understood or they choose to stop.

## Who the three boards serve

| **Board**                  | **Design scenario**                                                                        | **First useful action**                                                                        |
|----------------------------|-----------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------|
| **Sunny**              | Usually chatty. Speech becomes hard to understand when sad, scared or angry.                  | Show “Talking is hard”, “Too hot” or “Something hurts” without a spoken explanation.           |
| **River**              | Usually articulate. Anger or tears persist and reasoning is difficult during distress.        | Show “Still angry” or “More time”. The adult can pause without asking the child to justify it. |
| **Star** | Speech can become completely unavailable. Reading, pointing and reliable signals are unknown. | Offer a card, gesture, paper board or partner-assisted choice. Accept an unanswered turn.      |

## Design context

These fictional board names identify design scenarios. Context and access needs vary.

## What counts as success

Look for a message the child confirms, an easier way to refuse, or fewer demands to repeat themselves. Time to stop crying is a poor measure of communication. A child may still be upset after being understood.

## Scope

English prototype for a shared device. The boards are starting points, available to anyone. Autism and developmental language disorder (DLD) inform access choices across all three. No diagnosis, reading level or cause of speech loss is inferred.

**02 / EVIDENCE AND DESIGN DECISIONS**

# What the reference apps contribute

The two product listings describe features. They provide no direct evidence that a particular interface works for these three children. Source numbers refer to the reading list on page 9.

| **Reference**      | **Relevant capability**                                                                               | **Decision for Pebble**                                                                                                               |
|--------------------|-------------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------|
| **Sotto \[1\]**    | Low-stimulation cards, speech output and a partner-facing response panel with Yes, No, Wait and Stop. | Keep four fixed replies. Include uncertainty. River has “More time”. Replace screen flipping with a shared board and manual scanning. |
| **BeeHop \[2\]**   | Visual choices, combined cards, spoken messages, personal cards and two-step activity previews.       | Offer Join cards with Undo, one extra card per board and a Now & next picture pair.                                                   |
| **AAC \[3\]**      | Direct selection and partner-assisted scanning can use different access signals.                      | Allow tapping, keyboard input and a partner presenting one option at a time. Print the open board for pointing.                       |
| **Autism \[3,5\]** | Visual supports and predictable sequences can help some users follow activities.                      | Keep navigation stable. Offer a softer palette, quiet requests and a picture plan without a countdown.                                |
| **DLD \[4\]**      | AAC can support understanding as well as expression. Language needs differ between people.            | Use short labels with pictures, whole messages and repair requests such as “Show me” and “Say it slowly”.                             |

## Limits of the comparison

Sotto’s listing describes a 13+ audience. Its interaction patterns informed the design. The product itself has not been evaluated here for young children. Pebble uses original pictures that still need comprehension testing.

## What stays outside the first release

No diagnostic scoring, episode reports, camera, recording, cloud profiles or rewards. Photo replacement, a wider vocabulary, multilingual speech and hardware switch scanning are candidates for later trials.

**03 / THREE CONCEPTUAL ITERATIONS**

# How the design changed

## 1 / Give each child a direct route

The first design separated feelings, requests and speech loss into dedicated boards. A walkthrough exposed a problem. A child who needs space might first have to identify an emotion, and a child unable to speak might still be expected to explain why.

Revision • Start on Quick picks. Put Help me and I need a break first. Keep Yes, No, Not sure and Stop in a fixed order across categories. Allow single messages without constructing a sentence.

## 2 / Account for different ways of understanding

A card grid alone assumes the child can interpret pictures, read labels and point. A full-screen message alone can also make it harder to correct a mistaken selection. The third child makes those assumptions especially important to test.

Revision • Keep choices visible after selection. Add a manually paced partner view, an exit without a response and a paper fallback. Put comprehension repair in More words and preview transitions with two pictures. Make voice optional.

## 3 / Check the process against the implementation

A walkthrough of silence after a previous turn revealed a stale-message risk. The process now separates a confirmed reply from an unanswered exit. Entering Partner mode clears the previous message. A new board also clears speech and composition.

| **Review question**                             | **Final control**                           | **Evidence to collect**            |
|-------------------------------------------------|---------------------------------------------|------------------------------------|
| **Can River refuse while composing?**           | Stop replaces the draft and cancels speech. | Test T4 with a two-card draft.     |
| **Can Star stay silent?**                       | Exit without a choice. No default or timer. | Observe the message area after T3. |
| **Can Sunny still show a need if sound fails?** | Display the text before requesting voice.   | Disable speech and repeat T5.      |

## Review boundary

These are design reviews and software checks. No child participated in a usability or clinical trial.

**04 / FUNCTIONAL REQUIREMENTS**

# What the prototype must do

Each row specifies an observable result. Core functions support a communication turn. Supporting functions extend it or help a partner prepare the environment.

| **ID**          | **Required behaviour**                               | **Acceptance condition**                                                                                                   |
|-----------------|------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------|
| **F01 Core**    | Offer Sunny, River and Star from one board selector. | Switching resets the category, draft, join mode and voice. Each board has eight initial quick picks.                       |
| **F02 Core**    | Display a chosen card or fixed reply immediately.    | One tap shows the exact label. No speech, typing, login or emotion selection is required.                                  |
| **F03 Core**    | Keep Yes, No, Not sure and Stop consistent.          | All four appear in every board category. Any fixed reply replaces the draft.                                               |
| **F04 Core**    | Support assisted selection without a time limit.     | Next cycles through four replies and the open cards. Select commits one. Ending without choosing leaves the message blank. |
| **F05 Core**    | Support comprehension repair and sensory needs.      | More words includes “I don’t understand”. Needs includes “Too loud” and “Too hot”.                                         |
| **F06 Support** | Provide optional speech and a silent fallback.       | Speak requests a voice only on demand. Stop voice cancels it. Text remains visible after a voice error.                    |
| **F07 Support** | Allow messages across categories.                    | Join cards appends in order. Undo removes the last part. Clear leaves a blank message.                                     |
| **F08 Support** | Preview a transition using two pictures.             | Change either activity independently. Each board retains its own pair when storage works.                                  |
| **F09 Support** | Adapt the board locally.                             | One extra phrase per board, up to 60 input units. Blank removes it. Softer colours apply across boards.                    |
| **F10 Support** | Offer a paper fallback.                              | Print preview includes the current card set and fixed replies. Check pagination before use.                                |

## Partner responsibility

The app displays a message. An adult must notice and respond to it. Help me sends no alert. Speak is optional and does not contact another person.

**05 / BPMN 2.0**

# One communication turn

The shared process starts when someone offers the board. The child can select directly. A partner can present choices individually when independent tapping is difficult. A turn can also end without a selection.

<img src="models/Turn.png" style="width:6.66in;height:3.6134in" alt="Direct choice leads to display and acknowledgement. Assisted choice loops, proceeds on an agreed signal or ends with no choice." />

## How to read the process

Circles mark events, rounded boxes mark tasks and diamonds mark exclusive decisions. The partner chooses the access route with the child. The board displays a selection. A person acknowledges it. The final event describes the communication turn, regardless of how the child feels afterwards.

| **Decision** | **Rule**                                                                                             |
|--------------|------------------------------------------------------------------------------------------------------|
| **Agreed**   | Use Select only after a reliable, previously agreed signal. A clear refusal is a valid message.      |
| **Try next** | Advance manually if the child is still participating. Waiting never triggers an automatic selection. |
| **End**      | If the child disengages or a signal is unclear, pause or end. There is no inferred answer.           |

## Model scope

Turn.bpmn includes diagram coordinates and sequence flows for a descriptive process. Direct access is shown as one completed selection. A child can decline the offer before the process starts. Voice and card composition are optional interface actions.

**06 / INTERACTION MODEL**

# Message states and partner decisions

This state table models the communication turn. It does not assign emotional states to the child. Board, category and display preferences are separate from the message.

| **Starting state**  | **Event**             | **Result**                                                                              |
|---------------------|-----------------------|-----------------------------------------------------------------------------------------|
| **Ready**           | Choose a card         | Showing. Display the selection silently.                                                |
| **Showing**         | Enable Join cards     | Composing. Preserve the existing message as the first part.                             |
| **Composing**       | Choose another card   | Append text. Undo removes one part. The fixed replies always replace the draft.         |
| **Any board state** | Open Partner mode     | Scanning. Cancel audio and discard the draft. Start with Yes presented, never selected. |
| **Scanning**        | Next or no signal     | Next changes the option. No signal leaves it unchanged. No timer runs.                  |
| **Scanning**        | Select or close       | Select displays the option. Close returns to Ready with an empty message.               |
| **Showing**         | Speak                 | Request voice. Cancel, completion or failure leaves the message visible.                |
| **Any board state** | Clear or change board | Return to Ready. Board changes also restore Quick picks.                                |

## Decision table for the adult

| **Observed input**             | **Suggested response**                                                                          |
|--------------------------------|-------------------------------------------------------------------------------------------------|
| **A clear “No” or “Stop”**     | Acknowledge the boundary. Pause the request. Keep a safe means of communication available.      |
| **An unclear gesture**         | Wait. If welcome, show the choice again. Close without choosing if unsure.                      |
| **A request for time**         | Acknowledge once and reduce questions. Do not require a reason or start an automatic countdown. |
| **A request for help or pain** | Attend to the child and assess what they need. The app cannot determine urgency or summon help. |

**07 / ARCHITECTURE AND UML SEQUENCE**

# Where information goes

Next.js generates a static site. React manages the current message in memory. SQLite runs inside the browser through sql.js WebAssembly. A server database and user accounts are unnecessary for this single-device prototype.

<img src="models/Save.png" style="width:6.66in;height:3.0466in" alt="The partner saves an extra phrase. The board writes a bound SQLite row, exports bytes to browser storage and reports the outcome." />

## Physical data model

| **Location**        | **Contents and lifecycle**                                                                                                         |
|---------------------|------------------------------------------------------------------------------------------------------------------------------------|
| **SQLite settings** | One row. id is an INTEGER PRIMARY KEY constrained to 1. config is required TEXT containing JSON. Save uses a bound parameter.      |
| **Configuration**   | profile is 0–2. custom holds three strings. plans holds three ordered pairs of activities. quiet is a shared Boolean.              |
| **Browser storage** | pebble1 holds the base64 database image. The same browser and origin can reload it. Last writer wins across tabs.                  |
| **Volatile UI**     | Message, selected category, scanning position and composed parts are omitted from the database. The app keeps no conversation log. |

## Failure and privacy boundaries

Storage errors leave the board usable with temporary settings. Clearing site data removes local preferences. Anyone with access to that browser can see saved phrases. The device’s speech service may transmit text. Use visual output for sensitive messages.

**08 / QUALITY AND TRACEABILITY**

# What was checked

Build and database results apply to the exported code. Browser checks used a local production preview. T3 and Stop were repeated with the final interface. Planned checks remain open for the intended device.

<table style="width:100%;">
<colgroup>
<col style="width: 19%" />
<col style="width: 54%" />
<col style="width: 25%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>Test and scope</strong></th>
<th><strong>Action and expected result</strong></th>
<th><strong>Status</strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td><strong>T1 Sunny<br />
F01–02</strong></td>
<td>Choose Talking is hard. The exact message appears without speech.</td>
<td>Observed in browser</td>
</tr>
<tr class="even">
<td><strong>T2 River<br />
F01, F07</strong></td>
<td>Choose Still angry, enable Join cards and add More time. Both parts appear in order.</td>
<td>Observed in browser</td>
</tr>
<tr class="odd">
<td><strong>T3 Star<br />
F04</strong></td>
<td>Advance once and end without choosing. Expect an empty board. Repeat starting with an old message.</td>
<td>Both passed in updated preview.</td>
</tr>
<tr class="even">
<td><strong>T4 All<br />
F03, F07</strong></td>
<td>Press Stop mid-composition. Only Stop should remain. Exercise Undo and Clear separately.</td>
<td>Stop passed. Undo and Clear pending.</td>
</tr>
<tr class="odd">
<td><strong>T5 All<br />
F05–06</strong></td>
<td>Open repair cards and test with a missing device voice. The message must remain readable.</td>
<td>Device check due</td>
</tr>
<tr class="even">
<td><strong>T6 Storage<br />
F01, F08–09</strong></td>
<td>Round-trip all profiles, custom text and plans. Run SQLite integrity checks. Reopen Star after refresh.</td>
<td>Automated pass. Star restored in preview.</td>
</tr>
<tr class="odd">
<td><strong>T7 F10</strong></td>
<td>Print each category. Check labels and pictures on the target paper size.</td>
<td>Print check due</td>
</tr>
<tr class="even">
<td><strong>T8 Build</strong></td>
<td>Generate static output, including fonts, SQL runtime and service worker.</td>
<td>Build passed. Offline reload unverified.</td>
</tr>
</tbody>
</table>

## Nonfunctional acceptance targets

N01 • Test keyboard-only navigation, visible focus, readable names, 200% zoom and a 320 CSS pixel viewport. Aim for 44 × 44 CSS pixel touch targets and 4.5:1 contrast for ordinary text. Use WCAG 2.2 \[6\] for a full audit.

N02 • Reopen offline after a successful warm load. Block storage separately. Test an unavailable voice. Confirm the visual board remains usable. No accessibility certification or guaranteed offline operation is claimed.

**09 / FIELD GUIDE AND SOURCES**

# A first trial with each child

Choose a quiet moment and offer a short trial. Let the child decide whether to take part. Model a familiar message on the board yourself. Give them time and keep their usual gestures, speech and other communication aids available.

## Try one familiar situation at a time

| **Board** | **Example trial**                                                                    | **What to learn**                                                        |
|-----------|--------------------------------------------------------------------------------------|--------------------------------------------------------------------------|
| **Sunny** | Show “Too hot” before moving to a cooler spot. Offer another choice.                 | Does the picture mean heat to him? Would a different phrase be easier?   |
| **River** | Use Now & next for a familiar transition. Model “More time” and respond to it.       | Does he prefer a picture plan, a short statement or just a pause?        |
| **Star**  | Establish a reliable signal when calm. Demonstrate Next and ending without choosing. | Can the child select and refuse consistently? If unsure, avoid guessing. |

## Before expanding the board

Ask each child which cards to keep. Review picture meaning, access method and comprehension with a speech-language therapist familiar with AAC, especially if the third child has no dependable way to signal a choice. The pictures are unvalidated and some concepts share similar artwork.

## Sources and standards

**\[1\]** [Sotto · AAC Autism Talk Yes/No, App Store description](https://apps.apple.com/eg/app/sotto-aac-autism-talk-yes-no/id6836294010)

**\[2\]** [BeeHop · AAC & SEND, Malaysian App Store description](https://apps.apple.com/my/app/beehop-aac-send/id6780087637)

**\[3\]** [ASHA · Augmentative and Alternative Communication](https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/)

**\[4\]** [ASHA · Spoken Language Disorders](https://www.asha.org/practice-portal/clinical-topics/spoken-language-disorders/)

**\[5\]** [ASHA · Autism and Autism Spectrum Disorder](https://www.asha.org/practice-portal/clinical-topics/autism/)

**\[6\]** [W3C · Web Content Accessibility Guidelines 2.2](https://www.w3.org/TR/WCAG22/)

**\[7\]** [OMG · Business Process Model and Notation 2.0.2](https://www.omg.org/spec/BPMN/2.0.2/)
