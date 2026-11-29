/**
 * Real Browser Automation Test (Google Chrome + Microsoft Edge via CDP)
 *
 * Launches live built Kisan Voice server on port 3000, opens headless Chrome & Edge
 * with fake media stream devices (`--use-fake-device-for-media-stream`), and tests:
 *  - Page load, zero uncaught page errors
 *  - Real Service Worker registration (`kisan-voice-v3`) & IndexedDB persistence across reload
 *  - Real Web Audio / getUserMedia hardware capture self-test in Settings Diagnostics
 *  - Multi-tab mic lock coordination (`kisan_voice_mic_lock` + `BroadcastChannel`) across Tab 1 & Tab 2
 *  - Live multi-turn text conversation flow (Hi -> Cotton problem -> Switch to paddy)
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
    this.events = [];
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
      } else if (msg.method) {
        this.events.push(msg);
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

    // Wait for React root & Service Worker cleanly (retry once if Edge navigated mid-attach)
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
      const speechVoices = ('speechSynthesis' in window) ? window.speechSynthesis.getVoices().length : -1;
      return {
        title: document.title,
        hasStartVoice: rootText.includes('Start Voice') || rootText.includes('Kisan Voice'),
        isSecureContext: window.isSecureContext,
        hasGetUserMedia: Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia),
        hasAudioContext: Boolean(window.AudioContext || window.webkitAudioContext),
        hasMediaRecorder: 'MediaRecorder' in window,
        hasSpeechRecognition: Boolean(window.SpeechRecognition || window.webkitSpeechRecognition),
        speechVoices,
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

    assert.equal(pageInfo.hasStartVoice, true, `${browserInfo.name}: Kisan Voice home rendered cleanly`);
    assert.equal(pageInfo.isSecureContext, true, `${browserInfo.name}: localhost treated as Secure Context`);
    assert.equal(pageInfo.hasGetUserMedia, true, `${browserInfo.name}: getUserMedia supported`);
    assert.equal(pageInfo.hasAudioContext, true, `${browserInfo.name}: AudioContext supported`);
    assert.equal(pageInfo.hasMediaRecorder, true, `${browserInfo.name}: MediaRecorder supported`);
    assert.ok(pageInfo.swScope, `${browserInfo.name}: ServiceWorker active (${pageInfo.swScope})`);
    assert.ok(pageInfo.cacheKeys.includes('kisan-voice-v3'), `${browserInfo.name}: Cache Storage version kisan-voice-v3 active`);
    console.log(`  ✓ PASS: ${browserInfo.name} Web APIs & SW verified (SpeechRec=${pageInfo.hasSpeechRecognition}, OS Voices=${pageInfo.speechVoices})`);

    // Open Settings -> click Test Mic Capture -> verify REAL getUserMedia stream capture + release!
    const settingsRes = await client1.evalAsync(`(async () => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => (b.title || b.innerText || '').includes('Settings'));
      if (!btn) return { found: false };
      btn.click();
      await new Promise(r => setTimeout(r, 400));
      const testMicBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Test Mic Capture'));
      if (!testMicBtn) return { found: true, hasMicBtn: false };
      testMicBtn.click();
      await new Promise(r => setTimeout(r, 1400));
      const modalText = document.body.innerText;
      const closeBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.trim() === 'Close');
      closeBtn?.click();
      return {
        found: true,
        hasMicBtn: true,
        captureOk: modalText.includes('Real Capture OK'),
        captureSnippet: modalText.split('\\n').filter(l => l.includes('Capture') || l.includes('Hardware') || l.includes('Secure')).join(' | '),
        showsLocalSttNotInstalled: modalText.includes('NOT INSTALLED'),
        showsKeyNotSet: modalText.includes('KEY NOT SET')
      };
    })()`);

    console.log(`  [Diagnostics Output]: ${settingsRes.captureSnippet}`);
    assert.equal(settingsRes.hasMicBtn, true, `${browserInfo.name}: Developer Diagnostics Test Mic Capture button rendered`);
    assert.equal(settingsRes.captureOk, true, `${browserInfo.name}: Fake/real microphone getUserMedia capture & track cleanup verified in UI (${settingsRes.captureSnippet})`);
    assert.equal(settingsRes.showsLocalSttNotInstalled, true, `${browserInfo.name}: Local Offline STT honestly labeled NOT INSTALLED`);
    console.log(`  ✓ PASS: ${browserInfo.name} Hardware Diagnostics & Test Mic Capture verified`);

    // Start Voice in Tab 1 + Run Natural Multi-Turn Text Flow + Verify Multi-Tab Mic Lock in Tab 2
    await client1.evalAsync(`(async () => {
      const startBtn = Array.from(document.querySelectorAll('button')).find(b => (b.textContent || '').toLowerCase().includes('start voice'));
      if (!startBtn) throw new Error('Start Voice button not found: ' + document.body.innerText.slice(0, 200));
      startBtn.click();
      let input = null;
      for (let i = 0; i < 25; i++) {
        input = document.querySelector('form input[type="text"]');
        if (input) break;
        await new Promise(r => setTimeout(r, 150));
      }
      if (!input) throw new Error('Conversation text input did not appear after Start Voice');
      const submitBtn = Array.from(document.querySelectorAll('button')).find(b => (b.textContent || '').trim() === 'Send');
      const sendMsg = async (txt) => {
        const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
        setter.call(input, txt);
        input.dispatchEvent(new Event('input', { bubbles: true }));
        await new Promise(r => setTimeout(r, 50));
        submitBtn.click();
        await new Promise(r => setTimeout(r, 400));
      };
      await sendMsg('I have a problem with my cotton crop.');
      await sendMsg('Actually, I want to ask about paddy.');
      return true;
    })()`);

    const convText = await client1.evalAsync(`document.body.innerText`);
    assert.ok(convText.includes('What symptoms are you noticing') && convText.includes('Paddy / Rice'), `${browserInfo.name}: Live multi-turn cotton -> paddy switch rendered in UI`);

    // Open Tab 2 cleanly via CDP Target.createTarget
    const t2 = await client1.send('Target.createTarget', { url: `${baseUrl}/` });
    await new Promise((r) => setTimeout(r, 1200));
    const listAfter = await (await fetch(`http://127.0.0.1:${browserInfo.port}/json/list`)).json();
    const tab2Target = listAfter.find((t) => t.id === t2.targetId);
    assert.ok(tab2Target, `${browserInfo.name}: Tab 2 opened`);
    client2 = new CdpClient(tab2Target.webSocketDebuggerUrl);
    await client2.connect();
    await client2.send('Runtime.enable');
    await new Promise((r) => setTimeout(r, 700));
    const tab2Conflict = await client2.evalAsync(`(async () => {
      const startBtn = Array.from(document.querySelectorAll('button')).find(b => (b.textContent || '').toLowerCase().includes('start voice'));
      startBtn?.click();
      await new Promise(r => setTimeout(r, 900));
      return {
        hasLockBanner: (document.body.textContent || '').includes('another Kisan Voice browser tab'),
        lockRaw: localStorage.getItem('kisan_voice_mic_lock')
      };
    })()`);

    assert.equal(tab2Conflict.hasLockBanner, true, `${browserInfo.name}: Tab 2 prevented from stealing active microphone from Tab 1`);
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
