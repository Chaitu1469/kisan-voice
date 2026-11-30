/**
 * Kisan Voice — Universal Voice Engine, Interruption, SW Cache Versioning & Engine Selector Suite
 */
import fs from 'node:fs';
import path from 'node:path';
import { ConversationEngine } from '../src/services/conversation/conversationEngine.ts';
import { SpeechRecognitionService } from '../src/services/speech/speechRecognitionService.ts';
import { SpeechSynthesisService } from '../src/services/tts/speechSynthesisService.ts';
import { SpeechEngineSelector } from '../src/services/speech/speechEngineSelector.ts';
import { OfflineModelManager, OFFLINE_MODEL_CATALOG } from '../src/services/speech/offlineModelManager.ts';
import { AudioManager } from '../src/services/audio/audioManager.ts';
import { indexedDbService } from '../src/services/storage/indexedDbService.ts';
import { ConnectivityService } from '../src/services/connectivity/connectivityService.ts';

let passed = 0;
let failed = 0;

function assert(cond, msg) {
  if (cond) {
    console.log(`  ✅ PASS: ${msg}`);
    passed++;
  } else {
    console.error(`  ❌ FAIL: ${msg}`);
    failed++;
  }
}

async function runTests() {
  console.log('===================================================================');
  console.log('🎙️ KISAN VOICE UNIVERSAL VOICE ENGINE, CACHE & MODEL AUDIT SUITE');
  console.log('===================================================================');

  // 1. Conversation Engine Natural Multi-Turn Flow + Rate/Stop Controls
  await indexedDbService.clearFarmData();
  const engine = new ConversationEngine('en', 'Telangana', 'Warangal');

  const t1 = engine.processFarmerTurn('Hi.');
  assert(t1.intent === 'greeting' && t1.responseText.length > 5, `Greeting handled cleanly: "${t1.responseText}"`);

  const t2 = engine.processFarmerTurn('I have a problem with my cotton crop.');
  assert(
    engine.getContext().activeCrop === 'Cotton' && !t2.isDiagnosticComplete && t2.responseText.toLowerCase().includes('symptom'),
    `Cotton problem prompt asks symptoms: "${t2.responseText}"`
  );

  const t3 = engine.processFarmerTurn('The leaves are turning yellow.');
  assert(t3.suggestedFollowUp === 'lower_leaves', `Yellow leaves asks older/lower leaves clarification: "${t3.responseText}"`);

  const t4 = engine.processFarmerTurn('Actually, I want to ask about paddy.');
  assert(
    (engine.getContext().activeCrop || '').toLowerCase().includes('paddy') && !engine.getContext().pendingClarification,
    `Mid-clarification crop switch to Paddy clears clarification: "${t4.responseText}"`
  );

  const t5 = await engine.processFarmerTurnAsync('What is the weather?', true);
  assert(
    t5.responseText.toLowerCase().includes('offline') || t5.responseText.toLowerCase().includes('cannot'),
    `Offline weather answered honestly: "${t5.responseText}"`
  );

  const tSlower = engine.processFarmerTurn('Speak slower.');
  assert(tSlower.voiceAction === 'slower', `Speak slower returns voiceAction=slower: "${tSlower.responseText}"`);

  const tFaster = engine.processFarmerTurn('Speak faster.');
  assert(tFaster.voiceAction === 'faster', `Speak faster returns voiceAction=faster: "${tFaster.responseText}"`);

  const tStop = engine.processFarmerTurn('Stop speaking.');
  assert(tStop.voiceAction === 'stop_speaking', `Stop speaking returns voiceAction=stop_speaking: "${tStop.responseText}"`);

  // 2. SpeechEngineSelector + Offline Model Catalog Decisions
  console.log('\n--- SpeechEngineSelector & Offline Model Catalog Checks ---');
  assert(
    OFFLINE_MODEL_CATALOG.length === 2 &&
      OFFLINE_MODEL_CATALOG.some((m) => m.modelId === 'Xenova/whisper-tiny') &&
      OFFLINE_MODEL_CATALOG.some((m) => m.modelId === 'Xenova/whisper-base'),
    'Offline model catalog exposes multilingual Whisper Tiny & Base options'
  );

  const selector = new SpeechEngineSelector();
  const selOfflineNoModel = selector.selectEngine({
    preferredEngine: 'auto',
    isOnline: false,
    isSecureContext: true,
    browserWebSpeechSupported: true,
    serverSttConfigured: false,
    mediaRecorderSupported: true,
    language: 'te'
  });
  assert(
    selOfflineNoModel.engineId === 'text_only' && selOfflineNoModel.reasonMessage.toLowerCase().includes('not downloaded'),
    `Offline without downloaded model honestly selects text_only: "${selOfflineNoModel.reasonMessage}"`
  );

  const selInsecure = selector.selectEngine({
    preferredEngine: 'auto',
    isOnline: true,
    isSecureContext: false,
    browserWebSpeechSupported: true,
    serverSttConfigured: false,
    mediaRecorderSupported: true,
    language: 'en'
  });
  assert(selInsecure.engineId === 'text_only', `Insecure HTTP context blocks mic cleanly: "${selInsecure.reasonMessage}"`);

  const selServer = selector.selectEngine({
    preferredEngine: 'auto',
    isOnline: true,
    isSecureContext: true,
    browserWebSpeechSupported: false,
    serverSttConfigured: true,
    mediaRecorderSupported: true,
    language: 'hi'
  });
  assert(selServer.engineId === 'online_server_stt', `Firefox/unsupported WebSpeech falls back to Server MediaRecorder STT when key configured`);

  // 3. AudioManager 16kHz PCM Resampling Test
  const src48k = new Float32Array(4800).fill(0.25);
  const dst16k = AudioManager.resampleTo16kHz(src48k, 48000);
  assert(dst16k.length === 1600, `AudioManager resamples 48kHz (4800 samples) -> 16kHz (${dst16k.length} samples)`);

  // 4. OfflineModelManager Storage Persistence & Quota Guard Test
  const mgr = new OfflineModelManager();
  assert(mgr.getStatus('Xenova/whisper-tiny').state === 'not_downloaded', 'Initial model state is strictly opt-in (not_downloaded)');
  const quotaCheck = await mgr.checkStorageQuota('Xenova/whisper-tiny');
  assert(quotaCheck.requiredMb >= 50, `Storage quota guard computes safe overhead (${quotaCheck.requiredMb} MB required)`);

  // 5. SpeechRecognitionService Android deduplication + abort/resume race safety + consecutive turns
  console.log('\n--- SpeechRecognitionService Real Lifecycle Tests ---');
  class MockWebSpeech {
    constructor() {
      this.startedCount = 0;
      this.abortedCount = 0;
      this.active = false;
    }
    start() {
      if (this.active) throw new Error('recognition has already started');
      this.active = true;
      this.startedCount++;
      this.onstart?.(new Event('start'));
    }
    abort() {
      this.abortedCount++;
      setTimeout(() => {
        this.active = false;
        this.onerror?.({ error: 'aborted' });
        this.onend?.(new Event('end'));
      }, 40);
    }
    stop() { this.abort(); }
    emitFinal(text) {
      this.onresult?.({
        resultIndex: 0,
        results: [{ isFinal: true, 0: { transcript: text, confidence: 0.91 } }]
      });
    }
  }

  let mockRecInstance = null;
  globalThis.window = {
    SpeechRecognition: function () {
      mockRecInstance = new MockWebSpeech();
      return mockRecInstance;
    },
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval
  };

  const stt = new SpeechRecognitionService();
  assert(stt.isSupported() === true, 'SpeechRecognition detected cleanly');

  const turnsCaptured = [];
  stt.start('en', {
    onTranscriptUpdate: () => {},
    onTurnComplete: (txt) => turnsCaptured.push(txt),
    onError: () => {},
    onStateChange: () => {}
  });

  mockRecInstance.emitFinal('my cotton');
  mockRecInstance.emitFinal('my cotton crop');
  stt.finalizeTurn();
  assert(
    turnsCaptured.length === 1 && turnsCaptured[0] === 'my cotton crop',
    `Android cumulative isFinal deduplicated cleanly ("${turnsCaptured[0]}")`
  );

  stt.pauseRecognition('assistant_speaking');
  stt.resumeRecognition('playback_settled');
  await new Promise((r) => setTimeout(r, 200));
  assert(mockRecInstance.startedCount === 2, `Queued resume waited for onend without InvalidStateError (starts=${mockRecInstance.startedCount})`);

  mockRecInstance.emitFinal('What schemes exist?');
  stt.finalizeTurn();
  assert(turnsCaptured.length === 2 && turnsCaptured[1] === 'What schemes exist?', `Consecutive voice turn #2 captured cleanly ("${turnsCaptured[1]}")`);
  stt.stop();

  // 6. SpeechSynthesisService Watchdog, Rate & Interruption
  console.log('\n--- SpeechSynthesisService Watchdog, Rate & Interruption Tests ---');
  let spokenUtterances = [];
  let synthCancelled = 0;
  globalThis.window.speechSynthesis = {
    speaking: false,
    paused: false,
    getVoices: () => [{ name: 'Google English India', lang: 'en-IN', localService: true }],
    addEventListener: () => {},
    speak: (u) => { spokenUtterances.push(u); },
    cancel: () => { synthCancelled++; globalThis.window.speechSynthesis.speaking = false; },
    pause: () => {},
    resume: () => {}
  };
  globalThis.SpeechSynthesisUtterance = function (txt) {
    this.text = txt;
    this.lang = '';
    this.rate = 1;
    this.pitch = 1;
  };
  delete globalThis.navigator;

  const tts = new SpeechSynthesisService();
  assert(tts.setSpeechRate(0.4) === 0.6, 'Rate clamped to min 0.6x');
  assert(tts.setSpeechRate(1.9) === 1.4, 'Rate clamped to max 1.4x');
  assert(tts.setSpeechRate(0.8) === 0.8, 'Rate accepts slower speed 0.8x');
  assert(tts.hasLocalVoiceForLanguage('te') === false, 'Does not claim offline Telugu TTS when 0 Telugu voices installed');

  let interruptedFired = false;
  await tts.speak('Hello farmer, let us check your crop.', 'en', {
    isOnline: false,
    rate: 0.8,
    onInterrupted: () => { interruptedFired = true; }
  });
  await new Promise((r) => setTimeout(r, 30));
  assert(spokenUtterances.length === 1 && spokenUtterances[0].rate === 0.8, 'SpeechSynthesis received utterance at configured 0.8x rate');
  tts.cancel();
  assert(interruptedFired === true && synthCancelled >= 1 && !tts.isSpeaking(), 'Stop/cancel cleanly stops playback & frees state');

  let watchdogErr = null;
  let endAfterWatchdog = false;
  await tts.speak('Testing silent stall watchdog.', 'en', {
    isOnline: false,
    onError: (msg) => { watchdogErr = msg; },
    onEnd: () => { endAfterWatchdog = true; }
  });
  await new Promise((r) => setTimeout(r, 3750));
  assert(watchdogErr !== null && endAfterWatchdog && !tts.isSpeaking(), `Speech watchdog recovered cleanly from stalled engine: "${watchdogErr}"`);

  // 7. Service Worker Cache Isolation Verification
  console.log('\n--- Service Worker & Model Cache Isolation Checks ---');
  const swSrc = fs.readFileSync(path.resolve('public/sw.js'), 'utf-8');
  assert(swSrc.includes('kisan-voice-v5') && swSrc.includes('kisan-voice-asr-models-v1'), 'SW separates kisan-voice-v5 app shell from persistent kisan-voice-asr-models-v1');
  assert(swSrc.includes('/ort/ort-wasm-simd-threaded.wasm'), 'SW caches local ONNX Runtime WASM files for zero-CDN airplane mode');
  assert(swSrc.includes("event.request.mode === 'navigate'") && swSrc.includes("cache: 'no-cache'"), 'SW uses network-first for HTML/navigation');
  assert(swSrc.includes('/^kisan-voice-v\\d+$/') && !swSrc.includes('indexedDB.deleteDatabase'), 'SW cleanup deletes only old app-shell caches and NEVER deletes IndexedDB or Whisper models');

  const vercelJson = JSON.parse(fs.readFileSync(path.resolve('vercel.json'), 'utf-8'));
  const catchAllRule = vercelJson.rewrites?.find((r) => r.destination === '/index.html');
  assert(Boolean(catchAllRule && catchAllRule.source.includes('ort/')), 'vercel.json excludes /ort/ from SPA fallback rewrite');

  delete globalThis.SpeechSynthesisUtterance;
  delete globalThis.window;

  // 8. ConnectivityService Cold-Start Backoff Retry & Backend Outage Independence
  console.log('\n--- ConnectivityService Cold-Start Retry & Outage Independence ---');
  const origFetch = globalThis.fetch;
  let healthCalls = 0;
  globalThis.fetch = async (url) => {
    if (String(url).includes('/api/health')) {
      healthCalls++;
      if (healthCalls === 1) {
        return { ok: false, status: 503, headers: { get: () => 'application/json' }, json: async () => ({}) };
      }
      return { ok: true, status: 200, headers: { get: () => 'application/json' }, json: async () => ({ status: 'ok' }) };
    }
    return { ok: true, status: 200 };
  };
  const connSvc = new ConnectivityService();
  const coldRecoveryState = await connSvc.verifyRealConnectivity();
  assert(
    healthCalls === 2 && coldRecoveryState.apiServerReachable === true && coldRecoveryState.status === 'online',
    `ConnectivityService recovered automatically after 1st-attempt cold-start 503 (calls=${healthCalls})`
  );

  // Simulate persistent backend 503 outage while public internet reachable
  globalThis.fetch = async (url) => {
    if (String(url).includes('/api/health')) {
      return { ok: false, status: 503, headers: { get: () => 'application/json' }, json: async () => ({}) };
    }
    return { ok: true, status: 200 };
  };
  const outageState = await connSvc.verifyRealConnectivity();
  assert(
    outageState.apiServerReachable === false &&
      outageState.internetReachable === true &&
      outageState.isOnline === true &&
      outageState.status === 'server_unavailable' &&
      Boolean(outageState.lastApiError),
    `Backend outage classifies server_unavailable while keeping online services enabled (err="${outageState.lastApiError}")`
  );
  connSvc.destroy();
  globalThis.fetch = origFetch;

  // Engine selector runtime failure fallback check
  const fallbackSelector = new SpeechEngineSelector();
  const failedSet = new Set(['browser_web_speech']);
  const runtimeFallbackDecision = fallbackSelector.selectEngine({
    preferredEngine: 'auto',
    isOnline: true,
    isSecureContext: true,
    browserWebSpeechSupported: true,
    serverSttConfigured: true,
    mediaRecorderSupported: true,
    language: 'en',
    failedEngines: failedSet
  });
  assert(
    runtimeFallbackDecision.engineId === 'online_server_stt',
    `VoiceEngineSelector skips failed browser_web_speech and falls back to ${runtimeFallbackDecision.engineId}`
  );

  console.log('\n===================================================================');
  console.log(`📊 REAL VOICE ENGINE & CACHE SUITE: ${passed} passed, ${failed} failed`);
  console.log('===================================================================');
  process.exit(failed > 0 ? 1 : 0);
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
