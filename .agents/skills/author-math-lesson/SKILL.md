---
name: author-math-lesson
description: >-
  End-to-end runbook for authoring or updating a Margin Math whiteboard lecture
  from course OneNote pages (scripts, phrase-timed board choreography,
  inline math captions, You Try pause points, Pause & Think labs, Clara TTS
  narration, and live browser QA).
---

# Authoring & Updating a Margin Math Lecture

Use this skill whenever adding a new lecture from `notes/*.one`, editing an existing lecture's script or choreography, or regenerating Clara (`en-CA-ClaraNeural`) narration audio.

> **Before starting:** Read `AGENTS.md` and `docs/architecture.md`. If you are generalizing across chapters (`Ch 2`–`Ch 8`), review `docs/lesson-library-design.md` first.

---

## Step 1: Decompose the OneNote lesson into beats

Preserve the teacher's authentic sequence, dates, examples, diagrams, worked solutions, and `You Try` questions:

1. Identify the lesson's `Lecture #`, section number, and 4–6 logical **beats** (typically: Recall/Warm-up → Example 1 → Example 2 → Pause & Predict → Example 3/4 → Practice → Application/Summary). Never display dates, class times, or "summer-school" wording in the UI.
2. Flag every **sub-example boundary** inside a beat (e.g., Part A → Part B) so you can attach a `1.5–1.85s` mid-clip digestion breath (`breaths`).
3. Flag every **You Try** problem:
   - If the teacher speaks the `You Try` at the end of the beat, trigger its card when spoken and let `finishClip()` pause on it.
   - If the `You Try` is supplemental (not spoken at the end of the clip), set `afterClip: true` so the worked example gets a `1.35s` digestion hold first.
   - If the `You Try` asks to read a graph, provide `promptGraphs`; if it asks to sketch a graph, provide `answerGraphs`.

---

## Step 2: Author the single-file lesson module (`content/ch<N>/<section>-<slug>.js`)

Each lecture lives in a single declarative `MM.defineLesson({ id, unit, lectureNum, section, title, shortTitle, tagline, blocks: [...] })` file registered in `index.html` and `content/course.js`:

1. **Natural spoken scripts (`beat.spoken`):**
   - Write how a calm teacher actually speaks aloud (e.g., `"negative six, negative three"`, `"six over ten simplifies to three fifths"`).
   - **Never reference side-by-side spatial positions ("on the left", "on the right")** for diagrams that render vertically stacked — say *"First, in part A… Next, in part B…"* instead.
   - Keep sentences concise and rhythmic with clear periods so TTS pauses naturally between thoughts.
2. **Board choreography (`beat.scene`):**
   - Pair diagrams with side-by-side workings via `layout: 'pair'` and `attachTo: '<diagram-id>'`.
   - Use semantic colors in KaTeX (`\\textcolor{#d1435b}{...}` for rise/`Δy`/numerator; `\\textcolor{#2356d4}{...}` for run/`Δx`/denominator) so hovering equations highlights the corresponding graph stroke.
   - Set `revealBOnRun: true` whenever the teacher counts from Point A to discover Point B so Point B blooms only when the run reaches it.
   - Use `inlineAppend: true` to append simplified results (`= 3/5`, `= -2`) smoothly onto the previous equation row.
   - Add `[phraseEndingWithPeriod, holdMs]` entries to `breaths` (`1100–1850ms`) right after completed sub-examples or key formulas.
3. **Inline Checkpoints (`type: 'pauseLab'` and `type: 'practice'` blocks):**
   - Place `pauseLab` and `practice` blocks at any position in `blocks` (no hard-coded beat indices).
   - Give every Pause Point a 3-option quick prediction *before* or alongside the inline interactive lab (never yank the student back up the page to an earlier diagram).
   - Provide 2 progressive hints, quick symbol chips, a 3-state `MM.grader` spec (`fraction`, `numeric`, `linear-equation`, `point-set`, `multiple-choice`, or `graph-plot`), and a `visual` confirmation graph.
4. **Dynamic Question Templates (`content/ch<N>/questions.js`):**
   - Author backwards-constructed `MM.defineQuestionTemplate(...)` generators for every skill taught in the lecture so Problem Sets, Unit Quizzes, Grouped Exams, and the Final Exam automatically pull fresh, clean-number variants.

---

## Step 3: Update inline math caption rules (`lib/engine/math-text.js`)

- Add any new spoken math phrases (equations, coordinates, fractions, units, variables) to `MATH_PHRASE_RULES` in `lib/engine/math-text.js` (longest/most specific phrases first), or register chapter-specific packs via `MM.mathText.registerRules(...)`.
- **Formatting rules:**
  - Flat diagonal fractions (`3/5`, `−1/5`, `½`) — never stacked fractions.
  - Wrap variable letters in `<i>...</i>` and subscripts in `<sub>...</sub>` (CSS enforces `line-height: 0` so line spacing stays constant).

---

## Step 4: Verify cue phrase alignment & regenerate Clara audio

1. **Automated cue validation + hash-cached audio build (`build-narration.mjs`):**
   - Run `node build-narration.mjs` (discovers all `content/**/*.js` lessons, validates every cue phrase in `notes`, `graphs`, and `breaths` against `spoken`, skips unchanged beats via SHA-256 hash, and generates only new/changed beats via `en-CA-ClaraNeural` at `-8%` over one reused WebSocket connection).
   - Confirm zero cue mismatches and zero retries/errors.

---

## Step 6: Live browser QA checklist

Serve the folder over a byte-range-capable local HTTP server and verify:
- [ ] Zero JS console errors and zero failed network requests (`206`/`200` on all MP3s).
- [ ] Header duration matches timeline duration (`Math.floor` seconds).
- [ ] Rise → corner → run cursor handoff has zero downward dip or teleport.
- [ ] Every mid-clip digestion breath fires *before* the next example mounts.
- [ ] Every `You Try` pauses cleanly with its `Continue` button clear of the bottom player, and does not prematurely reveal a following checkpoint.
- [ ] Inline math captions and transcript keep uniform line-height and light weight; display KaTeX fractions have zero vertical scrollbars.
- [ ] Topbar auto-hides smoothly on a 14" / compact laptop viewport and peeks back on top-edge hover or upward scroll.
