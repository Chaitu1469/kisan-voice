# Kisan Voice — Verification & Testing Report

## 1. Environment & Tooling Observed

- **Operating System**: Windows (`Node.js v26.13.1`, `Vite v6.4.6`, `TypeScript`)
- **Installed Browsers Verified**: Google Chrome (`SpeechRecognition=true`, 24 OS voices) & Microsoft Edge (`SpeechRecognition=true`, 326 OS voices) via DevTools Protocol (CDP)
- **External Optional API Keys**: None configured (`GEMINI_API_KEY`, `OPENAI_API_KEY`, `AI_PROVIDER_API_KEY`, `STT_PROVIDER_API_KEY`, `VOICERSS_API_KEY`, and `DATABASE_URL` all unset during test execution). All unconfigured integrations honestly report `KEY_NOT_SET` / `503`.
- **Docker CLI**: Not installed on this Windows host (`docker` binary unavailable locally). Unified production serving (`NODE_ENV=production PORT=3000 HOST=127.0.0.1 node server/index.js` serving built `./dist`) was verified directly on port `3000`.

---

## 2. Build & Type Check Results

| Check | Command | Result |
|---|---|---|
| ORT WASM Sync | `node scripts/copy-ort-wasm.mjs` | **PASS** (Synced 8 ONNX Runtime WASM files to `public/ort/`) |
| TypeScript Check | `node ./node_modules/typescript/bin/tsc --noEmit` | **PASS** (0 errors) |
| Production Bundle | `node ./node_modules/vite/bin/vite.js build` | **PASS** (`17.97s` — `dist/index.html` 1.31 kB, `dist/assets/index-Csoob9-o.js` 812.06 kB, `dist/assets/index-DsxDEOO6.css` 42.74 kB, `dist/assets/whisperWorker-BVdY3gJU.js` 565.60 kB, plus 6 optimized local WebP assets in `dist/images/`) |

---

## 3. Unit & Conversational Scenario Suites (Bundled via esbuild)

| Suite | Passed | Failed | Scope Covered |
|---|---:|---:|---|
| `test/farmManagement.test.js` | 58 | 0 | Crop planning, purchases, corrections, ledger stock, Telugu & Hindi |
| `test/voiceFarmManagementAdvanced.test.js` | 52 | 0 | Harvest/sales/PnL, multi-field ledger, multi-turn voice slots |
| `test/round2Scenario.test.js` | 29 | 0 | Farmer profile, fractional usage (`0.5 kg`), monthly expenses |
| `test/masterE2EVerification.test.js` | 43 | 0 | End-to-end voice workflows, net profit calculation, ledger balance |
| `test/halfDuplexTurn.test.js` | 12 | 0 | Half-duplex turn-taking, echo suppression, speaking cooldown |
| `test/kisanVoice.test.js` | 48 | 0 | Cotton yellowing multi-turn clarifications (`lower_leaves`, `veins_green`) |
| `test/voiceStateAndOfflineSync.test.js` | 57 | 0 | 17-state machine transitions, confirmation gating, offline sync queue |
| `test/hackathonAuditSuite.test.js` | 48 | 0 | Hackathon audit scenarios, `MicLockManager` cross-tab coordination, `FarmerSessionService` `X-Farmer-Id` validation, Farmer Identity extraction/correction/rejection (`Ramesh` -> `Ravi` -> `Suresh`), 45-day cotton yellowing (`"About five days ago."`, `"It started five days ago."` & upper-leaf distinction), paddy topic switch retaining identity, purchase clarification gating (`"I purchased 20 kg of urea."`) & honest unknown fallback (`unclear`) |
| `test/realVoiceEngineAndCache.test.js` | 34 | 0 | Speech engine selector + runtime failure fallback, 48kHz->16kHz PCM resampling, opt-in model state, storage quota guard, Android `isFinal` dedup, queued `onend` resume, TTS speed clamping/watchdog, SW `kisan-voice-v5` vs `kisan-voice-asr-models-v1`, `vercel.json` `/ort/` exclusion, `ConnectivityService` cold-start 503 retry & backend-outage independence |
| **Total Automated Unit Assertions** | **381** | **0** | **All 9 suites passed on final codebase** |

---

## 4. Live Server, Multi-User, Browser & Airplane-Mode E2E Suites

Executed cleanly against live Express (`:5000` & `:3000`), Vite dev (`:5173`), Open-Meteo / Google TTS network routes, Vercel serverless handler (`api/index.js`), and real Google Chrome & Microsoft Edge CDP browser instances:

| Suite | Result | Verified Behaviors |
|---|---|---|
| `test/masterDeployAndVoiceCheck.mjs` | **PASS** | Vercel serverless `api/index.js` (`/api/health`, `/api/storage/status` ephemeral mode), port `3000` serving `./dist`, 14 `GET` API JSON endpoints HTTP `200`, malformed JSON `400`, `/api/ai/status` & `/api/chat` honest `KEY_NOT_SET` `503`, `/api/stt/status`, `/api/version` (`kisan-voice-v5`), `/api/transcribe` `503`, `X-Farmer-Id` multi-user tenant isolation + invalid ID `400` rejection |
| `test/repairVerificationE2E.mjs` | **PASS** | `/api/tts/status`, `/api/tts` audio output (`en` 18,624 B, `te` 21,696 B, `hi` 22,464 B), `400 UNSUPPORTED_LANGUAGE`, offline ledger sync & duplicate `idempotencyKey` protection |
| `test/syncServerE2E.mjs` | **7 passed, 0 failed** | Dual boot (`:5000` + `:5173`), Vite `/api/*` reverse proxy, idempotent queue replay prevention, stale version conflict flag, live `/api/weather` |
| `test/singleCommandStartup.mjs` | **PASS** | Single-script backend + frontend boot, reverse proxy forwarding, clean shutdown |
| `test/browserRealCapabilities.mjs` | **PASS** | Both **Google Chrome** & **Microsoft Edge**: `/ort/ort-wasm-simd-threaded.wasm` HTTP `200`, SW `kisan-voice-v5` active, opt-in Whisper catalog (`NOT INSTALLED` initially), live `getUserMedia` `Test Mic Capture` -> `Real Capture OK`, multi-turn UI + two-tab mic lock conflict (`another Kisan Voice browser tab`) |
| `test/offlineWhisperAirplaneE2E.mjs` | **PASS** | True Chrome CDP Airplane Mode (`Network.emulateNetworkConditions offline=true`, `navigator.onLine === false`): opt-in download & `kisan-voice-asr-models-v1` Cache Storage persistence across offline reload, fake-mic WAV live UI turn -> offline Whisper Web Worker transcription -> spoken `Microsoft Ravi - English (India)` advisory response, and deterministic EN/HI/TE offline Whisper benchmark |
| `test/responsiveUiAndScreenshotsE2E.mjs` | **PASS** | 10 responsive viewports (`320x640` through `1920x1080`, 0px overflow, visible CTAs), semantic `<header>`/`<nav>`/`<main>`, custom `<BrandLogo>` SVG check, Home -> Talk -> My Farm -> Records -> More navigation, live cotton conversation render & Desktop/Mobile PNG screenshot capture |

---

## 5. Measured Offline Whisper WASM Metrics (Google Chrome Airplane Mode)

Measured inside `test/offlineWhisperAirplaneE2E.mjs` using `Xenova/whisper-tiny` (quantized q8, `wasmPaths=/ort/`, `numThreads=1` in ES Web Worker):

| Metric | Observed Measurement |
|---|---|
| Cached Model Size (`Xenova/whisper-tiny` q8) | `43,622,127` bytes (~41.6 MiB across 7 model files) |
| Cold Worker Pipeline Load (Airplane Mode) | `4,411 ms` |
| Live Fake-Mic UI Turn (`test/fixtures/en_cotton.wav`, 3.59s VAD capture + worker init/inference) | `14,349 ms` end-to-end -> *"I am growing cotton leaves or turning yellow."* (`8,636 ms` worker round-trip, main-thread heap `18 MB`) |
| Warm Full-Clip English (`en_cotton.wav`, 5.13s) | `5,515 ms` (**RTF = `1.07`**, **WER = `0.13`** -> *"I am growing cotton leaves our turning yellow."*) |
| Warm Hindi Clip (pre-offline `/api/tts` MP3: *"मेरा नाम रवि है"*) | `4,430 ms` (*"Mira Nam Ravi"*, phonetic decoding with `whisper-tiny` q8) |
| Warm Telugu Clip (pre-offline `/api/tts` MP3: *"నా పేరు రవి"*) | `5,032 ms` (*"now pairu Ravi"*, phonetic decoding of *"నా పేరు రవి"* with `whisper-tiny` q8) |
| Post-Benchmark Main-Thread JS Heap | `6 MB` (ONNX WASM weights isolated inside Web Worker) |

---

## 6. NOT TESTED / Physical Hardware & Uninstalled Tooling Scope

The following environments could **not** be executed on this test machine and are explicitly reported as **NOT TESTED**:

1. **Physical Android Smartphone Chrome Handset**: Genuine mobile Chrome touch interaction, OS hardware audio-focus arbitration during real GSM calls / TTS playback, and cellular offline transitions were not run on a physical Android handset.
2. **Physical Room Microphone & Speaker Acoustics**: Headless Chrome & Edge browser E2E runs used Chromium's fake media stream / WAV fixture (`--use-fake-device-for-media-stream`, `--use-file-for-fake-audio-capture`) rather than a live human voice in a noisy room with physical speaker-to-mic acoustic feedback.
3. **Apple iOS Safari / WebKit**: No macOS/iOS device or Simulator was available on this Windows host.
4. **`docker compose up --build`**: The `docker` CLI binary is not installed on this Windows host (`docker-compose.yml` port `3000` healthcheck config and `Dockerfile` static inspection + direct `:3000` Node server boot were verified instead).
