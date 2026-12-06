# Margin Math

**Margin Math** turns Foundations of Math & Pre-Calculus 10 lessons into **self-paced whiteboard classes you can sit through and learn from for the first time**.

Instead of dumping a wall of completed notes, each lecture starts on a calm, sunlit dot-grid whiteboard with a teacher's voice. Headings, LaTeX equations, diagrams, unit-counted rise/run triangles, and custom visual stories (like Bob's slope walk and Yvonne's cycling trip) appear right when they are explained, guided by a **HeyClicky-style cursor with attached live word-highlighted captions**. Every **You Try** and **Pause & Think** checkpoint pauses playback so students have genuine time to predict, drag points on a grid, or work through the original notebook problems before continuing.

---

## Quick start

- **Open directly (zero setup, 100% offline):** Double-click `index.html` in any modern browser. KaTeX, fonts, and all 20 narration MP3s are bundled locally.
- **Or serve locally (for `http://localhost` development):** Serve the repository folder with any static HTTP server that supports byte-range requests (`Accept-Ranges: bytes` / `206 Partial Content`) so audio seeking works smoothly.

### Three ways to use a lecture

1. **Start class with voice** — Narrated whiteboard with Clara (`en-CA-ClaraNeural`), fluid 60fps animations, HeyClicky cursor captions, and automatic digestion & You Try pause points.
2. **Watch with captions only** — Runs the exact same choreographed animations and cursor captions on a silent virtual clock (ideal for libraries or studying without headphones).
3. **Open full board notes** — Unlocks the full completed study sheet immediately while keeping every interactive diagram, `Replay` animation, Pause Lab, and You Try card usable.

### Keyboard shortcuts

| Key | Action |
| :--- | :--- |
| `Space` | Play / Pause / Continue a pause point |
| `←` / `→` | Scrub backward or forward 5 seconds |
| `C` | Toggle cursor captions (`CC`) |
| `T` | Open or close the click-to-seek live transcript |
| `R` | Glide back to the teacher's live position on the board |
| `?` | Show or hide keyboard shortcuts |
| `Esc` | Close open menus, transcript, or shortcuts |

---

## Curriculum coverage (Chapters 2–8 · 22 Whiteboard Lectures)

All 7 units of **Foundations of Math & Pre-Calculus 10** are live with interactive visuals, Clara neural narration (`audio/`, 84 bundled MP3s), dynamic topic problem sets (60 backwards-constructed templates), 7 Unit Quizzes, 3 Grouped Unit Exams, and a 28-question Cumulative Final Exam:

| Unit | Lectures | Interactive Visuals & Highlights |
| :--- | :--- | :--- |
| **Ch. 2 · Trigonometry** | `2.1–2.2` Tangent · `2.4–2.5` Sine & Cosine · `2.6–2.7` Solving Triangles | Interactive right-triangle explorer (`right-triangle`), SOH-CAH-TOA, Pythagoras, angles of elevation, linked two-triangle bridge problems |
| **Ch. 3 · Factors & Products** | `3.1–3.3` Prime Factors & GCF · `3.5–3.6` Trinomials · `3.7–3.8` Special Factoring | Prime factor trees (`factor-tree`), 2×2 & 2×3 algebra area models (`area-model`), decomposition stepper, Difference of Squares & PST, commutative factored-polynomial grader |
| **Ch. 4 · Roots & Powers** | `4.2–4.3` Irrational Numbers & Radicals · `4.4–4.5` Fractional & Negative Exponents · `4.6` Exponent Laws | Radical number line (`number-line`), mixed ↔ entire radicals, root-first mental evaluation, positive-exponent simplification grader |
| **Ch. 5 · Relations & Functions** | `5.1–5.2` Functions & Notation · `5.3 & 5.5` Graphs, Domain & Range · `5.6–5.7` Linear Relations | Interactive arrow/mapping diagram (`mapping-diagram`), story & domain/range graphs (`story-graph`), Vertical Line Test, rate of change |
| **Ch. 6 · Linear Functions** | `6.1` Slope · `6.4` Slope-Intercept · `6.5` Slope-Point · `6.6` General Form | Unit-counted rise/run Cartesian plane (`cartesian`), Bob's slope walk, Yvonne's cycling graph, interactive `graph-plot` answer grading |
| **Ch. 7 · Systems of Equations** | `7.1–7.2` Graphing Systems · `7.4–7.5` Substitution & Elimination · `7.6` Number of Solutions | Two-line intersection / parallel / coincident graphs (`system-graph`), scaling & elimination stepper, ordered-pair grader |
| **Ch. 8 · Sequences & Finance** | `8.1` Arithmetic Sequences · `8.2` Gross Pay · `8.3` Deductions & Net Pay | Interactive `+d` sequence hop explorer (`sequence-hops`), gross-to-net pay breakdown bars (`pay-breakdown`), overtime/commission/salary/CPP/EI/tax calculations |

---

## Repository structure

| Path | Responsibility |
| :--- | :--- |
| `index.html` | Page shell, topbar (with `Practice & Exams` Course Hub link), cover roadmap, whiteboard mount, `#assess-view` mount, transcript & Formula Sheet drawers, HeyClicky cursor, and compact floating player |
| `styles.css` | Sunlit dot-grid whiteboard theme, semantic math ink colors (coral rise, cobalt run, emerald results, amber You Try/nudges), fluid animations, Course Hub / Problem Set / Quiz & Exam styles, and 14" laptop / tablet responsive rules |
| `app.js` | Thin shell & hash router (`#lecture/<id>`, `#hub`, `#practice/<id\|review>`, `#quiz/<id>`, `#exam/<id>`, `#final`) wiring the lecture player and assessment runner |
| `lib/core/namespace.js` | Shared `window.MM` namespace and pure math, SVG, and formatting helpers (zero-build `file://` & `http://` compatible) |
| `lib/engine/clock.js` | 60/120fps interpolated audio + silent virtual clock, synchronous gesture playback, deferred seeks, and clip preloading |
| `lib/engine/camera.js` | Dead-zone smooth scroll follow (`Return to live board` pill) and 14" laptop / tablet topbar auto-hide |
| `lib/engine/cursor.js` | HeyClicky pointer physics, zero-lag nib tracking, click ripples, and quadrant-flipping live caption bubble |
| `lib/engine/math-text.js` | Composable spoken-to-inline-math notation converter (`(−6, −3)`, `3/5`, `y − y₁ = m(x − x₁)`) with zero stacked fractions and zero line-height shifts |
| `lib/engine/timeline.js` | Generic block-stream whiteboard lecture player (`MM.createLecturePlayer`) supporting arbitrary beats, registered visuals, mid-clip digestion breaths, and staged `You Try` / `PauseLab` / `Practice` checkpoints |
| `lib/primitives/registry.js` | Pluggable visual registry (`MM.registerVisual` / `MM.createVisual`) ready for future chapters |
| `lib/primitives/cartesian.js` | Persistent-layer SVG coordinate plane engine (unit ticks, live counters, corner-safe cursor handoff, Yvonne's cyclist/lookups, interactive dragging, sliders, `Replay`, and interactive `plotAnswerMode` grading) |
| `lib/primitives/vignettes.js` | Registered `'bob-walk'`, `'parallel-perp'`, and reusable `'algebra-steps'` isolation stepper primitives |
| `lib/author/dsl.js` | Declarative authoring API (`MM.defineLesson`, `MM.defineQuestionTemplate`, `MM.registerCourse`) |
| `lib/assess/rng.js` | Deterministic seeded `mulberry32` PRNG (`MM.rng`) for reproducible quizzes and fresh problem rerolls |
| `lib/assess/grader.js` | 3-state symbolic & graphical math grader (`correct` / `nudge` / `incorrect`) with live KaTeX typing preview (fractions, decimals, rearranged linear equations + form checks, intercepts, multiple-choice, plotted lines) |
| `lib/assess/progress.js` | Offline `localStorage` mastery & attempt tracker (`margin-math.progress.v1`) with weak-spot detection and JSON Export/Import backup |
| `lib/assess/pause-lab.js`, `you-try.js`, `practice-widget.js` | Modular interactive pause labs, `You Try` cards, and graded practice widgets |
| `lib/assess/runner.js` | Course Hub (`#hub`), Topic Problem Sets & Targeted Review (`#practice/*`), Unit Quiz & Mastery Exam Runner (`#quiz/*`, `#exam/*`, `#final`), and Pre-Calculus 10 Formula Sheet drawer |
| `content/ch6/*.js` | Single-file declarative Chapter 6 lessons (`6.1-slope.js`, `6.4-slope-intercept.js`, `6.5-point-slope.js`, `6.6-general-form.js`) plus 16 backwards-constructed dynamic question templates (`questions.js`) |
| `content/course.js` | Course manifest registering live Chapter 6 + Unit 6 Quiz + Ch. 6 Mastery Exam and library-ready planned slots for Chapters 2–5, 7–8, Grouped Exams, and Final Exam |
| `narration.js` | Generated clip paths (`audio/*.mp3`), SHA-256 content hashes, and exact millisecond word-offset tables |
| `audio/` | 20 bundled static MP3 narration clips generated with `en-CA-ClaraNeural` |
| `vendor/katex/` | Offline KaTeX runtime, stylesheet, and math fonts |
| `build-narration.mjs` | Build-time-only hash-cached narration generator & cue validator (`en-CA-ClaraNeural`, −8% rate via `msedge-tts`) |
| `notes/` | Local source `.one` notebooks (ignored by git) |

---

## Dynamic practice, quizzes, and progress tracking

Click **Practice & Exams** in the top bar (or navigate to `#hub`) to access:
- **Topic Problem Sets (`#practice/<lesson>`):** Unlimited backwards-constructed problems with `↻ Try another like this` rerolls, live KaTeX typing preview, 3-state answer grading (detects unsimplified fractions, wrong linear equation forms, sign flips, and swapped intercepts), interactive `graph-plot` questions, progressive hints, and per-skill mastery tracking.
- **Targeted Review (`#practice/review`):** Automatically pulls fresh variants for skills you recently missed.
- **Unit 6 Quiz (`#quiz/ch6`) & Chapter 6 Mastery Exam (`#exam/ch6-mastery`):** Seeded dynamic assessments with untimed or gentle timed modes, question navigator palette, flagging, Formula Sheet drawer, autosave/resume, topic diagnostic breakdown, and visual worked review.
- **Private Local Progress & Backup:** Saved entirely in `localStorage` with one-click JSON Export/Import backup.

---

## Regenerating narration audio

Narration is generated at **build time only**; students receive static MP3s and never call a speech API.

After editing spoken wording in any `content/ch*/*.js` lesson file:

```powershell
# Requires Node.js 20+ and msedge-tts installed (locally or via NODE_PATH)
node build-narration.mjs
```

- Automatically discovers all `content/**/*.js` lessons and **validates every choreography cue phrase** (`notes`, `graphs`, and `breaths`) before generating audio.
- Uses SHA-256 content hashing to skip unchanged beats (`0 generated, 20 cached` when nothing changed).
- Uses Microsoft Edge Neural **`en-CA-ClaraNeural`** at **`-8%`** rate over a single reused WebSocket connection with automatic retries.
- Writes `audio/<lesson>-<beat>.mp3` (`24 kHz, 96 kbps mono MP3`) and regenerates `narration.js` with exact millisecond `[startMs, endCharOffset]` word boundaries.
- Override voice or rate with `TTS_VOICE` and `TTS_RATE` environment variables if needed.

---

## Further documentation

- [`docs/architecture.md`](docs/architecture.md) — Deep dive into the choreography engine, 60fps clock interpolation, cursor bubble, SVG graph layers, and responsive ergonomics.
- [`docs/lesson-library-design.md`](docs/lesson-library-design.md) — Architecture blueprint for abstracting lesson authoring and visual primitives into an internal library to scale cleanly across Chapters 2–8.
- [`docs/assessments-design.md`](docs/assessments-design.md) — Architecture blueprint for dynamic topic problem sets, unit quizzes, grouped-unit exams, cumulative final exam, smart math answer checking, and offline progress tracking.
- [`AGENTS.md`](AGENTS.md) — Engineering invariants, authoring rules, and QA checklists for coding agents working in this repository.
