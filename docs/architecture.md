# Margin Math — Technical Architecture

This document explains how the Margin Math whiteboard engine works under the hood: how spoken audio drives deterministic visual choreography, why animations stay fluid at 60/120fps, how the HeyClicky cursor and inline math captions stay synchronized, and how pacing & laptop/tablet ergonomics are engineered. The engine is organized as a modular zero-build library under `lib/` (`lib/core/`, `lib/engine/`, `lib/primitives/`, `lib/author/`, `lib/assess/`) with single-file declarative lessons under `content/`.

---

## 1. Guiding design principles

1. **Static & offline-first:** Plain HTML, CSS, and vanilla JS with vendored KaTeX and static MP3s. Zero runtime framework, build step, or backend server is required; opening `index.html` directly works offline.
2. **Deterministic time-to-board mapping:** Any `(clipIndex, ms)` pair produces the exact same whiteboard state whether arriving via forward playback, rewinding `-10s`, dragging the timeline scrubber, or clicking a sentence in the transcript.
3. **Calm classroom pacing over speed:** Visual transitions never race past a finished calculation. Mid-clip digestion breaths, beat-to-beat holds, staged `You Try` pause points, and dead-zone camera framing give students room to think.
4. **Semantic math color binding:** Colors carry consistent mathematical meaning everywhere on the board:
   - **Coral red (`#d1435b`):** Rise, vertical change (`Δy`), numerator, `x`-intercept in general form.
   - **Cobalt blue (`#2356d4`):** Run, horizontal change (`Δx`), denominator, `y`-intercept.
   - **Deep indigo (`#1e3366`):** Plotted lines/segments and primary display math.
   - **Forest emerald (`#147a56`):** Simplified results, verified practice answers, completed mission goals.
   - **Warm amber (`#b45309`):** `You Try` cards, `Pause & Think` checkpoints, and margin notes.

---

## 2. Playback clock & audio architecture (`app.js`)

### Dual-mode clock with 60/120fps interpolation
Chromium updates `HTMLAudioElement.currentTime` at roughly 25–40 Hz, which makes SVG line-drawing animations visibly steppy if driven directly from `audio.currentTime`.

`app.js` solves this with an interpolated clock (`state.smoothMs`):
- **Voice mode (`state.mode === 'listen'`):** Each `requestAnimationFrame` advances `state.smoothMs` by `dt * state.playbackRate` and softly blends toward `audio.currentTime * 1000` (`drift * 0.25`), snapping directly only if drift exceeds `150ms` (e.g., after a seek).
- **Silent guided mode (`state.mode === 'silent'`):** Advances `state.smoothMs` on the exact same `rAF` timer with audio paused and captions automatically enabled, giving identical animations without sound.

### Reliable audio lifecycle
- **Synchronous user-gesture `play()`:** `beginPlayingCurrentClip()` sets `audio.src` and invokes `audio.play()` synchronously inside the user's click/keydown turn rather than awaiting `loadedmetadata` first, preventing browser autoplay blocks. Deferred seeks (`state.pendingSeekSec`) apply on `loadedmetadata` or immediately after `play()` resolves.
- **Preloading across beats:** During beat-to-beat digestion holds, `transitionToClip()` preloads the next clip's MP3 so playback begins immediately once the heading settles.
- **Scrubbing without play spam:** Dragging the segmented timeline enters `previewScrub()` (updating the whiteboard smoothly while paused) and commits a single `seekTo()` on `pointerup`.

---

## 3. Choreography & pacing pipeline (`app.js`, `board-content.js`)

Each lesson consists of 5 spoken beats (`lectureScripts[id]`), paired with millisecond word offsets (`narration[id]`) and declarative board cues (`boardScenes[id]`).

### Phrase-to-millisecond resolution
- `phraseStartMs(clip, phrase)` finds the character index of `phrase` in the beat's spoken text and resolves the start timestamp of its first word in `narration.js`.
- `phraseEndMs(clip, phrase)` trims trailing punctuation (`[.,!?;:\s]+$`) before resolving the final word's timestamp + `580ms`. Trimming punctuation is critical because TTS word-boundary `CharacterCount` / `Text` tokens exclude sentence periods — without trimming, a phrase ending in `.` would match the *first word of the next sentence*.

### Four layers of calm pacing
1. **Mid-clip digestion breaths (`scene().breaths`):** At natural boundaries inside a clip (e.g., right after `"simplifies to three fifths."` in 6.1 Example 1), `checkMidClipBreath()` enters `phase = 'breathing'`, pauses audio for `~1.1–1.85s` (scaled by `playbackRate`), pulses the cursor dot softly, and holds the board completely still before resuming into the next sub-example.
2. **Staged `You Try` pause points:** Every `youTry` card pauses playback when its beat finishes (`phase = 'you-try'`), displaying `"Paused for you"` and a contextual `Continue` button (`Continue lecture`, `Continue to Pause & Think`, or `Finish lecture`). Cards marked `afterClip: true` remain hidden during the worked example and a `1.35s` digestion hold before gliding in, preventing viewport avalanches when a `You Try` and a `Pause & Think` checkpoint follow the same beat (e.g., 6.1 Example 2(b)).
3. **End-of-beat checkpoints (`Pause & Think`, `You Try · Practice`):** If no `You Try` precedes a checkpoint, `finishClip()` holds calmly for `1.35s` before revealing the checkpoint.
4. **Two-stage beat transitions (`transitionToClip`):** When moving from beat `k` to `k + 1` with no pause point, the engine holds on the finished beat for `1.45s` (`digest`), then reveals the next heading and glides to it over `0.9s` (`introduce`) before starting voice playback.

---

## 4. HeyClicky cursor & inline math captions (`app.js`, `math-text.js`)

### Cursor physics & zero-lag nib lock
- `#teacher-cursor` renders a color-coded vector pointer, a click-ripple ring (`#cursor-ripple`) triggered on new focus landmarks, and the attached frosted speech bubble (`#cursor-bubble`).
- When a diagram is actively drawing a rise or run (`tip.locked === true`), the cursor converges rapidly (`omega = 24`) and locks within `5px` directly onto the exact SVG ink nib screen coordinates via `svg.getScreenCTM()`.
- Between landmarks (headings, equations, Bob cards), the cursor glides via a critically-damped spring (`omega = 7.8`).
- `#cursor-bubble` automatically flips horizontally (`flip-x`) near the right edge or an open transcript drawer, and vertically (`flip-y`) near the floating player bar.

### Inline math notation without line-height jitter (`math-text.js`)
Spoken narration uses natural TTS phrasing (`"negative six, negative three"`, `"y minus y one equals m times the quantity x minus x one"`), while `buildDisplayTokens()` greedily collapses spoken math spans into compact inline HTML (`(−6, −3)`, `y − y₁ = m(x − x₁)`) bound to the start timestamp of the first spoken word in that span.

Typography invariants in `styles.css`:
- Uses inherited sans-serif font weight (`400`) on `.m-expr`, with `KaTeX_Math` italic applied *only* to variable letters (`<i>`).
- Uses flat diagonal fractions (`3/5`, `−1/5`, `½`) — never stacked fractions inside captions or transcript lines.
- Sets `line-height: 0; position: relative; vertical-align: baseline;` on `sub`/`sup` so subscripts (`y₁`, `x₂`) never alter vertical line spacing.
- Active cursor words highlight via color + colored underline (without shifting `font-weight`), eliminating horizontal width jitter as words speak.

---

## 5. Persistent-layer SVG graph engine (`graph.js`)

Instead of diffing or re-parsing SVG innerHTML on animation frames, `setupDiagram()` builds a fixed layer stack once per figure:
`grid → triangle → line → rise → run → lookups → points → ink → handle`.

Key behaviors:
- **Progressive reveal without spoilers:** When `revealBOnRun: true`, Point B blooms with a spring pop + ripple only once `runProgress >= 0.92`.
- **Corner-safe cursor handoff (`getActiveTipClientPoint`):** After vertical rise completes (`tl.stage >= 3 && riseProgress >= 0.92`), the resting anchor stays pinned at the rise corner `[a[0], b[1]]` rather than reverting to Point A, ensuring seamless pivoting into the horizontal run.
- **Unit counting & color linking:** Draws individual unit ticks along rise/run paths with live counting pills (`+1 → +6`). Hovering coral or cobalt terms in a side-by-side `.pair-workings` card highlights the matching rise/run stroke on the adjacent graph.
- **Interactive exploration & replay:** Every completed graph exposes `Replay` (re-animating rise → run → line on demand) and `Try moving` / `Ride trail` (pointer-captured magnetic grid dragging, directional nudge buttons, or `b`/`C`/time sliders with live KaTeX readouts).

---

## 6. Camera framing & laptop/tablet ergonomics (`app.js`, `styles.css`)

- **Dead-zone camera (`focusElementInView`):** Switching focus between a graph and its side-by-side equation targets the shared `.board-pair` wrapper so the page stays rock-steady. Automatic scrolling only fires when an active element exits the comfortable viewport band (`topSafe..bottomSafe`), with a `950ms` cooldown and gentle minimum-travel `easeInOut` gliding.
- **Manual review & glide-back:** Any wheel, touch, or scroll-key input suspends auto-follow immediately and reveals the floating `#follow-pill` (`Back to board · <beat>`). Clicking it or pressing `R` glides smoothly back.
- **Auto-hiding topbar & compact player:** On 14-inch laptops, tablets, and during active playback (`window.innerHeight <= 960 || window.innerWidth <= 1560`), once scrolled past the hero (`scrollY > 44`), `.topbar` slides cleanly off-screen (`body.topbar-hidden`) and peeks back on top-edge hover (`clientY <= 52`), manual upward scroll, focus, or opening Lectures / Transcript / Shortcuts. The bottom player is a compact single-line pill (`~62px` tall) with soft resting opacity (`0.86`) during active playback.
