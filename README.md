# Kisan Voice (రైతు వాణి / किसान वाणी)

> **"Your Farm. Your Language. Your Voice. Even Without Internet."**

Kisan Voice is an India-wide, offline-first, multilingual, voice-controlled agricultural assistant and farm management system for Indian farmers. It combines continuous half-duplex voice turn-taking, strict IndexedDB persistence (Dexie.js), automatic server synchronization, and ICAR/ANGRAU/KVK agricultural intelligence so farmers can manage land, crop plans, purchases, input inventory, expenses, harvests, sales, and crop diagnostics naturally.

---

## Key Architecture & Capabilities

1. **Continuous Half-Duplex Voice Turn-Taking & Acoustic Echo Protection**:
   - Deterministic conversation states: `IDLE -> AUDIO_INITIALIZATION -> LISTENING -> PROCESSING -> UNDERSTANDING -> EXECUTING -> SPEAKING -> AUDIO_SETTLING -> LISTENING`.
   - Microphone input is muted/paused before assistant playback starts, and speech recognition ignores late echo transcripts during playback + settling delay (`AUDIO_SETTLING`) plus echo-similarity filtering.
   - Supports mute/unmute, interrupt ("Stop Speaking"), replay response, inline transcript correction, and typed text input fallback.

2. **Offline-First Persistence & Automatic Synchronization**:
   - Frontend stores farms, fields, crop plans, purchases, activities, harvests, crop sales, expenses, inventory items, inventory ledger transactions, knowledge packs, and pending sync operations locally in **IndexedDB** (`kisan-voice-dexie-db` via Dexie.js).
   - Server stores synced farm ledger operations in `/app/server/data/farm-data.json` via `/api/sync/operations` with UUID idempotency keys, version conflict detection, and exponential backoff (`SyncManager`).
   - Service Worker (`public/sw.js`) caches the application shell for offline launches.

3. **Real Inventory Accounting Ledger**:
   - Strict stock formula across every item:
     `Closing Stock = Opening + Purchases + Returns + TransfersIn - Usage - TransfersOut - Losses`
   - Supports fractional quantities (`0.5 kg`, `"half a kilogram"`, `"1/2 kg"`), returns, field-to-field transfers, losses, and insufficient-stock protection.

4. **Honest Multilingual & Offline Speech Reporting**:
   - Actively tested in **Telugu (`te-IN`)**, **Hindi (`hi-IN`)**, and **English India (`en-IN`)**.
   - **Speech Recognition Honesty**: Browser Web Speech API ASR requires internet connectivity (`offlineASR: false`). When offline, text input, offline agricultural knowledge packs, and complete farm management workflows continue working locally without fabricating online speech recognition or live weather data.
   - **Verified Weather**: Uses `/api/weather` (backed by Open-Meteo). Displays real weather when online and explicitly states when weather is unavailable offline.

---

## Language Registry Status

| Language | Native Script | Code | Speech Locale | Web ASR | Offline ASR | TTS Playback | Status |
|---|---|---|---|---|---|---|---|
| Telugu | తెలుగు | `te` | `te-IN` | Browser Web Speech API | No (`offlineASR: false`) | Web Speech / `/api/tts` | **Verified** |
| Hindi | हिन्दी | `hi` | `hi-IN` | Browser Web Speech API | No (`offlineASR: false`) | Web Speech / `/api/tts` | **Verified** |
| English (India) | English | `en` | `en-IN` | Browser Web Speech API | No (`offlineASR: false`) | Web Speech / `/api/tts` | **Verified** |
| Tamil / Kannada / Marathi / Bengali / Punjabi / Gujarati | Regional | `ta`..`gu` | Regional | Planned/Experimental | No | Planned/Experimental | **Beta / Planned** |

---

## Quick Start

### 1. Local Development (Single Command)

Prerequisites: **Node.js 18+** and **npm**.

```bash
git clone <repo-url>
cd kisan-voice
npm install
npm run dev
```

- Frontend (Vite dev server): `http://127.0.0.1:5173` (with `/api` proxied to backend)
- Backend (Express API): `http://127.0.0.1:5000`
- Production build & serve: `npm run build && npm start`

### 2. Docker Deployment (Zero API Keys Required)

```bash
docker compose up --build
```

- Exposes the built full-stack application on `http://localhost:5000`.
- Persists `/app/server/data` across container restarts using the named Docker volume `kisan_voice_data`.
- Starts cleanly without creating `.env` or configuring any API keys.

See `.env.example` for optional runtime variables. Never commit `.env` or secret credentials.

---

## Verification & Automated Tests

```bash
# 1. Production TypeScript + Vite build
npm run build

# 2. Core farm management suite
npx esbuild test/farmManagement.test.js --bundle --platform=node --outfile=test/farmBundle.cjs && node test/farmBundle.cjs

# 3. Advanced multi-field & voice workflow suite
npx esbuild test/voiceFarmManagementAdvanced.test.js --bundle --platform=node --outfile=test/voiceAdvancedBundle.cjs && node test/voiceAdvancedBundle.cjs

# 4. Master Round 2 architecture suite (Dexie, sync, half-duplex, honest language checks)
npx esbuild test/masterE2EVerification.test.js --bundle --platform=node --outfile=test/masterE2EBundle.cjs && node test/masterE2EBundle.cjs

# 5. Half-duplex echo guard suite
npx esbuild test/halfDuplexTurn.test.js --bundle --platform=node --outfile=test/halfDuplexBundle.cjs && node test/halfDuplexBundle.cjs

# 6. Round 2 demonstration scenario & ledger/edge-case suite
npx esbuild test/round2Scenario.test.js --bundle --platform=node --outfile=test/round2Bundle.cjs && node test/round2Bundle.cjs

# 7. Real Express + Vite + /api proxy integration test
node test/syncServerE2E.mjs
```

---

## Farmer Safety & Privacy

- Microphone access starts only after explicit user action (`Start Voice`), and all audio tracks are released on session end.
- Raw farmer audio is never stored or uploaded to third-party training servers.
- Chemical & advisory guidance is grounded in ICAR / ANGRAU / KVK references with National Kisan Call Centre helpline **1800-180-1551**.
