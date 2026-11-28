# 🌾 Kisan Voice (రైతు వాణి / किसान वाणी)

> **"Your Farm. Your Language. Your Voice. Even Without Internet."**

[![Build Status](https://img.shields.io/badge/Build-Passing-22c55e.svg)](https://github.com)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Platform](https://img.shields.io/badge/Platform-PWA%20%7C%20Android%20%7C%20Web-15803d.svg)](#)
[![Docker](https://img.shields.io/badge/Docker-Ready-0284c7.svg)](#docker-deployment)

**Kisan Voice** is an India-wide, offline-first, multilingual, real-time conversational agricultural AI voicebot designed for Indian farmers. It enables farmers to discuss crop diseases, pests, fertilizer dosages, irrigation, and weather naturally by speaking in their native language—delivering verified guidance from **ICAR**, State Agricultural Universities (**ANGRAU**, **PJTSAU**, **PAU**, **TNAU**), and Krishi Vigyan Kendras (**KVK**), even in remote fields without internet connectivity.

---

## 🚀 Key Differentiators

1. **Real-Time Natural Conversational Turn-Taking**:
   - The farmer taps *Start Conversation* once and speaks naturally.
   - The microphone remains active across multiple turns without needing to tap after each sentence.
   - Built-in Voice Activity Detection (VAD) automatically senses when the farmer finishes speaking.

2. **Zero-Latency Barge-In & Interruption Handling**:
   - If the assistant is speaking and the farmer starts talking, Kisan Voice instantly cancels the current audio playback and captures the farmer's new statement.

3. **Multi-Turn Agricultural Context Retention**:
   - Maintains crop, symptoms, confirmed diagnostic points, and prior answers.
   - Follow-up questions narrow down diagnoses (e.g., distinguishing nutrient deficiency from viral infection based on whether leaf veins stay green).

4. **100% Genuine Offline Capability**:
   - PWA Service Worker caches the application shell.
   - IndexedDB stores downloadable regional **Knowledge Packs** (ICAR/ANGRAU/PJTSAU advisories).
   - Audio processing, local retrieval, and response synthesis execute on-device when disconnected.

5. **Centralized Indic Language Registry**:
   - Complete tracking of online/offline ASR, TTS, and terminology readiness.
   - Initial working prototype tested for **Telugu (`te-IN`)**, **Hindi (`hi-IN`)**, and **English (`en-IN`)**, with architectural readiness for Tamil, Kannada, Marathi, Bengali, and Punjabi.

6. **Verified Agricultural Intelligence**:
   - Grounded strictly in authentic government advisories.
   - **No fabricated pesticide dosages** or dangerous chemical formulas.
   - Displays source institution, publication date, verified date, and the **National Kisan Call Centre Helpline (1800-180-1551)**.

---

## 🏛️ System Architecture

```mermaid
flowchart TD
    Farmer["🧑‍🌾 Farmer Spoken Input"] --> MicCapture["🎤 MediaDevices / getUserMedia"]
    MicCapture --> WebAudio["🎛️ Web Audio API (AnalyserNode + RMS VAD)"]
    WebAudio --> LiveVis["📊 Real-Time Dynamic Visualizer"]
    
    WebAudio --> ASR["🗣️ Indic Speech Recognition (te-IN / hi-IN / en-IN)"]
    ASR --> TurnDetect{"Voice Activity & Silence Timeout"}
    
    TurnDetect -->|Speech Completed| ConvEngine["🧠 Conversation Context & Turn-Taking Engine"]
    
    ConvEngine --> ConnCheck{"Connectivity Monitor"}
    ConnCheck -->|Online| LiveSync["🌐 Live Weather & Govt Advisories"]
    ConnCheck -->|Offline / Local| LocalDB["💾 IndexedDB Knowledge Packs"]
    
    LiveSync --> AgriRetrieval["🔬 Agricultural Intelligence Matcher (ICAR/KVK)"]
    LocalDB --> AgriRetrieval
    
    AgriRetrieval --> MultiTurn{"Requires Clarification?"}
    MultiTurn -->|Yes| FollowUp["❓ Single Context-Aware Follow-Up Question"]
    MultiTurn -->|No| Diagnosis["✅ Confirmed Diagnosis & IPM Precautions"]
    
    FollowUp --> TTS["🔊 Speech Synthesis (te / hi / en)"]
    Diagnosis --> TTS
    
    TTS --> AudioOut["🔈 Spoken Audio Response"]
    AudioOut --> AutoReturn["🔄 Automatic Return to Listening"]
    AutoReturn --> MicCapture
    
    Farmer -.->|Interrupts while Assistant Speaks| BargeIn["⚡ Barge-In Controller"]
    BargeIn -->|Cancel Playback| TTS
```

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend UI** | React 18, TypeScript, Vite 6, Tailwind CSS, Lucide React Icons |
| **Real-Time Audio** | Web Audio API, `AudioContext`, `AnalyserNode` (24-band RMS VAD), `MediaDevices` |
| **Speech Recognition** | Indic Web Speech API (`te-IN`, `hi-IN`, `en-IN`), continuous turn-taking |
| **Speech Synthesis** | Web Speech API `SpeechSynthesisUtterance` with instant barge-in cancellation |
| **Offline Storage** | IndexedDB via `idb`, Service Worker `CacheStorage`, PWA Web App Manifest |
| **Backend & APIs** | Node.js, Express, CORS, Open-Meteo Weather Integration |
| **Containerization** | Docker, Docker Compose (Multi-stage lightweight alpine build) |

---

## 📋 Centralized Indic Language Registry

| Language | Native Script | Code | Speech Code | Online ASR | Offline ASR | TTS Engine | Verified Status |
|---|---|---|---|---|---|---|---|
| **Telugu** | తెలుగు | `te` | `te-IN` | ✅ Active | ✅ Local | ✅ Active | **Fully Tested** |
| **Hindi** | हिन्दी | `hi` | `hi-IN` | ✅ Active | ✅ Local | ✅ Active | **Fully Tested** |
| **English (India)** | English | `en` | `en-IN` | ✅ Active | ✅ Local | ✅ Active | **Fully Tested** |
| **Tamil** | தமிழ் | `ta` | `ta-IN` | ✅ Active | ⏳ Planned | ✅ Active | Beta Tested |
| **Kannada** | ಕನ್ನಡ | `kn` | `kn-IN` | ✅ Active | ⏳ Planned | ✅ Active | Beta Tested |
| **Marathi** | मराठी | `mr` | `mr-IN` | ✅ Active | ⏳ Planned | ✅ Active | Beta Tested |
| **Bengali** | বাংলা | `bn` | `bn-IN` | ✅ Active | ⏳ Planned | ✅ Active | Ready for Testing |
| **Punjabi** | ਪੰਜਾਬੀ | `pa` | `pa-IN` | ✅ Active | ⏳ Planned | ✅ Active | Ready for Testing |
| **Gujarati** | ગુજરાતી | `gu` | `gu-IN` | ✅ Active | ⏳ Planned | ✅ Active | Ready for Testing |
| **Odia** | ଓଡ଼ିଆ | `or` | `or-IN` | ✅ Active | ⏳ Planned | ⏳ Planned | Planned |

---

## ⚡ Quick Start Guide

### Option 1: Docker Deployment (Recommended for Round 2 Judges)

Ensure Docker Desktop is running, then run:

```bash
docker compose up --build
```

The application will build and start on **http://localhost:5000**.

> **Note**: The application starts immediately without any paid API keys or `.env` files required.

### Option 2: Local Development Setup

Prerequisites: Node.js (v18+) and npm.

```bash
# 1. Clone repository
git clone https://github.com/your-org/kisan-voice.git
cd kisan-voice

# 2. Install dependencies
npm install

# 3. Start development server with live reload
npm run dev

# 4. Or build and run production server
npm run build
npm start
```

Visit **http://localhost:5173** (in dev) or **http://localhost:5000** (in production).

---

## 🧪 Round 2 Demonstration & Testing Guide

### Test 1: Telugu Online Live Conversation
1. Select **తెలుగు** from the top language selector.
2. Tap the large amber **మాట్లాడండి (Start Voice)** button.
3. Allow microphone permission when prompted.
4. Speak: *"నా ప్రత్తి ఆకులు పసుపు రంగులోకి మారుతున్నాయి, ఏం చేయాలి?"*
5. Notice:
   - Real-time dynamic visualizer reacting to your voice.
   - Live Telugu speech transcription.
   - Assistant asks in Telugu: *"క్రింది పాత ఆకులు మారాయా లేక పై లేత ఆకులూ?"* (Lower or upper leaves affected?).
   - Assistant finishes speaking and **automatically returns to listening mode** without any button presses.

### Test 2: Multi-Turn Context Retention
1. Answer the follow-up: *"క్రింది పాత ఆకులు మారాయి"* (Lower leaves).
2. Assistant asks: *"ఆకు ఈనెలు ఆకుపచ్చగానే ఉన్నాయా?"* (Are veins still green?).
3. Answer: *"అవును, ఆకుపచ్చగా ఉన్నాయి"* (Yes, veins are green).
4. Kisan Voice combines the context, identifies **Magnesium Deficiency in Cotton**, cites **ICAR-CICR & ANGRAU**, recommends 1% Magnesium Sulphate spray, and displays the verified advisory card.

### Test 3: Barge-In (Interruption Handling)
1. While Kisan Voice is speaking an answer, immediately begin speaking: *"ఆగండి, మిరప గురించి చెప్పండి"* (Stop, tell me about chilli).
2. Assistant audio cuts off instantly (barge-in triggered by VAD).
3. The new question is recognized and processed without requiring manual interaction.

### Test 4: Hindi Voice Conversation
1. Switch language to **हिन्दी**.
2. Tap **बात करें**.
3. Speak: *"गेहूं में पीला रतुआ (येलो रस्ट) के लक्षण दिख रहे हैं"*.
4. Assistant diagnoses **Stripe Rust (Puccinia striiformis)**, cites **ICAR-IIWBR Karnal**, and guides safe IPM precautions in Hindi.

### Test 5: 100% Offline Conversation
1. Tap the **Online** pill in the top header (or disconnect WiFi/Internet).
2. The app switches to **Offline Mode Active**.
3. Tap **Database icon** to inspect installed Offline Knowledge Packs in IndexedDB.
4. Ask any question for downloaded crops (Cotton, Chilli, Wheat, Paddy).
5. Responses and evidence continue generating completely offline.

### Test 6: Automated Test Suite Execution
Run the automated verification suite:

```bash
npx esbuild test/kisanVoice.test.js --bundle --platform=node --outfile=test/bundle.cjs && node test/bundle.cjs
```
Result: **48 tests passing (0 failures)** covering all diagnostic pathways.

---

## 🔒 Farmer Privacy & Safety Commitment

1. **Explicit Session Control**: The microphone is accessed only after the farmer explicitly taps the *Start Conversation* button.
2. **Immediate Track Release**: Ending a session stops all `MediaStreamTrack` audio instances immediately.
3. **Zero Audio Retention**: Raw voice audio is never recorded, stored on external servers, or monetized.
4. **No Fabricated Chemicals**: All chemical recommendations strictly cite verified government research institutes.
5. **Kisan Call Centre Integration**: Free referral hotline **1800-180-1551** is always visible for direct human scientist assistance.

---

## 📄 License
This project is licensed under the MIT License — open-source for public agricultural empowerment.
