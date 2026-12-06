# Margin Math — Dynamic Problem Sets, Quizzes, Exams & Progress Design

> **Status:** **Implemented for core assessment engine + Chapter 6** (`lib/assess/rng.js`, `grader.js`, `progress.js`, `practice-widget.js`, `runner.js`, `content/ch6/questions.js`, and `content/course.js`). Topic Problem Sets (`#practice/<id>`), Targeted Review (`#practice/review`), Unit 6 Quiz (`#quiz/ch6`), Chapter 6 Mastery Exam (`#exam/ch6-mastery`), Course Hub (`#hub`), Formula Sheet drawer, and JSON Export/Import backups are live; Grouped Exams 1–3 and the Cumulative Final Exam unlock automatically as Chapters 2–5 and 7–8 are authored.

---

## 1. Vision & pedagogy

Sitting through a whiteboard lecture builds intuition, but mastery comes from retrieving and applying ideas independently — with fresh numbers, honest feedback, and clear visibility into what still feels shaky.

This design extends Margin Math from lectures alone into a **4-tier self-paced assessment & practice system** that shares the exact same visual primitives (graphs, triangles, area models, steppers) and warm, low-stress whiteboard aesthetic:

| Tier | Scope | Mode & UX | Dynamic Behavior |
| :--- | :--- | :--- | :--- |
| **1. Topic Problem Sets** | Each lecture/topic (e.g., `6.1 Slope`, `6.4 Slope-Intercept`) + Unit Extra Practice | Unlimited calm practice, instant feedback, 2-step hints, worked visuals, **"Try another like this"** button | Blends curated notebook questions with **seeded parametric generators** for unlimited clean variants |
| **2. Unit Quizzes** | One per Chapter/Unit (`Ch 2` – `Ch 8`) | Timed (optional) or untimed; hints locked until submission; 8–10 balanced questions covering every topic in the unit; instant topic breakdown & worked review | Fresh randomized version on every retake using a saved attempt seed |
| **3. Grouped Unit Exams** | Natural clusters of related chapters (Midterms) | Exam palette (`1..18`) with **Flag for review**, optional countdown timer, toggleable **Formula Sheet** drawer, full diagnostic report by unit & skill | Blueprint draws weighted mix across grouped units, guaranteeing coverage of every core skill |
| **4. Cumulative Final Exam** | All Units (`Ch 2` – `Ch 8` + `Review.one`) | Full course simulation (24–30 questions, optional 90 min timer or untimed study mode), formula sheet, exportable summary, and personalized **"Review Plan"** linking directly to weak lectures & problem sets | Weighted blueprint across all 7 chapters with fresh numbers on every full retake |

### Suggested Unit-Group Exams (Foundations & Pre-Calculus 10)
Because exams work best when grouped around connected mathematical ideas (configurable in `content/assessments.js`):
1. **Exam 1 · Measurement, Trig & Radicals** — `Ch 2 Trigonometry` + `Ch 4 Roots and Powers` (right triangles, SOH-CAH-TOA, exact radical values, exponent laws)
2. **Exam 2 · Polynomials & Functions** — `Ch 3 Factors and Products` + `Ch 5 Relations and Functions` (factoring, multiplying polynomials, domain/range, function notation)
3. **Exam 3 · Linear Algebra & Modeling** — `Ch 6 Linear Functions` + `Ch 7 Systems of Equations` + `Ch 8 Arithmetic Sequences & Finance` (slopes, line forms, systems intersections, linear growth & sequences)
4. **Final Exam · Full Course Comprehensive** — Balanced synthesis across `Ch 2` – `Ch 8`

---

## 2. Dynamic question generation (clean math, never ugly fractions)

Naively picking random numbers produces ugly fractions like `19/23`, off-grid graphs, or unfactorable quadratics. Every parametric template in `lib/assess/generators/` works **backwards from clean mathematical structure**:

### Seeded deterministic PRNG (`lib/assess/rng.js`)
- Uses a tiny deterministic PRNG (`mulberry32(seed)`) rather than `Math.random()`.
- Every generated problem set item, quiz, or exam stores `{ templateId, seed }`.
- **Benefits:**
  - Refreshing the browser mid-quiz restores the *exact* same questions and student answers.
  - A missed question can be re-opened later or reproduced via URL hash (e.g., `#exam/linear-modeling?seed=4821`).
  - Clicking **"Try another like this"** simply increments the variant seed to guarantee a brand-new, non-repeating problem.

### Backwards-constructed templates (examples across chapters)
- **Slope from graph / two points (`Ch 6`):** Pick a clean reduced slope `(p, q)` with `|p|, |q| ∈ [1, 6]`, pick lattice point `A` inside safe grid bounds, compute `B = (Ax + q, Ay + p)`. Guaranteed integer endpoints, clean reduced fraction, and legible SVG graph.
- **General form intercepts (`Ch 6`):** Pick clean `x`- and `y`-intercepts `a, b ∈ {−6..6 \ {0}}` (or half-integers), derive `Ax + By + C = 0` with `A > 0` and `gcd(A, B, C) = 1`.
- **Factoring trinomials (`Ch 3`):** Sample factors `(ax + b)(cx + d)` first, then expand into `Ax² + Bx + C` — 100% guaranteed cleanly factorable.
- **Systems of linear equations (`Ch 7`):** Pick the exact integer solution `(x₀, y₀)` first, then pick two distinct slopes `m₁ ≠ m₂` passing through `(x₀, y₀)` — guaranteed crisp lattice intersection.
- **Right-triangle solving (`Ch 2`):** Pick angle `θ ∈ [22°, 68°]` and one clean side length, compute the unknown side via `sin`/`cos`/`tan`, and render directly in the `triangle` visual primitive.

### Hybrid curated + parametric pools
Each topic supports **both**:
1. **Curated signature problems** from the original OneNote pages & July 26 extra-question packet (e.g., Yvonne's cycling trip, multi-step word problems).
2. **Parametric templates** tagged by `skillId` and `difficulty` (`core` | `standard` | `challenge`), so quizzes and problem sets feel rich and never stale.

```js
// Example declarative parametric template (lib/assess/dsl.js)
defineQuestionTemplate({
  id: 'ch6.slope.two-points',
  unit: 'ch6',
  lesson: 'slope',
  skill: 'slope.coordinate-formula',
  difficulty: 'core',
  generate(rng) {
    const run = rng.pick([2, 3, 4, 5, 6]);
    const rise = rng.pick([-7, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 7]);
    const ax = rng.int(-5, 2);
    const ay = rng.int(-4, 3);
    const bx = ax + run;
    const by = ay + rise;
    return {
      prompt: `Find the slope of the line passing through (${ax}, ${ay}) and (${bx}, ${by}).`,
      input: { type: 'fraction', label: 'Slope (m)', placeholder: 'e.g. -3/4', chips: ['−', '/'] },
      grader: { type: 'fraction', numerator: rise, denominator: run, requireSimplified: true },
      hints: [
        `Use m = (y₂ − y₁) / (x₂ − x₁) with (${ax}, ${ay}) as point 1.`,
        `Numerator: ${by} − (${ay}) = ${rise}. Denominator: ${bx} − (${ax}) = ${run}.`,
      ],
      solutionMath: `m = \\frac{${by} - (${ay})}{${bx} - (${ax})} = ${simplifyFractionLatex(rise, run)}`,
      solutionVisual: { type: 'cartesian', a: [ax, ay], b: [bx, by], showRiseRun: true },
    };
  },
});
```

---

## 3. Smart client-side answer checking (`lib/assess/grader.js`)

Traditional static quizzes fail math students by doing brittle string matching (marking `y = -3 + 2x` or `6/10` flat wrong). Margin Math's grader returns **three states** — `correct`, `needs-simplifying` / `wrong-form` (helpful nudge without harsh penalty in practice mode!), and `incorrect`:

| Grader type | Accepts naturally | Smart pedagogical nudges |
| :--- | :--- | :--- |
| **`fraction` / `numeric`** | `11/4`, `2.75`, `m = 11/4`, `−0.2`, `-1/5`, `2 3/4` | Recognizes equivalent unreduced fractions: *"6/10 is equivalent — reduce it to lowest terms!"* |
| **`linear-equation`** | Parses any `LHS = RHS` into canonical `Ax + By + C = 0` via a tiny arithmetic parser — accepts *any* algebraic rearrangement (`y + 3 = -1/5(x + 2)`, `y + 4 = -1/5(x - 3)`, `y = -3 + 2x`) | Separates **correct line** from **requested form**: *"That's the right line! Now rewrite it in general form Ax + By + C = 0 with A > 0."* |
| **`polynomial` / `factored`** | Evaluates student expression vs. target at 5 random test points (Schwartz–Zippel equivalence) + parses factor groups, so `(x + 3)(x − 2)` and `(x − 2)(x + 3)` both pass | Detects equivalent-but-unfactored answers: *"Algebraically equivalent, but factor it completely!"* |
| **`radical`** | Accepts `2√3`, `2*sqrt(3)`, `2sqrt(3)` | Distinguishes unsimplified `√12` from simplified `2√3` |
| **`point-set`** | Accepts `(-2/3, 0), (0, 2)` or `-2/3, 2` in any order | Detects swapped `x`/`y` coordinates (`(0, −2/3)`): *"Check which intercept sits on the x-axis!"* |
| **`graph-plot`** | Student plots points or drags a line directly on an interactive `cartesian` primitive and clicks **Check** | Compares geometric slope & intercept directly; shows target line faintly as overlay if missed |
| **`multiple-choice` / `numeric-rounded`** | Clean conceptual predictions, domain/range intervals, trig values rounded to `0.1` (`±tolerance`) | Flags common mistakes (e.g., degree vs. radian calculator slip or swapped opp/adj) |

### Reusable math input UX
- Lightweight **live KaTeX preview** right underneath the text field as the student types (`y+3=-1/5(x+2)` previews live as $y + 3 = -\frac{1}{5}(x + 2)$) so they never lose marks to a typo or misplaced parenthesis!
- Context-aware **Quick Symbol Chips** (`−`, `/`, `(`, `)`, `²`, `√`, `°`) tailored per question type.

---

## 4. Assessment session UI & flows

### A. Problem Set mode (`#practice/<lesson-id>`)
- Accessible directly from each lecture's **Completion Card** (*"Practice 6.1 Problem Set"*) and from the **Course Hub**.
- Shows a calm **Skill Mastery Strip** (e.g., 4 skills in 6.1: *Read from graph*, *Sketch from slope*, *Coordinate formula*, *Rate of change*), each filling smoothly as the student gets clean answers.
- Each question card includes:
  - Question + optional diagram (`cartesian`, `triangle`, etc.)
  - Input + live KaTeX preview + Quick Symbol Chips
  - **Check answer** · **Need a nudge?** (2 progressive hints) · **Show worked solution** (with visual confirmation!) · **Try another like this** (fresh dynamic variant!)

### B. Quiz & Exam mode (`#quiz/<unit-id>`, `#exam/<exam-id>`, `#final`)
- **Pre-start briefing card:** Shows blueprint (units covered, question count, suggested time), choice of **Timed** vs. **Untimed** mode, and past best score (if any).
- **Focused exam workspace:**
  - Top bar shows compact progress (`Question 4 of 10`), optional gentle timer (can be hidden to reduce anxiety!), **Formula Sheet** toggle button (slides out an authentic Pre-Calculus 10 reference sheet), and **Question Navigator** pills (`1..N`, showing Answered / Flagged / Unanswered).
  - Clean single-question focus (or scrollable exam sheet toggle) with **Flag for review** bookmark.
  - **Auto-saves every keystroke** to `localStorage` so an accidental tab close never loses an exam in progress.
- **Post-submission Diagnostic Report:**
  - Overall score + time taken (calm tone — no harsh buzzers or red flashes).
  - **Breakdown by Unit & Skill** (e.g., `6.1 Slope: 3/3`, `6.4 Slope-Intercept: 2/2`, `6.6 General Form: 1/3`).
  - Expandable review of every question comparing *Your answer* vs. *Worked solution + visual diagram*.
  - One-click **"Practice missed skills"** button (launches a dynamic drill targeting only missed `skillId`s!) and **"Retake with fresh numbers"** button (new seed!).

---

## 5. Progress tracking & offline persistence (`lib/assess/progress.js`)

All progress stays 100% private in the student's browser (`localStorage`, key `margin-math.progress.v1`) with resilient JSON parsing and **Export / Import Backup** buttons (zero account or server needed):

```json
{
  "version": 1,
  "lecturesCompleted": ["slope", "slope-intercept"],
  "skills": {
    "ch6.slope.from-graph": { "correct": 4, "attempts": 5, "streak": 3, "lastSeen": "2026-12-05" },
    "ch6.general.intercepts": { "correct": 1, "attempts": 3, "streak": 0, "lastSeen": "2026-12-05" }
  },
  "attempts": [
    {
      "id": "quiz-ch6-1796530000",
      "kind": "quiz",
      "targetId": "ch6",
      "seed": 48219,
      "finishedAt": "2026-12-05T21:15:00",
      "score": 8,
      "total": 10,
      "durationSec": 420,
      "bySkill": { "ch6.slope.from-graph": [2, 2], "ch6.general.intercepts": [1, 2] }
    }
  ],
  "inProgress": null
}
```

### Progress Dashboard (`#progress` / Course Hub)
- **Unit Overview Cards (`Ch 2` – `Ch 8`):** Each unit shows Lecture completion (`4/4`), Problem Set mastery (`85%`), and Best Unit Quiz score (`9/10`).
- **Grouped Exams & Final Exam Shelf:** Clean cards showing readiness indicator (e.g., *"3 of 3 units studied — ready for Exam 3!"*), best score, and `Start fresh attempt`.
- **Smart "Weak-Spot Review" button:** Automatically surfaces the 3 lowest-mastery skills across studied units and generates a 6-question targeted refresher set.

---

## 6. Recommended implementation order (when ready)

1. **Milestone 1 — Shared Grader & Live Preview (`lib/assess/grader.js`):** Build the canonical linear-equation, fraction, point-set, and numeric graders with live KaTeX preview and three-state feedback (`correct` / `wrong-form` / `incorrect`).
2. **Milestone 2 — Chapter 6 Topic Problem Sets & Unit 6 Quiz:** Author 12–15 parametric templates + curated July 26 extra-packet questions for `6.1`, `6.4`, `6.5`, and `6.6`, plus **Unit 6 Quiz** and `progress.js` persistence.
3. **Milestone 3 — Exam Runner & Formula Sheet:** Add the flagged question navigator, optional timer, Pre-Calc 10 Formula Sheet drawer, diagnostic breakdown, and Export/Import progress backup.
4. **Milestone 4 — Expand Across Chapters 2–8:** Add each unit's problem sets & quiz alongside its lectures, then unlock **Grouped Unit Exams (1–3)** and the **Cumulative Final Exam** as their constituent units come online.
