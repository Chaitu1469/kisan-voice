// Automated Test Suite for Kisan Voice Intelligence Engine
import { ConversationEngine } from '../src/services/conversation/conversationEngine.ts';
import { AGRICULTURAL_KNOWLEDGE, searchKnowledgeBase } from '../src/data/agriculturalKnowledge.ts';
import { LANGUAGE_REGISTRY } from '../src/data/languages.ts';
import { INITIAL_KNOWLEDGE_PACKS } from '../src/data/knowledgePacks.ts';

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  ✓ PASS: ${message}`);
    passed++;
  } else {
    console.error(`  ✗ FAIL: ${message}`);
    failed++;
  }
}

console.log('\n========================================');
console.log('🌾 KISAN VOICE AUTOMATED VERIFICATION TEST');
console.log('========================================\n');

// TEST 1: Centralized Language Registry Verification
console.log('--- TEST 1: Language Registry & Tested Status ---');
assert(LANGUAGE_REGISTRY.te.testedStatus === 'fully_tested', 'Telugu is marked fully_tested');
assert(LANGUAGE_REGISTRY.hi.testedStatus === 'fully_tested', 'Hindi is marked fully_tested');
assert(LANGUAGE_REGISTRY.en.testedStatus === 'fully_tested', 'English is marked fully_tested');
assert(LANGUAGE_REGISTRY.te.speechCode === 'te-IN', 'Telugu speech code is te-IN');
assert(LANGUAGE_REGISTRY.hi.speechCode === 'hi-IN', 'Hindi speech code is hi-IN');
assert(LANGUAGE_REGISTRY.pa.testedStatus === 'ready_for_testing', 'Punjabi is marked ready_for_testing (not falsely fully_tested)');

// TEST 2: Knowledge Base Integrity
console.log('\n--- TEST 2: Agricultural Knowledge Base Integrity ---');
assert(AGRICULTURAL_KNOWLEDGE.length >= 6, `Knowledge base has ${AGRICULTURAL_KNOWLEDGE.length} verified records`);
AGRICULTURAL_KNOWLEDGE.forEach((r) => {
  assert(!!r.sourceOrg, `Record ${r.id} has official source: ${r.sourceOrg}`);
  assert(!!r.problemName.te && !!r.problemName.hi, `Record ${r.id} has trilingual problem names`);
  assert(r.practicalPrecautions.en.length > 0, `Record ${r.id} has actionable practical precautions`);
});

// TEST 3: Multi-turn Telugu Cotton Diagnosis
console.log('\n--- TEST 3: Multi-turn Telugu Cotton Diagnosis ---');
const engineTe = new ConversationEngine('te', 'Andhra Pradesh', 'Guntur');

// Turn 1
const turn1 = engineTe.processFarmerTurn('నా ప్రత్తి ఆకులు పసుపు రంగులోకి మారుతున్నాయి');
assert(engineTe.getContext().activeCrop === 'Cotton', 'Context locked to Cotton');
assert(!turn1.isDiagnosticComplete, 'Turn 1 asks clarification question');
assert(turn1.responseText.includes('క్రింది') || turn1.responseText.includes('ఆకులు'), 'Turn 1 asks lower vs upper leaves');

// Turn 2
const turn2 = engineTe.processFarmerTurn('క్రింది పాత ఆకులు ముందుగా మారాయి');
assert(!turn2.isDiagnosticComplete, 'Turn 2 asks vein clarification');
assert(turn2.responseText.includes('ఈనెలు') || turn2.responseText.includes('ఆకుపచ్చ'), 'Turn 2 asks if leaf veins are green');

// Turn 3
const turn3 = engineTe.processFarmerTurn('అవును, ఈనెలు ఆకుపచ్చగానే ఉన్నాయి');
assert(turn3.isDiagnosticComplete, 'Turn 3 successfully reaches confirmed diagnosis');
assert(turn3.retrievedEvidence.id === 'cotton-mg-deficiency', 'Diagnosed Cotton Magnesium Deficiency');
assert(turn3.responseText.includes('మెగ్నీషియం') || turn3.responseText.includes('లోపం'), 'Spoken Telugu response mentions Magnesium');
assert(turn3.retrievedEvidence.sourceOrg.includes('CICR') || turn3.retrievedEvidence.sourceOrg.includes('ANGRAU'), 'Cites ICAR-CICR or ANGRAU source');

// TEST 4: Hindi Wheat Yellow Rust Diagnosis
console.log('\n--- TEST 4: Hindi Wheat Yellow Rust Diagnosis ---');
const engineHi = new ConversationEngine('hi', 'Punjab', 'Ludhiana');
const hindiResp = engineHi.processFarmerTurn('गेहूं में पीला रतुआ (येलो रस्ट) के लक्षण दिख रहे हैं');
assert(hindiResp.isDiagnosticComplete, 'Diagnosed Wheat Yellow Rust directly from symptoms');
assert(hindiResp.retrievedEvidence.id === 'wheat-yellow-rust', 'Retrieved wheat-yellow-rust record');
assert(hindiResp.responseText.includes('पीला रतुआ') || hindiResp.responseText.includes('फफूंदनाशी'), 'Response contains Hindi guidance');
assert(hindiResp.retrievedEvidence.sourceOrg.includes('IIWBR'), 'Cites ICAR-IIWBR Karnal');

// TEST 5: Chilli Leaf Curl / Murda Pest Query
console.log('\n--- TEST 5: Chilli Leaf Curl Query ---');
const engineChilli = new ConversationEngine('te', 'Andhra Pradesh', 'Guntur');
const chilliTurn1 = engineChilli.processFarmerTurn('మిరపలో ఆకుముడత మరియు తామర పురుగులు ఉన్నాయి');
assert(engineChilli.getContext().activeCrop === 'Chilli', 'Context locked to Chilli');
assert(chilliTurn1.responseText.includes('పైకి') || chilliTurn1.responseText.includes('దోనె'), 'Asks curl direction (boat vs umbrella)');

// TEST 6: Offline Knowledge Packs
console.log('\n--- TEST 6: Offline Knowledge Packs ---');
assert(INITIAL_KNOWLEDGE_PACKS.length >= 3, `Initial packs count: ${INITIAL_KNOWLEDGE_PACKS.length}`);
const apPack = INITIAL_KNOWLEDGE_PACKS.find((p) => p.id === 'pack-ap-ts-cotton-chilli');
assert(apPack.downloaded === true, 'AP/TS cotton & chilli pack is downloaded by default for instant offline access');
assert(apPack.records.length > 0, `AP pack contains ${apPack.records.length} embedded records`);

// TEST 7: Unclear Question Handling
console.log('\n--- TEST 7: Unclear Question Handling ---');
const engineUnclear = new ConversationEngine('en', 'All India', 'General');
const unclearResp = engineUnclear.processFarmerTurn('What should I do?');
assert(!unclearResp.isDiagnosticComplete, 'Does not fabricate an answer for vague question');
assert(unclearResp.responseText.includes('crop name'), 'Asks farmer to specify crop and symptoms');

console.log('\n========================================');
console.log(`TEST SUMMARY: ${passed} PASSED, ${failed} FAILED`);
console.log('========================================\n');

if (failed > 0) {
  process.exit(1);
} else {
  process.exit(0);
}
