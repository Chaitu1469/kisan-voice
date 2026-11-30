/**
 * Kisan Voice — Live Browser Localization, ICAR Card Alignment & Persistence E2E Audit (Chrome CDP)
 */
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const CHROME_EXE = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const ARTIFACT_DIR = 'C:/Users/CHAITANYA/.gemini/antigravity/brain/c8f38815-4a0a-47c9-827d-3de1b6e5e879';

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

async function main() {
  assert.ok(fs.existsSync(CHROME_EXE), 'Google Chrome required for localization E2E audit');
  const prodProc = spawn('node', ['server/index.js'], {
    env: { ...process.env, NODE_ENV: 'production', PORT: '3000', HOST: '127.0.0.1' },
    stdio: ['ignore', 'pipe', 'pipe']
  });

  const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'kisan-loc-cdp-'));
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
    assert.ok(up, 'Production server running on http://127.0.0.1:3000');

    chromeProc = spawn(
      CHROME_EXE,
      [
        '--remote-debugging-port=9335',
        `--user-data-dir=${profileDir}`,
        '--headless=new',
        '--no-first-run',
        '--no-default-browser-check',
        '--disable-gpu',
        '--lang=te-IN', // Simulate browser configured to Telugu — Kisan Voice MUST still default to English on fresh visit!
        '--use-fake-device-for-media-stream',
        '--use-fake-ui-for-media-stream',
        'http://127.0.0.1:3000/'
      ],
      { stdio: 'ignore' }
    );

    let targets = [];
    for (let i = 0; i < 40; i++) {
      try {
        const r = await fetch('http://127.0.0.1:9335/json/list');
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
    await client.send('Runtime.enable');
    await client.send('Page.enable');
    await client.send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
    await new Promise((r) => setTimeout(r, 1200));

    // 1. Fresh Visit MUST Default to English even when Chrome --lang=te-IN
    const freshSnap = await client.evalAsync(`(() => {
      const htmlLang = document.documentElement.lang;
      const bodyTxt = document.body.textContent || '';
      const h1 = document.querySelector('h1')?.textContent || '';
      return {
        htmlLang,
        savedLs: localStorage.getItem('kisan_voice_language'),
        h1,
        hasEngHeroBtn: bodyTxt.includes('Talk to Kisan Voice'),
        hasIcarTitle: bodyTxt.includes('ICAR & SAU Verified Library'),
        hasEngNav: bodyTxt.includes('My Farm') && bodyTxt.includes('Records')
      };
    })()`);
    assert.equal(freshSnap.htmlLang, 'en', 'Fresh visit defaults <html lang="en"> despite OS/browser locale te-IN');
    assert.ok(freshSnap.h1.includes('Your Farm Has a Smarter Companion'), 'Fresh visit displays English hero headline');
    assert.equal(freshSnap.hasEngHeroBtn && freshSnap.hasIcarTitle && freshSnap.hasEngNav, true, 'Fresh visit renders full English UI');
    console.log('  ✓ PASS: Fresh install defaults strictly to English even under --lang=te-IN');

    // 2. Verify ICAR & SAU Verified Library Alignment inside Header Banner Box on Desktop & Mobile
    for (const width of [1280, 390]) {
      await client.send('Emulation.setDeviceMetricsOverride', { width, height: 844, deviceScaleFactor: 1, mobile: width < 768 });
      await new Promise((r) => setTimeout(r, 250));
      const align = await client.evalAsync(`(() => {
        const span = Array.from(document.querySelectorAll('span')).find(el => (el.textContent || '').includes('ICAR & SAU Verified Library'));
        const h2 = span?.closest('div')?.parentElement?.querySelector('h2');
        const banner = h2?.closest('.overflow-hidden');
        if (!span || !h2 || !banner) return { ok: false };
        const sR = span.getBoundingClientRect();
        const hR = h2.getBoundingClientRect();
        const bR = banner.getBoundingClientRect();
        return {
          ok: sR.top >= bR.top - 1 && hR.bottom <= bR.bottom + 1 && sR.left >= bR.left && hR.right <= bR.right + 1 && Math.abs(sR.left - hR.left) <= 24,
          spanTop: sR.top,
          h2Bottom: hR.bottom,
          bannerTop: bR.top,
          bannerBottom: bR.bottom,
          leftDelta: Math.abs(sR.left - hR.left)
        };
      })()`);
      assert.equal(align.ok, true, `ICAR & SAU Verified Library aligned inside banner at ${width}px (${JSON.stringify(align)})`);
    }
    console.log('  ✓ PASS: ICAR & SAU Verified Library alignment verified at 1280px Desktop & 390px Mobile');

    // 3. Switch to Telugu -> Immediate Full UI Translation (Zero Page Reload) + All Screens + Modal Check
    await client.send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
    await client.evalAsync(`(() => {
      const langBtn = Array.from(document.querySelectorAll('button')).find(b => (b.title || '').includes('Language') || (b.textContent || '').includes('English (India)'));
      langBtn?.click();
    })()`);
    await new Promise((r) => setTimeout(r, 300));

    const modalCheck = await client.evalAsync(`(() => {
      const dialog = document.querySelector('[role="dialog"]');
      const buttons = Array.from(dialog?.querySelectorAll('button') || []).map(b => b.textContent || '');
      return { dialogText: dialog?.textContent || '', buttonsCount: buttons.length };
    })()`);
    assert.ok(!modalCheck.dialogText.includes('Planned') && !modalCheck.dialogText.includes('Beta'), 'LanguageModal advertises only implemented verified languages');
    assert.ok(modalCheck.dialogText.includes('తెలుగు') && modalCheck.dialogText.includes('हिन्दी'), 'LanguageModal shows Telugu & Hindi cleanly');

    await client.evalAsync(`(() => {
      const teBtn = Array.from(document.querySelectorAll('[role="dialog"] button')).find(b => (b.textContent || '').includes('తెలుగు'));
      teBtn?.click();
    })()`);
    await new Promise((r) => setTimeout(r, 350));

    const teImmediate = await client.evalAsync(`(() => {
      const txt = document.body.textContent || '';
      return {
        htmlLang: document.documentElement.lang,
        hasTeNav: txt.includes('నా పొలం') && txt.includes('రికార్డులు') && txt.includes('మరిన్ని'),
        hasTeIcar: txt.includes('ICAR & SAU ధృవీకరించిన లైబ్రరీ') && txt.includes('వ్యవసాయ విజ్ఞాన ప్యాక్‌లు'),
        hasTeHero: txt.includes('కిసాన్ వాయిస్‌తో మాట్లాడండి') && txt.includes('నా పొలం చూడండి'),
        hasTeFooter: txt.includes('టోల్-ఫ్రీ కాల్ చేయండి'),
        noLeakEngNav: !txt.includes('Explore My Farm') && !txt.includes('Offline Knowledge Packs')
      };
    })()`);
    assert.equal(teImmediate.htmlLang, 'te', 'Switching to Telugu immediately updates <html lang="te">');
    assert.equal(
      teImmediate.hasTeNav && teImmediate.hasTeIcar && teImmediate.hasTeHero && teImmediate.hasTeFooter && teImmediate.noLeakEngNav,
      true,
      `Entire dashboard translated immediately to Telugu without refresh (${JSON.stringify(teImmediate)})`
    );
    console.log('  ✓ PASS: Immediate full-page translation to Telugu without page refresh verified');

    // Open Settings Modal in Telugu & check localization
    await client.evalAsync(`(() => {
      const sBtn = document.querySelector('header button[aria-label*="సెట్టింగ్"]');
      sBtn?.click();
    })()`);
    await new Promise((r) => setTimeout(r, 300));
    const teSettingsText = await client.evalAsync(`document.querySelector('[role="dialog"]')?.textContent || ''`);
    assert.ok(
      teSettingsText.includes('సెట్టింగ్‌లు & వాయిస్ సిద్ధత') && teSettingsText.includes('సర్వీస్ స్థితి పట్టిక') && teSettingsText.includes('మూసివేయండి'),
      'Settings modal renders fully in Telugu'
    );
    await client.evalAsync(`document.querySelector('[role="dialog"] button[aria-label*="మూసివేయండి"]')?.click()`);
    await new Promise((r) => setTimeout(r, 200));

    // 4. Reload Persistence in Telugu
    await client.send('Page.reload', { ignoreCache: false });
    await new Promise((r) => setTimeout(r, 1200));
    const afterReloadTe = await client.evalAsync(`({
      htmlLang: document.documentElement.lang,
      lsLang: localStorage.getItem('kisan_voice_language'),
      hasTeHero: (document.body.textContent || '').includes('కిసాన్ వాయిస్‌తో మాట్లాడండి')
    })`);
    assert.equal(afterReloadTe.htmlLang === 'te' && afterReloadTe.lsLang === 'te' && afterReloadTe.hasTeHero, true, 'Telugu selection persists across page reload');
    console.log('  ✓ PASS: Telugu selection persists cleanly across page refresh');

    // 5. Switch to Hindi -> Immediate UI Update + Preserve User-Entered Transcript Data
    // Open Talk view, enter user text, then switch to Hindi and verify transcript text is preserved while chrome translates to Hindi
    await client.evalAsync(`(() => {
      const talkBtn = Array.from(document.querySelectorAll('nav button')).find(b => (b.textContent || '').includes('మాట్లాడండి'));
      talkBtn?.click();
    })()`);
    await new Promise((r) => setTimeout(r, 350));
    await client.evalAsync(`(() => {
      const inp = document.querySelector('#kv-chat-input');
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      setter.call(inp, 'My name is Ramesh.');
      inp.dispatchEvent(new Event('input', { bubbles: true }));
      const form = inp.closest('form');
      form?.querySelector('button[type="submit"]')?.click();
    })()`);
    await new Promise((r) => setTimeout(r, 450));

    // Switch Language to Hindi
    await client.evalAsync(`(() => {
      const btn = document.querySelector('header button[aria-label*="తెలుగు"]') || Array.from(document.querySelectorAll('header button')).find(b => (b.textContent || '').includes('తెలుగు'));
      btn?.click();
    })()`);
    await new Promise((r) => setTimeout(r, 300));
    await client.evalAsync(`(() => {
      const hiBtn = Array.from(document.querySelectorAll('[role="dialog"] button')).find(b => (b.textContent || '').includes('हिन्दी'));
      hiBtn?.click();
    })()`);
    await new Promise((r) => setTimeout(r, 350));

    const hiTalkSnap = await client.evalAsync(`(() => {
      const txt = document.body.textContent || '';
      const farmerMsg = document.querySelector('[data-speaker="farmer"] p')?.textContent || '';
      const ph = document.querySelector('#kv-chat-input')?.getAttribute('placeholder') || '';
      return {
        htmlLang: document.documentElement.lang,
        hasHiChrome: txt.includes('किसान वॉइस सहायक') && txt.includes('सुनना रोकें') && txt.includes('इन्वेंटरी स्टॉक'),
        farmerMsgPreserved: farmerMsg === 'My name is Ramesh.',
        hiPlaceholder: ph.includes('ऑफलाइन')
      };
    })()`);
    assert.equal(hiTalkSnap.htmlLang, 'hi', 'Switched to Hindi immediately');
    assert.equal(hiTalkSnap.hasHiChrome && hiTalkSnap.hiPlaceholder, true, `Talk screen controls & farm drawer translated to Hindi (${JSON.stringify(hiTalkSnap)})`);
    assert.equal(hiTalkSnap.farmerMsgPreserved, true, 'Farmer-entered transcript "My name is Ramesh." preserved verbatim across language switch');

    // Reload in Hindi and verify persistence
    await client.send('Page.reload', { ignoreCache: false });
    await new Promise((r) => setTimeout(r, 1200));
    const afterReloadHi = await client.evalAsync(`({
      htmlLang: document.documentElement.lang,
      lsLang: localStorage.getItem('kisan_voice_language'),
      hasHiNav: (document.body.textContent || '').includes('मेरा खेत')
    })`);
    assert.equal(afterReloadHi.htmlLang === 'hi' && afterReloadHi.lsLang === 'hi' && afterReloadHi.hasHiNav, true, 'Hindi selection persists across page reload');
    console.log('  ✓ PASS: Hindi switch, transcript preservation & reload persistence verified');

    console.log('\n🎉 ALL LIVE CHROME LOCALIZATION, ALIGNMENT & PERSISTENCE E2E CHECKS PASSED!');
  } finally {
    client?.close();
    chromeProc?.kill();
    prodProc.kill();
    await new Promise((r) => setTimeout(r, 400));
    try { fs.rmSync(profileDir, { recursive: true, force: true }); } catch {}
  }
}

main().catch((err) => {
  console.error('❌ LOCALIZATION E2E FAILED:', err);
  process.exit(1);
});
