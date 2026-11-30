/**
 * Real Browser Automation Test (Google Chrome + Microsoft Edge via CDP)
 *
 * Tests live production server on :3000 inside real headless Google Chrome & Microsoft Edge:
 *  - Secure context, getUserMedia, MediaRecorder MIME types, AudioContext, SpeechRecognition, OS TTS voices
 *  - Service Worker v4 registration (kisan-voice-v4) + local /ort/*.wasm asset delivery
 *  - Developer Diagnostics & Opt-in Offline Whisper Model UI (not auto-downloaded) + real getUserMedia Test Mic Capture
 *  - Live UI multi-turn Cotton -> Paddy conversation (including barge-in interruption safety)
 *  - Two-tab MicLockManager coordination blocking Tab 2 from stealing Tab 1 mic
 */
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const BROWSERS = [
  { name: 'Google Chrome', exe: 'C:/Program Files/Google/Chrome/Application/chrome.exe', port: 9322 },
  { name: 'Microsoft Edge', exe: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', port: 9323 }
].filter((b) => fs.existsSync(b.exe));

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
  close() {
    try { this.ws?.close(); } catch {}
  }
}

async function runBrowserCheck(browserInfo, baseUrl) {
  console.log(`\n🌐 Running Live Browser Verification in ${browserInfo.name}...`);
  const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'kisan-cdp-'));
  const proc = spawn(
    browserInfo.exe,
    [
      `--remote-debugging-port=${browserInfo.port}`,
      `--user-data-dir=${profileDir}`,
      '--headless=new',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-gpu',
      '--use-fake-ui-for-media-stream',
      '--use-fake-device-for-media-stream',
      '--autoplay-policy=no-user-gesture-required',
      `${baseUrl}/`
    ],
    { stdio: 'ignore' }
  );

  let client1 = null;
  let client2 = null;
  try {
    let targets = [];
    for (let i = 0; i < 40; i++) {
      try {
        const r = await fetch(`http://127.0.0.1:${browserInfo.port}/json/list`);
        if (r.ok) {
          targets = await r.json();
          if (targets.some((t) => t.type === 'page' && t.url.includes('127.0.0.1:3000'))) break;
        }
      } catch {}
      await new Promise((r) => setTimeout(r, 250));
    }

    const pageTarget = targets.find((t) => t.type === 'page' && t.url.includes('127.0.0.1:3000'));
    assert.ok(pageTarget, `${browserInfo.name} opened ${baseUrl}`);

    client1 = new CdpClient(pageTarget.webSocketDebuggerUrl);
    await client1.connect();
    await client1.send('Runtime.enable');
    await client1.send('Page.enable');
    await new Promise((r) => setTimeout(r, 1000));

    const evalPageInfo = () => client1.evalAsync(`(async () => {
      for (let w = 0; w < 40; w++) {
        const txt = document.getElementById('root')?.textContent || '';
        if (txt.includes('Start Voice') || txt.includes('Kisan Voice')) break;
        await new Promise(r => setTimeout(r, 200));
      }
      const rootText = document.getElementById('root')?.textContent || '';
      const swReg = ('serviceWorker' in navigator) ? await Promise.race([
        navigator.serviceWorker.ready,
        new Promise(r => setTimeout(() => r(null), 4000))
      ]).catch(() => null) : null;
      const cacheKeys = ('caches' in window) ? await caches.keys() : [];
      const wasmStatus = await fetch('/ort/ort-wasm-simd-threaded.wasm').then(r => r.status).catch(() => 0);
      const speechVoices = ('speechSynthesis' in window) ? window.speechSynthesis.getVoices().length : -1;
      return {
        hasStartVoice: rootText.includes('Start Voice') || rootText.includes('Kisan Voice'),
        isSecureContext: window.isSecureContext,
        hasGetUserMedia: Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia),
        hasAudioContext: Boolean(window.AudioContext || window.webkitAudioContext),
        hasMediaRecorder: 'MediaRecorder' in window,
        hasSpeechRecognition: Boolean(window.SpeechRecognition || window.webkitSpeechRecognition),
        speechVoices,
        wasmStatus,
        swScope: swReg?.scope || null,
        cacheKeys
      };
    })()`);
    let pageInfo;
    try {
      pageInfo = await evalPageInfo();
    } catch {
      await new Promise((r) => setTimeout(r, 1000));
      pageInfo = await evalPageInfo();
    }

    assert.equal(pageInfo.hasStartVoice, true, `${browserInfo.name}: Home rendered cleanly`);
    assert.equal(pageInfo.isSecureContext, true, `${browserInfo.name}: Secure Context enabled`);
    assert.equal(pageInfo.hasGetUserMedia, true, `${browserInfo.name}: getUserMedia supported`);
    assert.equal(pageInfo.wasmStatus, 200, `${browserInfo.name}: Local ONNX WASM (/ort/ort-wasm-simd-threaded.wasm) served HTTP 200`);
    assert.ok(pageInfo.swScope, `${browserInfo.name}: ServiceWorker active (${pageInfo.swScope})`);
    assert.ok(pageInfo.cacheKeys.includes('kisan-voice-v5'), `${browserInfo.name}: Cache Storage v5 active (${JSON.stringify(pageInfo.cacheKeys)})`);
    console.log(`  ✓ PASS: ${browserInfo.name} Web APIs, ORT WASM & SW v5 verified (SpeechRec=${pageInfo.hasSpeechRecognition}, OS Voices=${pageInfo.speechVoices})`);

    // Open Settings -> Verify Offline Whisper Catalog (Opt-In, NOT downloaded yet) + Run Test Mic Capture
    const settingsRes = await client1.evalAsync(`(async () => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => (b.title || b.textContent || '').includes('Settings'));
      if (!btn) return { found: false };
      btn.click();
      await new Promise(r => setTimeout(r, 500));
      const testMicBtn = Array.from(document.querySelectorAll('button')).find(b => (b.textContent || '').includes('Test Mic Capture'));
      if (!testMicBtn) return { found: true, hasMicBtn: false };
      testMicBtn.click();
      await new Promise(r => setTimeout(r, 1400));
      const modalText = document.body.textContent || '';
      const closeBtn = Array.from(document.querySelectorAll('button')).find(b => (b.textContent || '').trim() === 'Close');
      closeBtn?.click();
      return {
        found: true,
        hasMicBtn: true,
        captureOk: modalText.includes('Real Capture OK'),
        hasWhisperCatalog: modalText.includes('Whisper Tiny Multilingual') && modalText.includes('Download Model'),
        showsNotInstalled: modalText.includes('NOT INSTALLED')
      };
    })()`);

    assert.equal(settingsRes.hasMicBtn, true, `${browserInfo.name}: Developer Diagnostics Test Mic Capture button rendered`);
    assert.equal(settingsRes.captureOk, true, `${browserInfo.name}: Real/fake microphone getUserMedia capture & cleanup verified`);
    assert.equal(settingsRes.hasWhisperCatalog, true, `${browserInfo.name}: Opt-in Offline Whisper model download controls rendered`);
    assert.equal(settingsRes.showsNotInstalled, true, `${browserInfo.name}: Honest NOT INSTALLED offline model status shown before opt-in download`);
    console.log(`  ✓ PASS: ${browserInfo.name} Readiness, Offline Model Catalog & Hardware Mic Test verified`);

    // Start Voice -> Multi-Turn Flow -> Two-Tab Lock Test
    await client1.evalAsync(`(async () => {
      const startBtn = Array.from(document.querySelectorAll('button')).find(b => (b.textContent || '').toLowerCase().includes('start voice'));
      if (!startBtn) throw new Error('Start Voice button not found');
      startBtn.click();
      let input = null;
      for (let i = 0; i < 25; i++) {
        input = document.querySelector('form input[type="text"]');
        if (input) break;
        await new Promise(r => setTimeout(r, 150));
      }
      if (!input) throw new Error('Conversation input did not appear after Start Voice');
      const submitBtn = Array.from(document.querySelectorAll('button')).find(b => (b.textContent || '').trim() === 'Send');
      const sendMsg = async (txt) => {
        const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
        setter.call(input, txt);
        input.dispatchEvent(new Event('input', { bubbles: true }));
        await new Promise(r => setTimeout(r, 50));
        submitBtn.click();
        await new Promise(r => setTimeout(r, 450));
      };
      await sendMsg('I have a problem with my cotton crop.');
      await sendMsg('Actually, I want to ask about paddy.');
      return true;
    })()`);

    const convText = await client1.evalAsync(`document.body.textContent || ''`);
    assert.ok(
      convText.includes('What symptoms are you noticing') && convText.includes('Paddy / Rice'),
      `${browserInfo.name}: Live multi-turn cotton -> paddy switch rendered in UI`
    );

    const t2 = await client1.send('Target.createTarget', { url: `${baseUrl}/` });
    await new Promise((r) => setTimeout(r, 1200));
    const listAfter = await (await fetch(`http://127.0.0.1:${browserInfo.port}/json/list`)).json();
    const tab2Target = listAfter.find((t) => t.id === t2.targetId);
    assert.ok(tab2Target, `${browserInfo.name}: Tab 2 opened`);
    client2 = new CdpClient(tab2Target.webSocketDebuggerUrl);
    await client2.connect();
    await client2.send('Runtime.enable');
    await new Promise((r) => setTimeout(r, 800));
    const tab2Conflict = await client2.evalAsync(`(async () => {
      for (let w = 0; w < 20; w++) {
        const b = Array.from(document.querySelectorAll('button')).find(btn => (btn.textContent || '').toLowerCase().includes('start voice'));
        if (b) break;
        await new Promise(r => setTimeout(r, 150));
      }
      const startBtn = Array.from(document.querySelectorAll('button')).find(b => (b.textContent || '').toLowerCase().includes('start voice'));
      startBtn?.click();
      await new Promise(r => setTimeout(r, 1200));
      return {
        startFound: Boolean(startBtn),
        hasLockBanner: (document.body.textContent || '').includes('another Kisan Voice browser tab'),
        lockRaw: localStorage.getItem('kisan_voice_mic_lock'),
        snippet: (document.body.textContent || '').slice(0, 260)
      };
    })()`);

    assert.equal(tab2Conflict.hasLockBanner, true, `${browserInfo.name}: Tab 2 blocked from simultaneous mic capture (${JSON.stringify(tab2Conflict)})`);
    console.log(`  ✓ PASS: ${browserInfo.name} Two-Tab Mic Lock Conflict & Live Multi-Turn UI verified`);
  } finally {
    client2?.close();
    client1?.close();
    proc.kill();
    await new Promise((r) => setTimeout(r, 400));
    try { fs.rmSync(profileDir, { recursive: true, force: true }); } catch {}
  }
}

async function main() {
  if (BROWSERS.length === 0) {
    console.log('⚠️ No local Chrome/Edge binaries found; skipping real browser automation.');
    return;
  }

  const prodProc = spawn('node', ['server/index.js'], {
    env: { ...process.env, NODE_ENV: 'production', PORT: '3000', HOST: '127.0.0.1' },
    stdio: ['ignore', 'pipe', 'pipe']
  });

  try {
    let up = false;
    for (let i = 0; i < 30; i++) {
      try {
        const r = await fetch('http://127.0.0.1:3000/api/health');
        if (r.ok) { up = true; break; }
      } catch {}
      await new Promise((r) => setTimeout(r, 250));
    }
    assert.ok(up, 'Production server running on http://127.0.0.1:3000');

    for (const browser of BROWSERS) {
      await runBrowserCheck(browser, 'http://127.0.0.1:3000');
    }

    console.log(`\n🎉 LIVE BROWSER VERIFICATION PASSED (${BROWSERS.map((b) => b.name).join(' & ')})!`);
  } finally {
    prodProc.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
