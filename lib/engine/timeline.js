'use strict';

// Generic block-stream whiteboard lecture engine.
// Supports arbitrary beat counts, registered visual primitives, mid-clip digestion breaths,
// staged You Try / PauseLab / Practice checkpoints at any position, HeyClicky cursor captions,
// full-lecture scrubbable timeline, and click-to-seek live transcript.
(function (MM) {
  MM.createLecturePlayer = ({ audioEl, camera, cursor, onComplete, onNavigate }) => {
    const state = {
      lesson: null,
      narrationClips: [],
      mode: 'ready',        // 'ready' | 'listen' | 'silent' | 'read'
      phase: 'idle',        // 'idle' | 'playing' | 'breathing' | 'paused' | 'transitioning' | 'you-try' | 'checkpoint' | 'ended'
      transitionStage: 'digest',
      clip: 0,
      following: true,
      frame: 0,
      transitionTimer: null,
      breathTimer: null,
      breathDone: new Set(),
      completedYouTrys: new Set(),
      completedCheckpoints: new Set(),
      activeYouTry: null,
      activeCheckpoint: null,
      // Built DOM & controllers
      beats: [],
      visuals: [],
      postBeatCheckpoints: new Map(), // clipIdx -> [cpObj, ...]
      clipDurations: [],
      totalDuration: 0,
      transcriptItems: [],
      captionChunks: [],
      activeDiagramEl: null,
      cursorTarget: null,
    };

    const isPlaying = () => (state.mode === 'listen' || state.mode === 'silent') && (state.phase === 'playing' || state.phase === 'breathing');
    const isGuided = () => state.mode === 'listen' || state.mode === 'silent';

    const clock = MM.createClock(audioEl, {
      onEnded: () => finishClip(),
      onError: (msg) => showAudioError(msg),
    });

    function clipDurationMs(clipIdx) {
      const words = state.narrationClips[clipIdx]?.words;
      if (!words?.length) return 15000;
      return words[words.length - 1][0] + 1350;
    }

    function getGlobalMs() {
      let sum = 0;
      for (let i = 0; i < state.clip; i++) sum += state.clipDurations[i] ?? 0;
      return sum + Math.min(clock.getMs(), state.clipDurations[state.clip] ?? 0);
    }

    function phraseStartMs(clipIdx, phrase) {
      const text = state.lesson.beats[clipIdx]?.spoken ?? '';
      const pos = text.indexOf(phrase);
      const words = state.narrationClips[clipIdx]?.words;
      if (pos < 0 || !words?.length) return clipDurationMs(clipIdx) - 500;
      const found = words.find(([, end]) => end > pos);
      return found ? found[0] : 0;
    }

    function phraseEndMs(clipIdx, phrase) {
      const text = state.lesson.beats[clipIdx]?.spoken ?? '';
      const pos = text.indexOf(phrase);
      const words = state.narrationClips[clipIdx]?.words;
      if (pos < 0 || !words?.length) return clipDurationMs(clipIdx) - 300;
      // Strip trailing punctuation so word-boundary matching stays on the final spoken word!
      const clean = phrase.replace(/[.,!?;:\s]+$/, '');
      const targetOffset = pos + clean.length;
      const found = words.find(([, end]) => end >= targetOffset);
      return found ? found[0] + 580 : clipDurationMs(clipIdx) - 300;
    }

    function noteCueMs(clipIdx, note) {
      return note.at === 'end'
        ? phraseEndMs(clipIdx, note.phrase)
        : phraseStartMs(clipIdx, note.phrase);
    }

    function clearBreath() {
      if (state.breathTimer) { clearTimeout(state.breathTimer); state.breathTimer = null; }
    }

    function clearTransition() {
      clearBreath();
      if (state.transitionTimer) { clearTimeout(state.transitionTimer); state.transitionTimer = null; }
    }

    function showAudioError(msg) {
      pause();
      const err = MM.byId('audio-error');
      err.textContent = msg;
      err.hidden = false;
    }

    // ── Build Cover Roadmap, Timeline & Transcript ───────────────────────────

    function buildTimelineBar() {
      const track = MM.byId('timeline-track');
      track.replaceChildren();
      state.clipDurations = state.lesson.beats.map((_, i) => clipDurationMs(i));
      state.totalDuration = state.clipDurations.reduce((a, b) => a + b, 0);

      let accum = 0;
      state.lesson.beats.forEach((beat, idx) => {
        const dur = state.clipDurations[idx];
        const seg = document.createElement('div');
        seg.className = 'tl-segment';
        seg.style.flexGrow = String(dur);
        seg.dataset.clip = String(idx);
        seg.dataset.start = String(accum);
        seg.dataset.dur = String(dur);
        seg.title = `${idx + 1}. ${beat.heading}`;
        seg.innerHTML = '<div class="tl-fill"></div>';
        track.append(seg);
        accum += dur;

        const cps = state.postBeatCheckpoints.get(idx);
        if (cps?.length) {
          const marker = document.createElement('span');
          marker.className = 'tl-checkpoint-dot';
          marker.title = cps.map((c) => c.title).join(' · ');
          track.append(marker);
        }
      });
    }

    function buildCoverRoadmap() {
      const list = MM.byId('cover-roadmap');
      list.replaceChildren();
      let beatNum = 0;
      for (const blk of state.lesson.blocks) {
        const li = document.createElement('li');
        if (blk.type === 'beat') {
          const idx = beatNum++;
          li.className = 'roadmap-item is-beat';
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'roadmap-link';
          btn.innerHTML = `<span class="rm-dot"></span><span class="rm-label">${blk.roadmapLabel ?? blk.heading}</span><span class="rm-time">${MM.formatClock(state.clipDurations[idx])}</span>`;
          btn.addEventListener('click', () => startClassFrom(idx, 0, 'listen'));
          li.append(btn);
        } else {
          li.className = 'roadmap-item is-pause';
          li.innerHTML = `<span class="rm-diamond" aria-hidden="true">◆</span><span class="rm-label">${blk.roadmapLabel ?? blk.heading}</span>`;
        }
        list.append(li);
      }
    }

    function buildTranscriptAndCaptions() {
      const content = MM.byId('transcript-content');
      content.replaceChildren();
      state.transcriptItems = [];

      const extraRules = state.lesson.captionOverrides ?? [];
      state.captionChunks = state.lesson.beats.map((beat, clipIdx) => {
        const text = beat.spoken;
        const sec = document.createElement('section');
        sec.className = 'tr-section';
        const h3 = document.createElement('h3');
        const headBtn = document.createElement('button');
        headBtn.type = 'button';
        headBtn.className = 'tr-heading-btn';
        headBtn.textContent = beat.heading;
        headBtn.addEventListener('click', () => seekTo(clipIdx, 0, true));
        h3.append(headBtn);
        sec.append(h3);

        const pWrap = document.createElement('div');
        pWrap.className = 'tr-sentences';

        const markers = state.narrationClips[clipIdx].words;
        const displayTokens = MM.mathText.buildDisplayTokens(text, markers, extraRules);
        const sentences = text.match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/g) ?? [text];
        let cursorIdx = 0;
        for (const raw of sentences) {
          const trimmed = raw.trim();
          if (!trimmed) continue;
          const startIdx = text.indexOf(trimmed, cursorIdx);
          const endIdx = startIdx + trimmed.length;
          cursorIdx = endIdx;
          const startMs = markers.find(([, off]) => off > startIdx)?.[0] ?? 0;

          const sBtn = document.createElement('button');
          sBtn.type = 'button';
          sBtn.className = 'tr-sentence';
          sBtn.innerHTML = MM.mathText.renderMathSentenceHtml(text, startIdx, endIdx, displayTokens);
          sBtn.title = 'Jump to this moment in the lecture';
          sBtn.addEventListener('click', () => seekTo(clipIdx, startMs, true));
          pWrap.append(sBtn);
          state.transcriptItems.push({ el: sBtn, clipIdx, startMs });
        }
        sec.append(pWrap);
        content.append(sec);

        const chunks = [];
        let bucket = [];
        let charLen = 0;
        for (let i = 0; i < displayTokens.length; i++) {
          const tok = displayTokens[i];
          bucket.push(tok);
          charLen += tok.plain.length + 1;
          const endsClause = /[.,!?;:]$/.test(tok.plain);
          const isLast = i === displayTokens.length - 1;
          if (isLast || (endsClause && bucket.length >= 2) || charLen >= 34 || bucket.length >= 6) {
            chunks.push({
              startTime: bucket[0].time,
              words: bucket,
              html: bucket.map((x) => x.html).join(' '),
              plain: bucket.map((x) => x.plain).join(' '),
            });
            bucket = [];
            charLen = 0;
          }
        }
        return chunks;
      });
    }

    // ── Build Whiteboard DOM from Declarative Blocks ─────────────────────────

    function buildBeatSection(beatSpec, clipIdx, nextBlockKind) {
      const section = document.createElement('section');
      section.className = `beat beat-${clipIdx}`;
      section.hidden = true;
      section.innerHTML = `
        <header class="beat-header">
          <span class="beat-num">${String(clipIdx + 1).padStart(2, '0')}</span>
          <h2 class="beat-title">${beatSpec.heading}</h2>
          <button type="button" class="beat-jump-btn" title="Play from this section" aria-label="Play from ${MM.escapeHtml(beatSpec.heading)}">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.5l8 4.5-8 4.5z"/></svg>
          </button>
        </header>
        <div class="beat-body"></div>
      `;
      section.querySelector('.beat-jump-btn').addEventListener('click', () => {
        if (!isGuided()) startClassFrom(clipIdx, 0, 'listen');
        else seekTo(clipIdx, 0, true);
      });

      const body = section.querySelector('.beat-body');
      const pairWorkingsMap = new Map();
      const beatVisuals = [];

      // Mount Cartesian / paired visuals
      for (const vSpec of beatSpec.visuals ?? []) {
        const fig = document.createElement('figure');
        fig.className = 'diagram';
        fig.hidden = true;

        let pairBox = null;
        let pairWorkings = null;
        if (vSpec.layout === 'pair') {
          pairBox = document.createElement('div');
          pairBox.className = 'board-pair';
          pairBox.hidden = true;
          pairWorkings = document.createElement('div');
          pairWorkings.className = 'pair-workings';
          pairBox.append(fig, pairWorkings);
          body.append(pairBox);
          pairWorkingsMap.set(vSpec.id, { pairBox, pairWorkings, fig });
        } else {
          body.append(fig);
        }

        const controller = MM.createVisual(vSpec.type ?? 'cartesian', fig, vSpec, {
          onExplore: () => {
            pause();
            for (const f of state.visuals) {
              if (f.element !== fig) f.controller.stopReplay?.();
            }
          },
        });

        const cues = (vSpec.cues ?? []).map(([phrase, stage]) => ({
          stage,
          time: phraseStartMs(clipIdx, phrase),
          phrase,
        }));

        if (pairWorkings) {
          pairWorkings.addEventListener('pointerover', (e) => {
            const span = e.target.closest('[style*="color"]');
            if (!span) return;
            const color = span.style.color;
            if (color.includes('209') || color.includes('d1435b')) controller.setHighlight('rise');
            else if (color.includes('35, 86') || color.includes('2356d4')) controller.setHighlight('run');
          });
          pairWorkings.addEventListener('pointerout', () => controller.setHighlight(null));
        }

        beatVisuals.push({ clip: clipIdx, spec: vSpec, element: fig, pairBox, controller, cues });
      }

      const items = [];
      let lastEquationRow = null;
      let lastEquationAttach = null;

      for (const note of beatSpec.notes ?? []) {
        const time = noteCueMs(clipIdx, note);

        if (note.widget) {
          const host = document.createElement('div');
          host.hidden = true;
          const ctrl = MM.createVisual(note.widget, host, note);
          body.prepend(host);
          const cardCues = (note.cues ?? []).map((c) => ({
            card: c.card,
            time: phraseStartMs(clipIdx, c.phrase),
          }));
          items.push({ kind: 'widget', element: host, controller: ctrl, cardCues, time });
          continue;
        }

        if (note.youTry) {
          const nextLabel = nextBlockKind === 'pause-lab'
            ? 'Continue to Pause & Think'
            : nextBlockKind === 'practice'
              ? 'Continue to Practice'
              : nextBlockKind === 'end'
                ? 'Finish lecture'
                : 'Continue lecture';
          const card = MM.createYouTryCard(note.youTry, { nextLabel, onContinue: continueFromYouTry });
          const target = note.attachTo && pairWorkingsMap.has(note.attachTo)
            ? pairWorkingsMap.get(note.attachTo).pairWorkings
            : body;
          target.append(card);
          items.push({ kind: 'youTry', element: card, time, afterClip: Boolean(note.afterClip), attachTo: note.attachTo ?? null });
          continue;
        }

        if (note.inlineAppend && lastEquationRow && lastEquationAttach === (note.attachTo ?? null)) {
          const span = document.createElement('span');
          span.className = `math-append${note.highlight ? ' is-result' : ''}`;
          span.hidden = true;
          katex.render(note.math, span, { displayMode: false });
          lastEquationRow.append(span);
          items.push({ kind: 'append', element: span, context: lastEquationRow.closest('.working'), time, highlight: note.highlight });
          continue;
        }

        const card = document.createElement('div');
        card.className = `working${note.highlight ? ' is-highlight' : ''}`;
        card.hidden = true;
        if (note.label) {
          const p = document.createElement('p');
          p.className = 'work-label';
          p.textContent = note.label;
          card.append(p);
        }
        const mathRow = document.createElement('div');
        mathRow.className = 'board-math-row';
        const mathEl = document.createElement('div');
        mathEl.className = 'board-math';
        katex.render(note.math, mathEl, { displayMode: true });
        mathRow.append(mathEl);
        card.append(mathRow);

        if (note.marginNote) {
          const tip = document.createElement('aside');
          tip.className = 'margin-note';
          tip.textContent = note.marginNote;
          card.append(tip);
        }

        const target = note.attachTo && pairWorkingsMap.has(note.attachTo)
          ? pairWorkingsMap.get(note.attachTo).pairWorkings
          : body;
        target.append(card);
        lastEquationRow = mathRow;
        lastEquationAttach = note.attachTo ?? null;
        items.push({ kind: 'note', element: card, mathEl, time, attachTo: note.attachTo ?? null, highlight: note.highlight });
      }

      return { clipIdx, spec: beatSpec, section, items, visuals: beatVisuals };
    }

    function buildCheckpointSection(blk, idKey) {
      const isPractice = blk.type === 'practice';
      const sec = document.createElement('section');
      sec.className = `checkpoint ${isPractice ? 'practice-checkpoint' : 'explore-checkpoint'}`;
      sec.hidden = true;
      const eyebrow = isPractice ? 'You Try · Practice' : 'Pause & think';
      sec.innerHTML = `
        <div class="checkpoint-top">
          <span class="cp-badge">◆ ${eyebrow}</span>
          <span class="checkpoint-state"></span>
        </div>
        <h2>${blk.heading}</h2>
        <p class="checkpoint-prompt">${blk.prompt}</p>
        <div class="checkpoint-body"></div>
        <div class="checkpoint-foot">
          <button type="button" class="primary continue-button">
            <span>Continue lecture</span>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
          </button>
        </div>
      `;

      const bodyEl = sec.querySelector('.checkpoint-body');
      if (isPractice) {
        bodyEl.append(MM.createPracticeWidget(blk.practice, {
          onAttempt: ({ correct, skill }) => MM.progress.recordSkillResult(skill, correct),
          onSolved: () => { if (state.mode === 'read') onComplete?.(state.lesson.id); },
        }));
      } else {
        bodyEl.append(MM.createPauseLabWidget(blk.lab ?? blk.spec, () => { if (isPlaying()) pause(); }));
      }

      sec.querySelector('.continue-button').addEventListener('click', continueFromCheckpoint);
      return { idKey, type: blk.type, title: blk.heading, element: sec };
    }

    function buildWhiteboard() {
      const content = MM.byId('lecture-content');
      content.replaceChildren();
      state.beats = [];
      state.visuals = [];
      state.postBeatCheckpoints = new Map();

      let beatIdx = -1;
      const blocks = state.lesson.blocks;

      for (let i = 0; i < blocks.length; i++) {
        const blk = blocks[i];
        if (blk.type === 'beat') {
          beatIdx++;
          const nextBlk = blocks[i + 1];
          const nextKind = !nextBlk ? 'end' : nextBlk.type;
          const beatObj = buildBeatSection(blk, beatIdx, nextKind);
          state.beats.push(beatObj);
          state.visuals.push(...beatObj.visuals);
          content.append(beatObj.section);
        } else {
          const cpId = `${beatIdx}:${i}`;
          const cpObj = buildCheckpointSection(blk, cpId);
          if (!state.postBeatCheckpoints.has(beatIdx)) state.postBeatCheckpoints.set(beatIdx, []);
          state.postBeatCheckpoints.get(beatIdx).push(cpObj);
          content.append(cpObj.element);
        }
      }
    }

    // ── Deterministic State Sync ─────────────────────────────────────────────

    function computeVisualTimeline(vObj, nowMs, isCompletedBeat) {
      const g = vObj.spec;
      if (isCompletedBeat) {
        return {
          visible: true, stage: 6, riseProgress: 1, runProgress: 1, lineProgress: 1,
          activeMotion: null, lookup5: g.lookups ? 1 : 0, lookup6: g.lookups ? 1 : 0, activeCue: null,
        };
      }
      const cues = vObj.cues;
      let stage = 0;
      let activeCue = null;
      for (const cue of cues) {
        if (cue.time <= nowMs) { stage = Math.max(stage, cue.stage); activeCue = cue; }
      }
      if (stage === 0) {
        return { visible: false, stage: 0, riseProgress: 0, runProgress: 0, lineProgress: 0, activeMotion: null, lookup5: 0, lookup6: 0, activeCue: null };
      }

      const introIdx = cues.findIndex((c) => c.stage === 0.5 || c.stage === 1);
      const riseIdx = cues.findIndex((c) => c.stage === 3);
      const runIdx = cues.findIndex((c) => c.stage === 4);
      const lineIdx = g.kind === 'general' ? cues.findIndex((c) => c.stage === 3) : -1;

      const spanFor = (idx, fallback = 2050) => {
        if (idx < 0) return fallback;
        const next = cues[idx + 1]?.time ?? clipDurationMs(vObj.clip);
        return Math.max(1050, Math.min(2500, (next - cues[idx].time) - 120));
      };

      let riseProgress = 0;
      let runProgress = 0;
      let lineProgress = 0;
      let activeMotion = null;

      if (g.kind === 'general') {
        if (lineIdx >= 0 && nowMs >= cues[lineIdx].time) {
          lineProgress = MM.easeInOutCubic((nowMs - cues[lineIdx].time) / 1150);
        }
      } else {
        if (!g.draw && introIdx >= 0 && nowMs >= cues[introIdx].time) {
          lineProgress = MM.easeInOutCubic((nowMs - cues[introIdx].time) / 950);
        }
        if (riseIdx >= 0 && nowMs >= cues[riseIdx].time) {
          riseProgress = MM.easeInOutCubic((nowMs - cues[riseIdx].time) / spanFor(riseIdx, 1750));
        }
        if (runIdx >= 0 && nowMs >= cues[runIdx].time) {
          const len = spanFor(runIdx, 1900);
          runProgress = MM.easeInOutCubic((nowMs - cues[runIdx].time) / len);
          if (g.draw) {
            lineProgress = MM.easeInOutCubic((nowMs - (cues[runIdx].time + len * 0.78)) / 850);
          }
        }
        if (runProgress > 0 && runProgress < 1) activeMotion = 'run';
        else if (riseProgress > 0 && riseProgress < 1) activeMotion = 'rise';
      }

      let lookup5 = 0;
      let lookup6 = 0;
      if (g.lookups) {
        const c5 = cues.find((c) => c.stage === 5);
        const c6 = cues.find((c) => c.stage === 6);
        if (c5 && nowMs >= c5.time) lookup5 = MM.easeInOutCubic((nowMs - c5.time) / 1450);
        if (c6 && nowMs >= c6.time) lookup6 = MM.easeInOutCubic((nowMs - c6.time) / 1450);
      }

      return { visible: true, stage, riseProgress, runProgress, lineProgress, activeMotion, lookup5, lookup6, activeCue };
    }

    function setRevealed(el, show) {
      if (show && el.hidden) {
        el.hidden = false;
        el.classList.remove('just-written');
        void el.offsetWidth;
        el.classList.add('just-written');
      } else if (!show && !el.hidden) {
        el.hidden = true;
        el.classList.remove('just-written');
      }
    }

    function syncBoardTo(clipIdx, nowMs, { completeAll = false } = {}) {
      let latestFocus = null;
      let latestFocusTime = -1;
      let activeTracing = false;

      for (const beat of state.beats) {
        const isPast = completeAll || beat.clipIdx < clipIdx;
        const isCurrent = !completeAll && beat.clipIdx === clipIdx;
        const isFuture = !completeAll && beat.clipIdx > clipIdx;

        if (isFuture) { beat.section.hidden = true; continue; }
        if (beat.section.hidden) {
          beat.section.hidden = false;
          beat.section.classList.add('beat-enter');
        }

        for (const vObj of beat.visuals) {
          const fState = computeVisualTimeline(vObj, isPast ? Infinity : nowMs, isPast);
          if (vObj.pairBox) vObj.pairBox.hidden = !fState.visible;
          setRevealed(vObj.element, fState.visible);
          if (fState.visible) {
            vObj.controller.setTimelineState(fState);
            if (isCurrent && fState.activeCue) {
              if (fState.activeMotion || fState.activeCue.time >= latestFocusTime) {
                latestFocusTime = fState.activeCue.time;
                latestFocus = {
                  kind: 'visual',
                  element: vObj.element,
                  controller: vObj.controller,
                  activeCue: fState.activeCue,
                  context: vObj.pairBox ?? vObj.element,
                  rippleKey: `vis:${vObj.spec.id}:${fState.stage}`,
                };
                if (fState.activeMotion) activeTracing = true;
              }
            }
          }
        }

        for (const item of beat.items) {
          const shouldShow = isPast || nowMs >= item.time;
          if (item.kind === 'widget') {
            setRevealed(item.element, shouldShow);
            if (shouldShow) {
              const unlocked = new Set();
              let activeCard = null;
              for (const cc of item.cardCues) {
                if (isPast || nowMs >= cc.time) {
                  unlocked.add(cc.card);
                  if (isCurrent) activeCard = cc.card;
                }
              }
              item.controller.setTimelineState({ unlocked, activeCard: isCurrent ? activeCard : null });
              if (isCurrent && activeCard && !activeTracing) {
                const cCue = item.cardCues.find((c) => c.card === activeCard);
                if (cCue && cCue.time >= latestFocusTime) {
                  latestFocusTime = cCue.time;
                  latestFocus = {
                    kind: 'visual',
                    controller: item.controller,
                    context: item.element,
                    rippleKey: `widget:${activeCard}`,
                  };
                }
              }
            }
          } else {
            const isYt = item.kind === 'youTry';
            const showItem = isYt && item.afterClip
              ? (isPast || (isCurrent && (state.phase === 'you-try' || state.phase === 'checkpoint' || state.phase === 'ended' || state.completedYouTrys.has(beat.clipIdx))))
              : shouldShow;
            setRevealed(item.element, showItem);
            if (isYt) {
              const isActivePause = isCurrent && state.phase === 'you-try' && state.activeYouTry === item.element;
              const isDoneYt = !completeAll && (isPast || state.completedYouTrys.has(beat.clipIdx));
              const stateEl = item.element.querySelector('.yt-state');
              const contBtn = item.element.querySelector('.yt-continue-btn');
              item.element.classList.toggle('is-paused-here', isActivePause);
              if (completeAll) { stateEl.hidden = true; contBtn.hidden = true; }
              else if (isActivePause) { stateEl.hidden = false; stateEl.textContent = 'Paused for you'; contBtn.hidden = false; }
              else if (isDoneYt) { stateEl.hidden = false; stateEl.textContent = 'Completed'; contBtn.hidden = true; }
              else { stateEl.hidden = true; contBtn.hidden = true; }
            }
            if (showItem && item.attachTo) {
              const paired = beat.visuals.find((v) => v.spec.id === item.attachTo);
              if (paired?.pairBox) paired.pairBox.hidden = false;
            }
            if (isCurrent && showItem && !item.afterClip && item.time >= latestFocusTime && !activeTracing) {
              latestFocusTime = item.time;
              const paired = item.attachTo ? beat.visuals.find((v) => v.spec.id === item.attachTo) : null;
              latestFocus = {
                kind: item.kind,
                element: item.mathEl ?? item.element,
                context: paired?.pairBox ?? item.context ?? item.element,
                age: nowMs - item.time,
                highlight: item.highlight,
                rippleKey: `item:${clipIdx}:${item.time}`,
              };
            }
          }
        }

        if (isCurrent && !latestFocus) {
          const h = beat.section.querySelector('.beat-title');
          latestFocus = { kind: 'heading', element: h, context: beat.section, age: nowMs, rippleKey: `head:${clipIdx}` };
        }
      }

      // Sync checkpoints after beats
      for (const [afterIdx, cpList] of state.postBeatCheckpoints.entries()) {
        for (const cp of cpList) {
          if (completeAll) {
            cp.element.hidden = false;
            cp.element.querySelector('.checkpoint-top').hidden = true;
            cp.element.querySelector('.checkpoint-foot').hidden = true;
          } else if (afterIdx < clipIdx || state.completedCheckpoints.has(cp.idKey)) {
            cp.element.hidden = false;
            cp.element.querySelector('.checkpoint-top').hidden = false;
            cp.element.querySelector('.checkpoint-state').textContent = 'Completed';
            cp.element.querySelector('.checkpoint-foot').hidden = true;
          } else if (afterIdx === clipIdx && state.phase === 'checkpoint' && state.activeCheckpoint === cp) {
            cp.element.hidden = false;
            cp.element.querySelector('.checkpoint-top').hidden = false;
            cp.element.querySelector('.checkpoint-state').textContent = 'Paused for you';
            cp.element.querySelector('.checkpoint-foot').hidden = false;
          } else {
            cp.element.hidden = true;
          }
        }
      }

      const activeDiag = latestFocus?.kind === 'visual' && latestFocus.element?.matches?.('.diagram') ? latestFocus.element : null;
      if (state.activeDiagramEl !== activeDiag) {
        state.activeDiagramEl?.removeAttribute('data-teaching');
        activeDiag?.setAttribute('data-teaching', '');
        state.activeDiagramEl = activeDiag;
      }

      state.cursorTarget = latestFocus?.context ?? state.beats[clipIdx]?.section ?? null;
      return latestFocus;
    }

    function updateTimelineUI(clipIdx, nowMs) {
      const segs = MM.byId('timeline-track').querySelectorAll('.tl-segment');
      segs.forEach((seg, idx) => {
        const fill = seg.querySelector('.tl-fill');
        let pct = 0;
        if (idx < clipIdx || state.phase === 'ended') pct = 100;
        else if (idx === clipIdx) {
          const dur = state.clipDurations[idx] || 1;
          pct = Math.max(0, Math.min(100, (nowMs / dur) * 100));
        }
        fill.style.width = `${pct.toFixed(2)}%`;
        seg.classList.toggle('is-current', idx === clipIdx && state.phase !== 'ended');
      });
      const globalNow = state.phase === 'ended' ? state.totalDuration : getGlobalMs();
      MM.byId('player-time').textContent = `${MM.formatClock(globalNow)} / ${MM.formatClock(state.totalDuration)}`;
    }

    function updateTranscriptHighlight(clipIdx, nowMs) {
      let activeItem = null;
      for (const item of state.transcriptItems) {
        if (item.clipIdx === clipIdx && item.startMs <= nowMs + 90) activeItem = item;
      }
      for (const item of state.transcriptItems) {
        const isNow = item === activeItem && isGuided();
        if (item.el.classList.contains('is-speaking') !== isNow) {
          item.el.classList.toggle('is-speaking', isNow);
          if (isNow && !MM.byId('transcript').hidden) {
            item.el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          }
        }
      }
    }

    function activeFocusElement() {
      if (state.phase === 'you-try' && state.activeYouTry) return state.activeYouTry;
      if (state.phase === 'checkpoint' && state.activeCheckpoint) return state.activeCheckpoint.element;
      return state.cursorTarget ?? state.beats[state.clip]?.section;
    }

    function updatePlayerUI() {
      const playing = isPlaying();
      camera.updateTopbarVisibility();
      const beatTitle = state.lesson?.beats[state.clip]?.heading ?? '';

      const statusText = state.phase === 'you-try'
        ? 'You Try — pause & try it'
        : state.phase === 'checkpoint'
          ? 'Pause point — take your time'
          : state.phase === 'breathing'
            ? `Pause to digest · ${beatTitle}`
            : state.phase === 'transitioning'
              ? (state.transitionStage === 'digest' ? 'Take a moment…' : `Next · ${beatTitle}`)
              : state.phase === 'ended'
                ? 'Lecture complete'
                : state.phase === 'paused'
                  ? `Paused · ${beatTitle}`
                  : beatTitle;

      MM.byId('player-status').textContent = statusText;
      const label = state.phase === 'you-try' || state.phase === 'checkpoint'
        ? 'Continue lecture'
        : state.phase === 'ended'
          ? 'Replay lecture'
          : playing ? 'Pause lecture' : 'Resume lecture';

      const playBtn = MM.byId('play-toggle');
      playBtn.setAttribute('aria-label', label);
      playBtn.title = `${label} (Space)`;
      const ICON_PLAY = 'M6.5 4.2a.8.8 0 0 1 1.2-.68l9.6 5.8a.8.8 0 0 1 0 1.36l-9.6 5.8a.8.8 0 0 1-1.2-.68V4.2z';
      const ICON_PAUSE = 'M5.5 4.5A1 1 0 0 1 6.5 3.5h2a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-11zm5 0a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-11z';
      MM.byId('play-icon').setAttribute('d', playing ? ICON_PAUSE : ICON_PLAY);
      MM.byId('mode-audio-toggle').setAttribute('aria-pressed', String(state.mode === 'silent'));
      MM.byId('mode-audio-label').textContent = state.mode === 'silent' ? 'Silent' : 'Voice';

      const followPill = MM.byId('follow-pill');
      const showFollow = isGuided() && !state.following && state.phase !== 'ended';
      followPill.hidden = !showFollow;
      if (showFollow) MM.byId('follow-pill-text').textContent = `Back to board · ${beatTitle}`;

      if (!playing) cursor.hide();
      const captionsOn = MM.byId('captions-toggle').getAttribute('aria-pressed') === 'true';
      cursor.updateCaptions({
        captionsOn,
        guided: isGuided(),
        phase: state.phase,
        transitionStage: state.transitionStage,
        beatHeading: beatTitle,
        chunks: state.captionChunks[state.clip],
        clipIdx: state.clip,
        nowMs: clock.getMs(),
        cursorVisible: playing && state.following,
      });
      updateTranscriptHighlight(state.clip, clock.getMs());
    }

    // ── Mid-Clip Digestion Breaths & Playback Loop ───────────────────────────

    function checkMidClipBreath(clipIdx, ms) {
      if (state.phase !== 'playing') return false;
      const list = state.lesson.beats[clipIdx]?.breaths;
      if (!list?.length) return false;
      for (let i = 0; i < list.length; i++) {
        const key = `${clipIdx}:${i}`;
        if (state.breathDone.has(key)) continue;
        const [phrase, holdMs] = list[i];
        const triggerAt = phraseEndMs(clipIdx, phrase);
        if (ms >= triggerAt && ms < triggerAt + 900) {
          state.breathDone.add(key);
          clearBreath();
          state.phase = 'breathing';
          if (state.mode === 'listen') clock.pause();
          updatePlayerUI();
          const scaled = Math.max(700, Math.round(holdMs / clock.getRate()));
          state.breathTimer = setTimeout(() => {
            state.breathTimer = null;
            if (state.phase !== 'breathing') return;
            state.phase = 'playing';
            updatePlayerUI();
            clock.resumeFromBreath();
          }, scaled);
          return true;
        }
      }
      return false;
    }

    function playbackLoop(now) {
      if (!isPlaying()) return;
      const ms = clock.step(now, state.phase === 'playing');
      if (!isPlaying()) return; // onEnded may have transitioned phase
      if (state.phase === 'playing') checkMidClipBreath(state.clip, ms);

      const focus = syncBoardTo(state.clip, ms);
      updateTimelineUI(state.clip, ms);
      if (state.phase === 'playing' && state.following) camera.focusElement(activeFocusElement(), false);
      const cursorVis = cursor.updatePosition(focus, {
        active: isPlaying(),
        following: state.following,
        breathing: state.phase === 'breathing' || state.phase === 'transitioning',
      });
      const captionsOn = MM.byId('captions-toggle').getAttribute('aria-pressed') === 'true';
      cursor.updateCaptions({
        captionsOn,
        guided: isGuided(),
        phase: state.phase,
        transitionStage: state.transitionStage,
        beatHeading: state.lesson.beats[state.clip]?.heading ?? '',
        chunks: state.captionChunks[state.clip],
        clipIdx: state.clip,
        nowMs: ms,
        cursorVisible: cursorVis,
      });
      updateTranscriptHighlight(state.clip, ms);
      state.frame = requestAnimationFrame(playbackLoop);
    }

    // ── Lifecycle Transitions ────────────────────────────────────────────────

    function beginPlayingClip(startMs = 0) {
      clearTransition();
      cancelAnimationFrame(state.frame);
      for (const v of state.visuals) {
        v.controller.stopReplay?.();
        v.controller.setInteractive?.(false);
      }

      state.phase = 'playing';
      MM.byId('audio-error').hidden = true;
      MM.byId('cover-stage').hidden = true;
      MM.byId('player').hidden = false;
      document.body.classList.add('has-player');

      const clipMeta = state.narrationClips[state.clip];
      clock.setMode(state.mode === 'silent' ? 'silent' : 'listen');
      clock.playClip(clipMeta.src, startMs, state.clipDurations[state.clip]);

      syncBoardTo(state.clip, startMs);
      updateTimelineUI(state.clip, startMs);
      updatePlayerUI();
      if (state.following) camera.focusElement(activeFocusElement(), true);
      state.frame = requestAnimationFrame(playbackLoop);
    }

    function pause() {
      clearTransition();
      cancelAnimationFrame(state.frame);
      if (['playing', 'breathing', 'transitioning'].includes(state.phase)) state.phase = 'paused';
      clock.pause();
      camera.stopGlide();
      updatePlayerUI();
    }

    function resumeFromReview() {
      if (!state.following) {
        state.following = true;
        camera.focusElement(activeFocusElement(), true);
      }
      beginPlayingClip(clock.getMs());
    }

    function startClassFrom(clipIdx = 0, startMs = 0, mode = 'listen') {
      state.mode = mode;
      state.clip = clipIdx;
      state.following = true;
      cursor.reset();
      if (mode === 'silent') MM.byId('captions-toggle').setAttribute('aria-pressed', 'true');
      beginPlayingClip(startMs);
      MM.byId('play-toggle').focus({ preventScroll: true });
    }

    function transitionToClip(nextClip) {
      clearTransition();
      cancelAnimationFrame(state.frame);
      clock.pause();

      state.phase = 'transitioning';
      state.transitionStage = 'digest';
      updatePlayerUI();
      if (state.mode === 'listen') clock.preload(state.narrationClips[nextClip]?.src);

      const digestMs = Math.max(700, Math.round(1450 / clock.getRate()));
      const introMs = Math.max(450, Math.round(900 / clock.getRate()));

      state.transitionTimer = setTimeout(() => {
        if (state.phase !== 'transitioning') return;
        state.clip = nextClip;
        clock.setMs(0);
        state.transitionStage = 'introduce';
        syncBoardTo(nextClip, 0);
        updateTimelineUI(nextClip, 0);
        updatePlayerUI();
        if (state.following) camera.focusElement(state.beats[nextClip].section, true);

        state.transitionTimer = setTimeout(() => {
          state.transitionTimer = null;
          if (state.phase !== 'transitioning') return;
          beginPlayingClip(0);
        }, introMs);
      }, digestMs);
    }

    function proceedAfterBeat(clipIdx, fromUserContinue = false) {
      const fullMs = state.clipDurations[clipIdx];
      const cpList = state.postBeatCheckpoints.get(clipIdx) ?? [];
      const nextCp = cpList.find((cp) => !state.completedCheckpoints.has(cp.idKey));

      if (nextCp) {
        state.phase = 'checkpoint';
        state.activeYouTry = null;
        state.activeCheckpoint = nextCp;
        syncBoardTo(clipIdx, fullMs + 500);
        updatePlayerUI();
        if (state.following) camera.focusElement(nextCp.element, true);
        return;
      }

      if (clipIdx === state.lesson.beats.length - 1) {
        state.phase = 'ended';
        state.activeYouTry = null;
        state.activeCheckpoint = null;
        MM.byId('completion-card').hidden = false;
        onComplete?.(state.lesson.id);
        updateTimelineUI(clipIdx, fullMs);
        updatePlayerUI();
        if (state.following) camera.focusElement(MM.byId('completion-card'), true);
        return;
      }

      if (fromUserContinue) {
        state.clip = clipIdx + 1;
        state.activeYouTry = null;
        state.activeCheckpoint = null;
        beginPlayingClip(0);
      } else {
        transitionToClip(clipIdx + 1);
      }
    }

    function continueFromYouTry() {
      if (state.phase !== 'you-try') return;
      const clipIdx = state.clip;
      state.completedYouTrys.add(clipIdx);
      state.activeYouTry = null;
      state.following = true;
      MM.byId('play-toggle').focus({ preventScroll: true });
      proceedAfterBeat(clipIdx, true);
    }

    function continueFromCheckpoint() {
      if (state.phase === 'you-try') { continueFromYouTry(); return; }
      if (state.phase !== 'checkpoint' || !state.activeCheckpoint) return;
      state.completedCheckpoints.add(state.activeCheckpoint.idKey);
      state.activeCheckpoint = null;
      state.following = true;
      MM.byId('play-toggle').focus({ preventScroll: true });
      proceedAfterBeat(state.clip, true);
    }

    function finishClip() {
      if (!isPlaying()) return;
      cancelAnimationFrame(state.frame);
      const clipIdx = state.clip;
      const fullMs = state.clipDurations[clipIdx];
      clock.setMs(fullMs);
      syncBoardTo(clipIdx, fullMs + 500);
      updateTimelineUI(clipIdx, fullMs);

      const ytItem = state.beats[clipIdx]?.items.find((it) => it.kind === 'youTry');
      if (ytItem && !state.completedYouTrys.has(clipIdx)) {
        const holdMs = ytItem.afterClip ? Math.max(700, Math.round(1350 / clock.getRate())) : 450;
        state.phase = 'transitioning';
        state.transitionStage = 'digest';
        updatePlayerUI();
        state.transitionTimer = setTimeout(() => {
          state.transitionTimer = null;
          if (state.phase !== 'transitioning') return;
          state.phase = 'you-try';
          state.activeYouTry = ytItem.element;
          syncBoardTo(clipIdx, fullMs + 500);
          updatePlayerUI();
          if (state.following) camera.focusElement(ytItem.element, false);
        }, holdMs);
        return;
      }

      const cpList = state.postBeatCheckpoints.get(clipIdx) ?? [];
      if (cpList.some((cp) => !state.completedCheckpoints.has(cp.idKey))) {
        const holdMs = Math.max(700, Math.round(1350 / clock.getRate()));
        state.phase = 'transitioning';
        state.transitionStage = 'digest';
        updatePlayerUI();
        state.transitionTimer = setTimeout(() => {
          state.transitionTimer = null;
          if (state.phase !== 'transitioning') return;
          proceedAfterBeat(clipIdx, false);
        }, holdMs);
        return;
      }

      proceedAfterBeat(clipIdx, false);
    }

    function previewScrub(clipIdx, targetMs) {
      const c = Math.max(0, Math.min(state.lesson.beats.length - 1, clipIdx));
      const ms = Math.max(0, Math.min(state.clipDurations[c] - 100, targetMs));
      state.clip = c;
      clock.setMs(ms);
      MM.byId('completion-card').hidden = true;
      syncBoardTo(c, ms);
      updateTimelineUI(c, ms);
      const captionsOn = MM.byId('captions-toggle').getAttribute('aria-pressed') === 'true';
      cursor.updateCaptions({
        captionsOn, guided: isGuided(), phase: state.phase, transitionStage: state.transitionStage,
        beatHeading: state.lesson.beats[c]?.heading ?? '', chunks: state.captionChunks[c],
        clipIdx: c, nowMs: ms, cursorVisible: false,
      });
    }

    function seekTo(clipIdx, targetMs, autoPlay = false) {
      clearTransition();
      const c = Math.max(0, Math.min(state.lesson.beats.length - 1, clipIdx));
      const ms = Math.max(0, Math.min(state.clipDurations[c] - 100, targetMs));

      if (!isGuided()) {
        state.mode = 'listen';
        MM.byId('cover-stage').hidden = true;
        MM.byId('player').hidden = false;
        document.body.classList.add('has-player');
      }

      const shouldPlay = isPlaying() || autoPlay;
      state.clip = c;
      state.activeYouTry = null;
      state.activeCheckpoint = null;
      state.following = true;
      MM.byId('completion-card').hidden = true;

      for (const k of [...state.completedYouTrys]) if (k >= c) state.completedYouTrys.delete(k);
      for (const idKey of [...state.completedCheckpoints]) {
        const afterBeat = Number(idKey.split(':')[0]);
        if (afterBeat >= c) state.completedCheckpoints.delete(idKey);
      }
      for (const key of [...state.breathDone]) {
        const [cStr, iStr] = key.split(':');
        const bc = Number(cStr);
        const bi = Number(iStr);
        if (bc > c) state.breathDone.delete(key);
        else if (bc === c) {
          const phrase = state.lesson.beats[bc]?.breaths?.[bi]?.[0];
          if (!phrase || phraseEndMs(bc, phrase) >= ms) state.breathDone.delete(key);
        }
      }

      if (shouldPlay) {
        beginPlayingClip(ms);
      } else {
        state.phase = 'paused';
        clock.seekPaused(state.narrationClips[c]?.src, ms);
        syncBoardTo(c, ms);
        updateTimelineUI(c, ms);
        updatePlayerUI();
        camera.focusElement(activeFocusElement(), true);
      }
    }

    function seekRelative(deltaMs) {
      const curGlobal = getGlobalMs();
      const target = Math.max(0, Math.min(state.totalDuration - 200, curGlobal + deltaMs));
      let acc = 0;
      for (let i = 0; i < state.clipDurations.length; i++) {
        const dur = state.clipDurations[i];
        if (target <= acc + dur || i === state.clipDurations.length - 1) {
          seekTo(i, target - acc, isPlaying());
          return;
        }
        acc += dur;
      }
    }

    function openFullNotes() {
      pause();
      state.mode = 'read';
      state.phase = 'idle';
      MM.byId('cover-stage').hidden = true;
      MM.byId('audio-error').hidden = true;
      MM.byId('player').hidden = true;
      MM.byId('follow-pill').hidden = true;
      MM.byId('completion-card').hidden = false;
      document.body.classList.remove('has-player');
      syncBoardTo(state.lesson.beats.length - 1, Infinity, { completeAll: true });
      updatePlayerUI();
      MM.byId('main').focus({ preventScroll: true });
    }

    function toggleAudioSilentMode() {
      if (!isGuided()) return;
      const nowMs = clock.getMs();
      const playing = isPlaying();
      if (state.mode === 'listen') {
        state.mode = 'silent';
        clock.pause();
        MM.byId('captions-toggle').setAttribute('aria-pressed', 'true');
        clock.setMs(nowMs);
        if (playing) beginPlayingClip(nowMs);
        else updatePlayerUI();
      } else {
        state.mode = 'listen';
        if (playing) beginPlayingClip(nowMs);
        else updatePlayerUI();
      }
    }

    function unload() {
      clearTransition();
      cancelAnimationFrame(state.frame);
      for (const v of state.visuals) v.controller.destroy?.();
      state.visuals = [];
      state.beats = [];
      state.activeDiagramEl?.removeAttribute('data-teaching');
      state.activeDiagramEl = null;
      clock.reset();
      cursor.reset();
      state.mode = 'ready';
      state.phase = 'idle';
      MM.byId('player').hidden = true;
      MM.byId('follow-pill').hidden = true;
      document.body.classList.remove('has-player', 'is-actively-playing');
    }

    function loadLesson(lessonSpec, narrationClips, nextLesson) {
      unload();
      state.lesson = lessonSpec;
      state.narrationClips = narrationClips;
      state.clip = 0;
      state.following = true;
      state.activeYouTry = null;
      state.activeCheckpoint = null;
      state.breathDone.clear();
      state.completedYouTrys.clear();
      state.completedCheckpoints.clear();

      MM.byId('lesson-lecture').textContent = `Lecture ${lessonSpec.lectureNum}`;
      const chNum = lessonSpec.chapter ?? String(lessonSpec.unit ?? '').replace(/^ch/i, '');
      MM.byId('lesson-section').textContent = lessonSpec.chapterLabel ?? `Chapter ${chNum} · Section ${lessonSpec.section}`;
      MM.byId('lesson-title').textContent = lessonSpec.shortTitle;
      MM.byId('lesson-tagline').textContent = lessonSpec.tagline;
      MM.byId('cover-stage').hidden = false;
      MM.byId('audio-error').hidden = true;
      MM.byId('completion-card').hidden = true;

      // Completion card CTA links (Topic Problem Set + Next Lecture / Unit Quiz)
      const psBtn = MM.byId('completion-practice-btn');
      if (psBtn) {
        psBtn.href = `#practice/${lessonSpec.id}`;
        psBtn.textContent = `Practice ${lessonSpec.section} problem set`;
      }
      const nextLink = MM.byId('next-lesson');
      const sameUnitNext = nextLesson && nextLesson.unit === lessonSpec.unit;
      nextLink.href = sameUnitNext ? `#lecture/${nextLesson.id}` : `#quiz/${lessonSpec.unit}`;
      MM.byId('next-lesson-label').textContent = sameUnitNext ? `Up next · Lecture ${nextLesson.lectureNum}` : `Unit ${chNum} check-in`;
      MM.byId('next-lesson-title').textContent = sameUnitNext ? nextLesson.title : `Take Unit ${chNum} Quiz`;

      buildWhiteboard();
      buildTimelineBar();
      MM.byId('lesson-duration').textContent = MM.formatDurationLong(state.totalDuration);
      buildCoverRoadmap();
      buildTranscriptAndCaptions();
      updateTimelineUI(0, 0);
      updatePlayerUI();
    }

    return {
      loadLesson,
      unload,
      startClassFrom,
      openFullNotes,
      pause,
      resumeFromReview,
      continueActive: () => {
        if (state.phase === 'you-try') continueFromYouTry();
        else if (state.phase === 'checkpoint') continueFromCheckpoint();
      },
      seekTo,
      seekRelative,
      previewScrub,
      toggleAudioSilentMode,
      setRate: (r) => clock.setRate(r),
      refreshCaptions: () => updatePlayerUI(),
      suspendFollow: () => {
        if (!isGuided() || !state.following || state.phase === 'ended') return;
        state.following = false;
        updatePlayerUI();
      },
      returnToLiveBoard: () => {
        state.following = true;
        camera.focusElement(activeFocusElement(), true);
        updatePlayerUI();
      },
      getState: () => ({
        mode: state.mode,
        phase: state.phase,
        isPlaying: isPlaying(),
        isGuided: isGuided(),
        clip: state.clip,
        beats: state.lesson?.beats ?? [],
      }),
    };
  };
})(window.MM);
