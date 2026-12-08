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
      activeWorkingEl: null,
      activeStepEl: null,
      cursorTarget: null,
      nextLesson: null,
      skipKnownPrereqs: false,
      reviewedSkippedBeats: new Set(),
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

    function lessonSourceLabel(lesson) {
      const unit = MM.course?.units?.find((u) => u.id === lesson?.unit);
      const ch = lesson?.chapter ?? String(lesson?.unit ?? '').replace(/^ch/i, '');
      return `${unit ? unit.shortLabel : `Ch. ${ch}`} · L0`;
    }

    function isBeatKnownPrereq(clipIdx) {
      const beat = state.lesson?.beats?.[clipIdx];
      return Boolean(state.lesson?.optional && beat?.prereqId && MM.progress.isPrereqKnown(beat.prereqId));
    }

    function shouldSkipBeat(clipIdx) {
      return Boolean(state.skipKnownPrereqs && isBeatKnownPrereq(clipIdx) && !state.reviewedSkippedBeats.has(clipIdx));
    }

    function findNextActiveClip(fromIdx) {
      const total = state.lesson?.beats?.length ?? 0;
      for (let i = Math.max(0, fromIdx); i < total; i++) {
        if (!shouldSkipBeat(i)) return i;
      }
      return -1;
    }

    function prereqOriginText(beatSpec) {
      if (!beatSpec?.prereqId) return '';
      const rec = MM.progress.getPrereqRecord(beatSpec.prereqId);
      if (!rec) return '';
      if (rec.sourceUnit && rec.sourceUnit !== state.lesson?.unit && rec.sourceLabel) {
        return `Covered in ${rec.sourceLabel}`;
      }
      if (rec.sourceLabel && rec.sourceLabel !== 'Self-marked') {
        return `Mastered · ${rec.sourceLabel}`;
      }
      return 'Marked as known';
    }

    function toggleBeatPrereqKnown(clipIdx) {
      const beat = state.lesson?.beats?.[clipIdx];
      if (!beat?.prereqId) return;
      if (MM.progress.isPrereqKnown(beat.prereqId)) {
        MM.progress.unmarkPrereq(beat.prereqId);
      } else {
        MM.progress.markPrereqKnown(beat.prereqId, state.lesson.unit, lessonSourceLabel(state.lesson));
      }
      refreshPrereqUI();
    }

    function markBeatPrereqDone(clipIdx) {
      if (!state.lesson?.optional) return;
      const beat = state.lesson.beats?.[clipIdx];
      if (!beat?.prereqId) return;
      MM.progress.markPrereqKnown(beat.prereqId, state.lesson.unit, lessonSourceLabel(state.lesson), {
        courseId: state.lesson.courseId,
      });
      refreshPrereqUI();
    }

    function refreshPrereqUI() {
      const banner = MM.byId('cover-prereq-banner');
      if (!state.lesson?.optional) {
        if (banner) { banner.hidden = true; banner.replaceChildren(); }
        return;
      }

      const summary = MM.progress.getLessonPrereqSummary(state.lesson);
      const nextL1 = state.nextLesson;
      if (banner) {
        banner.hidden = false;
        const sourcesList = summary.otherSources.length
          ? summary.otherSources.join(', ')
          : summary.allSources.join(', ');

        let statusClass = 'is-intro';
        let badgeText = `Optional warm-up · ${summary.total} essentials`;
        let descText = 'Quick refresher on the foundational skills used in this chapter. Already confident? Mark topics you know below or jump straight into Lecture 1.';
        if (summary.total > 0 && summary.known === summary.total) {
          statusClass = 'is-ready';
          badgeText = `✓ Ready · All ${summary.total} essentials covered`;
          descText = sourcesList
            ? `You already covered every essential for this chapter (${MM.escapeHtml(sourcesList)}). Feel free to jump straight to Lecture 1, or review any topic below.`
            : 'You already know every essential for this chapter. Jump straight to Lecture 1, or review any topic below.';
        } else if (summary.known > 0) {
          statusClass = 'is-partial';
          badgeText = `✓ ${summary.known} of ${summary.total} essentials already known`;
          descText = sourcesList
            ? `Carried over from ${MM.escapeHtml(sourcesList)}. Only ${summary.unknown} ${summary.unknown === 1 ? 'essential is' : 'essentials are'} new for this chapter.`
            : `Only ${summary.unknown} ${summary.unknown === 1 ? 'essential is' : 'essentials are'} left to review.`;
        }

        banner.className = `cover-prereq-banner ${statusClass}`;
        banner.innerHTML = `
          <div class="prereq-banner-copy">
            <span class="prereq-banner-badge">${badgeText}</span>
            <p class="prereq-banner-desc">${descText}</p>
            ${summary.known > 0 && summary.known < summary.total ? `
              <label class="prereq-skip-toggle">
                <input type="checkbox" id="prereq-skip-checkbox" ${state.skipKnownPrereqs ? 'checked' : ''}>
                <span>Automatically skip already-known essentials during playback</span>
              </label>
            ` : ''}
          </div>
          ${nextL1 ? `
            <div class="prereq-banner-actions">
              <a class="${summary.known === summary.total ? 'primary' : 'ghost-btn'} prereq-skip-l1" href="#lecture/${nextL1.id}">
                Skip to Lecture 1 →
              </a>
            </div>
          ` : ''}
        `;
        const cb = banner.querySelector('#prereq-skip-checkbox');
        if (cb) {
          cb.addEventListener('change', () => {
            state.skipKnownPrereqs = cb.checked;
            refreshPrereqUI();
          });
        }
      }

      // Update cover start button copy subtly when partial skip is active
      const startBtnSpan = MM.byId('start-lecture')?.querySelector('span');
      if (startBtnSpan) {
        if (summary.known > 0 && summary.known < summary.total && state.skipKnownPrereqs) {
          startBtnSpan.textContent = `Start ${summary.unknown} new essential${summary.unknown === 1 ? '' : 's'}`;
        } else {
          startBtnSpan.textContent = 'Start class with voice';
        }
      }

      // Update cover roadmap badges & toggles
      const list = MM.byId('cover-roadmap');
      if (list) {
        list.querySelectorAll('.roadmap-item.is-beat').forEach((li) => {
          const idx = Number(li.dataset.clipIdx);
          const beat = state.lesson.beats[idx];
          if (!beat?.prereqId) return;
          const known = MM.progress.isPrereqKnown(beat.prereqId);
          li.classList.toggle('is-known-prereq', known);
          const tag = li.querySelector('.rm-prereq-tag');
          if (tag) {
            tag.hidden = !known;
            tag.textContent = known ? `✓ ${prereqOriginText(beat)}` : '';
          }
          const toggleBtn = li.querySelector('.rm-known-toggle');
          if (toggleBtn) {
            toggleBtn.textContent = known ? '✓ Known' : 'I know this';
            toggleBtn.setAttribute('aria-pressed', String(known));
          }
        });
      }

      // Update whiteboard beat header badges & toggles
      state.beats.forEach((beatObj) => {
        const beat = state.lesson.beats[beatObj.clipIdx];
        if (!beat?.prereqId) return;
        const known = MM.progress.isPrereqKnown(beat.prereqId);
        const pill = beatObj.section.querySelector('.beat-prereq-pill');
        const btn = beatObj.section.querySelector('.beat-known-toggle');
        if (pill) {
          pill.hidden = !known;
          pill.textContent = known ? `✓ ${prereqOriginText(beat)}` : '';
        }
        if (btn) {
          btn.textContent = known ? '✓ Known' : 'I know this';
          btn.setAttribute('aria-pressed', String(known));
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
          li.dataset.clipIdx = String(idx);
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'roadmap-link';
          btn.innerHTML = `<span class="rm-dot"></span><span class="rm-label">${blk.roadmapLabel ?? blk.heading}</span>${blk.prereqId ? '<span class="rm-prereq-tag" hidden></span>' : ''}<span class="rm-time">${MM.formatClock(state.clipDurations[idx])}</span>`;
          btn.addEventListener('click', () => {
            state.reviewedSkippedBeats.add(idx);
            startClassFrom(idx, 0, 'listen', { respectSkip: false });
          });
          li.append(btn);
          if (state.lesson.optional && blk.prereqId) {
            const knowBtn = document.createElement('button');
            knowBtn.type = 'button';
            knowBtn.className = 'rm-known-toggle';
            knowBtn.setAttribute('aria-pressed', 'false');
            knowBtn.textContent = 'I know this';
            knowBtn.addEventListener('click', (e) => {
              e.stopPropagation();
              toggleBeatPrereqKnown(idx);
            });
            li.append(knowBtn);
          }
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

    function extractAlignedLines(tex) {
      if (!tex || typeof tex !== 'string') return null;
      const trimmed = tex.trim();
      const m = trimmed.match(/^\\begin\{aligned\}([\s\S]*?)\\end\{aligned\}$/);
      if (!m) return null;
      const body = m[1];
      if (/\\begin\{/.test(body)) return null;
      const rawLines = body.split(/\\\\(?:\s*\[[^\]]*\])?/);
      const lines = [];
      for (const raw of rawLines) {
        const cleaned = raw.replace(/(^|[^\\])&/g, '$1').trim();
        if (!cleaned) continue;
        const indent = /^(=|\\implies|\\approx|\\le|\\ge|<|>|\\to|\\longrightarrow|\\iff|\\therefore)/.test(cleaned);
        lines.push({ math: cleaned, indent });
      }
      return lines.length >= 2 ? lines : null;
    }

    function buildBeatSection(beatSpec, clipIdx, nextBlockKind) {
      const section = document.createElement('section');
      section.className = `beat beat-${clipIdx}`;
      section.hidden = true;
      section.innerHTML = `
        <header class="beat-header">
          <span class="beat-num">${String(clipIdx + 1).padStart(2, '0')}</span>
          <h2 class="beat-title">${beatSpec.heading}</h2>
          ${state.lesson?.optional && beatSpec.prereqId ? `
            <span class="beat-prereq-pill" hidden></span>
            <button type="button" class="beat-known-toggle" aria-pressed="false">I know this</button>
          ` : ''}
          <button type="button" class="beat-jump-btn" title="Play from this section" aria-label="Play from ${MM.escapeHtml(beatSpec.heading)}">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.5l8 4.5-8 4.5z"/></svg>
          </button>
        </header>
        <div class="beat-body"></div>
      `;
      section.querySelector('.beat-jump-btn').addEventListener('click', () => {
        state.reviewedSkippedBeats.add(clipIdx);
        if (!isGuided()) startClassFrom(clipIdx, 0, 'listen', { respectSkip: false });
        else seekTo(clipIdx, 0, true);
      });
      const knowToggle = section.querySelector('.beat-known-toggle');
      if (knowToggle) {
        knowToggle.addEventListener('click', () => toggleBeatPrereqKnown(clipIdx));
      }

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

        if (note.youTry || note.kind === 'youTry') {
          const ytSpec = note.youTry ?? note;
          const nextLabel = nextBlockKind === 'pause-lab'
            ? 'Continue to Pause & Think'
            : nextBlockKind === 'practice'
              ? 'Continue to Practice'
              : nextBlockKind === 'end'
                ? 'Finish lecture'
                : 'Continue lecture';
          const card = MM.createYouTryCard(ytSpec, { nextLabel, onContinue: continueFromYouTry });
          const target = note.attachTo && pairWorkingsMap.has(note.attachTo)
            ? pairWorkingsMap.get(note.attachTo).pairWorkings
            : body;
          target.append(card);
          items.push({ kind: 'youTry', element: card, time, afterClip: Boolean(note.afterClip), attachTo: note.attachTo ?? null });
          continue;
        }

        if (note.kind === 'callout' || (!note.math && !note.steps && note.body)) {
          const card = document.createElement('div');
          card.className = `working is-callout${note.highlight ? ' is-highlight' : ''}`;
          card.hidden = true;
          if (note.eyebrow || note.label) {
            const p = document.createElement('p');
            p.className = 'work-label';
            p.textContent = note.eyebrow ?? note.label;
            card.append(p);
          }
          let bodyEl = null;
          if (note.body) {
            bodyEl = document.createElement('p');
            bodyEl.className = 'callout-body';
            bodyEl.innerHTML = note.body;
            card.append(bodyEl);
          }
          const target = note.attachTo && pairWorkingsMap.has(note.attachTo)
            ? pairWorkingsMap.get(note.attachTo).pairWorkings
            : body;
          target.append(card);
          items.push({ kind: 'note', isCallout: true, idx: items.length, element: card, mathEl: bodyEl ?? card, katexEl: bodyEl ?? card, time, endTime: clipDurationMs(clipIdx), attachTo: note.attachTo ?? null, highlight: note.highlight });
          continue;
        }

        if (note.inlineAppend && lastEquationRow && lastEquationAttach === (note.attachTo ?? null)) {
          const span = document.createElement('span');
          span.className = `math-append${note.highlight ? ' is-result' : ''}`;
          span.hidden = true;
          katex.render(note.math, span, { displayMode: false });
          lastEquationRow.append(span);
          items.push({ kind: 'append', idx: items.length, element: span, katexEl: span.querySelector('.katex') ?? span, context: lastEquationRow.closest('.working'), time, endTime: clipDurationMs(clipIdx), highlight: note.highlight });
          continue;
        }

        const explicitSteps = Array.isArray(note.steps) && note.steps.length ? note.steps : null;
        const autoLines = !explicitSteps ? extractAlignedLines(note.math) : null;
        const stepSpecs = explicitSteps ?? autoLines;

        const card = document.createElement('div');
        card.className = `working${note.highlight ? ' is-highlight' : ''}${stepSpecs ? ' has-steps' : ''}`;
        card.hidden = true;
        if (note.label) {
          const p = document.createElement('p');
          p.className = 'work-label';
          p.textContent = note.label;
          card.append(p);
        }

        if (stepSpecs) {
          const stepsWrap = document.createElement('div');
          stepsWrap.className = 'math-steps';
          const builtSteps = stepSpecs.map((s, sIdx) => {
            const stepEl = document.createElement('div');
            const isHi = Boolean(s.highlight || (note.highlight && sIdx === stepSpecs.length - 1));
            stepEl.className = `math-step${s.indent ? ' is-indent' : ''}${isHi ? ' is-result-step' : ''}`;
            stepEl.hidden = true;
            stepEl.innerHTML = `
              <span class="step-rail" aria-hidden="true"></span>
              <div class="step-main">
                <div class="board-math"></div>
                ${s.tag ? `<span class="step-tag">${MM.escapeHtml(s.tag)}</span>` : ''}
              </div>
            `;
            const sMathEl = stepEl.querySelector('.board-math');
            if (s.math) katex.render(s.math, sMathEl, { displayMode: true });
            stepsWrap.append(stepEl);
            const sTime = explicitSteps
              ? (s.phrase ? (s.at === 'end' ? phraseEndMs(clipIdx, s.phrase) : phraseStartMs(clipIdx, s.phrase)) : time)
              : time;
            return {
              stepIdx: sIdx,
              el: stepEl,
              mathEl: sMathEl,
              katexEl: sMathEl.querySelector('.katex') ?? sMathEl,
              time: sTime,
              endTime: clipDurationMs(clipIdx),
              highlight: isHi,
            };
          });
          card.append(stepsWrap);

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
          lastEquationRow = null;
          lastEquationAttach = note.attachTo ?? null;
          const cardStartTime = Math.min(time, builtSteps[0]?.time ?? time);
          items.push({
            kind: 'note',
            idx: items.length,
            element: card,
            mathEl: stepsWrap,
            steps: builtSteps,
            autoSplit: Boolean(autoLines),
            time: cardStartTime,
            endTime: clipDurationMs(clipIdx),
            attachTo: note.attachTo ?? null,
            highlight: note.highlight,
          });
          continue;
        }

        const mathRow = document.createElement('div');
        mathRow.className = 'board-math-row';
        const mathEl = document.createElement('div');
        mathEl.className = 'board-math';
        if (note.math) katex.render(note.math, mathEl, { displayMode: true });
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
        items.push({
          kind: 'note',
          idx: items.length,
          element: card,
          mathEl,
          katexEl: mathEl.querySelector('.katex') ?? mathEl,
          time,
          endTime: clipDurationMs(clipIdx),
          attachTo: note.attachTo ?? null,
          highlight: note.highlight,
        });
      }

      // Compute spoken duration windows for notes & auto-pace multi-line aligned equations
      const beatDur = clipDurationMs(clipIdx);
      const timelineEvents = [];
      for (const it of items) {
        if (!it.afterClip) timelineEvents.push(it.time);
      }
      for (const v of beatVisuals) {
        for (const c of v.cues) timelineEvents.push(c.time);
      }
      timelineEvents.sort((a, b) => a - b);

      for (const it of items) {
        if (it.afterClip) continue;
        const nextEvt = timelineEvents.find((t) => t > it.time + 220);
        it.endTime = nextEvt ?? Math.max(it.time + 2200, beatDur - 450);

        if (it.steps?.length) {
          if (it.autoSplit) {
            const win = Math.max(1200, it.endTime - it.time);
            const n = it.steps.length;
            if (win < 2400) {
              // Short spoken window: reveal lines together calmly instead of flickering rapidly
              for (let k = 0; k < n; k++) it.steps[k].time = it.time;
            } else {
              const stepGap = Math.max(1750, Math.min(2900, (win * 0.78) / n));
              for (let k = 0; k < n; k++) {
                it.steps[k].time = it.time + Math.round(Math.min(win * 0.82, k * stepGap));
              }
            }
          }
          for (let k = 0; k < it.steps.length; k++) {
            const nextStepT = it.steps[k + 1]?.time;
            it.steps[k].endTime = nextStepT && nextStepT > it.steps[k].time
              ? nextStepT
              : Math.max(it.steps[k].time + 1500, it.endTime);
          }
        }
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

        if (isFuture) { beat.section.hidden = true; beat.section.classList.remove('is-prereq-skipped'); continue; }
        if (beat.section.hidden) {
          beat.section.hidden = false;
          beat.section.classList.add('beat-enter');
        }

        const isSkippedPast = isPast && !completeAll && state.mode !== 'read' && shouldSkipBeat(beat.clipIdx);
        beat.section.classList.toggle('is-prereq-skipped', isSkippedPast);
        if (isSkippedPast) {
          continue;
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
            if (item.steps?.length) {
              let activeStep = null;
              for (const st of item.steps) {
                const showStep = showItem && (isPast || completeAll || nowMs >= st.time);
                setRevealed(st.el, showStep);
                if (isCurrent && showStep && nowMs >= st.time) {
                  activeStep = st;
                }
              }
              if (isCurrent && showItem && !item.afterClip && activeStep && activeStep.time >= latestFocusTime && !activeTracing) {
                latestFocusTime = activeStep.time;
                const paired = item.attachTo ? beat.visuals.find((v) => v.spec.id === item.attachTo) : null;
                const spanMs = Math.max(1200, Math.min(4400, (activeStep.endTime - activeStep.time) * 0.88));
                latestFocus = {
                  kind: 'note',
                  element: activeStep.katexEl ?? activeStep.mathEl,
                  cardEl: item.element,
                  stepEl: activeStep.el,
                  context: paired?.pairBox ?? item.element,
                  age: nowMs - activeStep.time,
                  spanMs,
                  highlight: activeStep.highlight,
                  rippleKey: `step:${clipIdx}:${item.idx}:${activeStep.stepIdx}`,
                };
              }
            } else if (isCurrent && showItem && !item.afterClip && item.time >= latestFocusTime && !activeTracing) {
              latestFocusTime = item.time;
              const paired = item.attachTo ? beat.visuals.find((v) => v.spec.id === item.attachTo) : null;
              const spanMs = Math.max(1200, Math.min(4200, ((item.endTime ?? (item.time + 2200)) - item.time) * 0.85));
              latestFocus = {
                kind: item.kind,
                element: item.katexEl ?? item.mathEl ?? item.element,
                cardEl: item.kind === 'note' ? item.element : (item.context ?? null),
                stepEl: null,
                context: paired?.pairBox ?? item.context ?? item.element,
                age: nowMs - item.time,
                spanMs,
                highlight: item.highlight,
                rippleKey: `item:${clipIdx}:${item.idx ?? item.time}`,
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

      const allowSpotlight = !completeAll && isGuided() && !['ended', 'you-try', 'checkpoint'].includes(state.phase);
      const activeDiag = allowSpotlight && latestFocus?.kind === 'visual' && latestFocus.element?.matches?.('.diagram') ? latestFocus.element : null;
      if (state.activeDiagramEl !== activeDiag) {
        state.activeDiagramEl?.removeAttribute('data-teaching');
        activeDiag?.setAttribute('data-teaching', '');
        state.activeDiagramEl = activeDiag;
      }

      const activeWorking = allowSpotlight && latestFocus?.cardEl?.matches?.('.working') ? latestFocus.cardEl : null;
      if (state.activeWorkingEl !== activeWorking) {
        state.activeWorkingEl?.classList.remove('is-active-teaching');
        state.activeWorkingEl?.style.removeProperty('--focus-progress');
        activeWorking?.classList.add('is-active-teaching');
        state.activeWorkingEl = activeWorking;
      }

      const activeStepEl = allowSpotlight ? (latestFocus?.stepEl ?? null) : null;
      if (state.activeStepEl !== activeStepEl) {
        state.activeStepEl?.classList.remove('is-active-step');
        state.activeStepEl?.style.removeProperty('--step-progress');
        activeStepEl?.classList.add('is-active-step');
        state.activeStepEl = activeStepEl;
      }

      if (allowSpotlight && latestFocus) {
        const prog = MM.clamp((latestFocus.age ?? 0) / Math.max(900, latestFocus.spanMs ?? 2200), 0, 1);
        if (activeWorking) activeWorking.style.setProperty('--focus-progress', prog.toFixed(3));
        if (activeStepEl) activeStepEl.style.setProperty('--step-progress', prog.toFixed(3));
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
      const posBtn = MM.byId('caption-pos-toggle');
      if (posBtn) {
        const isBottom = MM.progress?.getProfileSummary?.().prefs?.captionStyle === 'bottom';
        posBtn.hidden = !captionsOn;
        posBtn.textContent = isBottom ? 'Bottom' : 'At cursor';
        posBtn.setAttribute('aria-pressed', String(isBottom));
      }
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
        scrolling: camera.isGliding(),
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

    function startClassFrom(clipIdx = 0, startMs = 0, mode = 'listen', { respectSkip = false } = {}) {
      state.mode = mode;
      state.following = true;
      cursor.reset();
      MM.byId('captions-toggle').setAttribute('aria-pressed', String(mode === 'silent'));

      let targetClip = clipIdx;
      let targetMs = startMs;
      if (respectSkip && state.lesson?.optional && state.skipKnownPrereqs) {
        const nextActive = findNextActiveClip(clipIdx);
        if (nextActive < 0) {
          openFullNotes();
          return;
        }
        if (nextActive !== clipIdx) {
          targetClip = nextActive;
          targetMs = 0;
        }
      }

      state.clip = targetClip;
      beginPlayingClip(targetMs);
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
      markBeatPrereqDone(clipIdx);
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

      const nextClip = findNextActiveClip(clipIdx + 1);
      if (nextClip < 0) {
        // Reveal any trailing skipped prereq beats as compact skipped ribbons before completion
        for (let k = clipIdx + 1; k < state.beats.length; k++) {
          const b = state.beats[k];
          b.section.hidden = false;
          b.section.classList.add('is-prereq-skipped');
        }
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
        state.clip = nextClip;
        state.activeYouTry = null;
        state.activeCheckpoint = null;
        beginPlayingClip(0);
      } else {
        transitionToClip(nextClip);
      }
    }

    function continueFromYouTry() {
      if (state.phase !== 'you-try') return;
      const clipIdx = state.clip;
      state.completedYouTrys.add(clipIdx);
      state.activeYouTry = null;
      state.following = true;
      MM.progress.recordCheckpointXp(`yt:${state.lesson.id}:${clipIdx}`, 'You Try completed', state.lesson.courseId);
      MM.byId('play-toggle').focus({ preventScroll: true });
      proceedAfterBeat(clipIdx, true);
    }

    function continueFromCheckpoint() {
      if (state.phase === 'you-try') { continueFromYouTry(); return; }
      if (state.phase !== 'checkpoint' || !state.activeCheckpoint) return;
      const cpKey = state.activeCheckpoint.idKey;
      state.completedCheckpoints.add(cpKey);
      state.activeCheckpoint = null;
      state.following = true;
      MM.progress.recordCheckpointXp(`cp:${state.lesson.id}:${cpKey}`, 'Checkpoint completed', state.lesson.courseId);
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
      cursor.reset();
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
        MM.byId('captions-toggle').setAttribute('aria-pressed', 'false');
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
      state.activeWorkingEl?.classList.remove('is-active-teaching');
      state.activeWorkingEl = null;
      state.activeStepEl?.classList.remove('is-active-step');
      state.activeStepEl = null;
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
      state.nextLesson = nextLesson ?? null;
      state.clip = 0;
      state.following = true;
      state.activeYouTry = null;
      state.activeCheckpoint = null;
      state.breathDone.clear();
      state.completedYouTrys.clear();
      state.completedCheckpoints.clear();
      state.reviewedSkippedBeats.clear();

      if (lessonSpec.optional) {
        const summary = MM.progress.getLessonPrereqSummary(lessonSpec);
        state.skipKnownPrereqs = summary.known > 0 && summary.known < summary.total;
      } else {
        state.skipKnownPrereqs = false;
      }

      const lectureStamp = MM.byId('lesson-lecture');
      lectureStamp.textContent = lessonSpec.optional ? 'Lecture 0 · Optional' : `Lecture ${lessonSpec.lectureNum}`;
      lectureStamp.classList.toggle('is-optional', Boolean(lessonSpec.optional));
      const chNum = lessonSpec.chapter ?? String(lessonSpec.unit ?? '').replace(/^ch/i, '');
      MM.byId('lesson-section').textContent = lessonSpec.chapterLabel ?? `Chapter ${chNum} · Section ${lessonSpec.section}`;
      MM.byId('lesson-title').textContent = lessonSpec.shortTitle;
      MM.byId('lesson-tagline').textContent = lessonSpec.tagline;
      MM.byId('cover-stage').hidden = false;
      MM.byId('audio-error').hidden = true;
      MM.byId('completion-card').hidden = true;

      const coverPs = MM.byId('cover-practice-link');
      if (coverPs) coverPs.hidden = Boolean(lessonSpec.optional);

      // Completion card CTA links (Topic Problem Set + Next Lecture / Unit Quiz)
      const psBtn = MM.byId('completion-practice-btn');
      if (psBtn) {
        psBtn.hidden = Boolean(lessonSpec.optional);
        psBtn.href = `#practice/${lessonSpec.id}`;
        psBtn.textContent = `Practice ${lessonSpec.section} problem set`;
      }
      const nextLink = MM.byId('next-lesson');
      const sameUnitNext = nextLesson && nextLesson.unit === lessonSpec.unit;
      nextLink.href = sameUnitNext ? `#lecture/${nextLesson.id}` : `#quiz/${lessonSpec.unit}`;
      MM.byId('next-lesson-label').textContent = sameUnitNext ? `Up next · Lecture ${nextLesson.lectureNum}` : `Unit ${chNum} check-in`;
      MM.byId('next-lesson-title').textContent = sameUnitNext ? nextLesson.title : `Take Unit ${chNum} Quiz`;

      const startBtnSpan = MM.byId('start-lecture')?.querySelector('span');
      if (startBtnSpan) startBtnSpan.textContent = 'Start class with voice';

      buildWhiteboard();
      buildTimelineBar();
      MM.byId('lesson-duration').textContent = MM.formatDurationLong(state.totalDuration);
      buildCoverRoadmap();
      refreshPrereqUI();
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
