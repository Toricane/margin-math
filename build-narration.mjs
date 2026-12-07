// Content-hash incremental narration builder for Margin Math.
// Discovers all declarative lesson files under content/**, validates every choreography cue
// phrase at build time, skips unchanged MP3 clips via SHA-256 hash cache, and synthesizes
// only new/modified beats using Microsoft Edge Neural (en-CA-ClaraNeural, -8%).
// Usage: node build-narration.mjs [--force]

import { readFile, writeFile, mkdir, rm, readdir, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';

const require = createRequire(import.meta.url);
const { MsEdgeTTS, OUTPUT_FORMAT } = require('msedge-tts');

const VOICE = process.env.TTS_VOICE || 'en-CA-ClaraNeural';
const RATE = process.env.TTS_RATE || '-8%';
const FORCE = process.argv.includes('--force');
const ROOT = path.resolve(process.env.PROJECT_ROOT || '.');

// 1. Load all declarative lesson modules from content/
async function loadLessons() {
  const lessons = [];
  const ctx = {
    window: {},
    MM: {
      defineLesson(spec) {
        lessons.push({ ...spec, beats: spec.blocks.filter((b) => b.type === 'beat') });
      },
      defineQuestionTemplate() {},
      registerCourse() {},
    },
  };
  ctx.window.MM = ctx.MM;

  const contentDir = path.join(ROOT, 'content');
  const entries = await readdir(contentDir, { withFileTypes: true });
  for (const ent of entries) {
    if (!ent.isDirectory()) continue;
    const files = (await readdir(path.join(contentDir, ent.name)))
      .filter((f) => f.endsWith('.js') && f !== 'questions.js')
      .sort();
    for (const f of files) {
      const code = await readFile(path.join(contentDir, ent.name, f), 'utf8');
      vm.runInNewContext(code, ctx);
    }
  }
  return lessons;
}

// 2. Validate that every phrase in notes, visuals, and breaths matches verbatim in spoken text
function validateLessonCues(lessons) {
  const missing = [];
  for (const l of lessons) {
    l.beats.forEach((beat, idx) => {
      const check = (kind, phrase) => {
        if (phrase && !beat.spoken.includes(phrase)) {
          missing.push(`${l.id} beat ${idx + 1} (${kind}): "${phrase}"`);
        }
      };
      for (const n of beat.notes ?? []) {
        check('note', n.phrase);
        for (const s of n.steps ?? []) check('step', s.phrase);
        for (const c of n.cues ?? []) check('widget-cue', c.phrase);
      }
      for (const v of beat.visuals ?? []) {
        for (const [p] of v.cues ?? []) check(`visual:${v.id}`, p);
      }
      for (const [p] of beat.breaths ?? []) check('breath', p);
    });
  }
  if (missing.length) {
    throw new Error(`Choreography cue mismatch(es) found:\n  - ${missing.join('\n  - ')}`);
  }
}

function hashBeat(spoken) {
  return createHash('sha256').update(`${VOICE}|${RATE}|${spoken}`).digest('hex').slice(0, 12);
}

function alignWordBoundaries(text, metadata) {
  const words = [];
  let cursor = 0;
  const lowerText = text.toLowerCase();
  for (const item of metadata) {
    if (item.Type !== 'WordBoundary') continue;
    const rawWord = item.Data?.text?.Text;
    if (!rawWord) continue;
    const ms = Math.round(item.Data.Offset / 10000);
    const needle = rawWord.toLowerCase();
    let idx = lowerText.indexOf(needle, cursor);
    if (idx < 0) {
      const clean = needle.replace(/[^a-z0-9]/g, '');
      idx = clean ? lowerText.indexOf(clean, cursor) : -1;
    }
    if (idx >= 0) {
      const end = idx + rawWord.length;
      words.push([ms, Math.min(text.length, end)]);
      cursor = end;
    } else if (words.length) {
      words.push([ms, words[words.length - 1][1]]);
    }
  }
  return words;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let sharedTts = null;

async function getClient() {
  if (!sharedTts) {
    sharedTts = new MsEdgeTTS({ connectionTimeoutMs: 15000, synthesisTimeoutMs: 40000 });
    await sharedTts.setMetadata(VOICE, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3, {
      wordBoundaryEnabled: true,
    });
  }
  return sharedTts;
}

function resetClient() {
  if (sharedTts) {
    try { sharedTts.close(); } catch {}
    sharedTts = null;
  }
}

async function synthesizeClip(name, text, targetMp3) {
  for (let attempt = 1; attempt <= 6; attempt++) {
    const tmpDir = path.join(os.tmpdir(), `margin-math-tts-${name}-${Date.now()}`);
    await mkdir(tmpDir, { recursive: true });
    try {
      const tts = await getClient();
      const { audioFilePath, metadataFilePath } = await tts.toFile(tmpDir, text, { rate: RATE });
      const meta = JSON.parse(await readFile(metadataFilePath, 'utf8'));
      const words = alignWordBoundaries(text, meta?.Metadata ?? []);
      if (words.length < 4) throw new Error(`Too few word boundaries (${words.length})`);
      const mp3Bytes = await readFile(audioFilePath);
      await writeFile(targetMp3, mp3Bytes);
      return { words, bytes: mp3Bytes.length };
    } catch (err) {
      resetClient();
      if (attempt === 6) throw err;
      await sleep(attempt * 2000);
    } finally {
      await rm(tmpDir, { recursive: true, force: true }).catch(() => {});
    }
  }
}

const lessons = await loadLessons();
validateLessonCues(lessons);
console.log(`Validated all choreography cues across ${lessons.length} lessons.`);

// Load existing narration.js cache so unchanged clips are skipped
let existing = {};
try {
  const prevSrc = await readFile(path.join(ROOT, 'narration.js'), 'utf8');
  const ctx = {};
  vm.runInNewContext(`${prevSrc}; this.narration = narration;`, ctx);
  existing = ctx.narration || {};
} catch { /* fresh build */ }

const audioDir = path.join(ROOT, 'audio');
await mkdir(audioDir, { recursive: true });

const result = {};
let generatedCount = 0;
let cachedCount = 0;

try {
  for (const lesson of lessons) {
    result[lesson.id] = [];
    for (let i = 0; i < lesson.beats.length; i++) {
      const name = `${lesson.id}-${i + 1}`;
      const text = lesson.beats[i].spoken;
      const hash = hashBeat(text);
      const targetMp3 = path.join(audioDir, `${name}.mp3`);
      const prevEntry = existing[lesson.id]?.[i];
      const mp3Exists = await stat(targetMp3).then((s) => s.size > 1000).catch(() => false);

      if (!FORCE && mp3Exists && prevEntry?.words?.length && (!prevEntry.hash || prevEntry.hash === hash)) {
        result[lesson.id].push({ src: `audio/${name}.mp3`, hash, words: prevEntry.words });
        cachedCount++;
        continue;
      }

      const { words, bytes } = await synthesizeClip(name, text, targetMp3);
      result[lesson.id].push({ src: `audio/${name}.mp3`, hash, words });
      generatedCount++;
      console.log(`Generated ${name}.mp3 — ${words.length} words (${Math.round(bytes / 1024)} KB)`);
      await sleep(250);
    }
    // Checkpoint narration.js after each lesson so completed clips are always cached
    await writeFile(path.join(ROOT, 'narration.js'), `const narration = ${JSON.stringify({ ...existing, ...result })};\n`, 'utf8');
  }
} finally {
  resetClient();
}

await writeFile(path.join(ROOT, 'narration.js'), `const narration = ${JSON.stringify(result)};\n`, 'utf8');
console.log(`Done: ${generatedCount} generated, ${cachedCount} cached. Updated narration.js.`);
