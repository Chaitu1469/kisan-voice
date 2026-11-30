/**
 * Kisan Voice - Round 2 Hackathon Audit Suite
 * Verifies all 17 conversational voice/text scenarios, MicLockManager cross-tab coordination,
 * and FarmerSessionService isolation headers.
 */

import { ConversationEngine } from '../src/services/conversation/conversationEngine.ts';
import { indexedDbService } from '../src/services/storage/indexedDbService.ts';
import { MicLockManager } from '../src/services/audio/micLockManager.ts';
import { FarmerSessionService } from '../src/services/session/farmerSessionService.ts';

let passed = 0;
let failed = 0;

function assert(condition, description) {
  if (condition) {
    console.log(`  ✅ PASS: ${description}`);
    passed++;
  } else {
    console.error(`  ❌ FAIL: ${description}`);
    failed++;
  }
}

async function runTests() {
  console.log('===============================================================');
  console.log('🧪 KISAN VOICE ROUND 2 HACKATHON AUDIT & 17-SCENARIO SUITE');
  console.log('===============================================================');

  await indexedDbService.clearFarmData();
  const engine = new ConversationEngine('en', 'Telangana', 'Warangal');

  // 1. "Hi."
  console.log('\n--- Scenario 1: Greeting ("Hi.") ---');
  const s1 = engine.processFarmerTurn('Hi.');
  assert(s1.intent === 'greeting' && s1.responseText.length > 10, `Scenario 1 greeting reply: "${s1.responseText}"`);

  // 2. "What can you do?"
  console.log('\n--- Scenario 2: Capabilities ("What can you do?") ---');
  const s2 = engine.processFarmerTurn('What can you do?');
  assert(
    s2.responseText.toLowerCase().includes('crop') && s2.responseText.toLowerCase().includes('expense'),
    `Scenario 2 lists core capabilities: "${s2.responseText}"`
  );

  // 3. "How are you?"
  console.log('\n--- Scenario 3: Conversational small talk ("How are you?") ---');
  const s3 = engine.processFarmerTurn('How are you?');
  assert(
    s3.responseText.toLowerCase().includes('ready') || s3.responseText.toLowerCase().includes('well') || s3.responseText.toLowerCase().includes('help'),
    `Scenario 3 natural response: "${s3.responseText}"`
  );

  // 4. "What is the capital of India?" (General question when offline/no AI key)
  console.log('\n--- Scenario 4: General question ("What is the capital of India?") ---');
  const s4 = await engine.processFarmerTurnAsync('What is the capital of India?', true);
  assert(s4.responseText.includes('New Delhi'), `Scenario 4 answers general knowledge honestly: "${s4.responseText}"`);

  // 5. "I am growing cotton."
  console.log('\n--- Scenario 5: Declare active crop ("I am growing cotton.") ---');
  const s5 = engine.processFarmerTurn('I am growing cotton.');
  assert(
    engine.getContext().activeCrop === 'Cotton' && s5.responseText.toLowerCase().includes('cotton'),
    `Scenario 5 sets active crop=Cotton: "${s5.responseText}"`
  );

  // 6. "The leaves are turning yellow."
  console.log('\n--- Scenario 6: Symptom intake -> lower leaves clarification ---');
  const s6 = engine.processFarmerTurn('The leaves are turning yellow.');
  assert(
    !s6.isDiagnosticComplete && s6.suggestedFollowUp === 'lower_leaves',
    `Scenario 6 asks targeted lower/older leaves question: "${s6.responseText}"`
  );

  // 7. "Older leaves." -> asks veins green -> "No, only yellow leaves."
  console.log('\n--- Scenario 7: Follow-up differential ("Older leaves." -> "No, only yellow leaves.") ---');
  const s7a = engine.processFarmerTurn('Older leaves.');
  assert(
    !s7a.isDiagnosticComplete && s7a.suggestedFollowUp === 'veins_green',
    `Scenario 7a asks veins question: "${s7a.responseText}"`
  );
  const s7b = engine.processFarmerTurn('No, only yellow leaves.');
  assert(
    s7b.isDiagnosticComplete && s7b.responseText.toLowerCase().includes('nitrogen'),
    `Scenario 7b gives differential guidance instead of assuming magnesium deficiency: "${s7b.responseText}"`
  );

  // 8. "What should I do?"
  console.log('\n--- Scenario 8: Follow-up guidance ("What should I do?") ---');
  const s8 = engine.processFarmerTurn('What should I do?');
  assert(
    s8.responseText.length > 20 && !s8.responseText.toLowerCase().includes("i didn't quite catch"),
    `Scenario 8 provides actionable next steps from recent context: "${s8.responseText}"`
  );

  // 9. "What is the weather forecast?" (offline honest check)
  console.log('\n--- Scenario 9: Honest offline weather check ---');
  const s9 = await engine.processFarmerTurnAsync('What is the weather forecast?', true);
  assert(
    s9.responseText.toLowerCase().includes('offline') || s9.responseText.toLowerCase().includes('cannot'),
    `Scenario 9 does not fabricate offline weather: "${s9.responseText}"`
  );

  // 10. "Switch to paddy crop." (Topic switch)
  console.log('\n--- Scenario 10: Topic switch ("Switch to paddy crop.") ---');
  const s10 = engine.processFarmerTurn('Switch to paddy crop.');
  assert(
    (engine.getContext().activeCrop || '').toLowerCase().includes('paddy'),
    `Scenario 10 updates activeCrop to Paddy (got ${engine.getContext().activeCrop}): "${s10.responseText}"`
  );

  // 11. "What government schemes are available?"
  console.log('\n--- Scenario 11: Government schemes ---');
  const s11 = engine.processFarmerTurn('What government schemes are available?');
  assert(
    s11.responseText.includes('PM-KISAN') && s11.responseText.includes('PMFBY'),
    `Scenario 11 cites traceable schemes (PM-KISAN, PMFBY): "${s11.responseText}"`
  );

  // 12. "Explain that in simple words."
  console.log('\n--- Scenario 12: Simplify last response ---');
  const s12 = engine.processFarmerTurn('Explain that in simple words.');
  assert(
    s12.responseText.toLowerCase().includes('in simple') && s12.responseText.includes('PM-KISAN'),
    `Scenario 12 simplifies previous response cleanly: "${s12.responseText}"`
  );

  // 13. "Repeat your answer."
  console.log('\n--- Scenario 13: Repeat last answer ---');
  const s13 = engine.processFarmerTurn('Repeat your answer.');
  assert(
    s13.responseText.toLowerCase().includes('pm-kisan'),
    `Scenario 13 repeats substantive last guidance: "${s13.responseText}"`
  );

  // 14. "Thank you."
  console.log('\n--- Scenario 14: Thank you ---');
  const s14 = engine.processFarmerTurn('Thank you.');
  assert(
    s14.responseText.toLowerCase().includes('welcome'),
    `Scenario 14 warm closing ack: "${s14.responseText}"`
  );

  // 15. "Goodbye."
  console.log('\n--- Scenario 15: Goodbye ---');
  const s15 = engine.processFarmerTurn('Goodbye.');
  assert(s15.responseText.toLowerCase().includes('goodbye'), `Scenario 15 goodbye response: "${s15.responseText}"`);

  // 16. Immediate topic change from incomplete clarification
  console.log('\n--- Scenario 16: Incomplete question followed by immediate topic switch ---');
  engine.processFarmerTurn('Switch to cotton crop.');
  const s16a = engine.processFarmerTurn('The leaves are turning yellow.');
  assert(
    !s16a.isDiagnosticComplete && s16a.suggestedFollowUp === 'lower_leaves',
    `Scenario 16a enters clarification mode: "${s16a.responseText}"`
  );
  const s16b = engine.processFarmerTurn('What government schemes are available?');
  assert(
    s16b.isDiagnosticComplete && s16b.responseText.includes('PM-KISAN') && !engine.getContext().pendingClarification,
    `Scenario 16b cleanly exits stale clarification on topic change: "${s16b.responseText}"`
  );

  // 17. Correct an earlier statement ("Actually I meant 200 rupees")
  console.log('\n--- Scenario 17: Correction of earlier logged expense ---');
  const exp1 = engine.processFarmerTurn('I spent 500 rupees on seeds today');
  assert(exp1.expectsConfirmation === true, `Scenario 17a asks confirmation for ₹500 expense: "${exp1.responseText}"`);
  engine.processFarmerTurn('Yes');
  const corr = engine.processFarmerTurn('Actually I meant 200 rupees');
  assert(
    corr.responseText.includes('200') && corr.responseText.toLowerCase().includes('updated'),
    `Scenario 17b corrects earlier ₹500 expense to ₹200: "${corr.responseText}"`
  );

  // Bonus: Honest market price check
  console.log('\n--- Honest Limitation: Mandi Market Prices ---');
  const mandi = engine.processFarmerTurn('What is the market price of cotton today?');
  assert(
    mandi.responseText.includes('enam.gov.in') && mandi.responseText.toLowerCase().includes('cannot'),
    `Refuses to fabricate mandi prices and cites e-NAM: "${mandi.responseText}"`
  );

  // Cross-tab MicLockManager test (mock window + localStorage)
  console.log('\n--- Cross-Tab MicLockManager Coordination & Stale Lock Recovery ---');
  const store = new Map();
  globalThis.window = {
    localStorage: {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: (k) => store.delete(k)
    },
    addEventListener: () => {},
    setInterval: () => 1,
    clearInterval: () => {}
  };

  const tabA = new MicLockManager();
  const tabB = new MicLockManager();
  const acqA = tabA.acquireLock();
  assert(acqA.acquired === true, 'Tab A acquires cross-tab microphone lock');
  assert(tabB.isLockedByAnotherTab() === true, 'Tab B detects microphone lock held by Tab A');
  const acqB = tabB.acquireLock();
  assert(acqB.acquired === false, 'Tab B is blocked from simultaneously acquiring mic');
  tabA.releaseLock();
  assert(tabB.acquireLock().acquired === true, 'Tab B acquires mic cleanly once Tab A releases lock');

  // Stale expired lock test
  store.set(
    'kisan_voice_mic_lock',
    JSON.stringify({ tabId: 'crashed-tab', acquiredAt: Date.now() - 20000, expiresAt: Date.now() - 5000 })
  );
  assert(tabA.acquireLock().acquired === true, 'Tab A reclaims stale/expired lock from crashed tab');

  // FarmerSessionService isolation header test
  console.log('\n--- FarmerSessionService Multi-User Identity ---');
  const sess = new FarmerSessionService();
  assert(sess.setFarmerId('farmer_ravi_01') === true, 'Valid farmer ID accepted');
  assert(sess.setFarmerId('../invalid!') === false, 'Invalid farmer ID rejected');
  assert(sess.getHeaders()['X-Farmer-Id'] === 'farmer_ravi_01', 'Produces X-Farmer-Id request header');

  tabA.releaseLock();
  tabB.releaseLock();
  delete globalThis.window;

  // Scenario G/H/I/J + Structured 45-Day Cotton Analysis + Identity Isolation
  console.log('\n--- Round 2 Farmer Identity & Structured Crop Analysis ---');
  const idEngine = new ConversationEngine('en');
  const introRes = idEngine.processFarmerTurn('My name is Ramesh.');
  assert(
    introRes.intent === 'identity' && introRes.responseText.includes('Ramesh'),
    `Extracts and greets farmer Ramesh ("${introRes.responseText}")`
  );
  assert(idEngine.getFarmerName() === 'Ramesh', 'Stores session farmer name Ramesh');

  const growCottonRes = idEngine.processFarmerTurn('I am growing cotton.');
  assert(
    growCottonRes.responseText.includes('Ramesh') && idEngine.getContext().activeCrop === 'Cotton',
    `Remembers Ramesh across crop turn ("${growCottonRes.responseText}")`
  );
  assert(idEngine.getFarmerName() === 'Ramesh', 'Does NOT mistake crop Cotton for person name');

  const ageYellowRes = idEngine.processFarmerTurn('I planted cotton 45 days ago. Now the leaves are becoming yellow.');
  assert(
    idEngine.getContext().cropAgeDays === 45 &&
      ageYellowRes.responseText.includes('Ramesh') &&
      ageYellowRes.responseText.includes('45 days') &&
      !ageYellowRes.isDiagnosticComplete,
    `Extracts 45 days + asks follow-up before diagnosing ("${ageYellowRes.responseText}")`
  );

  const nameCorrRes = idEngine.processFarmerTurn('My name is actually Ravi.');
  assert(
    idEngine.getFarmerName() === 'Ravi' && nameCorrRes.responseText.includes('Ravi'),
    `Corrects farmer name to Ravi without hitting numeric record correction ("${nameCorrRes.responseText}")`
  );

  const rejectNameRes = idEngine.processFarmerTurn("Don't call me Ravi.");
  assert(
    idEngine.getFarmerName() === null && rejectNameRes.responseText.toLowerCase().includes('what should i call you'),
    `Clears rejected name and asks clarification ("${rejectNameRes.responseText}")`
  );

  idEngine.processFarmerTurn('Call me Suresh.');
  assert(idEngine.getFarmerName() === 'Suresh', 'Sets name via "Call me Suresh."');

  const paddySwitchRes = idEngine.processFarmerTurn('What about paddy?');
  assert(
    idEngine.getContext().activeCrop === 'Paddy / Rice' && paddySwitchRes.responseText.includes('Suresh'),
    `Switches crop cleanly to Paddy on "What about paddy?" while retaining Suresh`
  );

  idEngine.resetContext();
  assert(idEngine.getFarmerName() === null, 'Session reset isolates farmer identity cleanly');

  // Duration-only answer during crop clarification must NOT prematurely diagnose Mg deficiency
  idEngine.processFarmerTurn('My name is Ramesh.');
  idEngine.processFarmerTurn('The cotton leaves are turning yellow.');
  const durRes = idEngine.processFarmerTurn('About five days ago.');
  assert(
    !durRes.isDiagnosticComplete &&
      idEngine.getContext().symptomDuration?.includes('five days') &&
      durRes.responseText.toLowerCase().includes('lower leaves'),
    `Duration turn ("About five days ago.") preserved clarification without premature diagnosis ("${durRes.responseText}")`
  );
  const upperRes = idEngine.processFarmerTurn('The upper new leaves only.');
  assert(
    upperRes.isDiagnosticComplete && !upperRes.responseText.includes('Magnesium Deficiency'),
    `Upper leaves clarification avoids false Mg deficiency diagnosis ("${upperRes.responseText}")`
  );

  // Phase 6 Section 13 Exact Dialogue Checks (TEST A-F)
  console.log('\n--- Phase 6 Section 13 Exact Conversation Checks (TEST A-F) ---');
  await indexedDbService.clearFarmData();
  const sec13 = new ConversationEngine('en');
  const helloRes = sec13.processFarmerTurn('Hello.');
  assert(helloRes.intent === 'greeting' && helloRes.responseText.length > 5, `TEST A greeting: "${helloRes.responseText}"`);
  const nameRes = sec13.processFarmerTurn('My name is Ramesh.');
  assert(sec13.getFarmerName() === 'Ramesh' && nameRes.responseText.includes('Ramesh'), `TEST A identity: "${nameRes.responseText}"`);

  const cotRes = sec13.processFarmerTurn('I planted cotton 45 days ago. The leaves are turning yellow.');
  assert(
    sec13.getContext().activeCrop === 'Cotton' &&
      sec13.getContext().cropAgeDays === 45 &&
      !cotRes.isDiagnosticComplete,
    `TEST B crop yellowing inquiry: "${cotRes.responseText}"`
  );

  const cFollowRes = sec13.processFarmerTurn('It started five days ago.');
  assert(
    sec13.getContext().activeCrop === 'Cotton' &&
      !cFollowRes.isDiagnosticComplete &&
      (sec13.getContext().symptomDuration || '').includes('five days'),
    `TEST C duration follow-up preserves Cotton context: "${cFollowRes.responseText}"`
  );

  const dPaddyRes = sec13.processFarmerTurn('What about paddy?');
  assert(
    sec13.getContext().activeCrop === 'Paddy / Rice' &&
      sec13.getFarmerName() === 'Ramesh' &&
      dPaddyRes.responseText.includes('Ramesh'),
    `TEST D topic switch to Paddy retains Ramesh: "${dPaddyRes.responseText}"`
  );

  const ePurchaseRes = sec13.processFarmerTurn('I purchased 20 kg of urea.');
  const summaryBeforeConfirm = await indexedDbService.getFarmSummary();
  assert(
    ePurchaseRes.intent === 'purchase_record' &&
      !ePurchaseRes.isDiagnosticComplete &&
      summaryBeforeConfirm.totalExpenditure === 0 &&
      summaryBeforeConfirm.inventoryStock.length === 0,
    `TEST E purchase clarifies missing price before permanent DB write ("${ePurchaseRes.responseText}")`
  );

  const fUnknownRes = sec13.processFarmerTurn('Why is my tractor gearbox making a grinding noise near the axle?');
  assert(
    fUnknownRes.intent === 'unclear' &&
      !fUnknownRes.isDiagnosticComplete &&
      fUnknownRes.responseText.includes('rather than guess'),
    `TEST F unknown out-of-domain query asks clarification honestly ("${fUnknownRes.responseText}")`
  );

  console.log('\n===============================================================');
  console.log(`📊 AUDIT SUITE RESULT: ${passed} passed, ${failed} failed`);
  console.log('===============================================================');
  process.exit(failed > 0 ? 1 : 0);
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
