# Margin Math — Generalized Internal Lesson Library Design

> **Status:** **Implemented for core library + Chapter 6** (`lib/core/`, `lib/engine/`, `lib/primitives/`, `lib/author/`, `content/ch6/*.js`, `content/course.js`, and hash-cached `build-narration.mjs`). Chapters 2–5 and 7–8 remain planned slots ready to drop into `content/` using the same `MM.defineLesson(...)` DSL.

---

## 1. Why abstract now?

The Chapter 6 prototype proved the core experience — sunlit whiteboard, Clara neural narration, HeyClicky cursor captions, unit-counted SVG drawings, digestion breaths, and staged `You Try` / `Pause & Think` labs.

However, scaling across the full Foundations of Math & Pre-Calculus 10 curriculum in `notes/` (`Ch 2 Trigonometry`, `Ch 3 Factors and Products`, `Ch 4 Roots and Powers`, `Ch 5 Relations and Functions`, `Ch 6 Linear Functions`, `Ch 7 Systems of Equations`, `Ch 8 Arithmetic Sequences and Finance`, and `Review.one`) exposes **six Chapter 6–specific couplings** in the original prototype:

1. **Fragmented lesson authoring:** One lesson is currently split across 4 global files (`lessons.js`, `lecture-scripts.js`, `board-content.js`, and `math-text.js`), requiring manual string matching across files.
2. **Hardcoded 5-beat & checkpoint layout:** `app.js` destructures `[b0, b1, b2, b3, b4]` and hardcodes `checkpoints = { 2: pauseCp, 3: practiceCp }`. A Trigonometry or Systems lesson may need 3 beats or 7 beats, with pause points anywhere.
3. **Linear-graph-only diagram engine:** `graph.js` assumes every diagram is a single line/segment with `a`, `b`, `rise`, `run`, or `general` intercepts. Other chapters require right triangles, area models, factor trees, multi-line intersections, number lines, mapping diagrams, and sequence hops.
4. **Hardcoded widget & lab types:** `widgets.js` switches on bespoke Chapter 6 strings (`'bob-walk'`, `'parallel-perp'`, `'slope-mission'`, `'intercept-mission'`, `'anchor-mission'`, `'algebra-stepper'`).
5. **Monolithic spoken-to-math lookup table:** `math-text.js` lists exact Chapter 6 phrases one by one (`'y equals negative three halves x minus four'`). Across ~35 lessons, a flat phrase list becomes hard to maintain; we need a composable rule-based math normalizer with per-lesson overrides.
6. **All-or-nothing narration builds:** `build-narration.mjs` currently regenerates all 20 clips on every run. Scaling to ~150+ clips across 7 chapters requires content-hash caching (`sha256(voice + rate + text)`) so only modified beats re-synthesize.

---

## 2. Course-wide visual & pedagogical primitive inventory

Auditing all 7 notebooks in `notes/` reveals that **~90% of the entire Pre-Calculus 10 curriculum** maps cleanly onto **7 reusable visual primitives** + a small escape hatch for custom teacher vignettes:

| Chapter (`notes/*.one`) | Core concepts | Primitives needed |
| :--- | :--- | :--- |
| **Ch 2 · Trigonometry** | Tangent, sine, cosine ratios, SOH-CAH-TOA, solving right triangles, angles of elevation/depression | `triangle` (animated angle arc, color-coded Opp / Adj / Hyp sides, right-angle square, draggable angle explorer), `algebra-steps` |
| **Ch 3 · Factors and Products** | Prime factorization, GCF/LCM, polynomial multiplication (FOIL / box), factoring trinomials & difference of squares | `area-model` (interactive algebra tiles / box grid), `factor-tree` (animated branching), `algebra-steps` (with FOIL arc overlays & term-group highlights) |
| **Ch 4 · Roots and Powers** | Square/cube roots, mixed ↔ entire radicals, fractional & negative exponents, exponent laws | `number-line` (root estimation & intervals), `algebra-steps` (exponent law transformations), `compare-cards` (side-by-side law summary) |
| **Ch 5 · Relations and Functions** | Domain & range, mapping diagrams, vertical line test, function notation `f(x)`, interpreting graphs | `cartesian` (multi-point, piecewise curves, animated vertical-line scanner, domain/range axis projections), `mapping-diagram` (ovals + animated arrows), `number-line` (interval / set-builder notation) |
| **Ch 6 · Linear Functions** | Slope, slope-intercept, slope-point, general form, parallel & perpendicular | `cartesian` (rise/run staircase, lookups, sliders), `algebra-steps`, `vignette` (`bob-walk`, `parallel-perp`) |
| **Ch 7 · Systems of Equations** | Solving by graphing, substitution, elimination, number of solutions (1 / 0 / ∞) | `cartesian` (**multi-line mode** with animated intersection ripple & solution coordinates), `algebra-steps` (side-by-side substitution/elimination highlighting) |
| **Ch 8 · Arithmetic Sequences & Finance** | Common difference `d`, `tₙ = t₁ + (n−1)d`, tables of values, simple vs. compound growth | `sequence-hops` (term tiles with animated `+d` jump arcs), `value-table` (linked to `cartesian` discrete scatter / growth curves) |

---

## 3. Proposed internal library architecture (`lib/`)

Preserve our **zero-build, static ES-module (`type="module"`)** philosophy so everything still runs directly in the browser without Webpack/Vite (note: ES modules require `http://localhost` during dev/hosting; if `file://` double-click compatibility remains a hard requirement, a tiny ~40-line zero-dependency Node concat/bundle or global namespace `window.MarginMath` works equally well — see Section 7).

```text
interactive-math/
├── index.html
├── styles/
│   ├── tokens.css          # Sunlit whiteboard palette & semantic math ink
│   ├── chrome.css          # Topbar auto-hide, chapter drawer, compact player, HeyClicky cursor
│   ├── board.css           # Beats, pairs, calligraphic ink wipes, You Try & Pause cards
│   └── primitives.css      # Shared SVG styles for graphs, triangles, area models, trees
├── lib/
│   ├── engine/
│   │   ├── clock.js        # 60/120fps interpolated audio + silent virtual clock
│   │   ├── timeline.js     # Deterministic state reconstruction, mid-clip breaths, staged pause queue
│   │   ├── cursor.js       # HeyClicky pointer, nib locking, quadrant-flipping caption bubble, ripples
│   │   ├── camera.js       # Dead-zone viewport follow, glide-back pill, 14"/tablet topbar auto-hide
│   │   ├── math-text.js    # Composable spoken → inline math normalizer + per-lesson overrides
│   │   └── player.js       # Compact floating player, segmented scrubber, keyboard shortcuts, transcript
│   ├── primitives/
│   │   ├── registry.js     # registerVisual(type, factory) plugin contract
│   │   ├── cartesian.js    # Generalized coordinate plane (segments, multi-lines, intersections, VLT, lookups)
│   │   ├── triangle.js     # Right triangle + SOH-CAH-TOA + angle arcs + draggable explorer
│   │   ├── algebra-steps.js# Animated multi-line derivations (FOIL arcs, term moves, radical/system steps)
│   │   ├── area-model.js   # Box-method & algebra-tile polynomial/factoring visualizer
│   │   ├── number-line.js  # Intervals, open/closed dots, radical approximations
│   │   ├── mapping.js      # Domain → Range oval arrow diagrams
│   │   ├── sequence-hops.js# Term tiles with animated +d jump arcs & linked tables
│   │   └── vignettes.js    # Custom story cards (Bob's walk, parallel/perpendicular, etc.)
│   ├── assess/
│   │   ├── pause-lab.js    # Generic inline Prediction + Mission Checklist + Interactive Primitive runner
│   │   ├── you-try.js      # Staged You Try pause cards with optional promptVisuals & answerVisuals
│   │   └── grader.js       # Pluggable graders (numeric, fraction, linear-eq, point-slope, factored, pair, trig)
│   └── author/
│       └── dsl.js          # Clean declarative lesson builder API: defineLesson(), beat(), visual(), etc.
├── content/
│   ├── course.js           # Ordered chapter & lesson manifest (Ch 2 – Ch 8 + Review)
│   ├── ch6/
│   │   ├── 6.1-slope.js
│   │   ├── 6.4-slope-intercept.js
│   │   ├── 6.5-point-slope.js
│   │   └── 6.6-general-form.js
│   └── ch2/ ...            # Future chapters drop in cleanly as single self-contained files
├── audio/                  # Static MP3s organized by chapter (audio/ch6/6.1-1.mp3 ...)
├── data/
│   └── narration-ch6.json  # Per-chapter word timings + content hashes (loaded per chapter)
└── tools/
    └── build-narration.mjs # Hash-cached resumable Clara TTS generator across all registered lessons
```

---

## 4. Core contracts & APIs

### A. The Visual Primitive Contract (`lib/primitives/registry.js`)
Every mathematical visual — whether a Cartesian slope grid, a right triangle, a factoring box, or a system of two intersecting lines — implements **one uniform interface**:

```js
/**
 * VisualFactory(containerEl, spec, callbacks) -> VisualController
 *
 * callbacks = { onInteract(), onStateChange(snapshot) }
 */
export const VisualControllerContract = {
  // Deterministic render at any timeline instant (forward, backward, scrubbing, or complete)
  setTimelineState(state) {},

  // Return exact screen coordinates for the HeyClicky cursor during active cue/drawing
  // Returns { x, y, locked: boolean, tone: 'ink'|'rise'|'run'|'emerald'|'amber' } | null
  getCursorAnchor(activeCue) {},

  // Optional bidirectional hover highlighting from adjacent LaTeX equations
  setHighlight(partKey /* e.g. 'rise' | 'opposite' | 'line1' | null */) {},

  // Toggle interactive student exploration (dragging points, sliders, angle handles)
  setInteractive(enabled) {},

  // On-demand animation replay button
  replay() {},

  // Clean up rAF timers / listeners on lesson navigation
  destroy() {},
};
```

**Why this contract is so powerful:**
- `timeline.js` and `cursor.js` **never need to know** whether the current beat is teaching slope, trigonometry, or factoring!
- Any primitive automatically gets: HeyClicky cursor tracking, `Replay`, interactive exploration, bidirectional color-linking with LaTeX cards, `You Try` prompt/answer embedding, and `Pause Lab` mission tracking!

---

### B. Unified Pause-Point Queue (`lib/engine/timeline.js`)
Replace hardcoded `{ 2: explore, 3: practice }` with a first-class **block stream** inside each lesson:

```text
Beat 0 ─(digest 1.45s)─► Beat 1 ─(spoken YouTry pause)─► Beat 2 ─(digest 1.35s)─► YouTry pause ─► PauseLab pause ─► Beat 3 ─► Practice pause ─► Beat 4 ─► Complete
```

Every pause-capable block (`you-try`, `pause-lab`, `practice`) shares one state transition protocol:
1. Optional `digestBeforeMs` (default `1350ms`) so the finished example stays rock-steady first.
2. Smooth reveal + dead-zone camera framing clear of the bottom player.
3. Pause playback (`"Paused for you"` + contextual `Continue` label computed automatically from the *next* block in the stream!).
4. Advancing via `Continue` button, `Play`, or `Space` marks the block completed and proceeds seamlessly to the next block.

---

### C. Composable Spoken-to-Inline-Math Engine (`lib/engine/math-text.js`)
Instead of hand-listing every single equation across 35+ lessons, layer the formatter into **3 small passes**:

1. **General math grammar rules** (works across all 7 chapters automatically):
   - Spoken numbers & negatives (`"negative six"` → `−6`, `"twenty four"` → `24`, `"two and a half"` → `2.5`)
   - Spoken fractions (`"three fifths"` → `3/5`, `"negative one half"` → `−½`)
   - Spoken powers & roots (`"x squared"` → `x²`, `"x cubed"` → `x³`, `"square root of twelve"` → `√12`, `"cube root of eight"` → `∛8`)
   - Spoken trig & angles (`"sine of theta"` → `sin θ`, `"thirty five degrees"` → `35°`, `"tangent of A"` → `tan A`)
   - Spoken function & sequence notation (`"f of x"` → `f(x)`, `"t sub n"` → `tₙ`)
   - Spoken coordinate pairs (`"point (−6, −3)"`, `"(x₁, y₁)"`)
2. **Domain phrase rules** (reusable equation templates like `y = mx + b`, `Ax + By + C = 0`, `a² + b² = c²`).
3. **Per-lesson `captionOverrides`** (tiny escape hatch for any ambiguous phrase like `"one"` meaning a number vs. the English pronoun `"one"`).

All output still obeys the strict zero-line-shift CSS contract (no stacked fractions, `line-height: 0` on `sub`/`sup`, `KaTeX_Math` italic on variable letters only).

---

### D. Declarative Single-File Lesson Authoring (`lib/author/dsl.js`)
A future lesson becomes a **single, readable, self-contained file** (no juggling 4 separate global files!). Here is what authoring a brand-new **Chapter 2 · Tangent Ratio** lesson would look like:

```js
// content/ch2/2.1-tangent-ratio.js
import { defineLesson } from '../../lib/author/dsl.js';

export default defineLesson({
  id: 'trig-tangent',
  chapter: 2,
  lectureNum: 1,
  section: '2.1',
  title: 'Tangent ratio',
  tagline: 'Connect slope to the tangent of an acute angle, label opposite and adjacent sides, and solve for an unknown height.',

  blocks: [
    {
      type: 'beat',
      heading: 'Example 1: label opposite and adjacent',
      spoken:
        'Start with right triangle A B C, with reference angle thirty five degrees at A. ' +
        'Across from the angle is the opposite side, length seven. ' +
        'Next to the angle is the adjacent side, length ten. ' +
        'Tangent of thirty five degrees equals opposite over adjacent, or seven tenths.',
      breaths: [
        ['at A.', 1100],
        ['seven tenths.', 1600],
      ],
      visuals: [
        {
          id: 'tri-1',
          type: 'triangle',
          layout: 'pair',
          title: 'Example 1 · Reference angle 35°',
          angleDeg: 35,
          sides: { opp: '7', adj: '10', hyp: null },
          cues: [
            { at: 'reference angle thirty five', stage: 'angle' },
            { at: 'opposite side', stage: 'trace-opp' },
            { at: 'adjacent side', stage: 'trace-adj' },
          ],
        },
      ],
      notes: [
        {
          at: 'Tangent of thirty five',
          attachTo: 'tri-1',
          label: 'Tangent ratio',
          math: '\\tan 35^\\circ = \\frac{\\textcolor{#d1435b}{\\text{opp}}}{\\textcolor{#2356d4}{\\text{adj}}} = \\frac{\\textcolor{#d1435b}{7}}{\\textcolor{#2356d4}{10}}',
          highlight: true,
        },
      ],
    },
    {
      type: 'you-try',
      afterClip: true,
      label: 'Label and write tan θ for the rotated triangle',
      promptVisuals: [{ type: 'triangle', angleDeg: 52, rotation: 90, sides: { opp: '12', adj: '9' } }],
      answerMath: '\\tan 52^\\circ = \\frac{12}{9} = \\frac{4}{3}',
    },
    {
      type: 'pause-lab',
      heading: 'Predict & drag the acute angle',
      prediction: {
        question: 'If you increase angle θ from 30° to 60° while keeping the adjacent side fixed at 10, what happens to tan θ?',
        options: [
          { id: 'shrinks', label: 'tan θ gets smaller' },
          { id: 'grows', label: 'tan θ grows because the opposite side rises steeper', correct: true },
          { id: 'same', label: 'tan θ stays unchanged' },
        ],
        explanation: 'Just like slope, a steeper angle creates a taller opposite side for the same adjacent run, so tan θ increases.',
      },
      visual: { type: 'triangle', interactive: 'drag-angle', angleDeg: 35, sides: { adj: '10' } },
      missions: [
        { id: 'lt1', label: 'tan θ < 1 (θ < 45°)', test: (s) => s.angleDeg < 45 },
        { id: 'eq1', label: 'tan θ = 1 (θ = 45°)', test: (s) => s.angleDeg === 45 },
        { id: 'gt1', label: 'tan θ > 1 (θ > 45°)', test: (s) => s.angleDeg > 45 },
      ],
    },
    {
      type: 'practice',
      question: 'Find the opposite side x to one decimal place when θ = 38° and the adjacent side is 15 cm.',
      grader: { type: 'numeric', expected: 11.7, tolerance: 0.1 },
      hints: ['Set up tan 38° = x / 15.', 'Multiply both sides by 15: x = 15 × tan 38°.'],
      solutionMath: 'x = 15 \\tan 38^\\circ \\approx 11.7\\,\\text{cm}',
      solutionVisual: { type: 'triangle', angleDeg: 38, sides: { opp: '11.7 cm', adj: '15 cm' } },
    },
  ],
});
```

---

## 5. Content-hash narration pipeline (`tools/build-narration.mjs`)

To support 7 chapters (~150–200 clips) without re-synthesizing unchanged audio:
- Read all lesson modules registered in `content/course.js`.
- Compute `hash = sha256(voice + '|' + rate + '|' + spokenText).slice(0, 12)` per beat.
- Compare against `data/narration-ch<N>.json`. **Skip** clips whose MP3 exists and hash matches; synthesize **only changed or new beats** over a single reused `MsEdgeTTS` (`en-CA-ClaraNeural`, `-8%`) connection.
- Validate all phrase cues (`notes`, `visuals`, `breaths`) against `spoken` **at build time** and fail fast if a typo slips into any lesson file!

---

## 6. Course navigation for multi-chapter scale

Once Chapter 2+ lessons are added, the topbar chapter rail evolves cleanly without cluttering 14" laptops:
- Topbar displays a compact **Chapter switcher pill** (`Ch. 6 · Linear Functions ▾`) beside the current chapter's section dots (`6.1`, `6.4`, `6.5`, `6.6`).
- Clicking the **Course / Lectures** menu opens a clean grouped accordion showing all chapters (`Ch 2` – `Ch 8` + `Review`) with per-chapter completion progress saved in `localStorage`.

---

## 7. Static `file://` compatibility note

Native browser ES modules (`<script type="module">`) are blocked by CORS on `file://` URLs in Chrome/Edge, whereas classic `<script defer>` tags work on both `file://` and `http://`.

We have two clean options when implementing this library:
1. **Recommended (Zero-friction dev + `file://` support):** Author modular files under `lib/` and `content/` using ES modules, plus a tiny 30-line zero-dependency Node script (`tools/build-bundle.mjs` or `esbuild` build-time-only) that emits a single offline-ready `app.bundle.js` for `file://` — OR use clean classic namespace scripts (`window.MM`) with a small `manifest.js` loader if we want zero build step even for JS.
2. **HTTP-only ES modules:** Use native `<script type="module">` directly if the site will primarily be hosted on GitHub Pages / Netlify / localhost.

---

## 8. Recommended phased migration plan (when ready to implement)

1. **Phase 1 — Extract Engine (`lib/engine/`):** Split `app.js` cleanly into `clock.js`, `timeline.js` (generic block-stream pause queue), `cursor.js`, `camera.js`, and `player.js`, keeping all 4 Chapter 6 lessons running identically with zero visual regressions.
2. **Phase 2 — Register Primitives (`lib/primitives/`):** Wrap `graph.js` as the `cartesian` primitive, move `Bob's Walk` and `Parallel/Perpendicular` into `vignettes.js`, generalize `PauseLab` & `YouTry`, and convert the 4 Chapter 6 lessons to single-file declarative specs under `content/ch6/`.
3. **Phase 3 — Upgrade Tooling:** Upgrade `build-narration.mjs` to content-hash incremental synthesis + build-time cue phrase validation, and upgrade `math-text.js` to the 3-pass composable math normalizer.
4. **Phase 4 — Expand Chapters:** Add new primitives on demand as we adapt each chapter from `notes/` (`triangle` for Ch 2, `area-model` & `factor-tree` for Ch 3, `number-line` for Ch 4, `mapping` + VLT for Ch 5, multi-line intersections for Ch 7, `sequence-hops` for Ch 8), paired with dynamic problem sets, unit quizzes, and grouped/final exams per [`docs/assessments-design.md`](assessments-design.md).
