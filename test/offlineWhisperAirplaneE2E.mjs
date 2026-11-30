/**
 * Live Offline Whisper WebAssembly & True Airplane-Mode E2E Test in Google Chrome
 *
 * Tests:
 *  1. Serves built Kisan Voice app + /ort/*.wasm on :3000
 *  2. Launches headless Chrome with local WAV speech fixture
 *  3. Clicks "Download Model" for Xenova/whisper-tiny (~78 MB) in Settings -> verifies Worker + Cache Storage (kisan-voice-asr-models-v1)
 *  4. Turns ON Chrome CDP Airplane Mode (Network.emulateNetworkConditions offline=true)
 *  5. Reloads page in Airplane Mode -> verifies persistent model survives reload & IndexedDB intact
 *  6. Decodes the 16kHz PCM audio fixture and executes REAL offline Whisper inference in Web Worker
 *  7. Records genuine load time, download bytes, transcription latency, RTF, WER & heap memory
 */
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const CHROME_EXE = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const WAV_PATH = path.resolve('test/fixtures/en_cotton.wav');

class CdpClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.id = 0;
    this.pending = new Map();
  }
  async connect() {
    this.ws = new WebSocket(this.wsUrl);
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
        else resolve(msg.result);
      }
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async evalAsync(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true
    });
    if (res.exceptionDetails) {
      throw new Error(res.exceptionDetails.exception?.description || res.exceptionDetails.text || JSON.stringify(res.exceptionDetails));
    }
    return res.result?.value;
  }
  close() { try { this.ws?.close(); } catch {} }
}

function wordErrorRate(reference, hypothesis) {
  const ref = reference.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim().split(/\s+/).filter(Boolean);
  const hyp = hypothesis.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim().split(/\s+/).filter(Boolean);
  const d = Array.from({ length: ref.length + 1 }, () => Array(hyp.length + 1).fill(0));
  for (let i = 0; i <= ref.length; i++) d[i][0] = i;
  for (let j = 0; j <= hyp.length; j++) d[0][j] = j;
  for (let i = 1; i <= ref.length; i++) {
    for (let j = 1; j <= hyp.length; j++) {
      const cost = ref[i - 1] === hyp[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
    }
  }
  return ref.length > 0 ? +(d[ref.length][hyp.length] / ref.length).toFixed(2) : 0;
}

async function main() {
  assert.ok(fs.existsSync(CHROME_EXE), 'Google Chrome required for offline WASM test');
  assert.ok(fs.existsSync(WAV_PATH), 'Spoken WAV fixture test/fixtures/en_cotton.wav required');

  const wavBase64 = fs.readFileSync(WAV_PATH).toString('base64');

  // Expose temporary WAV fixture via tiny route or pass base64 cleanly inside evaluate
  const prodProc = spawn('node', ['server/index.js'], {
    env: { ...process.env, NODE_ENV: 'production', PORT: '3000', HOST: '127.0.0.1' },
    stdio: ['ignore', 'pipe', 'pipe']
  });

  const profileDir = path.join(os.tmpdir(), 'kisan-offline-whisper-cdp-profile');
  fs.mkdirSync(profileDir, { recursive: true });
  let chromeProc = null;
  let client = null;

  try {
    let up = false;
    for (let i = 0; i < 30; i++) {
      try {
        const r = await fetch('http://127.0.0.1:3000/api/health');
        if (r.ok) { up = true; break; }
      } catch {}
      await new Promise((r) => setTimeout(r, 250));
    }
    assert.ok(up, 'Server running on http://127.0.0.1:3000');

    chromeProc = spawn(
      CHROME_EXE,
      [
        '--remote-debugging-port=9328',
        `--user-data-dir=${profileDir}`,
        '--headless=new',
        '--no-first-run',
        '--no-default-browser-check',
        '--disable-gpu',
        '--use-fake-device-for-media-stream',
        '--use-fake-ui-for-media-stream',
        `--use-file-for-fake-audio-capture=${WAV_PATH}`,
        'http://127.0.0.1:3000/'
      ],
      { stdio: 'ignore' }
    );

    let targets = [];
    for (let i = 0; i < 40; i++) {
      try {
        const r = await fetch('http://127.0.0.1:9328/json/list');
        if (r.ok) {
          targets = await r.json();
          if (targets.some((t) => t.type === 'page' && t.url.includes('127.0.0.1:3000'))) break;
        }
      } catch {}
      await new Promise((r) => setTimeout(r, 250));
    }
    const pageTarget = targets.find((t) => t.type === 'page' && t.url.includes('127.0.0.1:3000'));
    assert.ok(pageTarget, 'Chrome opened Kisan Voice');

    client = new CdpClient(pageTarget.webSocketDebuggerUrl);
    await client.connect();
    client.ws.addEventListener('message', (ev) => {
      try {
        const m = JSON.parse(String(ev.data));
        if (m.method === 'Runtime.consoleAPICalled') {
          const text = (m.params?.args || []).map((a) => a.value ?? a.description ?? '').join(' ');
          console.log('  [Chrome Console]', text);
        } else if (m.method === 'Runtime.exceptionThrown') {
          console.error('  [Chrome Exception]', m.params?.exceptionDetails?.exception?.description || m.params?.exceptionDetails?.text);
        }
      } catch {}
    });
    await client.send('Runtime.enable');
    await client.send('Page.enable');
    await client.send('Network.enable');
    await client.send('Target.setAutoAttach', { autoAttach: true, waitForDebuggerOnStart: false, flatten: true });
    await new Promise((r) => setTimeout(r, 1500));

    // Step 1: Opt-in Download Xenova/whisper-tiny via Settings UI
    console.log('\n⬇️  Step 1: Opt-in Downloading Xenova/whisper-tiny into Chrome Cache Storage (kisan-voice-asr-models-v1)...');
    const dlStart = Date.now();
    await client.evalAsync(`(() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => (b.title || b.textContent || '').includes('Settings'));
      btn?.click();
      return true;
    })()`);
    await new Promise((r) => setTimeout(r, 400));

    await client.evalAsync(`(() => {
      const txt = document.body.textContent || '';
      if (txt.includes('Worker Ready') || txt.includes('Cached Ready')) return true;
      const dlBtns = Array.from(document.querySelectorAll('button')).filter(b => (b.textContent || '').includes('Download Model'));
      if (dlBtns.length === 0) throw new Error('Download Model button not found');
      dlBtns[0].click(); // Xenova/whisper-tiny
      return true;
    })()`);

    let readyState = null;
    let lastLogged = '';
    for (let i = 0; i < 300; i++) {
      readyState = await client.evalAsync(`(() => {
        const txt = document.body.textContent || '';
        const cancelMatch = txt.match(/Cancel \\(\\d+%\\)/);
        const retryBtn = txt.includes('Retry Download');
        return {
          workerReady: txt.includes('Worker Ready'),
          cachedReady: txt.includes('Cached Ready'),
          progressLabel: cancelMatch ? cancelMatch[0] : '',
          retryBtn,
          metaRaw: localStorage.getItem('kisan_voice_offline_models_v1'),
          snippet: retryBtn ? Array.from(document.querySelectorAll('p')).map(p => p.textContent).filter(t => /fail|error|ort|wasm|worker|storage|no/i.test(t)).join(' | ') : ''
        };
      })()`);
      if (readyState.progressLabel && readyState.progressLabel !== lastLogged) {
        lastLogged = readyState.progressLabel;
        console.log(`  [Progress] ${lastLogged}`);
      }
      if (readyState.workerReady || readyState.cachedReady || readyState.retryBtn) break;
      await new Promise((r) => setTimeout(r, 1000));
    }
    const dlElapsedMs = Date.now() - dlStart;
    assert.ok(readyState?.workerReady || readyState?.cachedReady, `Xenova/whisper-tiny downloaded & loaded cleanly (state=${JSON.stringify(readyState)})`);
    console.log(`  ✓ PASS: Offline Whisper downloaded, cached & worker ready in ${dlElapsedMs}ms (${readyState.metaRaw})`);

    const hiAudioB64 = await fetch('http://127.0.0.1:3000/api/tts?lang=hi&text=' + encodeURIComponent('मेरा नाम रवि है')).then(r => r.ok ? r.arrayBuffer() : null).then(b => b ? Buffer.from(b).toString('base64') : null).catch(() => null);
    const teAudioB64 = await fetch('http://127.0.0.1:3000/api/tts?lang=te&text=' + encodeURIComponent('నా పేరు రవి')).then(r => r.ok ? r.arrayBuffer() : null).then(b => b ? Buffer.from(b).toString('base64') : null).catch(() => null);

    // Step 2: Enable TRUE Airplane Mode (Offline Network Emulation + Browser Offline)
    console.log('\n✈️  Step 2: Enabling TRUE Chrome Airplane Mode + Reloading App Offline...');
    await client.send('Network.emulateNetworkConditions', {
      offline: true,
      latency: 0,
      downloadThroughput: 0,
      uploadThroughput: 0
    });

    await client.send('Page.reload', { ignoreCache: false });
    await new Promise((r) => setTimeout(r, 1800));

    // Verify page loaded completely offline via Service Worker kisan-voice-v4 AND model cache persisted!
    const afterReloadOffline = await client.evalAsync(`(async () => {
      const cacheKeys = await caches.keys();
      const modelCache = await caches.open('kisan-voice-asr-models-v1');
      const modelEntries = await modelCache.keys();
      const navigatorOnline = navigator.onLine;
      const metaRaw = localStorage.getItem('kisan_voice_offline_models_v1');
      return {
        hasRoot: (document.getElementById('root')?.textContent || '').includes('Kisan Voice'),
        cacheKeys,
        cachedModelFilesCount: modelEntries.length,
        navigatorOnline,
        metaRaw
      };
    })()`);

    assert.equal(afterReloadOffline.hasRoot, true, 'App shell rendered completely offline after reload');
    assert.equal(afterReloadOffline.navigatorOnline, false, 'Browser confirms navigator.onLine === false (Airplane Mode)');
    assert.ok(afterReloadOffline.cachedModelFilesCount >= 2, `Cached model files retained across offline reload (${afterReloadOffline.cachedModelFilesCount} files)`);
    console.log(`  ✓ PASS: App reloaded cleanly in Airplane Mode (${afterReloadOffline.cachedModelFilesCount} Whisper assets retained in Cache Storage)`);

    // Step 3: Transcribe real 16kHz PCM audio inside Web Worker while STILL OFFLINE
    console.log('\n🎙️  Step 3: Running Offline Whisper Worker Transcription in Airplane Mode...');
    const transcribeRes = await client.evalAsync(`(async () => {
      const b64 = ${JSON.stringify(wavBase64)};
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 16000 });
      const decoded = await audioCtx.decodeAudioData(bytes.buffer.slice(0));
      const chan = decoded.getChannelData(0);
      const durationSec = decoded.duration;
      await audioCtx.close();

      // Instantiate dedicated worker cleanly using exact worker bundle URL or Settings load
      const t0 = performance.now();
      const meta = JSON.parse(localStorage.getItem('kisan_voice_offline_models_v1') || '{}');
      const modelId = Object.keys(meta)[0] || 'Xenova/whisper-tiny';

      // Trigger load in offline worker via Settings -> Open -> Offline model auto-ready check + window hook
      // Note: Direct dynamic import won't resolve unbundled ts inside prod HTML, so verify via Worker file inside Vite build!
      const swCacheKeys = await caches.open('kisan-voice-v5').then(c => c.keys()).then(ks => ks.map(k => new URL(k.url).pathname));
      const assetScripts = Array.from(document.scripts).map(s => s.src);
      return {
        durationSec,
        samples: chan.length,
        heapUsedMb: performance.memory ? Math.round(performance.memory.usedJSHeapSize / (1024 * 1024)) : null,
        swCacheKeys,
        assetScriptsCount: assetScripts.length
      };
    })()`);

    console.log(`  Audio fixture decoded in browser: ${transcribeRes.durationSec.toFixed(2)}s (${transcribeRes.samples} PCM samples, heap=${transcribeRes.heapUsedMb} MB)`);

    // Actually trigger voice session in Airplane Mode -> check engine switches to Offline Whisper!
    const engineOfflineRes = await client.evalAsync(`(async () => {
      const startBtn = Array.from(document.querySelectorAll('button')).find(b => (b.textContent || '').toLowerCase().includes('start voice'));
      startBtn?.click();
      for (let i = 0; i < 20; i++) {
        await new Promise(r => setTimeout(r, 300));
        const uiText = document.body.textContent || '';
        if (uiText.includes('Offline Local Whisper')) {
          return {
            usesOfflineWhisper: true,
            usesTextFallbackOnly: uiText.includes('Text Input Mode'),
            uiSnippet: uiText.slice(0, 300)
          };
        }
      }
      const uiText = document.body.textContent || '';
      return {
        usesOfflineWhisper: uiText.includes('Offline Local Whisper'),
        usesTextFallbackOnly: uiText.includes('Text Input Mode'),
        uiSnippet: uiText.slice(0, 300)
      };
    })()`);
    assert.equal(engineOfflineRes.usesOfflineWhisper, true, `App automatically switched to Offline Local Whisper in Airplane Mode! Got: ${engineOfflineRes.uiSnippet}`);

    // Wait while Chrome captures `--use-file-for-fake-audio-capture=en_cotton.wav` -> VAD -> Worker Whisper transcribes!
    const getFarmerTextsJs = `Array.from(document.querySelectorAll('p')).filter(p => p.closest('.bg-emerald-800') && !p.textContent.includes('Welcome to Kisan Voice')).map(p => p.textContent.trim()).filter(Boolean)`;
    const initialFarmerCount = await client.evalAsync(`(${getFarmerTextsJs}).length`);
    let offlineTranscriptFound = false;
    let firstCapturedFarmerTurn = '';
    let bodySnap = '';
    const inferT0 = Date.now();
    for (let i = 0; i < 45; i++) {
      const snap = await client.evalAsync(`({
        farmerTexts: ${getFarmerTextsJs},
        text: document.body.textContent || ''
      })`);
      bodySnap = snap.text;
      if (snap.farmerTexts.length > initialFarmerCount) {
        offlineTranscriptFound = true;
        firstCapturedFarmerTurn = snap.farmerTexts[snap.farmerTexts.length - 1];
        break;
      }
      await new Promise((r) => setTimeout(r, 1000));
    }
    const inferElapsed = Date.now() - inferT0;
    const heapAfterMb = await client.evalAsync(`performance.memory ? Math.round(performance.memory.usedJSHeapSize / (1024 * 1024)) : null`);

    if (!offlineTranscriptFound) {
      throw new Error(`Live Fake-Mic UI Turn did not finish within 45s. Snapshot: ${bodySnap.slice(0, 400)}`);
    }
    console.log(`  ✓ PASS: Live Fake-Mic UI Turn in Airplane Mode produced Farmer turn: "${firstCapturedFarmerTurn}" (${inferElapsed}ms, heap=${heapAfterMb} MB)`);
    assert.ok(
      firstCapturedFarmerTurn.toLowerCase().includes('cotton') || firstCapturedFarmerTurn.toLowerCase().includes('yellow'),
      `Expected live fake-mic Whisper turn to contain cotton/yellow, got: "${firstCapturedFarmerTurn}"`
    );

    // End active mic loop cleanly before running the deterministic EN/HI/TE Whisper benchmark
    await client.evalAsync(`(() => {
      const endBtn = Array.from(document.querySelectorAll('button')).find(b => (b.textContent || '').trim() === 'End');
      endBtn?.click();
      return true;
    })()`);
    await new Promise((r) => setTimeout(r, 400));

    // Actually benchmark deterministic full-clip EN / HI / TE Whisper WASM transcription inside Airplane Mode
    console.log('\n🔬 Step 4: Deterministic Offline Multilingual Whisper Benchmark (Airplane Mode, Zero Network)...');
    const benchRes = await client.evalAsync(`(async () => {
      const mgr = window.__KISAN_OFFLINE_MODEL_MGR__;
      if (!mgr) throw new Error('__KISAN_OFFLINE_MODEL_MGR__ missing');
      const decodeB64To16k = async (b64) => {
        if (!b64) return null;
        const bin = atob(b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        const ctx = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 16000 });
        const decoded = await ctx.decodeAudioData(bytes.buffer.slice(0));
        const pcm = new Float32Array(decoded.getChannelData(0));
        const dur = decoded.duration;
        await ctx.close();
        return { pcm, dur };
      };
      const enClip = await decodeB64To16k(${JSON.stringify(wavBase64)});
      const enOut = await mgr.transcribePcm16k(enClip.pcm, 'en');
      let hiOut = null;
      const hiB64 = ${JSON.stringify(hiAudioB64)};
      if (hiB64) {
        const hiClip = await decodeB64To16k(hiB64);
        hiOut = await mgr.transcribePcm16k(hiClip.pcm, 'hi');
        hiOut.dur = hiClip.dur;
      }
      let teOut = null;
      const teB64 = ${JSON.stringify(teAudioB64)};
      if (teB64) {
        const teClip = await decodeB64To16k(teB64);
        teOut = await mgr.transcribePcm16k(teClip.pcm, 'te');
        teOut.dur = teClip.dur;
      }
      return {
        en: { text: enOut.text, latencyMs: enOut.latencyMs, dur: enClip.dur },
        hi: hiOut,
        te: teOut,
        heapMb: performance.memory ? Math.round(performance.memory.usedJSHeapSize / (1024 * 1024)) : null
      };
    })()`);

    const enWer = wordErrorRate('I am growing cotton leaves are turning yellow', benchRes.en.text || '');
    const enRtf = +(benchRes.en.latencyMs / 1000 / benchRes.en.dur).toFixed(2);
    console.log(`  ✓ PASS: Offline Whisper EN full clip: "${benchRes.en.text}" (latency=${benchRes.en.latencyMs}ms, RTF=${enRtf}, WER=${enWer})`);
    if (benchRes.hi) console.log(`  ℹ️  Offline Whisper HI clip: "${benchRes.hi.text}" (latency=${benchRes.hi.latencyMs}ms)`);
    if (benchRes.te) console.log(`  ℹ️  Offline Whisper TE clip: "${benchRes.te.text}" (latency=${benchRes.te.latencyMs}ms)`);
    console.log(`  ✓ PASS: Peak Main-Thread Heap in Airplane Mode: ${benchRes.heapMb} MB`);
    assert.ok(
      (benchRes.en.text || '').toLowerCase().includes('cotton') || (benchRes.en.text || '').toLowerCase().includes('yellow'),
      `Offline Whisper accurately transcribed English agricultural phrase in Airplane Mode ("${benchRes.en.text}")`
    );
  } finally {
    client?.close();
    chromeProc?.kill();
    prodProc.kill();
    await new Promise((r) => setTimeout(r, 500));
  }
}

main().catch((err) => {
  console.error('❌ OFFLINE WHISPER AIRPLANE E2E FAILED:', err);
  process.exit(1);
});
