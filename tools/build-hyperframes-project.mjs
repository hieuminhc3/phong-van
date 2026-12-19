import {fullNarration} from "./full-narration.mjs";
import {speechTrack} from "./storyteller-voice.mjs";
import {cinema} from "./cinema.mjs";
import { direct } from "./director.mjs";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildSceneSpecs } from "./scene-specs-phong-van.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const VIDEO_DIR = path.join(ROOT, "video");
const COMP_DIR = path.join(VIDEO_DIR, "compositions");
fs.mkdirSync(COMP_DIR, { recursive: true });

const timeline = JSON.parse(fs.readFileSync(path.join(ROOT, "kich-ban/ban-dung/timeline.json"), "utf8"));
const totalDur = Number(timeline.total_duration_sec.toFixed(3));

const byId = {};
for (const s of timeline.scenes) byId[s.id] = s;

const specs = buildSceneSpecs(byId);
for (const scene of timeline.scenes) direct(specs[scene.id], scene);

// Verify all 47 scenes have specs & all 30 characters are accounted for
const usedChars = new Set();
const usedBgs = new Set();
for (const s of timeline.scenes) {
  const sp = specs[s.id];
  if (!sp) throw new Error(`Thiếu scene spec cho ${s.id}`);
  usedBgs.add(sp.bg);
  for (const a of sp.actors || []) usedChars.add(a.slug);
}
console.log(`Verified ${timeline.scenes.length} scenes | ${usedChars.size} unique characters | ${usedBgs.size} unique backgrounds`);

const hostScenes = [];
// 1. Write 47 sub-compositions S01.html .. S47.html
for (let idx = 0; idx < timeline.scenes.length; idx += 1) {
  const s = timeline.scenes[idx];
  const sp = specs[s.id];
  const scenePayload = {
    id: s.id,
    duration: Number((Number(s.end_sec.toFixed(3))-Number(s.start_sec.toFixed(3))).toFixed(3)),
    seed: 1000 + idx * 37,
    ...sp
  };
  cinema(scenePayload);
  fullNarration(scenePayload, s, timeline.sentences);
  if (scenePayload.actors.some(a=>a.slug==="coder-ke-chuyen")) hostScenes.push(s);
  const jsonSafe = JSON.stringify(scenePayload).replace(/<\//g, "<\\/");
  const html = `<template>
  <style>
    #root {
      position: absolute;
      inset: 0;
      overflow: hidden;
    }
  </style>
  <div id="root" data-composition-id="${s.id}" data-width="1920" data-height="1080">
    <div id="mount-${s.id}" style="position:absolute;inset:0;overflow:hidden;"></div>
  </div>
  <script>
    (() => {
      const rootEl = document.getElementById("mount-${s.id}");
      const spec = ${jsonSafe};
      const tl = window.ChibiStage.buildScene(rootEl, spec);
      window.__timelines["${s.id}"] = tl;
    })();
  </script>
</template>
`;
  fs.writeFileSync(path.join(COMP_DIR, `${s.id}.html`), html, "utf8");
}
const voice = speechTrack(path.join(ROOT,timeline.audio_master),hostScenes,timeline.fps);
fs.writeFileSync(path.join(VIDEO_DIR,"assets/data/storyteller-voice.js"),"window.StorytellerVoice="+JSON.stringify(voice)+";\n");
console.log(`Generated ${timeline.scenes.length} scene sub-compositions in video/compositions/`);

// 2. Parse subtitles.srt -> video/compositions/captions.html
function parseSrtTime(ts) {
  const m = ts.trim().match(/^(\d+):(\d+):(\d+),(\d+)$/);
  if (!m) return 0;
  return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]) + Number(m[4]) / 1000;
}

const srtRaw = fs.readFileSync(path.join(ROOT, "kich-ban/ban-dung/subtitles.srt"), "utf8").trim();
const blocks = srtRaw.split(/\r?\n\r?\n+/);
const cues = [];
for (const b of blocks) {
  const lines = b.split(/\r?\n/).filter((l) => l.trim() !== "");
  if (lines.length < 3) continue;
  const times = lines[1].split("-->");
  if (times.length !== 2) continue;
  const start = Number(parseSrtTime(times[0]).toFixed(3));
  const end = Number(parseSrtTime(times[1]).toFixed(3));
  const text = lines.slice(2).join(" ").trim();
  if (end > start && text) cues.push({ start, end, text });
}

const cuesJson = JSON.stringify(cues).replace(/<\//g, "<\\/");
const captionsHtml = `<template>
  <style>
    #root {
      position: absolute;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
    }
  </style>
  <div id="root" data-composition-id="captions" data-width="1920" data-height="1080">
    <div class="caption-wrap" data-layout-allow-caption-zone="true">
      <div id="cap-box" class="caption-box" data-layout-allow-caption-zone="true"></div>
    </div>
  </div>
  <script>
    (() => {
      const box = document.getElementById("cap-box");
      const cues = ${cuesJson};
      const tl = gsap.timeline({
        paused: true,
        onUpdate: () => {
          const t = tl.time();
          let lo = 0, hi = cues.length - 1, found = null;
          while (lo <= hi) {
            const mid = (lo + hi) >> 1;
            const c = cues[mid];
            if (t < c.start) hi = mid - 1;
            else if (t >= c.end) lo = mid + 1;
            else { found = c; break; }
          }
          if (found) {
            box.textContent = found.text;
            box.style.opacity = "1";
          } else {
            box.textContent = "";
            box.style.opacity = "0";
          }
        }
      });
      box.style.opacity = "0";
      tl.set({}, {}, ${totalDur});
      window.__timelines["captions"] = tl;
    })();
  </script>
</template>
`;
fs.writeFileSync(path.join(COMP_DIR, "captions.html"), captionsHtml, "utf8");
console.log(`Generated captions.html (${cues.length} subtitle cues)`);

// 3. Detect optional BGM/SFX tracks in audio/ (added in Phase 6)
const bgmFile = path.join(ROOT, "audio/bgm_edit.wav");
const sfxFile = path.join(ROOT, "audio/sfx_edit.wav");
const extraAudioTags = [];
if (fs.existsSync(bgmFile)) {
  extraAudioTags.push(`      <audio id="bgm-master" class="clip" src="assets/audio/bgm_edit.wav" data-start="0" data-duration="${totalDur}" data-track-index="3" data-volume="0.24"></audio>`);
}
if (fs.existsSync(sfxFile)) {
  extraAudioTags.push(`      <audio id="sfx-master" class="clip" src="assets/audio/sfx_edit.wav" data-start="0" data-duration="${totalDur}" data-track-index="4" data-volume="0.85"></audio>`);
}

// 4. Write root video/index.html
const sceneHosts = timeline.scenes.map((s) => {
  const st = Number(s.start_sec.toFixed(3));
  const dur = Number((Number(s.end_sec.toFixed(3))-Number(s.start_sec.toFixed(3))).toFixed(3));
  return `      <div id="${s.id}" class="clip" data-composition-id="${s.id}" data-composition-src="compositions/${s.id}.html" data-start="${st}" data-duration="${dur}" data-track-index="1" data-track-kind="graphics" data-width="1920" data-height="1080" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:1;"></div>`;
}).join("\n");

const indexHtml = `<!doctype html>
<html
  lang="vi"
  data-composition-variables='[{"id":"channelName","type":"string","label":"Tên kênh","default":"Coder Kể Chuyện"}]'
>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <title>Phong Vân — Coder Kể Chuyện</title>
    <link rel="stylesheet" href="assets/css/stage.css" />
    <script src="assets/js/gsap.min.js"></script>
    <script src="assets/data/stage-data.js"></script>
    <script src="assets/js/story-graphics.js"></script>
    <script src="assets/js/dragon-stage.js"></script><script src="assets/js/director.js"></script>
    <script src="assets/js/cinema.js"></script><script src="assets/js/environment.js"></script>
    <script src="assets/data/storyteller-voice.js"></script><script src="assets/js/storyteller.js"></script><script src="assets/js/chibi-stage.js"></script>
    <style>
      html,
      body {
        margin: 0;
        width: 1920px;
        height: 1080px;
        overflow: hidden;
        background: #f7f6f1;
      }
      #root {
        position: relative;
        width: 1920px;
        height: 1080px;
        overflow: hidden;
      }
    </style>
  </head>
  <body>
    <div
      id="root"
      data-composition-id="main"
      data-start="0"
      data-duration="${totalDur}"
      data-fps="24"
      data-width="1920"
      data-height="1080"
    >
${sceneHosts}
      <audio id="voiceover-master" class="clip" src="assets/audio/voiceover_edit.wav" data-start="0" data-duration="${totalDur}" data-track-index="2" data-volume="1"></audio>
${extraAudioTags.join("\n")}
    </div>
    <script>
      const tl = gsap.timeline({ paused: true });
      tl.set({}, {}, ${totalDur});
      window.__timelines = window.__timelines || {};
      window.__timelines["main"] = tl;
      tl.seek(0);
    </script>
  </body>
</html>
`;
fs.writeFileSync(path.join(VIDEO_DIR, "index.html"), indexHtml, "utf8");
console.log(`Generated video/index.html (totalDuration=${totalDur}s, 47 scenes + external SRT + voiceover)`);
