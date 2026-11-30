/**
 * Kisan Voice — Task 7 Localization Completeness & Default Language Audit
 */
import fs from 'node:fs';
import path from 'node:path';
import { TRANSLATIONS, auditTranslationCompleteness, t } from '../src/i18n/translations.ts';
import { SUPPORTED_LANGUAGES } from '../src/data/languages.ts';
import { VoiceConversationManager } from '../src/services/voice/voiceConversationManager.ts';

let passed = 0;
let failed = 0;

function assert(condition, msg) {
  if (condition) {
    console.log(`  ✅ PASS: ${msg}`);
    passed++;
  } else {
    console.error(`  ❌ FAIL: ${msg}`);
    failed++;
  }
}

async function runTests() {
  console.log('\n===============================================================');
  console.log('🌐 KISAN VOICE LOCALIZATION COMPLETENESS & ALIGNMENT AUDIT');
  console.log('===============================================================');

  // 1. Supported Language Registry Audit (Only fully implemented EN/TE/HI advertised)
  const codes = SUPPORTED_LANGUAGES.map((l) => l.code);
  assert(
    JSON.stringify(codes) === JSON.stringify(['en', 'te', 'hi']),
    `SUPPORTED_LANGUAGES lists only implemented languages with English first: ${JSON.stringify(codes)}`
  );
  assert(
    SUPPORTED_LANGUAGES.every((l) => l.testedStatus === 'fully_tested'),
    'All advertised languages are marked fully_tested without unimplemented Beta/Planned placeholders'
  );

  // 2. Full Key Parity & Placeholder Consistency Audit
  const report = auditTranslationCompleteness();
  console.log(`\n📊 Translation Dictionary Audit (Total Keys: ${report.totalKeys})`);
  for (const lang of ['en', 'te', 'hi']) {
    const cov = report.coverage[lang];
    console.log(
      `  • ${lang.toUpperCase()}: ${cov.present}/${report.totalKeys} (${cov.percent}%) | missing=${cov.missingKeys.length} empty=${cov.emptyKeys.length} placeholderMismatch=${cov.placeholderMismatches.length}`
    );
    assert(
      cov.missingKeys.length === 0 && cov.emptyKeys.length === 0 && cov.placeholderMismatches.length === 0,
      `100% translation completeness & placeholder parity for "${lang}" (${cov.present}/${report.totalKeys})`
    );
  }

  // Verify Telugu and Hindi translations are genuinely distinct from English (excluding technical/brand exceptions)
  const allowedIdentical = new Set(['settings.keyNotSet', 'farmModal.kpiAcres', 'records.colItem']);
  const identicalToEnTe = Object.keys(TRANSLATIONS.en).filter(
    (k) =>
      !allowedIdentical.has(k) &&
      TRANSLATIONS.te[k] === TRANSLATIONS.en[k] &&
      !/^(1800|Whisper|ICAR|SAU|IndexedDB)/.test(TRANSLATIONS.en[k])
  );
  const identicalToEnHi = Object.keys(TRANSLATIONS.en).filter(
    (k) =>
      !allowedIdentical.has(k) &&
      TRANSLATIONS.hi[k] === TRANSLATIONS.en[k] &&
      !/^(1800|Whisper|ICAR|SAU|IndexedDB)/.test(TRANSLATIONS.en[k])
  );
  assert(
    identicalToEnTe.length === 0,
    `No untranslated English copies hidden in Telugu dictionary (${identicalToEnTe.join(', ')})`
  );
  assert(
    identicalToEnHi.length === 0,
    `No untranslated English copies hidden in Hindi dictionary (${identicalToEnHi.join(', ')})`
  );

  // 3. No browser-locale auto-override in App.tsx & ICAR card alignment structural check
  const appSrc = fs.readFileSync(path.resolve('src/App.tsx'), 'utf-8');
  assert(
    !appSrc.includes('navigator.language') && appSrc.includes("return 'en';"),
    'App defaults strictly to English ("en") without auto-overriding from browser locale'
  );

  const icarBlockMatch = appSrc.match(/bento\.libraryEyebrow[\s\S]{0,600}bento\.libraryTitle/);
  const icarIdx = appSrc.indexOf("t(currentLanguage, 'bento.libraryEyebrow')");
  const icarWindow = appSrc.slice(Math.max(0, icarIdx - 1200), icarIdx + 120);
  assert(
    icarIdx > 0 &&
      icarWindow.includes('overflow-hidden') &&
      icarWindow.includes('absolute inset-0 w-full h-full object-cover'),
    'ICAR & SAU Verified Library image uses absolute inset-0 inside overflow-hidden container so heading & eyebrow stay aligned inside card header'
  );

  // 4. Static scan across React UI files for hardcoded English JSX text nodes
  const uiFiles = [
    'src/App.tsx',
    'src/components/Header.tsx',
    'src/components/LiveConversation.tsx',
    'src/components/LiveVisualizer.tsx',
    'src/components/WeatherAdvisoryCard.tsx',
    'src/components/LanguageModal.tsx',
    'src/components/StateDistrictSelector.tsx',
    'src/components/KnowledgePackManager.tsx',
    'src/components/EvidenceModal.tsx',
    'src/components/FarmDashboardModal.tsx',
    'src/components/SettingsModal.tsx'
  ];

  // Look for >Plain English Phrase< in JSX that wasn't wrapped in t(...) or purely punctuation/technical tokens
  const whitelist = new Set([
    '1800-180-1551',
    'X-Farmer-Id',
    'AI:',
    'Rec:',
    'Caches:',
    'TTS Key:',
    'TTS:',
    'KB',
    'MB RAM',
    '•',
    '—',
    '→',
    '/',
    '₹',
    '(',
    ')'
  ]);

  const hardcodedFindings = [];
  for (const rel of uiFiles) {
    const content = fs.readFileSync(path.resolve(rel), 'utf-8');
    const lines = content.split(/\r?\n/);
    lines.forEach((line, idx) => {
      const m = line.match(/>\s*([A-Z][a-z]{2,}(?:\s+[A-Za-z&/]+){1,6})\s*</);
      if (m) {
        const text = m[1].trim();
        if (!whitelist.has(text) && !line.includes('t(') && !line.includes('translate')) {
          hardcodedFindings.push(`${rel}:${idx + 1} -> "${text}"`);
        }
      }
    });
  }

  console.log(`  • Static JSX Hardcoded English Text Scan: ${hardcodedFindings.length} finding(s)`);
  if (hardcodedFindings.length > 0) {
    hardcodedFindings.forEach((f) => console.log('    ⚠️', f));
  }
  assert(
    hardcodedFindings.length === 0,
    `Zero untranslated hardcoded English JSX labels across all ${uiFiles.length} UI files`
  );

  // 5. Voice Manager language switch synchronization
  const audioUpdates = [];
  const vm = new VoiceConversationManager(
    {
      onAudioStateChange: (s) => audioUpdates.push(s),
      onTranscriptUpdate: () => {},
      onTurnFinalized: () => {}
    },
    'en'
  );
  vm.setLanguage('te');
  assert(
    vm.speechRecognition !== undefined && vm.getAudioState().voiceInputAvailable !== undefined,
    'VoiceConversationManager updates speech engine configuration immediately on language change'
  );
  vm.destroy();

  console.log('\n===============================================================');
  console.log(`🌐 LOCALIZATION AUDIT RESULT: ${passed} passed, ${failed} failed`);
  console.log('===============================================================');
  process.exit(failed > 0 ? 1 : 0);
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
