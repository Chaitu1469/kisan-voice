/**
 * Kisan Voice — Real Voice Engine, Interruption, SW Cache Versioning & Multi-Turn Suite
 */
import fs from 'node:fs';
import path from 'node:path';
import { ConversationEngine } from '../src/services/conversation/conversationEngine.ts';
import { SpeechRecognitionService } from '../src/services/speech/speechRecognitionService.ts';
import { SpeechSynthesisService } from '../src/services/tts/speechSynthesisService.ts';
import { indexedDbService } from '../src/services/storage/indexedDbService.ts';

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
  console.log('🎙️ KISAN VOICE REAL VOICE ENGINE, CACHE & CONVERSATION AUDIT SUITE');
  console.log('===================================================================');

  // 1. Conversation Engine Phase 4 Natural Multi-Turn Flow + Rate/Stop Controls
  await indexedDbService.clearFarmData();
  const engine = new ConversationEngine('en', 'Telangana', 'Warangal');

  const t1 = engine.processFarmerTurn('Hi.');
  assert(t1.intent === 'greeting' && t1.responseText.length > 5, `Greeting handled naturally: "${t1.responseText}"`);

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

  // 2. SpeechRecognitionService: Android cumulative deduplication + abort/resume race safety + consecutive turns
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
      // Simulate asynchronous onend firing 40ms after abort() (real Chromium behavior!)
      setTimeout(() => {
        this.active = false;
        this.onerror?.({ error: 'aborted' });
        this.onend?.(new Event('end'));
      }, 40);
    }
    stop() {
      this.abort();
    }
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

  // Simulate Android Chrome cumulative final duplication ("my cotton", then "my cotton crop")
  mockRecInstance.emitFinal('my cotton');
  mockRecInstance.emitFinal('my cotton crop');
  stt.finalizeTurn();
  assert(
    turnsCaptured.length === 1 && turnsCaptured[0] === 'my cotton crop',
    `Android cumulative isFinal deduplicated cleanly ("${turnsCaptured[0]}")`
  );

  // Simulate half-duplex abort() -> immediate resumeRecognition() race (prior onend hasn't fired yet!)
  stt.pauseRecognition('assistant_speaking');
  stt.resumeRecognition('playback_settled'); // Called while mockRecInstance.active is still true for 40ms
  await new Promise((r) => setTimeout(r, 200));
  assert(mockRecInstance.startedCount === 2, `Queued resume waited for onend without InvalidStateError (starts=${mockRecInstance.startedCount})`);

  // Consecutive Turn 2 after resume
  mockRecInstance.emitFinal('What schemes exist?');
  stt.finalizeTurn();
  assert(
    turnsCaptured.length === 2 && turnsCaptured[1] === 'What schemes exist?',
    `Consecutive voice turn #2 captured cleanly ("${turnsCaptured[1]}")`
  );
  stt.stop();

  // 3. SpeechSynthesisService: rate clamping + clause splitting + stall watchdog + cancellation
  console.log('\n--- SpeechSynthesisService Watchdog, Rate & Interruption Tests ---');
  let spokenUtterances = [];
  let synthCancelled = 0;
  globalThis.window.speechSynthesis = {
    speaking: false,
    paused: false,
    getVoices: () => [{ name: 'Google English India', lang: 'en-IN', localService: true }],
    addEventListener: () => {},
    speak: (u) => {
      spokenUtterances.push(u);
      // Intentionally do NOT fire u.onstart to test watchdog recovery if blocked
    },
    cancel: () => {
      synthCancelled++;
      globalThis.window.speechSynthesis.speaking = false;
    },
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

  // Verify cancel interrupts immediately
  let interruptedFired = false;
  tts.speak('Hello farmer, let us check your crop.', 'en', {
    isOnline: false,
    rate: 0.8,
    onInterrupted: () => { interruptedFired = true; }
  });
  await new Promise((r) => setTimeout(r, 30));
  assert(spokenUtterances.length === 1 && spokenUtterances[0].rate === 0.8, 'SpeechSynthesis received utterance at configured 0.8x rate');
  tts.cancel();
  assert(interruptedFired === true && synthCancelled >= 1 && !tts.isSpeaking(), 'Stop/cancel cleanly stops playback & frees state');

  // Verify watchdog error callback fires if Chrome never starts utterance (~3.6s)
  let watchdogErr = null;
  let endAfterWatchdog = false;
  await tts.speak('Testing silent stall watchdog.', 'en', {
    isOnline: false,
    onError: (msg) => { watchdogErr = msg; },
    onEnd: () => { endAfterWatchdog = true; }
  });
  await new Promise((r) => setTimeout(r, 3750));
  assert(watchdogErr !== null && endAfterWatchdog && !tts.isSpeaking(), `Speech watchdog recovered cleanly from stalled engine: "${watchdogErr}"`);

  // 4. Service Worker Safe Cache Versioning Check
  console.log('\n--- Service Worker & Cache Safety Inspection ---');
  const swSrc = fs.readFileSync(path.resolve('public/sw.js'), 'utf-8');
  assert(swSrc.includes("kisan-voice-v3"), 'SW bumped to clean cache version kisan-voice-v3');
  assert(swSrc.includes("event.request.mode === 'navigate'") && swSrc.includes("cache: 'no-cache'"), 'SW uses network-first for HTML/navigation to prevent stale bundle mismatch');
  assert(swSrc.includes("key.startsWith('kisan-voice-')") && !swSrc.includes('indexedDB.deleteDatabase'), 'SW cleanup deletes only old SW caches and NEVER touches IndexedDB');

  delete globalThis.SpeechSynthesisUtterance;
  delete globalThis.window;

  console.log('\n===================================================================');
  console.log(`📊 REAL VOICE ENGINE & CACHE SUITE: ${passed} passed, ${failed} failed`);
  console.log('===================================================================');
  process.exit(failed > 0 ? 1 : 0);
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
