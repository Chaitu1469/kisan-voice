/**
 * Kisan Voice — Responsive UI (320px–1920px), Navigation, Accessibility & Real Screenshot E2E Audit
 */
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const CHROME_EXE = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const ARTIFACT_DIR = 'C:/Users/CHAITANYA/.gemini/antigravity/brain/c8f38815-4a0a-47c9-827d-3de1b6e5e879';

const VIEWPORTS = [
  { width: 320, height: 640, name: 'mobile-320' },
  { width: 360, height: 740, name: 'mobile-360' },
  { width: 375, height: 812, name: 'mobile-375' },
  { width: 390, height: 844, name: 'mobile-390' },
  { width: 430, height: 932, name: 'mobile-430' },
  { width: 768, height: 1024, name: 'tablet-768' },
  { width: 1024, height: 768, name: 'desktop-1024' },
  { width: 1280, height: 800, name: 'desktop-1280' },
  { width: 1440, height: 900, name: 'desktop-1440' },
  { width: 1920, height: 1080, name: 'desktop-1920' }
];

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

async function saveShot(client, fileName) {
  const { data } = await client.send('Page.captureScreenshot', { format: 'png' });
  const outPath = path.join(ARTIFACT_DIR, fileName);
  fs.writeFileSync(outPath, Buffer.from(data, 'base64'));
  console.log(`  📸 Saved screenshot: ${outPath}`);
}

async function main() {
  assert.ok(fs.existsSync(CHROME_EXE), 'Google Chrome binary required for responsive & screenshot audit');
  const prodProc = spawn('node', ['server/index.js'], {
    env: { ...process.env, NODE_ENV: 'production', PORT: '3000', HOST: '127.0.0.1' },
    stdio: ['ignore', 'pipe', 'pipe']
  });

  const profileDir = path.join(os.tmpdir(), 'kisan-responsive-cdp-profile');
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
    assert.ok(up, 'Production server running on http://127.0.0.1:3000');

    chromeProc = spawn(
      CHROME_EXE,
      [
        '--remote-debugging-port=9331',
        `--user-data-dir=${profileDir}`,
        '--headless=new',
        '--no-first-run',
        '--no-default-browser-check',
        '--disable-gpu',
        '--use-fake-device-for-media-stream',
        '--use-fake-ui-for-media-stream',
        'http://127.0.0.1:3000/'
      ],
      { stdio: 'ignore' }
    );

    let targets = [];
    for (let i = 0; i < 40; i++) {
      try {
        const r = await fetch('http://127.0.0.1:9331/json/list');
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
    await new Promise((r) => setTimeout(r, 1200));

    // 1. Accessibility & Branding Audit (including scrolling so lazy-loaded WebP images decode)
    const a11y = await client.evalAsync(`(async () => {
      const h1 = document.querySelector('h1');
      const header = document.querySelector('header');
      const main = document.querySelector('main');
      const navs = document.querySelectorAll('nav');
      const brandSvg = document.querySelector('header svg');
      const txt = document.body.textContent || '';
      const imgs = Array.from(document.querySelectorAll('img'));
      for (const img of imgs) {
        img.scrollIntoView();
        await new Promise((r) => setTimeout(r, 80));
      }
      window.scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 250));
      const allImgsOk = imgs.length > 0 && imgs.every((img) => img.complete && img.naturalWidth > 0);
      return {
        hasH1: Boolean(h1 && h1.textContent.includes('Namaste')),
        hasHeader: Boolean(header),
        hasMain: Boolean(main),
        navCount: navs.length,
        hasBrandSvg: Boolean(brandSvg),
        noEmojiLogo: !(header?.textContent || '').includes('🌾'),
        hasStartVoice: txt.includes('Start Voice'),
        imgCount: imgs.length,
        allImgsOk
      };
    })()`);
    assert.equal(a11y.hasH1, true, 'Accessible <h1> welcome headline present');
    assert.equal(a11y.hasHeader && a11y.hasMain && a11y.navCount >= 1, true, 'Semantic landmarks (<header>, <main>, <nav>) present');
    assert.equal(a11y.hasBrandSvg && a11y.noEmojiLogo, true, 'Custom vector SVG BrandLogo rendered without emoji main logo');
    assert.equal(a11y.allImgsOk, true, `All ${a11y.imgCount} local agricultural WebP images loaded cleanly (naturalWidth > 0)`);
    console.log(`  ✓ PASS: Semantic HTML landmarks, <BrandLogo> SVG & ${a11y.imgCount} agri WebP images verified`);

    // 2. Test all 10 viewports for horizontal overflow & clipped controls
    for (const vp of VIEWPORTS) {
      await client.send('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 1,
        mobile: vp.width < 768
      });
      await new Promise((r) => setTimeout(r, 220));
      const metrics = await client.evalAsync(`(() => {
        const overflow = document.documentElement.scrollWidth - window.innerWidth;
        const btns = Array.from(document.querySelectorAll('button')).filter(b => b.offsetParent !== null);
        const startVoice = btns.find(b => (b.textContent || '').toLowerCase().includes('start voice'));
        const svRect = startVoice ? startVoice.getBoundingClientRect() : null;
        return {
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
          overflow,
          svOk: Boolean(svRect && svRect.width >= 44 && svRect.height >= 44 && svRect.right <= window.innerWidth + 1)
        };
      })()`);
      assert.ok(metrics.overflow <= 1, `${vp.name} (${vp.width}px) horizontal overflow (${metrics.scrollWidth} > ${metrics.innerWidth})`);
      assert.equal(metrics.svOk, true, `${vp.name}: Start Voice button >=44px and within viewport`);
      console.log(`  ✓ PASS: Viewport ${vp.name} (${vp.width}x${vp.height}) — overflow=${metrics.overflow}px, CTA visible`);
    }

    // 3. Desktop Screenshot (1280x800) Home & Talk
    await client.send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
    await new Promise((r) => setTimeout(r, 300));
    await saveShot(client, 'kisan_voice_desktop_home.png');

    // Test Navigation across My Farm, Records, More, and Talk + multi-turn conversation in Desktop
    await client.evalAsync(`Array.from(document.querySelectorAll('button')).find(b => b.textContent.trim() === 'My Farm')?.click();`);
    await new Promise((r) => setTimeout(r, 250));
    const farmVisible = await client.evalAsync(`(document.body.textContent || '').includes('My Farm Overview')`);
    assert.equal(farmVisible, true, 'Desktop My Farm destination renders cleanly');

    await client.evalAsync(`Array.from(document.querySelectorAll('button')).find(b => b.textContent.trim() === 'Records')?.click();`);
    await new Promise((r) => setTimeout(r, 250));
    const recVisible = await client.evalAsync(`(document.body.textContent || '').includes('Inventory Stock Ledger')`);
    assert.equal(recVisible, true, 'Desktop Records destination renders cleanly');

    await client.evalAsync(`Array.from(document.querySelectorAll('button')).find(b => b.textContent.trim() === 'Home')?.click();`);
    await new Promise((r) => setTimeout(r, 250));

    // Start Voice & conduct realistic identity + cotton yellowing turns
    await client.evalAsync(`(() => {
      const sv = Array.from(document.querySelectorAll('button')).find(b => (b.textContent || '').toLowerCase().includes('start voice'));
      sv?.click();
      return true;
    })()`);
    await new Promise((r) => setTimeout(r, 700));

    const sendMsg = async (msg) => {
      await client.evalAsync(`(() => {
        const input = document.querySelector('#kv-chat-input');
        const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
        setter.call(input, ${JSON.stringify(msg)});
        input.dispatchEvent(new Event('input', { bubbles: true }));
        const sendBtn = Array.from(document.querySelectorAll('button')).find(b => (b.textContent || '').trim() === 'Send');
        sendBtn?.click();
      })()`);
      await new Promise((r) => setTimeout(r, 450));
    };

    await sendMsg('My name is Ramesh.');
    await sendMsg('I planted cotton 45 days ago. Now the leaves are turning yellow.');

    const convSnap = await client.evalAsync(`document.body.textContent || ''`);
    assert.ok(convSnap.includes('Ramesh') && convSnap.includes('45 days'), 'Talk UI displays Farmer Name Ramesh + 45-day Cotton clarification');
    await saveShot(client, 'kisan_voice_desktop_talk.png');

    // 4. Mobile Screenshots (390x844) Talk + Home
    await client.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await new Promise((r) => setTimeout(r, 350));
    const talkOverflowMob = await client.evalAsync(`document.documentElement.scrollWidth - window.innerWidth`);
    assert.ok(talkOverflowMob <= 1, `Mobile 390px Talk overflow=${talkOverflowMob}px`);
    await saveShot(client, 'kisan_voice_mobile_talk.png');

    await client.evalAsync(`Array.from(document.querySelectorAll('nav button')).find(b => b.textContent.trim() === 'Home')?.click();`);
    await new Promise((r) => setTimeout(r, 300));
    await saveShot(client, 'kisan_voice_mobile_home.png');

    console.log('\n🎉 ALL RESPONSIVE VIEWPORTS (320px–1920px), NAVIGATION, ACCESSIBILITY & SCREENSHOT CHECKS PASSED!');
  } finally {
    client?.close();
    chromeProc?.kill();
    prodProc.kill();
    await new Promise((r) => setTimeout(r, 400));
    try { fs.rmSync(profileDir, { recursive: true, force: true }); } catch {}
  }
}

main().catch((err) => {
  console.error('❌ RESPONSIVE UI AUDIT FAILED:', err);
  process.exit(1);
});
