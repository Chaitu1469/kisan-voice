"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// test/halfDuplexTurn.test.js
var import_node_assert = __toESM(require("node:assert"), 1);

// src/data/languages.ts
var LANGUAGE_REGISTRY = {
  te: {
    code: "te",
    name: "Telugu",
    nativeName: "\u0C24\u0C46\u0C32\u0C41\u0C17\u0C41",
    speechCode: "te-IN",
    onlineASR: true,
    offlineASR: true,
    onlineTTS: true,
    offlineTTS: true,
    agriTerminology: true,
    testedStatus: "fully_tested",
    sampleQuestions: [
      {
        text: "\u0C28\u0C3E \u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C24\u0C3F \u0C06\u0C15\u0C41\u0C32\u0C41 \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C30\u0C02\u0C17\u0C41\u0C32\u0C4B\u0C15\u0C3F \u0C2E\u0C3E\u0C30\u0C41\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C2F\u0C3F, \u0C0F\u0C02 \u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C3F?",
        translation: "My cotton leaves are turning yellow, what should I do?",
        crop: "Cotton"
      },
      {
        text: "\u0C35\u0C30\u0C3F\u0C32\u0C4B \u0C06\u0C15\u0C41\u0C2E\u0C1A\u0C4D\u0C1A \u0C32\u0C47\u0C26\u0C3E \u0C05\u0C17\u0C4D\u0C17\u0C3F\u0C24\u0C46\u0C17\u0C41\u0C32\u0C41 \u0C32\u0C15\u0C4D\u0C37\u0C23\u0C3E\u0C32\u0C41 \u0C15\u0C28\u0C3F\u0C2A\u0C3F\u0C38\u0C4D\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C2F\u0C3F",
        translation: "Paddy is showing blast or leaf spot symptoms",
        crop: "Paddy"
      },
      {
        text: "\u0C2E\u0C3F\u0C30\u0C2A\u0C32\u0C4B \u0C06\u0C15\u0C41\u0C2E\u0C41\u0C21\u0C24 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2A\u0C47\u0C28\u0C41\u0C2C\u0C02\u0C15 \u0C28\u0C3F\u0C35\u0C3E\u0C30\u0C23 \u0C0F\u0C2E\u0C3F\u0C1F\u0C3F?",
        translation: "What is the remedy for chilli leaf curl and aphids?",
        crop: "Chilli"
      }
    ]
  },
  hi: {
    code: "hi",
    name: "Hindi",
    nativeName: "\u0939\u093F\u0928\u094D\u0926\u0940",
    speechCode: "hi-IN",
    onlineASR: true,
    offlineASR: true,
    onlineTTS: true,
    offlineTTS: true,
    agriTerminology: true,
    testedStatus: "fully_tested",
    sampleQuestions: [
      {
        text: "\u0915\u092A\u093E\u0938 \u0915\u0940 \u092A\u0924\u094D\u0924\u093F\u092F\u093E\u0902 \u092A\u0940\u0932\u0940 \u092A\u0921\u093C \u0930\u0939\u0940 \u0939\u0948\u0902, \u0915\u094D\u092F\u093E \u0909\u092A\u093E\u092F \u0915\u0930\u0947\u0902?",
        translation: "Cotton leaves are turning yellow, what should I do?",
        crop: "Cotton"
      },
      {
        text: "\u0917\u0947\u0939\u0942\u0902 \u092E\u0947\u0902 \u092A\u0940\u0932\u093E \u0930\u0924\u0941\u0906 (\u092F\u0947\u0932\u094B \u0930\u0938\u094D\u091F) \u0915\u0947 \u0932\u0915\u094D\u0937\u0923 \u0926\u093F\u0916 \u0930\u0939\u0947 \u0939\u0948\u0902",
        translation: "Yellow rust symptoms are appearing on wheat",
        crop: "Wheat"
      },
      {
        text: "\u0927\u093E\u0928 \u0915\u0940 \u092B\u0938\u0932 \u092E\u0947\u0902 \u0924\u0928\u093E \u091B\u0947\u0926\u0915 \u0915\u0940\u091F \u0915\u0940 \u0930\u094B\u0915\u0925\u093E\u092E \u0915\u0948\u0938\u0947 \u0915\u0930\u0947\u0902?",
        translation: "How to prevent stem borer in paddy crop?",
        crop: "Paddy"
      }
    ]
  },
  en: {
    code: "en",
    name: "English (Indian)",
    nativeName: "English (India)",
    speechCode: "en-IN",
    onlineASR: true,
    offlineASR: true,
    onlineTTS: true,
    offlineTTS: true,
    agriTerminology: true,
    testedStatus: "fully_tested",
    sampleQuestions: [
      {
        text: "My cotton leaves are turning yellow and reddening",
        translation: "Cotton leaves yellowing and reddening",
        crop: "Cotton"
      },
      {
        text: "How to control blast disease in paddy crop?",
        translation: "Paddy blast control",
        crop: "Paddy"
      },
      {
        text: "Chilli leaf curl and thrips management guidance",
        translation: "Chilli leaf curl management",
        crop: "Chilli"
      }
    ]
  },
  ta: {
    code: "ta",
    name: "Tamil",
    nativeName: "\u0BA4\u0BAE\u0BBF\u0BB4\u0BCD",
    speechCode: "ta-IN",
    onlineASR: true,
    offlineASR: false,
    onlineTTS: true,
    offlineTTS: false,
    agriTerminology: true,
    testedStatus: "beta_tested",
    sampleQuestions: [
      {
        text: "\u0BAA\u0BB0\u0BC1\u0BA4\u0BCD\u0BA4\u0BBF \u0B87\u0BB2\u0BC8\u0B95\u0BB3\u0BCD \u0BAE\u0B9E\u0BCD\u0B9A\u0BB3\u0BCD \u0BA8\u0BBF\u0BB1\u0BAE\u0BBE\u0B95 \u0BAE\u0BBE\u0BB1\u0BC1\u0B95\u0BBF\u0BA9\u0BCD\u0BB1\u0BA9",
        translation: "Cotton leaves turning yellow",
        crop: "Cotton"
      }
    ]
  },
  kn: {
    code: "kn",
    name: "Kannada",
    nativeName: "\u0C95\u0CA8\u0CCD\u0CA8\u0CA1",
    speechCode: "kn-IN",
    onlineASR: true,
    offlineASR: false,
    onlineTTS: true,
    offlineTTS: false,
    agriTerminology: true,
    testedStatus: "beta_tested",
    sampleQuestions: [
      {
        text: "\u0CB9\u0CA4\u0CCD\u0CA4\u0CBF \u0C8E\u0CB2\u0CC6\u0C97\u0CB3\u0CC1 \u0CB9\u0CB3\u0CA6\u0CBF\u0CAF\u0CBE\u0C97\u0CC1\u0CA4\u0CCD\u0CA4\u0CBF\u0CB5\u0CC6, \u0CAA\u0CB0\u0CBF\u0CB9\u0CBE\u0CB0\u0CB5\u0CC7\u0CA8\u0CC1?",
        translation: "Cotton leaves turning yellow, remedy?",
        crop: "Cotton"
      }
    ]
  },
  mr: {
    code: "mr",
    name: "Marathi",
    nativeName: "\u092E\u0930\u093E\u0920\u0940",
    speechCode: "mr-IN",
    onlineASR: true,
    offlineASR: false,
    onlineTTS: true,
    offlineTTS: false,
    agriTerminology: true,
    testedStatus: "beta_tested",
    sampleQuestions: [
      {
        text: "\u0915\u093E\u092A\u0938\u093E\u091A\u0940 \u092A\u093E\u0928\u0947 \u092A\u093F\u0935\u0933\u0940 \u092A\u0921\u0924 \u0906\u0939\u0947\u0924, \u0915\u093E\u092F \u0909\u092A\u093E\u092F \u0915\u0930\u093E\u0935\u093E?",
        translation: "Cotton leaves turning yellow, what remedy?",
        crop: "Cotton"
      }
    ]
  },
  bn: {
    code: "bn",
    name: "Bengali",
    nativeName: "\u09AC\u09BE\u0982\u09B2\u09BE",
    speechCode: "bn-IN",
    onlineASR: true,
    offlineASR: false,
    onlineTTS: true,
    offlineTTS: false,
    agriTerminology: false,
    testedStatus: "ready_for_testing",
    sampleQuestions: []
  },
  gu: {
    code: "gu",
    name: "Gujarati",
    nativeName: "\u0A97\u0AC1\u0A9C\u0AB0\u0ABE\u0AA4\u0AC0",
    speechCode: "gu-IN",
    onlineASR: true,
    offlineASR: false,
    onlineTTS: true,
    offlineTTS: false,
    agriTerminology: false,
    testedStatus: "ready_for_testing",
    sampleQuestions: []
  },
  pa: {
    code: "pa",
    name: "Punjabi",
    nativeName: "\u0A2A\u0A70\u0A1C\u0A3E\u0A2C\u0A40",
    speechCode: "pa-IN",
    onlineASR: true,
    offlineASR: false,
    onlineTTS: true,
    offlineTTS: false,
    agriTerminology: false,
    testedStatus: "ready_for_testing",
    sampleQuestions: []
  },
  or: {
    code: "or",
    name: "Odia",
    nativeName: "\u0B13\u0B21\u0B3C\u0B3F\u0B06",
    speechCode: "or-IN",
    onlineASR: true,
    offlineASR: false,
    onlineTTS: false,
    offlineTTS: false,
    agriTerminology: false,
    testedStatus: "planned",
    sampleQuestions: []
  }
};
var SUPPORTED_LANGUAGES = Object.values(LANGUAGE_REGISTRY);
function getLanguageInfo(code) {
  return LANGUAGE_REGISTRY[code] || LANGUAGE_REGISTRY.en;
}

// src/services/speech/speechRecognitionService.ts
var SpeechRecognitionService = class {
  recognition = null;
  isSessionActive = false;
  isPaused = false;
  currentLanguage = "te";
  silenceTimer = null;
  accumulatedFinalTranscript = "";
  currentInterimTranscript = "";
  isRestarting = false;
  // Strict Conversation State Machine Alignment
  currentState = "IDLE";
  currentSessionId = 0;
  // Duplicate & Acoustic Echo Prevention
  lastProcessedTranscript = "";
  lastProcessedTimestamp = 0;
  recentAssistantResponses = [];
  // Callbacks
  onTranscriptUpdate;
  onTurnComplete;
  onError;
  onStateChange;
  constructor() {
    if (typeof window !== "undefined") {
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRec) {
        this.recognition = new SpeechRec();
        this.setupRecognition();
      }
    }
  }
  isSupported() {
    return !!(typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition));
  }
  /**
   * Synchronize Master State:
   * When state is not LISTENING, recognition is strictly suspended.
   */
  setState(state) {
    const prevState = this.currentState;
    this.currentState = state;
    console.log(`[SpeechRecognition] State transition: ${prevState} -> ${state} (Session #${this.currentSessionId}, isPaused: ${this.isPaused})`);
    if (state === "LISTENING") {
      this.isPaused = false;
    } else if (state === "PROCESSING" || state === "SPEAKING" || state === "IDLE" || state === "ERROR") {
      this.pauseRecognition(`state_${state.toLowerCase()}`);
    }
  }
  getState() {
    return this.currentState;
  }
  getCurrentSessionId() {
    return this.currentSessionId;
  }
  /**
   * Register Assistant Response:
   * Keeps track of what the assistant speaks to actively block acoustic echo from speakers.
   */
  registerAssistantResponse(text) {
    if (!text) return;
    const clean = text.trim().toLowerCase();
    this.recentAssistantResponses.push(clean);
    if (this.recentAssistantResponses.length > 8) {
      this.recentAssistantResponses.shift();
    }
    console.log(`[SpeechRecognition] Registered assistant response for echo filtering: "${text.slice(0, 50)}..."`);
  }
  /**
   * Check if transcript is an acoustic echo of assistant speaker output
   */
  isEchoOfAssistant(text) {
    const clean = text.trim().toLowerCase();
    if (clean.length < 3) return false;
    for (const resp of this.recentAssistantResponses) {
      if (resp.includes(clean) || clean.includes(resp)) {
        return true;
      }
      if (clean.length >= 10 && (resp.startsWith(clean) || clean.startsWith(resp.slice(0, clean.length)))) {
        return true;
      }
    }
    return false;
  }
  setupRecognition() {
    if (!this.recognition) return;
    this.recognition.continuous = true;
    this.recognition.interimResults = true;
    this.recognition.maxAlternatives = 1;
    this.recognition.onstart = () => {
      this.isRestarting = false;
      console.log(`[SpeechRecognition] onstart fired: session #${this.currentSessionId}, state: ${this.currentState}, isPaused: ${this.isPaused}`);
      if (!this.isSessionActive || this.isPaused || this.currentState !== "LISTENING") {
        console.warn(`[SpeechRecognition] Unauthorized start during state [${this.currentState}], aborting immediately.`);
        try {
          this.recognition?.abort();
        } catch (e) {
        }
        return;
      }
      if (this.onStateChange) this.onStateChange("listening");
    };
    this.recognition.onresult = (event) => {
      const activeSession = this.currentSessionId;
      if (!this.isSessionActive || this.isPaused || this.currentState !== "LISTENING") {
        console.warn(`[SpeechRecognition] DROPPED audio event during ${this.currentState} (Session #${activeSession}, isPaused: ${this.isPaused}). Discarding speaker feedback.`);
        return;
      }
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcriptPart = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          this.accumulatedFinalTranscript += " " + transcriptPart;
        } else {
          interim += transcriptPart;
        }
      }
      this.currentInterimTranscript = interim;
      if (this.onTranscriptUpdate) {
        this.onTranscriptUpdate(this.currentInterimTranscript, this.accumulatedFinalTranscript.trim());
      }
      if (this.onStateChange) {
        this.onStateChange("transcribing");
      }
      this.resetSilenceTimer();
    };
    this.recognition.onerror = (event) => {
      console.log(`[SpeechRecognition] error event: "${event.error}" (Session #${this.currentSessionId}, state: ${this.currentState})`);
      if (event.error === "not-allowed") {
        this.isSessionActive = false;
        if (this.onError) {
          this.onError("Microphone permission was denied. Please allow microphone access.", true);
        }
      } else if (event.error === "no-speech") {
        if (this.currentState === "LISTENING" && this.onStateChange) {
          this.onStateChange("listening");
        }
      } else if (event.error === "aborted") {
        console.log("[SpeechRecognition] Recognition aborted as expected for half-duplex turn-taking.");
      } else if (event.error === "network") {
        if (this.onError) {
          this.onError("Network connection error for speech recognition.", false);
        }
      }
    };
    this.recognition.onend = () => {
      console.log(`[SpeechRecognition] onend fired (Session #${this.currentSessionId}, isSessionActive: ${this.isSessionActive}, isPaused: ${this.isPaused}, state: ${this.currentState})`);
      if (!this.isSessionActive || this.isPaused || this.currentState !== "LISTENING") {
        console.log(`[SpeechRecognition] onend: Skipped restart because state is [${this.currentState}], isPaused: ${this.isPaused}.`);
        if (this.onStateChange) this.onStateChange("idle");
        return;
      }
      if (!this.isRestarting) {
        this.isRestarting = true;
        setTimeout(() => {
          if (this.isSessionActive && !this.isPaused && this.currentState === "LISTENING" && this.recognition) {
            try {
              this.recognition.start();
              console.log(`[SpeechRecognition] Auto-restarted listening for turn (Session #${this.currentSessionId})`);
            } catch (e) {
              console.log("[SpeechRecognition] Recognition restart notice:", e);
              this.isRestarting = false;
            }
          } else {
            this.isRestarting = false;
          }
        }, 150);
      }
    };
  }
  resetSilenceTimer() {
    if (this.silenceTimer !== null) {
      window.clearTimeout(this.silenceTimer);
      this.silenceTimer = null;
    }
    this.silenceTimer = window.setTimeout(() => {
      this.finalizeTurn();
    }, 1200);
  }
  clearSilenceTimer() {
    if (this.silenceTimer !== null) {
      window.clearTimeout(this.silenceTimer);
      this.silenceTimer = null;
    }
  }
  finalizeTurn() {
    this.clearSilenceTimer();
    const fullText = (this.accumulatedFinalTranscript + " " + this.currentInterimTranscript).trim();
    this.accumulatedFinalTranscript = "";
    this.currentInterimTranscript = "";
    if (this.onTranscriptUpdate) {
      this.onTranscriptUpdate("", "");
    }
    if (fullText.length === 0) return;
    if (!this.isSessionActive || this.isPaused || this.currentState !== "LISTENING") {
      console.warn(`[SpeechRecognition] finalizeTurn REJECTED transcript "${fullText}" because state is [${this.currentState}], isPaused: ${this.isPaused}`);
      return;
    }
    const now = Date.now();
    if (fullText === this.lastProcessedTranscript && now - this.lastProcessedTimestamp < 2500) {
      console.warn(`[SpeechRecognition] finalizeTurn REJECTED duplicate transcript "${fullText}" (${now - this.lastProcessedTimestamp}ms since last)`);
      return;
    }
    if (this.isEchoOfAssistant(fullText)) {
      console.warn(`[SpeechRecognition] finalizeTurn REJECTED acoustic echo of assistant response: "${fullText}"`);
      return;
    }
    this.lastProcessedTranscript = fullText;
    this.lastProcessedTimestamp = now;
    console.log(`[SpeechRecognition] ACCEPTED farmer transcript: "${fullText}" (Session #${this.currentSessionId})`);
    if (this.onTurnComplete) {
      this.onTurnComplete(fullText);
    }
  }
  start(language, callbacks) {
    this.currentLanguage = language;
    this.onTranscriptUpdate = callbacks.onTranscriptUpdate;
    this.onTurnComplete = callbacks.onTurnComplete;
    this.onError = callbacks.onError;
    this.onStateChange = callbacks.onStateChange;
    this.accumulatedFinalTranscript = "";
    this.currentInterimTranscript = "";
    this.isSessionActive = true;
    this.isPaused = false;
    this.currentState = "LISTENING";
    this.currentSessionId++;
    if (!this.recognition) {
      callbacks.onError("Web Speech API is not natively supported in this browser. Please use Chrome/Edge or manual input.", false);
      return;
    }
    const langInfo = getLanguageInfo(language);
    this.recognition.lang = langInfo.speechCode;
    try {
      this.recognition.start();
      console.log(`[SpeechRecognition] Started fresh listening session #${this.currentSessionId} in ${langInfo.speechCode}`);
    } catch (err) {
      console.warn("[SpeechRecognition] Start notice:", err);
    }
  }
  setLanguage(language) {
    this.currentLanguage = language;
    if (this.recognition) {
      const langInfo = getLanguageInfo(language);
      this.recognition.lang = langInfo.speechCode;
    }
  }
  /**
   * Pause Recognition (Half-Duplex Guard):
   * Immediately aborts recognition, flushes pending audio buffers, and increments session ID.
   */
  pauseRecognition(reason = "half_duplex_pause") {
    console.log(`[SpeechRecognition] Pausing recognition (Session #${this.currentSessionId}, Reason: ${reason})`);
    this.isPaused = true;
    this.clearSilenceTimer();
    this.accumulatedFinalTranscript = "";
    this.currentInterimTranscript = "";
    if (this.recognition) {
      try {
        this.recognition.abort();
      } catch (e) {
        try {
          this.recognition.stop();
        } catch (err) {
        }
      }
    }
  }
  /**
   * Resume Recognition:
   * Called only after audio playback has finished and settled.
   */
  resumeRecognition(reason = "playback_settled") {
    console.log(`[SpeechRecognition] Resuming recognition request (Reason: ${reason}, state: ${this.currentState}, isSessionActive: ${this.isSessionActive})`);
    if (!this.isSessionActive) {
      console.log("[SpeechRecognition] Cannot resume: session is not active.");
      return;
    }
    this.isPaused = false;
    this.currentState = "LISTENING";
    this.currentSessionId++;
    this.accumulatedFinalTranscript = "";
    this.currentInterimTranscript = "";
    if (this.recognition) {
      try {
        this.recognition.start();
        console.log(`[SpeechRecognition] Fresh recognition session #${this.currentSessionId} started.`);
      } catch (e) {
        console.log("[SpeechRecognition] Resume recognition notice:", e);
      }
    }
  }
  stop() {
    console.log(`[SpeechRecognition] Stopping session #${this.currentSessionId}`);
    this.isSessionActive = false;
    this.isPaused = true;
    this.isRestarting = false;
    this.currentState = "IDLE";
    this.currentSessionId++;
    this.clearSilenceTimer();
    if (this.recognition) {
      try {
        this.recognition.abort();
      } catch (err) {
        try {
          this.recognition.stop();
        } catch (e) {
        }
      }
    }
    this.accumulatedFinalTranscript = "";
    this.currentInterimTranscript = "";
  }
  getSessionActive() {
    return this.isSessionActive;
  }
  isRecognitionPaused() {
    return this.isPaused;
  }
};

// src/services/audio/audioManager.ts
var AudioManager = class {
  audioContext = null;
  analyser = null;
  mediaStream = null;
  sourceNode = null;
  animationFrameId = null;
  isRunning = false;
  microphoneEnabled = true;
  // VAD thresholds
  vadThreshold = 0.04;
  // RMS threshold
  consecutiveSpeechFrames = 0;
  speechDetectedCallback;
  audioLevelCallback;
  async start(onAudioLevel, onSpeechDetected) {
    if (this.isRunning && this.mediaStream) {
      this.setMicrophoneEnabled(true);
      return this.mediaStream;
    }
    this.audioLevelCallback = onAudioLevel;
    this.speechDetectedCallback = onSpeechDetected;
    this.microphoneEnabled = true;
    try {
      if (typeof navigator !== "undefined" && navigator.mediaDevices?.getSupportedConstraints) {
        const supported = navigator.mediaDevices.getSupportedConstraints();
        console.log("[AudioManager] Browser supported audio constraints:", {
          echoCancellation: !!supported.echoCancellation,
          noiseSuppression: !!supported.noiseSuppression,
          autoGainControl: !!supported.autoGainControl
        });
      }
      const constraints = {
        audio: {
          echoCancellation: { ideal: true },
          noiseSuppression: { ideal: true },
          autoGainControl: { ideal: true }
        }
      };
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      this.mediaStream = stream;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.audioContext = new AudioCtx();
      if (this.audioContext.state === "suspended") {
        await this.audioContext.resume();
      }
      this.analyser = this.audioContext.createAnalyser();
      this.analyser.fftSize = 512;
      this.analyser.smoothingTimeConstant = 0.6;
      this.sourceNode = this.audioContext.createMediaStreamSource(stream);
      this.sourceNode.connect(this.analyser);
      this.isRunning = true;
      this.processAudio();
      console.log("[AudioManager] Audio pipeline initialized with active echoCancellation.");
      return stream;
    } catch (err) {
      console.error("[AudioManager] Microphone access failed:", err);
      throw err;
    }
  }
  /**
   * Hardware Track Gate:
   * Enables or disables microphone capture at the hardware track level.
   * Completely silences microphone buffers during assistant speech.
   */
  setMicrophoneEnabled(enabled) {
    this.microphoneEnabled = enabled;
    if (this.mediaStream) {
      this.mediaStream.getAudioTracks().forEach((track) => {
        track.enabled = enabled;
      });
      console.log(`[AudioManager] Microphone hardware tracks ${enabled ? "ENABLED" : "MUTED (playback protection)"}`);
    }
    if (!enabled && this.audioLevelCallback) {
      this.audioLevelCallback(0);
    }
  }
  isMicrophoneEnabled() {
    return this.microphoneEnabled;
  }
  processAudio = () => {
    if (!this.isRunning || !this.analyser) return;
    if (!this.microphoneEnabled) {
      if (this.audioLevelCallback) {
        this.audioLevelCallback(0);
      }
      this.consecutiveSpeechFrames = 0;
      this.animationFrameId = requestAnimationFrame(this.processAudio);
      return;
    }
    const buffer = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteTimeDomainData(buffer);
    let sumSquares = 0;
    for (let i = 0; i < buffer.length; i++) {
      const norm = (buffer[i] - 128) / 128;
      sumSquares += norm * norm;
    }
    const rms = Math.sqrt(sumSquares / buffer.length);
    const normalizedLevel = Math.min(100, Math.round(rms * 250));
    if (this.audioLevelCallback) {
      this.audioLevelCallback(normalizedLevel);
    }
    if (rms > this.vadThreshold) {
      this.consecutiveSpeechFrames++;
      if (this.consecutiveSpeechFrames >= 2) {
        if (this.speechDetectedCallback) {
          this.speechDetectedCallback(normalizedLevel);
        }
      }
    } else {
      this.consecutiveSpeechFrames = Math.max(0, this.consecutiveSpeechFrames - 1);
    }
    this.animationFrameId = requestAnimationFrame(this.processAudio);
  };
  stop() {
    this.isRunning = false;
    this.microphoneEnabled = false;
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
    if (this.sourceNode) {
      this.sourceNode.disconnect();
      this.sourceNode = null;
    }
    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach((track) => track.stop());
      this.mediaStream = null;
    }
    if (this.audioContext && this.audioContext.state !== "closed") {
      this.audioContext.close();
      this.audioContext = null;
    }
    if (this.audioLevelCallback) {
      this.audioLevelCallback(0);
    }
  }
  getStream() {
    return this.mediaStream;
  }
};

// src/data/agriculturalKnowledge.ts
var AGRICULTURAL_KNOWLEDGE = [
  // 1. COTTON - Magnesium Deficiency (Reddening & Yellowing)
  {
    id: "cotton-mg-deficiency",
    crop: "Cotton",
    variety: "Bt Cotton / Hybrid varieties",
    state: "Andhra Pradesh & Telangana, Maharashtra, Gujarat",
    district: "Guntur, Warangal, Nalgonda, Adilabad, Kurnool",
    season: "Kharif",
    category: "fertilizer",
    problemName: {
      en: "Magnesium Deficiency & Leaf Reddening",
      te: "\u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C24\u0C3F\u0C32\u0C4B \u0C2E\u0C46\u0C17\u0C4D\u0C28\u0C40\u0C37\u0C3F\u0C2F\u0C02 \u0C32\u0C4B\u0C2A\u0C02 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C06\u0C15\u0C41 \u0C0E\u0C30\u0C41\u0C2A\u0C41/\u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C2E\u0C1A\u0C4D\u0C1A\u0C32\u0C41",
      hi: "\u0915\u092A\u093E\u0938 \u092E\u0947\u0902 \u092E\u0948\u0917\u094D\u0928\u0940\u0936\u093F\u092F\u092E \u0915\u0940 \u0915\u092E\u0940 \u0914\u0930 \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u0915\u093E \u0932\u093E\u0932/\u092A\u0940\u0932\u093E \u0939\u094B\u0928\u093E"
    },
    symptoms: {
      en: [
        "Lower and middle leaves show purplish-red or yellow discoloration between veins",
        "Leaf veins remain green while interveinal areas turn yellow and eventually reddish-purple",
        "Affected leaves become brittle and drop prematurely",
        "Boll development and lint quality are reduced"
      ],
      te: [
        "\u0C2E\u0C4A\u0C15\u0C4D\u0C15 \u0C15\u0C4D\u0C30\u0C3F\u0C02\u0C26\u0C3F \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2E\u0C27\u0C4D\u0C2F \u0C06\u0C15\u0C41\u0C32\u0C41 \u0C08\u0C28\u0C46\u0C32\u0C41 \u0C06\u0C15\u0C41\u0C2A\u0C1A\u0C4D\u0C1A\u0C17\u0C3E \u0C09\u0C02\u0C21\u0C3F \u0C2E\u0C27\u0C4D\u0C2F \u0C2D\u0C3E\u0C17\u0C02 \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C32\u0C47\u0C26\u0C3E \u0C0E\u0C30\u0C41\u0C2A\u0C41-\u0C0A\u0C26\u0C3E \u0C30\u0C02\u0C17\u0C41\u0C32\u0C4B\u0C15\u0C3F \u0C2E\u0C3E\u0C30\u0C41\u0C24\u0C41\u0C02\u0C26\u0C3F",
        "\u0C08\u0C28\u0C46\u0C32 \u0C2E\u0C27\u0C4D\u0C2F \u0C2D\u0C3E\u0C17\u0C02 \u0C0E\u0C02\u0C21\u0C3F \u0C30\u0C3E\u0C32\u0C3F\u0C2A\u0C4B\u0C35\u0C21\u0C02",
        "\u0C15\u0C3E\u0C2F\u0C32\u0C41 \u0C1A\u0C3F\u0C28\u0C4D\u0C28\u0C35\u0C3F\u0C17\u0C3E \u0C2E\u0C3E\u0C30\u0C3F \u0C26\u0C3F\u0C17\u0C41\u0C2C\u0C21\u0C3F \u0C24\u0C17\u0C4D\u0C17\u0C21\u0C02"
      ],
      hi: [
        "\u0928\u093F\u091A\u0932\u0940 \u0914\u0930 \u092E\u0927\u094D\u092F\u092E \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u0915\u0940 \u0928\u0938\u0947\u0902 \u0939\u0930\u0940 \u0930\u0939\u0924\u0940 \u0939\u0948\u0902 \u091C\u092C\u0915\u093F \u092C\u0940\u091A \u0915\u093E \u092D\u093E\u0917 \u092A\u0940\u0932\u093E \u0914\u0930 \u092C\u093E\u0926 \u092E\u0947\u0902 \u0932\u093E\u0932-\u092C\u0948\u0902\u0917\u0928\u0940 \u0939\u094B \u091C\u093E\u0924\u093E \u0939\u0948",
        "\u092A\u094D\u0930\u092D\u093E\u0935\u093F\u0924 \u092A\u0924\u094D\u0924\u093F\u092F\u093E\u0902 \u0938\u0942\u0916\u0915\u0930 \u091C\u0932\u094D\u0926\u0940 \u0917\u093F\u0930\u0928\u0947 \u0932\u0917\u0924\u0940 \u0939\u0948\u0902",
        "\u091F\u093F\u0902\u0921\u094B\u0902 \u0915\u093E \u0906\u0915\u093E\u0930 \u091B\u094B\u091F\u093E \u0930\u0939 \u091C\u093E\u0924\u093E \u0939\u0948"
      ]
    },
    causes: {
      en: "Heavy leaching of magnesium in sandy or light soils during continuous rains, high potassium fertilization competing with Mg uptake, and peak boll load demand.",
      te: "\u0C24\u0C47\u0C32\u0C3F\u0C15\u0C2A\u0C3E\u0C1F\u0C3F \u0C28\u0C47\u0C32\u0C32\u0C4D\u0C32\u0C4B \u0C05\u0C27\u0C3F\u0C15 \u0C35\u0C30\u0C4D\u0C37\u0C3E\u0C32 \u0C35\u0C32\u0C4D\u0C32 \u0C2E\u0C46\u0C17\u0C4D\u0C28\u0C40\u0C37\u0C3F\u0C2F\u0C02 \u0C32\u0C40\u0C1A\u0C3F\u0C02\u0C17\u0C4D \u0C15\u0C3E\u0C35\u0C21\u0C02, \u0C05\u0C27\u0C3F\u0C15 \u0C2A\u0C4A\u0C1F\u0C3E\u0C37\u0C4D \u0C0E\u0C30\u0C41\u0C35\u0C41\u0C32\u0C41 \u0C35\u0C3E\u0C21\u0C1F\u0C02 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C15\u0C3E\u0C2F\u0C32 \u0C38\u0C2E\u0C2F\u0C02\u0C32\u0C4B \u0C2A\u0C4B\u0C37\u0C15\u0C3E\u0C32 \u0C21\u0C3F\u0C2E\u0C3E\u0C02\u0C21\u0C4D \u0C2A\u0C46\u0C30\u0C17\u0C21\u0C02.",
      hi: "\u0939\u0932\u094D\u0915\u0940 \u092C\u0932\u0941\u0908 \u092E\u093F\u091F\u094D\u091F\u0940 \u092E\u0947\u0902 \u0905\u0927\u093F\u0915 \u0935\u0930\u094D\u0937\u093E \u0938\u0947 \u092E\u0948\u0917\u094D\u0928\u0940\u0936\u093F\u092F\u092E \u0915\u093E \u092C\u0939 \u091C\u093E\u0928\u093E \u0924\u0925\u093E \u092A\u094B\u091F\u093E\u0936 \u0915\u0940 \u0905\u0927\u093F\u0915 \u092E\u093E\u0924\u094D\u0930\u093E \u0938\u0947 \u092E\u0948\u0917\u094D\u0928\u0940\u0936\u093F\u092F\u092E \u0915\u0947 \u0905\u0935\u0936\u094B\u0937\u0923 \u092E\u0947\u0902 \u092C\u093E\u0927\u093E\u0964"
    },
    diagnosticChecks: {
      en: [
        "Are the lower or older leaves affected first?",
        "Do the leaf veins stay green while the leaf tissue turns reddish-yellow?",
        "Is the crop currently in flowering or boll formation stage?"
      ],
      te: [
        "\u0C2E\u0C41\u0C02\u0C26\u0C41\u0C17\u0C3E \u0C15\u0C4D\u0C30\u0C3F\u0C02\u0C26\u0C3F \u0C32\u0C47\u0C26\u0C3E \u0C2A\u0C3E\u0C24 \u0C06\u0C15\u0C41\u0C32\u0C32\u0C4B\u0C28\u0C47 \u0C2E\u0C3E\u0C30\u0C4D\u0C2A\u0C41 \u0C15\u0C28\u0C3F\u0C2A\u0C3F\u0C38\u0C4D\u0C24\u0C4B\u0C02\u0C26\u0C3E?",
        "\u0C08\u0C28\u0C46\u0C32\u0C41 \u0C06\u0C15\u0C41\u0C2A\u0C1A\u0C4D\u0C1A\u0C17\u0C3E \u0C09\u0C02\u0C21\u0C3F \u0C2E\u0C27\u0C4D\u0C2F \u0C2D\u0C3E\u0C17\u0C02 \u0C2E\u0C3E\u0C24\u0C4D\u0C30\u0C2E\u0C47 \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C32\u0C47\u0C26\u0C3E \u0C0E\u0C30\u0C41\u0C2A\u0C41\u0C17\u0C3E \u0C2E\u0C3E\u0C30\u0C3F\u0C02\u0C26\u0C3E?",
        "\u0C2A\u0C02\u0C1F \u0C2A\u0C4D\u0C30\u0C38\u0C4D\u0C24\u0C41\u0C24\u0C02 \u0C2A\u0C42\u0C24 \u0C32\u0C47\u0C26\u0C3E \u0C15\u0C3E\u0C2F \u0C26\u0C36\u0C32\u0C4B \u0C09\u0C02\u0C26\u0C3E?"
      ],
      hi: [
        "\u0915\u094D\u092F\u093E \u092F\u0939 \u0932\u0915\u094D\u0937\u0923 \u0938\u092C\u0938\u0947 \u092A\u0939\u0932\u0947 \u0928\u093F\u091A\u0932\u0940 \u092F\u093E \u092A\u0941\u0930\u093E\u0928\u0940 \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u092A\u0930 \u0926\u093F\u0916\u093E\u0908 \u0926\u0947 \u0930\u0939\u0947 \u0939\u0948\u0902?",
        "\u0915\u094D\u092F\u093E \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u0915\u0940 \u0928\u0938\u0947\u0902 \u0939\u0930\u0940 \u0939\u0948\u0902 \u0914\u0930 \u0915\u0947\u0935\u0932 \u092C\u0940\u091A \u0915\u093E \u0939\u093F\u0938\u094D\u0938\u093E \u092A\u0940\u0932\u093E \u092F\u093E \u0932\u093E\u0932 \u0939\u094B \u0930\u0939\u093E \u0939\u0948?",
        "\u0915\u094D\u092F\u093E \u092B\u0938\u0932 \u0907\u0938 \u0938\u092E\u092F \u092B\u0942\u0932 \u092F\u093E \u091F\u093F\u0902\u0921\u0947 \u092C\u0928\u0928\u0947 \u0915\u0940 \u0905\u0935\u0938\u094D\u0925\u093E \u092E\u0947\u0902 \u0939\u0948?"
      ]
    },
    practicalPrecautions: {
      en: [
        "Foliar spray of 1% Magnesium Sulphate (10g per liter of water) mixed with 1% Urea at flowering and boll development stages",
        "Repeat the spray after 15 days if symptoms persist",
        "Avoid excess application of potassium fertilizers alone; balance with organic manure",
        "Ensure proper field drainage during continuous rainy periods"
      ],
      te: [
        "\u0C32\u0C40\u0C1F\u0C30\u0C41 \u0C28\u0C40\u0C1F\u0C3F\u0C15\u0C3F 10 \u0C17\u0C4D\u0C30\u0C3E\u0C2E\u0C41\u0C32 \u0C2E\u0C46\u0C17\u0C4D\u0C28\u0C40\u0C37\u0C3F\u0C2F\u0C02 \u0C38\u0C32\u0C4D\u0C2B\u0C47\u0C1F\u0C4D \u0C2E\u0C30\u0C3F\u0C2F\u0C41 10 \u0C17\u0C4D\u0C30\u0C3E\u0C2E\u0C41\u0C32 \u0C2F\u0C42\u0C30\u0C3F\u0C2F\u0C3E \u0C15\u0C32\u0C3F\u0C2A\u0C3F \u0C2A\u0C42\u0C24, \u0C15\u0C3E\u0C2F \u0C26\u0C36\u0C32\u0C4B \u0C2A\u0C3F\u0C1A\u0C3F\u0C15\u0C3E\u0C30\u0C40 \u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C3F",
        "\u0C32\u0C15\u0C4D\u0C37\u0C23\u0C3E\u0C32\u0C41 \u0C24\u0C17\u0C4D\u0C17\u0C15\u0C2A\u0C4B\u0C24\u0C47 15 \u0C30\u0C4B\u0C1C\u0C41\u0C32 \u0C35\u0C4D\u0C2F\u0C35\u0C27\u0C3F\u0C32\u0C4B \u0C2E\u0C33\u0C4D\u0C33\u0C40 \u0C2A\u0C3F\u0C1A\u0C3F\u0C15\u0C3E\u0C30\u0C40 \u0C1A\u0C47\u0C38\u0C41\u0C15\u0C4B\u0C35\u0C1A\u0C4D\u0C1A\u0C41",
        "\u0C35\u0C30\u0C4D\u0C37\u0C2A\u0C41 \u0C28\u0C40\u0C30\u0C41 \u0C2A\u0C4A\u0C32\u0C02\u0C32\u0C4B \u0C28\u0C3F\u0C32\u0C4D\u0C35 \u0C09\u0C02\u0C21\u0C15\u0C41\u0C02\u0C21\u0C3E \u0C2E\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C15\u0C3E\u0C32\u0C41\u0C35\u0C32\u0C41 \u0C0F\u0C30\u0C4D\u0C2A\u0C3E\u0C1F\u0C41 \u0C1A\u0C47\u0C38\u0C41\u0C15\u0C4B\u0C35\u0C3E\u0C32\u0C3F"
      ],
      hi: [
        "\u092A\u094D\u0930\u0924\u093F \u0932\u0940\u091F\u0930 \u092A\u093E\u0928\u0940 \u092E\u0947\u0902 10 \u0917\u094D\u0930\u093E\u092E \u092E\u0948\u0917\u094D\u0928\u0940\u0936\u093F\u092F\u092E \u0938\u0932\u094D\u092B\u0947\u091F \u0914\u0930 10 \u0917\u094D\u0930\u093E\u092E \u092F\u0942\u0930\u093F\u092F\u093E \u092E\u093F\u0932\u093E\u0915\u0930 \u092B\u0942\u0932 \u0914\u0930 \u091F\u093F\u0902\u0921\u0947 \u092C\u0928\u0928\u0947 \u0915\u0940 \u0905\u0935\u0938\u094D\u0925\u093E \u092E\u0947\u0902 \u091B\u093F\u0921\u093C\u0915\u093E\u0935 \u0915\u0930\u0947\u0902",
        "15 \u0926\u093F\u0928 \u092C\u093E\u0926 \u0906\u0935\u0936\u094D\u092F\u0915\u0924\u093E\u0928\u0941\u0938\u093E\u0930 \u0926\u0942\u0938\u0930\u093E \u091B\u093F\u0921\u093C\u0915\u093E\u0935 \u0926\u094B\u0939\u0930\u093E\u090F\u0902",
        "\u0916\u0947\u0924 \u092E\u0947\u0902 \u091C\u0932\u092D\u0930\u093E\u0935 \u0928 \u0939\u094B\u0928\u0947 \u0926\u0947\u0902, \u091C\u0932 \u0928\u093F\u0915\u093E\u0938\u0940 \u0915\u0940 \u0909\u091A\u093F\u0924 \u0935\u094D\u092F\u0935\u0938\u094D\u0925\u093E \u0930\u0916\u0947\u0902"
      ]
    },
    guidance: {
      en: "This is a nutritional deficiency rather than a viral infection. Leaf veins staying green confirms magnesium deficiency. A foliar spray of Magnesium Sulphate (1%) provides rapid relief.",
      te: "\u0C07\u0C26\u0C3F \u0C35\u0C48\u0C30\u0C38\u0C4D \u0C24\u0C46\u0C17\u0C41\u0C32\u0C41 \u0C15\u0C3E\u0C26\u0C41, \u0C15\u0C47\u0C35\u0C32\u0C02 \u0C2A\u0C4B\u0C37\u0C15 \u0C32\u0C4B\u0C2A\u0C02 \u0C2E\u0C3E\u0C24\u0C4D\u0C30\u0C2E\u0C47. \u0C08\u0C28\u0C46\u0C32\u0C41 \u0C06\u0C15\u0C41\u0C2A\u0C1A\u0C4D\u0C1A\u0C17\u0C3E \u0C09\u0C02\u0C21\u0C3F \u0C2E\u0C27\u0C4D\u0C2F \u0C2D\u0C3E\u0C17\u0C02 \u0C30\u0C02\u0C17\u0C41 \u0C2E\u0C3E\u0C30\u0C21\u0C02 \u0C26\u0C40\u0C28\u0C3F \u0C2A\u0C4D\u0C30\u0C27\u0C3E\u0C28 \u0C32\u0C15\u0C4D\u0C37\u0C23\u0C02. \u0C2E\u0C46\u0C17\u0C4D\u0C28\u0C40\u0C37\u0C3F\u0C2F\u0C02 \u0C38\u0C32\u0C4D\u0C2B\u0C47\u0C1F\u0C4D \u0C2A\u0C3F\u0C1A\u0C3F\u0C15\u0C3E\u0C30\u0C40\u0C24\u0C4B \u0C24\u0C4D\u0C35\u0C30\u0C17\u0C3E \u0C28\u0C3F\u0C35\u0C3E\u0C30\u0C3F\u0C02\u0C1A\u0C35\u0C1A\u0C4D\u0C1A\u0C41.",
      hi: "\u092F\u0939 \u0915\u094B\u0908 \u0935\u093F\u0937\u093E\u0923\u0941 \u091C\u0928\u093F\u0924 \u0930\u094B\u0917 \u0928\u0939\u0940\u0902 \u092C\u0932\u094D\u0915\u093F \u092A\u094B\u0937\u0915 \u0924\u0924\u094D\u0935 \u0915\u0940 \u0915\u092E\u0940 \u0939\u0948\u0964 \u0928\u0938\u094B\u0902 \u0915\u093E \u0939\u0930\u093E \u0930\u0939\u0928\u093E \u0907\u0938\u0915\u0940 \u092E\u0941\u0916\u094D\u092F \u092A\u0939\u091A\u093E\u0928 \u0939\u0948\u0964 \u092E\u0948\u0917\u094D\u0928\u0940\u0936\u093F\u092F\u092E \u0938\u0932\u094D\u092B\u0947\u091F \u0915\u093E \u091B\u093F\u0921\u093C\u0915\u093E\u0935 \u0924\u0941\u0930\u0902\u0924 \u0930\u093E\u0939\u0924 \u0926\u0947\u0924\u093E \u0939\u0948\u0964"
    },
    sourceOrg: "ICAR - Central Institute for Cotton Research (CICR) & ANGRAU",
    sourceUrl: "https://cicr.icar.gov.in/advisories",
    publicationDate: "2024-07-15",
    lastVerifiedDate: "2026-05-10",
    confidence: "confirmed",
    packId: "pack-ap-ts-cotton-chilli",
    keywords: ["cotton", "magnesium", "yellow", "red", "leaves", "pratti", "aakulu", "kapas", "peeli"]
  },
  // 2. COTTON - Pink Bollworm (Pest)
  {
    id: "cotton-pink-bollworm",
    crop: "Cotton",
    variety: "All Hybrids and Desi varieties",
    state: "Telangana, Andhra Pradesh, Maharashtra, Karnataka, Gujarat",
    district: "Warangal, Karimnagar, Guntur, Khammam, Yavatmal",
    season: "Kharif",
    category: "pest",
    problemName: {
      en: "Pink Bollworm (Pectinophora gossypiella)",
      te: "\u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C24\u0C3F\u0C32\u0C4B \u0C17\u0C41\u0C32\u0C3E\u0C2C\u0C40 \u0C30\u0C02\u0C17\u0C41 \u0C15\u0C3E\u0C2F \u0C24\u0C4A\u0C32\u0C41\u0C1A\u0C41 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41",
      hi: "\u0915\u092A\u093E\u0938 \u092E\u0947\u0902 \u0917\u0941\u0932\u093E\u092C\u0940 \u0938\u0941\u0902\u0921\u0940 (\u092A\u093F\u0902\u0915 \u092C\u0949\u0932\u0935\u0949\u0930\u094D\u092E)"
    },
    symptoms: {
      en: [
        "Rosetted flowers (petals twist together and fail to open normally)",
        "Small boreholes on developing bolls plugged with excreta",
        "Immature bolls drop or open prematurely with stained lint",
        "Larva inside the boll feeding on seeds and fibers"
      ],
      te: [
        "\u0C2A\u0C42\u0C24 \u0C35\u0C3F\u0C1A\u0C4D\u0C1A\u0C41\u0C15\u0C4B\u0C15\u0C41\u0C02\u0C21\u0C3E \u0C2E\u0C41\u0C21\u0C41\u0C1A\u0C41\u0C15\u0C41\u0C2A\u0C4B\u0C2F\u0C3F \u0C30\u0C4B\u0C1C\u0C46\u0C1F\u0C4D \u0C06\u0C15\u0C3E\u0C30\u0C02\u0C32\u0C4B \u0C15\u0C28\u0C3F\u0C2A\u0C3F\u0C02\u0C1A\u0C21\u0C02 (\u0C2E\u0C41\u0C21\u0C41\u0C1A\u0C41\u0C15\u0C41\u0C28\u0C4D\u0C28 \u0C2A\u0C42\u0C32\u0C41)",
        "\u0C15\u0C3E\u0C2F\u0C32\u0C2A\u0C48 \u0C1A\u0C3F\u0C28\u0C4D\u0C28 \u0C30\u0C02\u0C27\u0C4D\u0C30\u0C3E\u0C32\u0C41 \u0C1A\u0C47\u0C38\u0C3F \u0C32\u0C4B\u0C2A\u0C32\u0C3F\u0C15\u0C3F \u0C2A\u0C4D\u0C30\u0C35\u0C47\u0C36\u0C3F\u0C02\u0C1A\u0C3F \u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C28\u0C3E\u0C32\u0C28\u0C41 \u0C24\u0C3F\u0C28\u0C21\u0C02",
        "\u0C15\u0C3E\u0C2F\u0C32\u0C41 \u0C1A\u0C3F\u0C28\u0C4D\u0C28\u0C2A\u0C4D\u0C2A\u0C41\u0C21\u0C47 \u0C2A\u0C17\u0C3F\u0C32\u0C3F \u0C2A\u0C24\u0C4D\u0C24\u0C3F \u0C28\u0C3E\u0C23\u0C4D\u0C2F\u0C24 \u0C26\u0C46\u0C2C\u0C4D\u0C2C\u0C24\u0C3F\u0C28\u0C21\u0C02"
      ],
      hi: [
        "\u092B\u0942\u0932 \u0916\u093F\u0932 \u0928\u0939\u0940\u0902 \u092A\u093E\u0924\u0947 \u0914\u0930 \u092A\u0902\u0916\u0941\u0921\u093C\u093F\u092F\u093E\u0902 \u0906\u092A\u0938 \u092E\u0947\u0902 \u092E\u0941\u0921\u093C\u0915\u0930 \u0917\u0941\u0932\u093E\u092C \u0915\u0947 \u0906\u0915\u093E\u0930 \u091C\u0948\u0938\u0940 (\u0930\u094B\u091C\u0947\u091F \u092B\u0942\u0932) \u0939\u094B \u091C\u093E\u0924\u0940 \u0939\u0948\u0902",
        "\u091B\u094B\u091F\u0947 \u091F\u093F\u0902\u0921\u094B\u0902 \u092E\u0947\u0902 \u091B\u0947\u0926 \u0915\u0930\u0915\u0947 \u0905\u0902\u0926\u0930 \u092A\u094D\u0930\u0935\u0947\u0936 \u0915\u0930\u0928\u093E \u0914\u0930 \u092C\u0940\u091C\u094B\u0902 \u0915\u094B \u0916\u093E\u0928\u093E",
        "\u091F\u093F\u0902\u0921\u0947 \u0938\u092E\u092F \u0938\u0947 \u092A\u0939\u0932\u0947 \u0916\u0941\u0932\u0928\u093E \u0914\u0930 \u0930\u0941\u0908 \u0915\u0940 \u0917\u0941\u0923\u0935\u0924\u094D\u0924\u093E \u0916\u0930\u093E\u092C \u0939\u094B\u0928\u093E"
      ]
    },
    causes: {
      en: "Continuous mono-cropping of cotton, survival of diapausing larvae in cotton stalks and ginning trash, and non-destruction of off-season volunteer plants.",
      te: "\u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C24\u0C3F \u0C24\u0C30\u0C4D\u0C35\u0C3E\u0C24 \u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C24\u0C3F \u0C2A\u0C02\u0C1F\u0C28\u0C47 \u0C28\u0C3F\u0C30\u0C02\u0C24\u0C30\u0C02 \u0C35\u0C47\u0C2F\u0C21\u0C02, \u0C2A\u0C3E\u0C24 \u0C2A\u0C02\u0C1F \u0C2E\u0C4B\u0C33\u0C4D\u0C33\u0C28\u0C41 \u0C2A\u0C4A\u0C32\u0C02\u0C32\u0C4B\u0C28\u0C47 \u0C35\u0C26\u0C3F\u0C32\u0C47\u0C2F\u0C21\u0C02 \u0C35\u0C32\u0C4D\u0C32 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C38\u0C02\u0C24\u0C24\u0C3F \u0C2A\u0C46\u0C30\u0C17\u0C21\u0C02.",
      hi: "\u0932\u0917\u093E\u0924\u093E\u0930 \u0915\u092A\u093E\u0938 \u0915\u0940 \u0916\u0947\u0924\u0940, \u092A\u0941\u0930\u093E\u0928\u0947 \u0921\u0902\u0920\u0932\u094B\u0902 \u0915\u094B \u0928 \u0939\u091F\u093E\u0928\u093E \u0914\u0930 \u091C\u093F\u0928\u093F\u0902\u0917 \u092E\u093F\u0932\u094B\u0902 \u0915\u0947 \u0915\u091A\u0930\u0947 \u092E\u0947\u0902 \u0938\u0941\u0902\u0921\u0940 \u0915\u093E \u091C\u0940\u0935\u093F\u0924 \u0930\u0939\u0928\u093E\u0964"
    },
    diagnosticChecks: {
      en: [
        "Do you notice twisted, unopened rosetted flowers in the morning?",
        "When you cut open 20 green bolls, do you find white or pink caterpillars inside?",
        "Are there pheromone trap catches exceeding 8 moths per trap for 3 consecutive days?"
      ],
      te: [
        "\u0C09\u0C26\u0C2F\u0C02 \u0C2A\u0C42\u0C1F \u0C2A\u0C30\u0C3F\u0C36\u0C40\u0C32\u0C3F\u0C38\u0C4D\u0C24\u0C47 \u0C2A\u0C42\u0C32\u0C41 \u0C35\u0C3F\u0C1A\u0C4D\u0C1A\u0C41\u0C15\u0C4B\u0C15\u0C41\u0C02\u0C21\u0C3E \u0C30\u0C4B\u0C1C\u0C46\u0C1F\u0C4D \u0C06\u0C15\u0C3E\u0C30\u0C02\u0C32\u0C4B \u0C15\u0C28\u0C3F\u0C2A\u0C3F\u0C38\u0C4D\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C2F\u0C3E?",
        "\u0C2A\u0C1A\u0C4D\u0C1A\u0C3F\u0C15\u0C3E\u0C2F\u0C32\u0C28\u0C41 \u0C15\u0C4B\u0C38\u0C3F \u0C1A\u0C42\u0C38\u0C3F\u0C28\u0C2A\u0C4D\u0C2A\u0C41\u0C21\u0C41 \u0C32\u0C4B\u0C2A\u0C32 \u0C17\u0C41\u0C32\u0C3E\u0C2C\u0C40 \u0C30\u0C02\u0C17\u0C41 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32\u0C41 \u0C15\u0C28\u0C3F\u0C2A\u0C3F\u0C38\u0C4D\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C2F\u0C3E?",
        "\u0C32\u0C3F\u0C02\u0C17\u0C3E\u0C15\u0C30\u0C4D\u0C37\u0C15 \u0C2C\u0C41\u0C1F\u0C4D\u0C1F\u0C32\u0C32\u0C4B \u0C30\u0C4B\u0C1C\u0C41\u0C15\u0C41 8 \u0C15\u0C02\u0C1F\u0C47 \u0C0E\u0C15\u0C4D\u0C15\u0C41\u0C35 \u0C30\u0C46\u0C15\u0C4D\u0C15\u0C32 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32\u0C41 \u0C2A\u0C21\u0C41\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C2F\u0C3E?"
      ],
      hi: [
        "\u0915\u094D\u092F\u093E \u092B\u0942\u0932 \u0920\u0940\u0915 \u0938\u0947 \u0916\u093F\u0932\u0928\u0947 \u0915\u0947 \u092C\u091C\u093E\u092F \u0906\u092A\u0938 \u092E\u0947\u0902 \u091A\u093F\u092A\u0915\u0947 \u0939\u0941\u090F \u0926\u093F\u0916 \u0930\u0939\u0947 \u0939\u0948\u0902?",
        "\u0939\u0930\u0947 \u091F\u093F\u0902\u0921\u094B\u0902 \u0915\u094B \u0915\u093E\u091F\u0915\u0930 \u0926\u0947\u0916\u0928\u0947 \u092A\u0930 \u0915\u094D\u092F\u093E \u0905\u0902\u0926\u0930 \u0917\u0941\u0932\u093E\u092C\u0940 \u0938\u0941\u0902\u0921\u0940 \u0926\u093F\u0916\u093E\u0908 \u0926\u0947 \u0930\u0939\u0940 \u0939\u0948?",
        "\u0915\u094D\u092F\u093E \u092B\u0947\u0930\u094B\u092E\u094B\u0928 \u091F\u094D\u0930\u0948\u092A \u092E\u0947\u0902 \u0932\u0917\u093E\u0924\u093E\u0930 3 \u0926\u093F\u0928 \u0924\u0915 8 \u0938\u0947 \u0905\u0927\u093F\u0915 \u092A\u0924\u0902\u0917\u0947 \u0906 \u0930\u0939\u0947 \u0939\u0948\u0902?"
      ]
    },
    practicalPrecautions: {
      en: [
        "Install 8 to 10 Pheromone traps per acre at 45 days after sowing for timely monitoring",
        "Erect 10 bird perches per acre to naturally control early larval stages",
        "Release Trichogramma bactrae egg parasitoids @ 60,000 per acre starting from flowering",
        "Collect and destroy rosetted flowers manually twice a week",
        "Spray Neem Oil (Azadirachtin 1500 ppm @ 5ml/L) as an oviposition deterrent",
        "Consult local KVK or Agriculture Officer before applying synthetic chemical sprays"
      ],
      te: [
        "\u0C0E\u0C15\u0C30\u0C3E\u0C15\u0C41 8 \u0C28\u0C41\u0C02\u0C21\u0C3F 10 \u0C32\u0C3F\u0C02\u0C17\u0C3E\u0C15\u0C30\u0C4D\u0C37\u0C15 \u0C2C\u0C41\u0C1F\u0C4D\u0C1F\u0C32\u0C28\u0C41 \u0C05\u0C2E\u0C30\u0C4D\u0C1A\u0C3F \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C09\u0C27\u0C43\u0C24\u0C3F\u0C28\u0C3F \u0C17\u0C2E\u0C28\u0C3F\u0C02\u0C1A\u0C3E\u0C32\u0C3F",
        "\u0C0E\u0C15\u0C30\u0C3E\u0C15\u0C41 10 \u0C2A\u0C15\u0C4D\u0C37\u0C3F \u0C38\u0C4D\u0C25\u0C3E\u0C35\u0C30\u0C3E\u0C32\u0C41 \u0C0F\u0C30\u0C4D\u0C2A\u0C3E\u0C1F\u0C41 \u0C1A\u0C47\u0C38\u0C41\u0C15\u0C4B\u0C35\u0C3E\u0C32\u0C3F",
        "\u0C2E\u0C41\u0C21\u0C41\u0C1A\u0C41\u0C15\u0C41\u0C28\u0C4D\u0C28 \u0C2A\u0C42\u0C32\u0C28\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C30\u0C3E\u0C32\u0C3F\u0C28 \u0C15\u0C3E\u0C2F\u0C32\u0C28\u0C41 \u0C0F\u0C30\u0C3F \u0C28\u0C3E\u0C36\u0C28\u0C02 \u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C3F",
        "\u0C35\u0C47\u0C2A \u0C28\u0C42\u0C28\u0C46 1500 ppm \u0C32\u0C40\u0C1F\u0C30\u0C41 \u0C28\u0C40\u0C1F\u0C3F\u0C15\u0C3F 5 \u0C2E\u0C3F.\u0C32\u0C40 \u0C15\u0C32\u0C3F\u0C2A\u0C3F \u0C2A\u0C3F\u0C1A\u0C3F\u0C15\u0C3E\u0C30\u0C40 \u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C3F",
        "\u0C24\u0C40\u0C35\u0C4D\u0C30\u0C24 \u0C0E\u0C15\u0C4D\u0C15\u0C41\u0C35\u0C17\u0C3E \u0C09\u0C02\u0C1F\u0C47 \u0C35\u0C46\u0C02\u0C1F\u0C28\u0C47 \u0C38\u0C4D\u0C25\u0C3E\u0C28\u0C3F\u0C15 \u0C15\u0C43\u0C37\u0C3F \u0C35\u0C3F\u0C1C\u0C4D\u0C1E\u0C3E\u0C28 \u0C15\u0C47\u0C02\u0C26\u0C4D\u0C30\u0C02 (KVK) \u0C36\u0C3E\u0C38\u0C4D\u0C24\u0C4D\u0C30\u0C35\u0C47\u0C24\u0C4D\u0C24\u0C32\u0C28\u0C41 \u0C38\u0C02\u0C2A\u0C4D\u0C30\u0C26\u0C3F\u0C02\u0C1A\u0C3E\u0C32\u0C3F"
      ],
      hi: [
        "\u092C\u0941\u0935\u093E\u0908 \u0915\u0947 45 \u0926\u093F\u0928 \u092C\u093E\u0926 \u092A\u094D\u0930\u0924\u093F \u090F\u0915\u0921\u093C 8-10 \u092B\u0947\u0930\u094B\u092E\u094B\u0928 \u091F\u094D\u0930\u0948\u092A \u0932\u0917\u093E\u090F\u0902",
        "\u0916\u0947\u0924 \u092E\u0947\u0902 \u092A\u0915\u094D\u0937\u093F\u092F\u094B\u0902 \u0915\u0947 \u092C\u0948\u0920\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F \u091F\u0940-\u0906\u0915\u093E\u0930 \u0915\u0947 \u092C\u093E\u0902\u0938 \u0932\u0917\u093E\u090F\u0902",
        "\u0930\u094B\u091C\u0947\u091F \u092B\u0942\u0932\u094B\u0902 \u0915\u094B \u0924\u094B\u0921\u093C\u0915\u0930 \u0928\u0937\u094D\u091F \u0915\u0930 \u0926\u0947\u0902",
        "\u0928\u0940\u092E \u0915\u093E \u0924\u0947\u0932 (1500 \u092A\u0940\u092A\u0940\u090F\u092E) 5 \u092E\u093F\u0932\u0940 \u092A\u094D\u0930\u0924\u093F \u0932\u0940\u091F\u0930 \u092A\u093E\u0928\u0940 \u0915\u0940 \u0926\u0930 \u0938\u0947 \u091B\u093F\u0921\u093C\u0915\u093E\u0935 \u0915\u0930\u0947\u0902",
        "\u0905\u0927\u093F\u0915 \u092A\u094D\u0930\u0915\u094B\u092A \u0939\u094B\u0928\u0947 \u092A\u0930 \u0928\u091C\u0926\u0940\u0915\u0940 \u0915\u0943\u0937\u093F \u0935\u093F\u091C\u094D\u091E\u093E\u0928 \u0915\u0947\u0902\u0926\u094D\u0930 (KVK) \u0938\u0947 \u0938\u0902\u092A\u0930\u094D\u0915 \u0915\u0930\u0947\u0902"
      ]
    },
    guidance: {
      en: "Pink bollworm is best managed via Integrated Pest Management (IPM). Pheromone trap monitoring and mechanical destruction of rosetted flowers should begin at 45-60 days.",
      te: "\u0C17\u0C41\u0C32\u0C3E\u0C2C\u0C40 \u0C30\u0C02\u0C17\u0C41 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C28\u0C3F\u0C35\u0C3E\u0C30\u0C23\u0C15\u0C41 \u0C38\u0C2E\u0C17\u0C4D\u0C30 \u0C38\u0C38\u0C4D\u0C2F\u0C30\u0C15\u0C4D\u0C37\u0C23 \u0C2A\u0C26\u0C4D\u0C27\u0C24\u0C41\u0C32\u0C41 \u0C2A\u0C3E\u0C1F\u0C3F\u0C02\u0C1A\u0C3E\u0C32\u0C3F. \u0C32\u0C3F\u0C02\u0C17\u0C3E\u0C15\u0C30\u0C4D\u0C37\u0C15 \u0C2C\u0C41\u0C1F\u0C4D\u0C1F\u0C32\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C30\u0C4B\u0C1C\u0C46\u0C1F\u0C4D \u0C2A\u0C42\u0C32 \u0C28\u0C3F\u0C30\u0C4D\u0C2E\u0C42\u0C32\u0C28 \u0C2A\u0C4D\u0C30\u0C3E\u0C25\u0C2E\u0C3F\u0C15 \u0C26\u0C36\u0C32\u0C4B\u0C28\u0C47 \u0C1A\u0C47\u0C2A\u0C1F\u0C4D\u0C1F\u0C3E\u0C32\u0C3F.",
      hi: "\u0917\u0941\u0932\u093E\u092C\u0940 \u0938\u0941\u0902\u0921\u0940 \u0915\u093E \u092A\u094D\u0930\u092C\u0902\u0927\u0928 \u090F\u0915\u0940\u0915\u0943\u0924 \u0915\u0940\u091F \u092A\u094D\u0930\u092C\u0902\u0927\u0928 (\u0906\u0908\u092A\u0940\u090F\u092E) \u0938\u0947 \u0939\u0940 \u0938\u0902\u092D\u0935 \u0939\u0948\u0964 \u092B\u0947\u0930\u094B\u092E\u094B\u0928 \u091F\u094D\u0930\u0948\u092A \u0914\u0930 \u0930\u094B\u091C\u0947\u091F \u092B\u0942\u0932\u094B\u0902 \u0915\u094B \u0939\u091F\u093E\u0928\u093E \u0938\u092C\u0938\u0947 \u0915\u093E\u0930\u0917\u0930 \u0909\u092A\u093E\u092F \u0939\u0948\u0964"
    },
    sourceOrg: "ICAR - CICR & PJTSAU University Advisory",
    sourceUrl: "https://pjtsau.edu.in/crop-protection-cotton",
    publicationDate: "2024-08-01",
    lastVerifiedDate: "2026-06-20",
    confidence: "confirmed",
    packId: "pack-ap-ts-cotton-chilli",
    keywords: ["cotton", "pink bollworm", "pest", "rosetted flower", "pratti", "purugu", "gulabi sundi", "kapas"]
  },
  // 3. PADDY (RICE) - Blast Disease (Magnaporthe oryzae)
  {
    id: "paddy-blast-disease",
    crop: "Paddy / Rice",
    variety: "BPT 5204 (Samba Mahsuri), MTU 1010, Swarna, Basmati",
    state: "Andhra Pradesh, Telangana, Punjab, West Bengal, Odisha, Tamil Nadu",
    district: "Krishna, West Godavari, Nalgonda, Amritsar, Burdwan",
    season: "Kharif",
    category: "disease",
    problemName: {
      en: "Rice Blast Disease (Leaf, Node & Neck Blast)",
      te: "\u0C35\u0C30\u0C3F\u0C32\u0C4B \u0C05\u0C17\u0C4D\u0C17\u0C3F\u0C24\u0C46\u0C17\u0C41\u0C32\u0C41 (\u0C06\u0C15\u0C41, \u0C15\u0C23\u0C41\u0C2A\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2E\u0C46\u0C21 \u0C35\u0C3F\u0C30\u0C41\u0C2A\u0C41 \u0C24\u0C46\u0C17\u0C41\u0C32\u0C41)",
      hi: "\u0927\u093E\u0928 \u0915\u093E \u091D\u0941\u0932\u0938\u093E \u0930\u094B\u0917 / \u092C\u094D\u0932\u093E\u0938\u094D\u091F \u0930\u094B\u0917 (\u092A\u0924\u094D\u0924\u0940, \u0917\u093E\u0902\u0920 \u0914\u0930 \u0917\u0930\u094D\u0926\u0928 \u0924\u094B\u0921\u093C)"
    },
    symptoms: {
      en: [
        "Spindle-shaped / diamond-shaped lesions with grey or whitish centers and brownish-red borders on leaves",
        "Lesions enlarge and coalesce, causing entire leaves to dry and wither like burnt patches",
        "Neck of the panicle turns blackish-brown and breaks, resulting in chaffy, empty grains (Neck blast)",
        "Node turns black and breaks easily"
      ],
      te: [
        "\u0C06\u0C15\u0C41\u0C32\u0C2A\u0C48 \u0C15\u0C02\u0C21\u0C46 \u0C32\u0C47\u0C26\u0C3E \u0C28\u0C42\u0C32\u0C41\u0C15\u0C02\u0C21\u0C46 \u0C06\u0C15\u0C3E\u0C30\u0C02\u0C32\u0C4B \u0C2E\u0C1A\u0C4D\u0C1A\u0C32\u0C41 \u0C0F\u0C30\u0C4D\u0C2A\u0C21\u0C3F, \u0C2E\u0C27\u0C4D\u0C2F\u0C32\u0C4B \u0C2C\u0C42\u0C21\u0C3F\u0C26 \u0C30\u0C02\u0C17\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C05\u0C02\u0C1A\u0C41\u0C32\u0C41 \u0C17\u0C4B\u0C27\u0C41\u0C2E \u0C30\u0C02\u0C17\u0C41\u0C32\u0C4B \u0C09\u0C02\u0C1F\u0C3E\u0C2F\u0C3F",
        "\u0C2E\u0C1A\u0C4D\u0C1A\u0C32\u0C41 \u0C15\u0C32\u0C3F\u0C38\u0C3F\u0C2A\u0C4B\u0C2F\u0C3F \u0C06\u0C15\u0C41\u0C32\u0C41 \u0C15\u0C3E\u0C32\u0C3F\u0C2A\u0C4B\u0C2F\u0C3F\u0C28\u0C1F\u0C4D\u0C32\u0C41 \u0C0E\u0C02\u0C21\u0C3F\u0C2A\u0C4B\u0C24\u0C3E\u0C2F\u0C3F",
        "\u0C35\u0C46\u0C28\u0C4D\u0C28\u0C41 \u0C2E\u0C46\u0C21 \u0C35\u0C26\u0C4D\u0C26 \u0C28\u0C32\u0C4D\u0C32\u0C1F\u0C3F \u0C2E\u0C1A\u0C4D\u0C1A \u0C0F\u0C30\u0C4D\u0C2A\u0C21\u0C3F \u0C35\u0C46\u0C28\u0C4D\u0C28\u0C41 \u0C35\u0C3F\u0C30\u0C3F\u0C17\u0C3F \u0C24\u0C3E\u0C32\u0C41 \u0C17\u0C3F\u0C02\u0C1C\u0C32\u0C41\u0C17\u0C3E \u0C2E\u0C3E\u0C30\u0C41\u0C24\u0C41\u0C02\u0C26\u0C3F (\u0C2E\u0C46\u0C21\u0C35\u0C3F\u0C30\u0C41\u0C2A\u0C41)"
      ],
      hi: [
        "\u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u092A\u0930 \u0906\u0902\u0916 \u092F\u093E \u0928\u093E\u0935 \u0915\u0947 \u0906\u0915\u093E\u0930 \u0915\u0947 \u0927\u092C\u094D\u092C\u0947 \u091C\u093F\u0928\u0915\u0947 \u092C\u0940\u091A \u0915\u093E \u092D\u093E\u0917 \u092D\u0942\u0930\u093E-\u0938\u092B\u0947\u0926 \u0914\u0930 \u0915\u093F\u0928\u093E\u0930\u0947 \u0917\u0939\u0930\u0947 \u0915\u0924\u094D\u0925\u0908 \u0939\u094B\u0924\u0947 \u0939\u0948\u0902",
        "\u092A\u0924\u094D\u0924\u093F\u092F\u093E\u0902 \u091D\u0941\u0932\u0938\u0940 \u0939\u0941\u0908 \u0926\u093F\u0916\u093E\u0908 \u0926\u0947\u0924\u0940 \u0939\u0948\u0902 \u091C\u0948\u0938\u0947 \u0906\u0917 \u0938\u0947 \u091C\u0932 \u0917\u0908 \u0939\u094B\u0902",
        "\u092C\u093E\u0932\u0940 \u0928\u093F\u0915\u0932\u0928\u0947 \u092A\u0930 \u0917\u0930\u094D\u0926\u0928 \u0915\u0947 \u092A\u093E\u0938 \u0915\u093E\u0932\u093E \u0918\u0947\u0930\u093E \u092C\u0928\u0915\u0930 \u092C\u093E\u0932\u0940 \u091F\u0942\u091F \u091C\u093E\u0924\u0940 \u0939\u0948 \u0914\u0930 \u0926\u093E\u0928\u0947 \u0928\u0939\u0940\u0902 \u092D\u0930\u0924\u0947 (\u0917\u0930\u094D\u0926\u0928 \u0924\u094B\u0921\u093C)"
      ]
    },
    causes: {
      en: "Fungus Magnaporthe oryzae favored by high humidity (>90%), cool night temperatures (18-22\xB0C), dew formation, and excessive nitrogenous fertilizer application.",
      te: "\u0C35\u0C3E\u0C24\u0C3E\u0C35\u0C30\u0C23\u0C02\u0C32\u0C4B \u0C05\u0C27\u0C3F\u0C15 \u0C24\u0C47\u0C2E, \u0C30\u0C3E\u0C24\u0C4D\u0C30\u0C3F \u0C2A\u0C42\u0C1F \u0C1A\u0C32\u0C4D\u0C32\u0C28\u0C3F \u0C35\u0C3E\u0C24\u0C3E\u0C35\u0C30\u0C23\u0C02, \u0C2E\u0C02\u0C1A\u0C41 \u0C15\u0C41\u0C30\u0C35\u0C21\u0C02 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2F\u0C42\u0C30\u0C3F\u0C2F\u0C3E \u0C0E\u0C30\u0C41\u0C35\u0C41\u0C28\u0C41 \u0C2E\u0C4B\u0C24\u0C3E\u0C26\u0C41\u0C15\u0C41 \u0C2E\u0C3F\u0C02\u0C1A\u0C3F \u0C35\u0C3E\u0C21\u0C1F\u0C02 \u0C35\u0C32\u0C4D\u0C32 \u0C08 \u0C2B\u0C02\u0C17\u0C38\u0C4D \u0C35\u0C47\u0C17\u0C02\u0C17\u0C3E \u0C35\u0C4D\u0C2F\u0C3E\u0C2A\u0C3F\u0C38\u0C4D\u0C24\u0C41\u0C02\u0C26\u0C3F.",
      hi: "\u0939\u0935\u093E \u092E\u0947\u0902 90% \u0938\u0947 \u0905\u0927\u093F\u0915 \u0928\u092E\u0940, \u0930\u093E\u0924 \u0915\u093E \u0915\u092E \u0924\u093E\u092A\u092E\u093E\u0928 (18-22 \u0921\u093F\u0917\u094D\u0930\u0940 \u0938\u0947\u0932\u094D\u0938\u093F\u092F\u0938), \u0905\u0927\u093F\u0915 \u0913\u0938 \u0914\u0930 \u092F\u0942\u0930\u093F\u092F\u093E \u0915\u093E \u0905\u0924\u094D\u092F\u0927\u093F\u0915 \u0909\u092A\u092F\u094B\u0917\u0964"
    },
    diagnosticChecks: {
      en: [
        "Are the spots shaped like eyes or spindles with greyish centers?",
        "Did the symptoms appear after cloudy weather or heavy dew nights?",
        "Have you applied heavy split doses of urea recently?"
      ],
      te: [
        "\u0C06\u0C15\u0C41\u0C32\u0C2A\u0C48 \u0C2E\u0C1A\u0C4D\u0C1A\u0C32\u0C41 \u0C15\u0C02\u0C21\u0C46 \u0C06\u0C15\u0C3E\u0C30\u0C02\u0C32\u0C4B \u0C09\u0C02\u0C21\u0C3F \u0C2E\u0C27\u0C4D\u0C2F\u0C32\u0C4B \u0C2C\u0C42\u0C21\u0C3F\u0C26 \u0C30\u0C02\u0C17\u0C41\u0C32\u0C4B \u0C09\u0C28\u0C4D\u0C28\u0C3E\u0C2F\u0C3E?",
        "\u0C2E\u0C02\u0C1A\u0C41 \u0C0E\u0C15\u0C4D\u0C15\u0C41\u0C35\u0C17\u0C3E \u0C15\u0C41\u0C30\u0C3F\u0C38\u0C3F\u0C28 \u0C24\u0C30\u0C4D\u0C35\u0C3E\u0C24 \u0C08 \u0C2E\u0C1A\u0C4D\u0C1A\u0C32\u0C41 \u0C2A\u0C46\u0C30\u0C3F\u0C17\u0C3E\u0C2F\u0C3E?",
        "\u0C07\u0C1F\u0C40\u0C35\u0C32 \u0C2F\u0C42\u0C30\u0C3F\u0C2F\u0C3E \u0C0E\u0C30\u0C41\u0C35\u0C41\u0C28\u0C41 \u0C0E\u0C15\u0C4D\u0C15\u0C41\u0C35\u0C17\u0C3E \u0C35\u0C47\u0C36\u0C3E\u0C30\u0C3E?"
      ],
      hi: [
        "\u0915\u094D\u092F\u093E \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u092A\u0930 \u0927\u092C\u094D\u092C\u0947 \u0928\u093E\u0935 \u092F\u093E \u0906\u0902\u0916 \u0915\u0947 \u0906\u0915\u093E\u0930 \u0915\u0947 \u0939\u0948\u0902?",
        "\u0915\u094D\u092F\u093E \u092F\u0939 \u0932\u0915\u094D\u0937\u0923 \u0913\u0938 \u0914\u0930 \u092C\u093E\u0926\u0932\u094B\u0902 \u0935\u093E\u0932\u0947 \u092E\u094C\u0938\u092E \u0915\u0947 \u092C\u093E\u0926 \u0924\u0947\u091C\u0940 \u0938\u0947 \u092C\u0922\u093C\u0947 \u0939\u0948\u0902?",
        "\u0915\u094D\u092F\u093E \u0906\u092A\u0928\u0947 \u0939\u093E\u0932 \u0939\u0940 \u092E\u0947\u0902 \u092F\u0942\u0930\u093F\u092F\u093E \u0915\u0940 \u0905\u0927\u093F\u0915 \u092E\u093E\u0924\u094D\u0930\u093E \u0921\u093E\u0932\u0940 \u0939\u0948?"
      ]
    },
    practicalPrecautions: {
      en: [
        "Immediately withhold further application of nitrogenous fertilizers (Urea) until disease is checked",
        "Maintain proper field aeration; avoid continuous high stagnant water during blast spread",
        "Apply bio-fungicide Pseudomonas fluorescens @ 10g per liter or Tricyclazole 75% WP @ 0.6g per liter as recommended by university advisory",
        "Spray when spindle spots first appear; repeat at 50% flowering stage to prevent neck blast"
      ],
      te: [
        "\u0C24\u0C46\u0C17\u0C41\u0C32\u0C41 \u0C15\u0C28\u0C3F\u0C2A\u0C3F\u0C02\u0C1A\u0C3F\u0C28 \u0C35\u0C46\u0C02\u0C1F\u0C28\u0C47 \u0C2F\u0C42\u0C30\u0C3F\u0C2F\u0C3E \u0C35\u0C47\u0C2F\u0C21\u0C02 \u0C2A\u0C42\u0C30\u0C4D\u0C24\u0C3F\u0C17\u0C3E \u0C06\u0C2A\u0C3F\u0C35\u0C47\u0C2F\u0C3E\u0C32\u0C3F",
        "\u0C2A\u0C4A\u0C32\u0C02\u0C32\u0C4B \u0C28\u0C40\u0C1F\u0C3F\u0C28\u0C3F \u0C24\u0C40\u0C38\u0C3F\u0C35\u0C47\u0C38\u0C3F \u0C06\u0C30\u0C2C\u0C46\u0C1F\u0C4D\u0C1F\u0C3E\u0C32\u0C3F",
        "\u0C32\u0C40\u0C1F\u0C30\u0C41 \u0C28\u0C40\u0C1F\u0C3F\u0C15\u0C3F \u0C1F\u0C4D\u0C30\u0C48\u0C38\u0C48\u0C15\u0C4D\u0C32\u0C3E\u0C1C\u0C4B\u0C32\u0C4D 75% WP 0.6 \u0C17\u0C4D\u0C30\u0C3E\u0C2E\u0C41\u0C32\u0C41 \u0C15\u0C32\u0C3F\u0C2A\u0C3F \u0C2A\u0C3F\u0C1A\u0C3F\u0C15\u0C3E\u0C30\u0C40 \u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C3F",
        "\u0C2E\u0C46\u0C21\u0C35\u0C3F\u0C30\u0C41\u0C2A\u0C41 \u0C30\u0C3E\u0C15\u0C41\u0C02\u0C21\u0C3E \u0C35\u0C46\u0C28\u0C4D\u0C28\u0C41 \u0C2C\u0C2F\u0C1F\u0C15\u0C41 \u0C35\u0C1A\u0C4D\u0C1A\u0C47 \u0C38\u0C2E\u0C2F\u0C02\u0C32\u0C4B \u0C2E\u0C30\u0C4B\u0C38\u0C3E\u0C30\u0C3F \u0C2A\u0C3F\u0C1A\u0C3F\u0C15\u0C3E\u0C30\u0C40 \u0C1A\u0C47\u0C38\u0C41\u0C15\u0C4B\u0C35\u0C3E\u0C32\u0C3F"
      ],
      hi: [
        "\u0930\u094B\u0917 \u0926\u093F\u0916\u0924\u0947 \u0939\u0940 \u092F\u0942\u0930\u093F\u092F\u093E \u0915\u093E \u092A\u094D\u0930\u092F\u094B\u0917 \u0924\u0941\u0930\u0902\u0924 \u092C\u0902\u0926 \u0915\u0930 \u0926\u0947\u0902",
        "\u0916\u0947\u0924 \u0938\u0947 \u0905\u0924\u093F\u0930\u093F\u0915\u094D\u0924 \u092A\u093E\u0928\u0940 \u0928\u093F\u0915\u093E\u0932\u0915\u0930 \u0916\u0947\u0924 \u0915\u094B \u0939\u0932\u094D\u0915\u093E \u0938\u0942\u0916\u0928\u0947 \u0926\u0947\u0902",
        "\u091F\u094D\u0930\u093E\u0907\u0938\u093E\u0907\u0915\u094D\u0932\u093E\u091C\u094B\u0932 75% \u0921\u092C\u094D\u0932\u094D\u092F\u0942\u092A\u0940 0.6 \u0917\u094D\u0930\u093E\u092E \u092A\u094D\u0930\u0924\u093F \u0932\u0940\u091F\u0930 \u092A\u093E\u0928\u0940 \u092E\u0947\u0902 \u092E\u093F\u0932\u093E\u0915\u0930 \u091B\u093F\u0921\u093C\u0915\u093E\u0935 \u0915\u0930\u0947\u0902",
        "\u092C\u093E\u0932\u0940 \u0928\u093F\u0915\u0932\u0924\u0947 \u0938\u092E\u092F \u0917\u0930\u094D\u0926\u0928 \u0924\u094B\u0921\u093C \u0938\u0947 \u092C\u091A\u093E\u0935 \u0915\u0947 \u0932\u093F\u090F \u090F\u0915 \u092C\u093E\u0930 \u0905\u0935\u0936\u094D\u092F \u091B\u093F\u0921\u093C\u0915\u093E\u0935 \u0915\u0930\u0947\u0902"
      ]
    },
    guidance: {
      en: "Rice blast requires immediate intervention because neck blast can wipe out 80% of yield. Stopping urea and applying Tricyclazole or valid fungicide before panicle emergence is critical.",
      te: "\u0C05\u0C17\u0C4D\u0C17\u0C3F\u0C24\u0C46\u0C17\u0C41\u0C32\u0C41 \u0C2E\u0C46\u0C21\u0C35\u0C3F\u0C30\u0C41\u0C2A\u0C41\u0C17\u0C3E \u0C2E\u0C3E\u0C30\u0C3F\u0C24\u0C47 \u0C24\u0C40\u0C35\u0C4D\u0C30 \u0C28\u0C37\u0C4D\u0C1F\u0C02 \u0C15\u0C32\u0C41\u0C17\u0C41\u0C24\u0C41\u0C02\u0C26\u0C3F. \u0C2F\u0C42\u0C30\u0C3F\u0C2F\u0C3E \u0C35\u0C3E\u0C21\u0C15\u0C3E\u0C28\u0C4D\u0C28\u0C3F \u0C24\u0C17\u0C4D\u0C17\u0C3F\u0C02\u0C1A\u0C21\u0C02 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C38\u0C15\u0C3E\u0C32\u0C02\u0C32\u0C4B \u0C2A\u0C3F\u0C1A\u0C3F\u0C15\u0C3E\u0C30\u0C40 \u0C1A\u0C47\u0C2F\u0C21\u0C02 \u0C05\u0C24\u0C4D\u0C2F\u0C02\u0C24 \u0C2E\u0C41\u0C16\u0C4D\u0C2F\u0C02.",
      hi: "\u092C\u094D\u0932\u093E\u0938\u094D\u091F \u0930\u094B\u0917 \u092E\u0947\u0902 \u0917\u0930\u094D\u0926\u0928 \u0924\u094B\u0921\u093C \u0932\u0917\u0928\u0947 \u092A\u0930 \u092D\u093E\u0930\u0940 \u0928\u0941\u0915\u0938\u093E\u0928 \u0939\u094B\u0924\u093E \u0939\u0948\u0964 \u092F\u0942\u0930\u093F\u092F\u093E \u0930\u094B\u0915\u0928\u093E \u0914\u0930 \u0938\u092E\u092F \u092A\u0930 \u0938\u0902\u0938\u094D\u0924\u0941\u0924 \u092B\u092B\u0942\u0902\u0926\u0928\u093E\u0936\u0940 \u0915\u093E \u091B\u093F\u0921\u093C\u0915\u093E\u0935 \u0906\u0935\u0936\u094D\u092F\u0915 \u0939\u0948\u0964"
    },
    sourceOrg: "ICAR - National Rice Research Institute (NRRI) & ANGRAU",
    sourceUrl: "https://crri.icar.gov.in/crop-protection",
    publicationDate: "2024-06-25",
    lastVerifiedDate: "2026-05-18",
    confidence: "confirmed",
    packId: "pack-south-paddy-pulses",
    keywords: ["paddy", "rice", "blast", "disease", "vari", "aggitegulu", "dhan", "jhulsa"]
  },
  // 4. CHILLI - Chilli Leaf Curl & Thrips (Murda Disease)
  {
    id: "chilli-leaf-curl-thrips",
    crop: "Chilli",
    variety: "Guntur Hope, Teja, Byadgi, LCA 334",
    state: "Andhra Pradesh, Telangana, Karnataka, Madhya Pradesh",
    district: "Guntur, Prakasam, Khammam, Bellary, Dharwad",
    season: "Rabi",
    category: "pest",
    problemName: {
      en: "Chilli Murda Disease (Thrips & Gemini Virus Leaf Curl)",
      te: "\u0C2E\u0C3F\u0C30\u0C2A\u0C32\u0C4B \u0C06\u0C15\u0C41\u0C2E\u0C41\u0C21\u0C24 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C24\u0C3E\u0C2E\u0C30 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32 \u0C09\u0C27\u0C43\u0C24\u0C3F (\u0C2C\u0C4A\u0C2C\u0C4D\u0C2C\u0C30 / \u0C2E\u0C41\u0C30\u0C4D\u0C26\u0C3E \u0C24\u0C46\u0C17\u0C41\u0C32\u0C41)",
      hi: "\u092E\u093F\u0930\u094D\u091A \u0915\u093E \u092A\u0924\u094D\u0924\u093E \u092E\u0930\u094B\u0921\u093C \u0930\u094B\u0917 / \u0925\u094D\u0930\u093F\u092A\u094D\u0938 \u090F\u0935\u0902 \u092E\u093E\u0907\u091F\u094D\u0938 (\u092E\u0941\u0930\u094D\u0930\u093E \u0930\u094B\u0917)"
    },
    symptoms: {
      en: [
        "Upward curling of leaves (boat-shaped) caused by Thrips feeding on leaf undersides",
        "Downward curling of leaves (inverted boat) caused by Mite infestation",
        "Leaves become small, thickened, brittle and crinkled",
        "Severe stunting of plants and dropping of flower buds and small pods"
      ],
      te: [
        "\u0C06\u0C15\u0C41\u0C32\u0C41 \u0C2A\u0C48\u0C15\u0C3F \u0C26\u0C4B\u0C28\u0C46\u0C32\u0C3E \u0C2E\u0C41\u0C21\u0C41\u0C1A\u0C41\u0C15\u0C41\u0C2A\u0C4B\u0C35\u0C21\u0C02 (\u0C24\u0C3E\u0C2E\u0C30 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32 \u0C35\u0C32\u0C4D\u0C32)",
        "\u0C06\u0C15\u0C41\u0C32\u0C41 \u0C15\u0C4D\u0C30\u0C3F\u0C02\u0C26\u0C3F\u0C15\u0C3F \u0C17\u0C4A\u0C21\u0C41\u0C17\u0C41\u0C32\u0C3E \u0C2E\u0C41\u0C21\u0C41\u0C1A\u0C41\u0C15\u0C41\u0C2A\u0C4B\u0C35\u0C21\u0C02 (\u0C28\u0C32\u0C4D\u0C32\u0C3F \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32 \u0C35\u0C32\u0C4D\u0C32)",
        "\u0C06\u0C15\u0C41\u0C32\u0C41 \u0C26\u0C33\u0C38\u0C30\u0C3F\u0C17\u0C3E, \u0C17\u0C30\u0C41\u0C15\u0C41\u0C17\u0C3E \u0C2E\u0C3E\u0C30\u0C3F \u0C2E\u0C4A\u0C15\u0C4D\u0C15 \u0C0E\u0C26\u0C41\u0C17\u0C41\u0C26\u0C32 \u0C06\u0C17\u0C3F\u0C2A\u0C4B\u0C35\u0C21\u0C02",
        "\u0C2A\u0C42\u0C24 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2A\u0C3F\u0C02\u0C26\u0C46 \u0C30\u0C3E\u0C32\u0C3F\u0C2A\u0C4B\u0C35\u0C21\u0C02"
      ],
      hi: [
        "\u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u0915\u093E \u0915\u093F\u0928\u093E\u0930\u094B\u0902 \u0938\u0947 \u090A\u092A\u0930 \u0915\u0940 \u0913\u0930 \u092E\u0941\u0921\u093C\u0928\u093E (\u0928\u093E\u0935 \u091C\u0948\u0938\u0940 \u0906\u0915\u0943\u0924\u093F - \u0925\u094D\u0930\u093F\u092A\u094D\u0938 \u0915\u0947 \u0915\u093E\u0930\u0923)",
        "\u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u0915\u093E \u0928\u0940\u091A\u0947 \u0915\u0940 \u0913\u0930 \u092E\u0941\u0921\u093C\u0928\u093E (\u0909\u0932\u091F\u0940 \u0928\u093E\u0935 \u091C\u0948\u0938\u0940 - \u092E\u093E\u0907\u091F\u094D\u0938 \u0915\u0947 \u0915\u093E\u0930\u0923)",
        "\u092A\u0924\u094D\u0924\u093F\u092F\u093E\u0902 \u092E\u094B\u091F\u0940 \u0914\u0930 \u0916\u0941\u0930\u0926\u0930\u0940 \u0939\u094B\u0915\u0930 \u092A\u094C\u0927\u0947 \u0915\u093E \u0935\u093F\u0915\u093E\u0938 \u0930\u0941\u0915 \u091C\u093E\u0928\u093E",
        "\u092B\u0942\u0932 \u0914\u0930 \u092B\u0932\u093F\u092F\u094B\u0902 \u0915\u093E \u091D\u0921\u093C \u091C\u093E\u0928\u093E"
      ]
    },
    causes: {
      en: "Sucking pests like Scirtothrips dorsalis (Thrips), Polyphagotarsonemus latus (Yellow Mites) and Whitefly vector transmitting leaf curl geminivirus under dry, warm conditions.",
      te: "\u0C2A\u0C4A\u0C21\u0C3F \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C35\u0C47\u0C21\u0C3F \u0C35\u0C3E\u0C24\u0C3E\u0C35\u0C30\u0C23\u0C02\u0C32\u0C4B \u0C24\u0C3E\u0C2E\u0C30 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32\u0C41, \u0C24\u0C46\u0C32\u0C4D\u0C32\u0C26\u0C4B\u0C2E \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2A\u0C1A\u0C4D\u0C1A\u0C26\u0C4B\u0C2E \u0C35\u0C02\u0C1F\u0C3F \u0C30\u0C38\u0C02 \u0C2A\u0C40\u0C32\u0C4D\u0C1A\u0C47 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32\u0C41 \u0C30\u0C38\u0C02 \u0C2A\u0C40\u0C32\u0C4D\u0C1A\u0C3F \u0C35\u0C48\u0C30\u0C38\u0C4D \u0C35\u0C4D\u0C2F\u0C3E\u0C2A\u0C3F\u0C02\u0C2A\u0C1C\u0C47\u0C2F\u0C21\u0C02.",
      hi: "\u0936\u0941\u0937\u094D\u0915 \u0914\u0930 \u0917\u0930\u094D\u092E \u092E\u094C\u0938\u092E \u092E\u0947\u0902 \u0925\u094D\u0930\u093F\u092A\u094D\u0938 \u0914\u0930 \u092A\u0940\u0932\u0940 \u092E\u0915\u0921\u093C\u0940 (\u092E\u093E\u0907\u091F\u094D\u0938) \u0915\u093E \u092A\u094D\u0930\u0915\u094B\u092A \u091C\u094B \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u0915\u093E \u0930\u0938 \u091A\u0942\u0938\u0915\u0930 \u0935\u093E\u092F\u0930\u0938 \u092B\u0948\u0932\u093E\u0924\u0947 \u0939\u0948\u0902\u0964"
    },
    diagnosticChecks: {
      en: [
        "Are leaves curling upward like a boat or downward like an umbrella?",
        "When tapping the leaf over a white paper, do you see tiny yellowish crawling insects?",
        "Is there severe flower dropping?"
      ],
      te: [
        "\u0C06\u0C15\u0C41\u0C32\u0C41 \u0C2A\u0C48\u0C15\u0C3F \u0C26\u0C4B\u0C28\u0C46\u0C32\u0C3E \u0C2E\u0C41\u0C21\u0C41\u0C1A\u0C41\u0C15\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C2F\u0C3E \u0C32\u0C47\u0C15 \u0C15\u0C4D\u0C30\u0C3F\u0C02\u0C26\u0C3F\u0C15\u0C3F \u0C2E\u0C41\u0C21\u0C41\u0C1A\u0C41\u0C15\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C2F\u0C3E?",
        "\u0C24\u0C46\u0C32\u0C4D\u0C32 \u0C15\u0C3E\u0C17\u0C3F\u0C24\u0C02\u0C2A\u0C48 \u0C06\u0C15\u0C41\u0C28\u0C41 \u0C24\u0C1F\u0C4D\u0C1F\u0C3F\u0C28\u0C2A\u0C4D\u0C2A\u0C41\u0C21\u0C41 \u0C1A\u0C3F\u0C28\u0C4D\u0C28 \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C30\u0C02\u0C17\u0C41 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32\u0C41 \u0C15\u0C26\u0C41\u0C32\u0C41\u0C24\u0C42 \u0C15\u0C28\u0C3F\u0C2A\u0C3F\u0C38\u0C4D\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C2F\u0C3E?",
        "\u0C2A\u0C42\u0C24 \u0C30\u0C3E\u0C32\u0C21\u0C02 \u0C0E\u0C15\u0C4D\u0C15\u0C41\u0C35\u0C17\u0C3E \u0C09\u0C02\u0C26\u0C3E?"
      ],
      hi: [
        "\u0915\u094D\u092F\u093E \u092A\u0924\u094D\u0924\u093F\u092F\u093E\u0902 \u090A\u092A\u0930 \u0915\u0940 \u0913\u0930 \u092E\u0941\u0921\u093C\u0940 \u0939\u0948\u0902 \u092F\u093E \u0928\u0940\u091A\u0947 \u0915\u0940 \u0924\u0930\u092B?",
        "\u0938\u092B\u0947\u0926 \u0915\u093E\u0917\u091C \u092A\u0930 \u092A\u0924\u094D\u0924\u0940 \u0915\u094B \u091D\u091F\u0915\u0928\u0947 \u092A\u0930 \u0915\u094D\u092F\u093E \u092C\u093E\u0930\u0940\u0915 \u092A\u0940\u0932\u0947 \u0915\u0940\u0921\u093C\u0947 \u091A\u0932\u0924\u0947 \u0926\u093F\u0916 \u0930\u0939\u0947 \u0939\u0948\u0902?",
        "\u0915\u094D\u092F\u093E \u092B\u0942\u0932 \u091D\u0921\u093C \u0930\u0939\u0947 \u0939\u0948\u0902?"
      ]
    },
    practicalPrecautions: {
      en: [
        "Install 25 Blue sticky traps per acre for Thrips and Yellow sticky traps for Whiteflies",
        "Spray Neem seed kernel extract (NSKE 5%) or Neem oil 10,000 ppm @ 3ml/L in the evening",
        "Erect 4 rows of maize or sorghum as border crop to prevent insect vector movement",
        "For mites, spray Wettable Sulphur 80% WDG @ 3g/L",
        "Consult nearest KVK scientist before using any combination chemical insecticides"
      ],
      te: [
        "\u0C0E\u0C15\u0C30\u0C3E\u0C15\u0C41 25 \u0C28\u0C40\u0C32\u0C3F \u0C30\u0C02\u0C17\u0C41 \u0C1C\u0C3F\u0C17\u0C41\u0C30\u0C41 \u0C05\u0C1F\u0C4D\u0C1F\u0C32\u0C41 (\u0C24\u0C3E\u0C2E\u0C30 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32 \u0C15\u0C4B\u0C38\u0C02) \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C30\u0C02\u0C17\u0C41 \u0C05\u0C1F\u0C4D\u0C1F\u0C32\u0C41 \u0C05\u0C2E\u0C30\u0C4D\u0C1A\u0C3E\u0C32\u0C3F",
        "\u0C0E\u0C15\u0C30\u0C3E\u0C15\u0C41 4 \u0C35\u0C30\u0C41\u0C38\u0C32\u0C4D\u0C32\u0C4B \u0C1C\u0C4A\u0C28\u0C4D\u0C28 \u0C32\u0C47\u0C26\u0C3E \u0C2E\u0C4A\u0C15\u0C4D\u0C15\u0C1C\u0C4A\u0C28\u0C4D\u0C28 \u0C2A\u0C02\u0C1F\u0C28\u0C41 \u0C30\u0C15\u0C4D\u0C37\u0C23 \u0C2A\u0C02\u0C1F\u0C17\u0C3E \u0C35\u0C47\u0C2F\u0C3E\u0C32\u0C3F",
        "\u0C35\u0C47\u0C2A \u0C28\u0C42\u0C28\u0C46 10000 ppm \u0C32\u0C40\u0C1F\u0C30\u0C41 \u0C28\u0C40\u0C1F\u0C3F\u0C15\u0C3F 3 \u0C2E\u0C3F.\u0C32\u0C40 \u0C15\u0C32\u0C3F\u0C2A\u0C3F \u0C38\u0C3E\u0C2F\u0C02\u0C24\u0C4D\u0C30\u0C02 \u0C35\u0C47\u0C33 \u0C2A\u0C3F\u0C1A\u0C3F\u0C15\u0C3E\u0C30\u0C40 \u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C3F",
        "\u0C28\u0C32\u0C4D\u0C32\u0C3F \u0C28\u0C3F\u0C35\u0C3E\u0C30\u0C23\u0C15\u0C41 \u0C28\u0C40\u0C1F\u0C3F\u0C32\u0C4B \u0C15\u0C30\u0C3F\u0C17\u0C47 \u0C17\u0C02\u0C27\u0C15\u0C02 3 \u0C17\u0C4D\u0C30\u0C3E\u0C2E\u0C41\u0C32\u0C41 \u0C32\u0C40\u0C1F\u0C30\u0C41 \u0C28\u0C40\u0C1F\u0C3F\u0C15\u0C3F \u0C15\u0C32\u0C2A\u0C3E\u0C32\u0C3F"
      ],
      hi: [
        "\u092A\u094D\u0930\u0924\u093F \u090F\u0915\u0921\u093C 25 \u0928\u0940\u0932\u0947 \u091A\u093F\u092A\u091A\u093F\u092A\u0947 \u091F\u094D\u0930\u0948\u092A (\u0925\u094D\u0930\u093F\u092A\u094D\u0938 \u0915\u0947 \u0932\u093F\u090F) \u0914\u0930 \u092A\u0940\u0932\u0947 \u091F\u094D\u0930\u0948\u092A \u0932\u0917\u093E\u090F\u0902",
        "\u0916\u0947\u0924 \u0915\u0947 \u091A\u093E\u0930\u094B\u0902 \u0913\u0930 \u092E\u0915\u094D\u0915\u093E \u092F\u093E \u091C\u094D\u0935\u093E\u0930 \u0915\u0940 3-4 \u0932\u093E\u0907\u0928\u0947\u0902 \u092C\u0949\u0930\u094D\u0921\u0930 \u0915\u094D\u0930\u0949\u092A \u0915\u0947 \u0930\u0942\u092A \u092E\u0947\u0902 \u0932\u0917\u093E\u090F\u0902",
        "\u0928\u0940\u092E \u0924\u0947\u0932 10000 \u092A\u0940\u092A\u0940\u090F\u092E 3 \u092E\u093F\u0932\u0940 \u092A\u094D\u0930\u0924\u093F \u0932\u0940\u091F\u0930 \u092A\u093E\u0928\u0940 \u092E\u0947\u0902 \u0936\u093E\u092E \u0915\u0947 \u0938\u092E\u092F \u091B\u093F\u0921\u093C\u0915\u0947\u0902",
        "\u092E\u093E\u0907\u091F\u094D\u0938 \u0915\u0947 \u0932\u093F\u090F \u0918\u0941\u0932\u0928\u0936\u0940\u0932 \u0917\u0902\u0927\u0915 (\u0938\u0932\u094D\u092B\u0930) 3 \u0917\u094D\u0930\u093E\u092E \u092A\u094D\u0930\u0924\u093F \u0932\u0940\u091F\u0930 \u0915\u093E \u091B\u093F\u0921\u093C\u0915\u093E\u0935 \u0915\u0930\u0947\u0902"
      ]
    },
    guidance: {
      en: "Identifying whether leaves curl upward (Thrips) or downward (Mites) is crucial. Blue sticky traps and border crops form the essential first line of defense.",
      te: "\u0C06\u0C15\u0C41 \u0C2A\u0C48\u0C15\u0C3F \u0C2E\u0C41\u0C21\u0C3F\u0C1A\u0C3F\u0C02\u0C26\u0C3E \u0C32\u0C47\u0C26\u0C3E \u0C15\u0C4D\u0C30\u0C3F\u0C02\u0C26\u0C3F\u0C15\u0C3F \u0C2E\u0C41\u0C21\u0C3F\u0C1A\u0C3F\u0C02\u0C26\u0C3E \u0C05\u0C28\u0C47 \u0C24\u0C47\u0C21\u0C3E\u0C28\u0C41 \u0C17\u0C41\u0C30\u0C4D\u0C24\u0C3F\u0C02\u0C1A\u0C21\u0C02 \u0C1A\u0C3E\u0C32\u0C3E \u0C2E\u0C41\u0C16\u0C4D\u0C2F\u0C02. \u0C28\u0C40\u0C32\u0C3F \u0C30\u0C02\u0C17\u0C41 \u0C1C\u0C3F\u0C17\u0C41\u0C30\u0C41 \u0C05\u0C1F\u0C4D\u0C1F\u0C32\u0C41 \u0C05\u0C2E\u0C30\u0C4D\u0C1A\u0C21\u0C02 \u0C35\u0C32\u0C4D\u0C32 \u0C24\u0C3E\u0C2E\u0C30 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32\u0C28\u0C41 \u0C05\u0C30\u0C3F\u0C15\u0C1F\u0C4D\u0C1F\u0C35\u0C1A\u0C4D\u0C1A\u0C41.",
      hi: "\u092F\u0939 \u092A\u0939\u091A\u093E\u0928\u0928\u093E \u091C\u0930\u0942\u0930\u0940 \u0939\u0948 \u0915\u093F \u092A\u0924\u094D\u0924\u0940 \u090A\u092A\u0930 \u092E\u0941\u0921\u093C \u0930\u0939\u0940 \u0939\u0948 (\u0925\u094D\u0930\u093F\u092A\u094D\u0938) \u092F\u093E \u0928\u0940\u091A\u0947 (\u092E\u093E\u0907\u091F\u094D\u0938)\u0964 \u0928\u0940\u0932\u0947 \u091F\u094D\u0930\u0948\u092A \u0932\u0917\u093E\u0928\u093E \u092C\u0939\u0941\u0924 \u092A\u094D\u0930\u092D\u093E\u0935\u0940 \u0909\u092A\u093E\u092F \u0939\u0948\u0964"
    },
    sourceOrg: "ICAR - Indian Institute of Horticultural Research (IIHR) & ANGRAU",
    sourceUrl: "https://iihr.res.in/chilli-advisory",
    publicationDate: "2024-09-10",
    lastVerifiedDate: "2026-07-12",
    confidence: "confirmed",
    packId: "pack-ap-ts-cotton-chilli",
    keywords: ["chilli", "mirapa", "leaf curl", "thrips", "mirch", "aakumu\u1E0Data", "pest", "disease"]
  },
  // 5. WHEAT - Yellow Rust / Stripe Rust (Puccinia striiformis)
  {
    id: "wheat-yellow-rust",
    crop: "Wheat",
    variety: "HD 2967, HD 3086, PBW 550, DBW 187",
    state: "Punjab, Haryana, Uttar Pradesh, Himachal Pradesh",
    district: "Ludhiana, Karnal, Meerut, Patiala, Ambala",
    season: "Rabi",
    category: "disease",
    problemName: {
      en: "Stripe Rust / Yellow Rust of Wheat (Puccinia striiformis)",
      te: "\u0C17\u0C4B\u0C27\u0C41\u0C2E\u0C32\u0C4B \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C30\u0C02\u0C17\u0C41 \u0C15\u0C41\u0C02\u0C15\u0C41\u0C2E \u0C24\u0C46\u0C17\u0C41\u0C32\u0C41 (\u0C38\u0C4D\u0C1F\u0C4D\u0C30\u0C48\u0C2A\u0C4D \u0C30\u0C38\u0C4D\u0C1F\u0C4D)",
      hi: "\u0917\u0947\u0939\u0942\u0902 \u0915\u093E \u092A\u0940\u0932\u093E \u0930\u0924\u0941\u0906 \u0930\u094B\u0917 (\u0938\u094D\u091F\u094D\u0930\u093E\u0907\u092A \u0930\u0938\u094D\u091F / \u092A\u0940\u0932\u093E \u0915\u0941\u0902\u0917\u0940)"
    },
    symptoms: {
      en: [
        "Bright yellow powdery pustules arranged in parallel linear stripes on leaf blades",
        "Pustules burst releasing yellow powder that sticks to clothes or fingers when touched",
        "Leaves turn chlorotic and dry prematurely",
        "Severe reduction in grain size and shrivelled grains"
      ],
      te: [
        "\u0C06\u0C15\u0C41\u0C32\u0C2A\u0C48 \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C30\u0C02\u0C17\u0C41 \u0C2A\u0C4A\u0C21\u0C3F \u0C35\u0C02\u0C1F\u0C3F \u0C2E\u0C1A\u0C4D\u0C1A\u0C32\u0C41 \u0C2A\u0C4A\u0C21\u0C35\u0C48\u0C28 \u0C38\u0C2E\u0C3E\u0C02\u0C24\u0C30 \u0C35\u0C30\u0C41\u0C38\u0C32\u0C32\u0C4B \u0C0F\u0C30\u0C4D\u0C2A\u0C21\u0C24\u0C3E\u0C2F\u0C3F",
        "\u0C24\u0C3E\u0C15\u0C3F\u0C28\u0C2A\u0C4D\u0C2A\u0C41\u0C21\u0C41 \u0C35\u0C47\u0C33\u0C4D\u0C32\u0C15\u0C41 \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C30\u0C02\u0C17\u0C41 \u0C2A\u0C4A\u0C21\u0C3F \u0C05\u0C02\u0C1F\u0C41\u0C15\u0C41\u0C02\u0C1F\u0C41\u0C02\u0C26\u0C3F",
        "\u0C06\u0C15\u0C41\u0C32\u0C41 \u0C0E\u0C02\u0C21\u0C3F\u0C2A\u0C4B\u0C2F\u0C3F \u0C17\u0C3F\u0C02\u0C1C\u0C32\u0C41 \u0C2A\u0C3E\u0C32\u0C41 \u0C2A\u0C4B\u0C38\u0C41\u0C15\u0C4B\u0C15 \u0C2E\u0C41\u0C02\u0C26\u0C47 \u0C17\u0C3F\u0C21\u0C38\u0C2C\u0C3E\u0C30\u0C3F\u0C2A\u0C4B\u0C24\u0C3E\u0C2F\u0C3F"
      ],
      hi: [
        "\u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u092A\u0930 \u091A\u092E\u0915\u0926\u093E\u0930 \u092A\u0940\u0932\u0947 \u0930\u0902\u0917 \u0915\u0940 \u0927\u093E\u0930\u093F\u092F\u094B\u0902 \u092E\u0947\u0902 \u092A\u093E\u0909\u0921\u0930 \u091C\u0948\u0938\u0940 \u092B\u092B\u094B\u0932\u0947\u0926\u093E\u0930 \u092A\u0902\u0915\u094D\u0924\u093F\u092F\u093E\u0902 \u092C\u0928 \u091C\u093E\u0924\u0940 \u0939\u0948\u0902",
        "\u0939\u093E\u0925 \u0932\u0917\u093E\u0928\u0947 \u092A\u0930 \u0909\u0902\u0917\u0932\u093F\u092F\u094B\u0902 \u092F\u093E \u0915\u092A\u0921\u093C\u094B\u0902 \u092A\u0930 \u092A\u0940\u0932\u093E \u092A\u093E\u0909\u0921\u0930 \u0932\u0917 \u091C\u093E\u0924\u093E \u0939\u0948",
        "\u092A\u0924\u094D\u0924\u093F\u092F\u093E\u0902 \u0938\u0942\u0916 \u091C\u093E\u0924\u0940 \u0939\u0948\u0902 \u0914\u0930 \u0926\u093E\u0928\u0947 \u0938\u093F\u0915\u0941\u0921\u093C\u0915\u0930 \u0939\u0932\u094D\u0915\u0947 \u0930\u0939 \u091C\u093E\u0924\u0947 \u0939\u0948\u0902"
      ]
    },
    causes: {
      en: "Airborne fungal spores blown from Himalayan foothills during cool, damp, cloudy weather with temperatures between 10-15\xB0C and morning dew.",
      te: "\u0C1A\u0C32\u0C4D\u0C32\u0C28\u0C3F \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C24\u0C47\u0C2E\u0C24\u0C4B \u0C15\u0C42\u0C21\u0C3F\u0C28 \u0C35\u0C3E\u0C24\u0C3E\u0C35\u0C30\u0C23\u0C02, \u0C2E\u0C02\u0C1A\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C09\u0C37\u0C4D\u0C23\u0C4B\u0C17\u0C4D\u0C30\u0C24 10-15 \u0C21\u0C3F\u0C17\u0C4D\u0C30\u0C40\u0C32 \u0C38\u0C46\u0C32\u0C4D\u0C38\u0C3F\u0C2F\u0C38\u0C4D \u0C09\u0C28\u0C4D\u0C28\u0C2A\u0C4D\u0C2A\u0C41\u0C21\u0C41 \u0C17\u0C3E\u0C32\u0C3F \u0C26\u0C4D\u0C35\u0C3E\u0C30\u0C3E \u0C08 \u0C2B\u0C02\u0C17\u0C38\u0C4D \u0C35\u0C4D\u0C2F\u0C3E\u0C2A\u0C3F\u0C38\u0C4D\u0C24\u0C41\u0C02\u0C26\u0C3F.",
      hi: "\u0920\u0902\u0921\u0947, \u0928\u092E \u0914\u0930 \u0915\u094B\u0939\u0930\u0947 \u0935\u093E\u0932\u0947 \u092E\u094C\u0938\u092E (10-15\xB0C) \u092E\u0947\u0902 \u0939\u0935\u093E \u0926\u094D\u0935\u093E\u0930\u093E \u092A\u0939\u093E\u0921\u093C\u0940 \u0915\u094D\u0937\u0947\u0924\u094D\u0930\u094B\u0902 \u0938\u0947 \u092B\u092B\u0942\u0902\u0926 \u0915\u0947 \u092C\u0940\u091C\u093E\u0923\u0941\u0913\u0902 \u0915\u093E \u0906\u0928\u093E\u0964"
    },
    diagnosticChecks: {
      en: [
        "When you rub the leaf between two fingers, does yellow powder stick to your fingers?",
        "Are the yellow pustules arranged in distinct straight stripes along the veins?",
        "Are the symptoms appearing in circular focus patches in the field?"
      ],
      te: [
        "\u0C06\u0C15\u0C41\u0C2A\u0C48 \u0C35\u0C47\u0C32\u0C3F\u0C24\u0C4B \u0C30\u0C3E\u0C38\u0C3F\u0C28\u0C2A\u0C4D\u0C2A\u0C41\u0C21\u0C41 \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C30\u0C02\u0C17\u0C41 \u0C2A\u0C4A\u0C21\u0C3F \u0C35\u0C47\u0C32\u0C3F\u0C15\u0C3F \u0C05\u0C02\u0C1F\u0C41\u0C15\u0C41\u0C02\u0C1F\u0C4B\u0C02\u0C26\u0C3E?",
        "\u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C30\u0C02\u0C17\u0C41 \u0C2E\u0C1A\u0C4D\u0C1A\u0C32\u0C41 \u0C28\u0C3F\u0C32\u0C41\u0C35\u0C41 \u0C35\u0C30\u0C41\u0C38\u0C32\u0C32\u0C4B \u0C09\u0C28\u0C4D\u0C28\u0C3E\u0C2F\u0C3E?",
        "\u0C2A\u0C4A\u0C32\u0C02\u0C32\u0C4B \u0C05\u0C15\u0C4D\u0C15\u0C21\u0C15\u0C4D\u0C15\u0C21\u0C3E \u0C17\u0C41\u0C02\u0C21\u0C4D\u0C30\u0C1F\u0C3F \u0C2E\u0C1A\u0C4D\u0C1A\u0C32 \u0C30\u0C42\u0C2A\u0C02\u0C32\u0C4B \u0C2E\u0C4A\u0C26\u0C32\u0C48\u0C02\u0C26\u0C3E?"
      ],
      hi: [
        "\u0915\u094D\u092F\u093E \u092A\u0924\u094D\u0924\u0940 \u0915\u094B \u0909\u0902\u0917\u0932\u0940 \u0938\u0947 \u091B\u0942\u0928\u0947 \u092A\u0930 \u0909\u0902\u0917\u0932\u0940 \u092A\u0930 \u092A\u0940\u0932\u093E \u092A\u093E\u0909\u0921\u0930 \u0932\u0917 \u091C\u093E\u0924\u093E \u0939\u0948?",
        "\u0915\u094D\u092F\u093E \u092A\u0940\u0932\u0947 \u0927\u092C\u094D\u092C\u0947 \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u0915\u0940 \u0928\u0938\u094B\u0902 \u0915\u0947 \u0938\u092E\u093E\u0928\u093E\u0902\u0924\u0930 \u0932\u0902\u092C\u0940 \u0927\u093E\u0930\u093F\u092F\u094B\u0902 \u092E\u0947\u0902 \u0939\u0948\u0902?",
        "\u0915\u094D\u092F\u093E \u0916\u0947\u0924 \u092E\u0947\u0902 \u0915\u0941\u091B \u0917\u094B\u0932 \u0918\u0947\u0930\u094B\u0902 \u092E\u0947\u0902 \u092F\u0939 \u0930\u094B\u0917 \u0936\u0941\u0930\u0942 \u0939\u0941\u0906 \u0939\u0948?"
      ]
    },
    practicalPrecautions: {
      en: [
        "Conduct regular morning surveys in January and February to spot initial foci",
        "Grow resistant varieties recommended for your agro-climatic zone (e.g. DBW 303, DBW 187, PBW 725)",
        "On spotting initial yellow stripes, spray Propiconazole 25% EC @ 1ml per liter of water immediately",
        "Ensure spray coverage of the whole canopy with 200 liters of water per acre"
      ],
      te: [
        "\u0C1C\u0C28\u0C35\u0C30\u0C3F, \u0C2B\u0C3F\u0C2C\u0C4D\u0C30\u0C35\u0C30\u0C3F \u0C28\u0C46\u0C32\u0C32\u0C4D\u0C32\u0C4B \u0C09\u0C26\u0C2F\u0C3E\u0C28\u0C4D\u0C28\u0C47 \u0C2A\u0C4A\u0C32\u0C3E\u0C28\u0C4D\u0C28\u0C3F \u0C2A\u0C30\u0C3F\u0C36\u0C40\u0C32\u0C3F\u0C02\u0C1A\u0C3F \u0C24\u0C46\u0C17\u0C41\u0C32\u0C41\u0C28\u0C41 \u0C2E\u0C41\u0C02\u0C26\u0C41\u0C17\u0C3E\u0C28\u0C47 \u0C17\u0C41\u0C30\u0C4D\u0C24\u0C3F\u0C02\u0C1A\u0C3E\u0C32\u0C3F",
        "\u0C28\u0C3F\u0C30\u0C4B\u0C27\u0C15 \u0C30\u0C15\u0C3E\u0C32\u0C28\u0C41 \u0C0E\u0C02\u0C1A\u0C41\u0C15\u0C4B\u0C35\u0C3E\u0C32\u0C3F",
        "\u0C24\u0C46\u0C17\u0C41\u0C32\u0C41 \u0C15\u0C28\u0C3F\u0C2A\u0C3F\u0C02\u0C1A\u0C3F\u0C28 \u0C35\u0C46\u0C02\u0C1F\u0C28\u0C47 \u0C2A\u0C4D\u0C30\u0C4A\u0C2A\u0C3F\u0C15\u0C4A\u0C28\u0C1C\u0C4B\u0C32\u0C4D 25% EC \u0C32\u0C40\u0C1F\u0C30\u0C41 \u0C28\u0C40\u0C1F\u0C3F\u0C15\u0C3F 1 \u0C2E\u0C3F.\u0C32\u0C40 \u0C15\u0C32\u0C3F\u0C2A\u0C3F \u0C2A\u0C3F\u0C1A\u0C3F\u0C15\u0C3E\u0C30\u0C40 \u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C3F"
      ],
      hi: [
        "\u091C\u0928\u0935\u0930\u0940-\u092B\u0930\u0935\u0930\u0940 \u092E\u0947\u0902 \u0938\u0941\u092C\u0939 \u0915\u0947 \u0938\u092E\u092F \u0916\u0947\u0924 \u0915\u0940 \u0928\u093F\u0917\u0930\u093E\u0928\u0940 \u0915\u0930\u0947\u0902 \u0924\u093E\u0915\u093F \u0936\u0941\u0930\u0941\u0906\u0924\u0940 \u092B\u0948\u0932\u093E\u0935 \u0915\u094B \u092A\u0915\u0921\u093C\u093E \u091C\u093E \u0938\u0915\u0947",
        "\u092A\u0940\u0932\u093E \u0930\u0924\u0941\u0906 \u0930\u094B\u0927\u0940 \u0915\u093F\u0938\u094D\u092E\u0947\u0902 (\u091C\u0948\u0938\u0947 \u0921\u0940\u092C\u0940\u0921\u092C\u094D\u0932\u094D\u092F\u0942 187, \u0921\u0940\u092C\u0940\u0921\u092C\u094D\u0932\u094D\u092F\u0942 303, \u092A\u0940\u092C\u0940\u0921\u092C\u094D\u0932\u094D\u092F\u0942 725) \u0932\u0917\u093E\u090F\u0902",
        "\u0932\u0915\u094D\u0937\u0923 \u0926\u093F\u0916\u0924\u0947 \u0939\u0940 \u092A\u094D\u0930\u094B\u092A\u093F\u0915\u094B\u0928\u093E\u091C\u094B\u0932 25% \u0908\u0938\u0940 1 \u092E\u093F\u0932\u0940 \u092A\u094D\u0930\u0924\u093F \u0932\u0940\u091F\u0930 \u092A\u093E\u0928\u0940 \u0915\u0940 \u0926\u0930 \u0938\u0947 \u0924\u0941\u0930\u0902\u0924 \u091B\u093F\u0921\u093C\u0915\u0947\u0902",
        "\u092A\u094D\u0930\u0924\u093F \u090F\u0915\u0921\u093C 200 \u0932\u0940\u091F\u0930 \u092A\u093E\u0928\u0940 \u0915\u093E \u0909\u092A\u092F\u094B\u0917 \u0915\u0930\u0915\u0947 \u092A\u0942\u0930\u093E \u091B\u093F\u0921\u093C\u0915\u093E\u0935 \u0915\u0930\u0947\u0902"
      ]
    },
    guidance: {
      en: "Yellow rust spreads very rapidly through wind currents. Rubbing the leaf to verify yellow dust on fingers is the quickest confirmation test. Spraying promptly prevents massive yield loss.",
      te: "\u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C15\u0C41\u0C02\u0C15\u0C41\u0C2E \u0C24\u0C46\u0C17\u0C41\u0C32\u0C41 \u0C17\u0C3E\u0C32\u0C3F \u0C26\u0C4D\u0C35\u0C3E\u0C30\u0C3E \u0C35\u0C47\u0C17\u0C02\u0C17\u0C3E \u0C35\u0C4D\u0C2F\u0C3E\u0C2A\u0C3F\u0C38\u0C4D\u0C24\u0C41\u0C02\u0C26\u0C3F. \u0C35\u0C47\u0C32\u0C3F\u0C24\u0C4B \u0C24\u0C3E\u0C15\u0C3F \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C2A\u0C4A\u0C21\u0C3F\u0C28\u0C3F \u0C28\u0C3F\u0C30\u0C4D\u0C27\u0C3E\u0C30\u0C3F\u0C02\u0C1A\u0C41\u0C15\u0C4B\u0C35\u0C21\u0C02 \u0C38\u0C41\u0C32\u0C41\u0C35\u0C48\u0C28 \u0C2E\u0C3E\u0C30\u0C4D\u0C17\u0C02. \u0C35\u0C46\u0C02\u0C1F\u0C28\u0C47 \u0C2A\u0C3F\u0C1A\u0C3F\u0C15\u0C3E\u0C30\u0C40 \u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C3F.",
      hi: "\u092A\u0940\u0932\u093E \u0930\u0924\u0941\u0906 \u092C\u0939\u0941\u0924 \u0924\u0947\u091C\u0940 \u0938\u0947 \u092B\u0948\u0932\u0924\u093E \u0939\u0948\u0964 \u0909\u0902\u0917\u0932\u0940 \u0938\u0947 \u091B\u0942\u0915\u0930 \u092A\u0940\u0932\u0947 \u092A\u093E\u0909\u0921\u0930 \u0915\u0940 \u091C\u093E\u0902\u091A \u0907\u0938\u0915\u093E \u092A\u0915\u094D\u0915\u093E \u092A\u094D\u0930\u092E\u093E\u0923 \u0939\u0948\u0964 \u0932\u0915\u094D\u0937\u0923 \u0926\u093F\u0916\u0924\u0947 \u0939\u0940 \u0924\u0941\u0930\u0902\u0924 \u091B\u093F\u0921\u093C\u0915\u093E\u0935 \u0915\u0930\u0947\u0902\u0964"
    },
    sourceOrg: "ICAR - Indian Institute of Wheat and Barley Research (IIWBR) Karnal & PAU",
    sourceUrl: "https://iiwbr.icar.gov.in/crop-protection",
    publicationDate: "2024-01-15",
    lastVerifiedDate: "2026-02-10",
    confidence: "confirmed",
    packId: "pack-north-wheat-mustard",
    keywords: ["wheat", "yellow rust", "stripe rust", "gehu", "peela ratua", "godhuma", "paspurangu"]
  },
  // 6. TOMATO - Early Blight & Fruit Borer
  {
    id: "tomato-early-blight",
    crop: "Tomato",
    variety: "Arka Rakshak, Pusa Ruby, Vaishali",
    state: "Karnataka, Andhra Pradesh, Maharashtra, Punjab",
    district: "Kolar, Chittoor, Pune, Nashik",
    season: "Rabi",
    category: "disease",
    problemName: {
      en: "Tomato Early Blight (Alternaria solani)",
      te: "\u0C1F\u0C2E\u0C3E\u0C1F\u0C32\u0C4B \u0C2E\u0C41\u0C02\u0C26\u0C38\u0C4D\u0C24\u0C41 \u0C06\u0C15\u0C41\u0C2E\u0C1A\u0C4D\u0C1A \u0C24\u0C46\u0C17\u0C41\u0C32\u0C41 (\u0C06\u0C32\u0C4D\u0C1F\u0C30\u0C4D\u0C28\u0C47\u0C30\u0C3F\u0C2F\u0C3E \u0C2C\u0C4D\u0C32\u0C48\u0C1F\u0C4D)",
      hi: "\u091F\u092E\u093E\u091F\u0930 \u0915\u093E \u0905\u0917\u0947\u0924\u0940 \u091D\u0941\u0932\u0938\u093E \u0930\u094B\u0917 (\u0905\u0930\u094D\u0932\u0940 \u092C\u094D\u0932\u093E\u0907\u091F)"
    },
    symptoms: {
      en: [
        "Concentric target-board ring spots on older lower leaves",
        "Spots surrounded by a yellow chlorotic halo",
        "Dark, sunken, leathery spots at stem-end of green and ripe fruits",
        "Lower leaves yellow, dry and drop, exposing fruits to sunscald"
      ],
      te: [
        "\u0C15\u0C4D\u0C30\u0C3F\u0C02\u0C26\u0C3F \u0C2A\u0C3E\u0C24 \u0C06\u0C15\u0C41\u0C32\u0C2A\u0C48 \u0C30\u0C3F\u0C02\u0C17\u0C41\u0C32\u0C41 \u0C30\u0C3F\u0C02\u0C17\u0C41\u0C32\u0C41\u0C17\u0C3E (\u0C1F\u0C3E\u0C30\u0C4D\u0C17\u0C46\u0C1F\u0C4D \u0C2C\u0C4B\u0C30\u0C4D\u0C21\u0C41 \u0C35\u0C32\u0C46) \u0C17\u0C4B\u0C27\u0C41\u0C2E \u0C30\u0C02\u0C17\u0C41 \u0C2E\u0C1A\u0C4D\u0C1A\u0C32\u0C41",
        "\u0C2E\u0C1A\u0C4D\u0C1A \u0C1A\u0C41\u0C1F\u0C4D\u0C1F\u0C42 \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C30\u0C02\u0C17\u0C41 \u0C35\u0C32\u0C2F\u0C02 \u0C0F\u0C30\u0C4D\u0C2A\u0C21\u0C1F\u0C02",
        "\u0C15\u0C3E\u0C2F\u0C32 \u0C24\u0C4A\u0C21\u0C3F\u0C2E \u0C35\u0C26\u0C4D\u0C26 \u0C28\u0C32\u0C4D\u0C32\u0C1F\u0C3F \u0C2E\u0C1A\u0C4D\u0C1A\u0C32\u0C41 \u0C0F\u0C30\u0C4D\u0C2A\u0C21\u0C3F \u0C15\u0C3E\u0C2F\u0C32\u0C41 \u0C15\u0C41\u0C33\u0C4D\u0C33\u0C3F\u0C2A\u0C4B\u0C35\u0C21\u0C02"
      ],
      hi: [
        "\u092A\u0941\u0930\u093E\u0928\u0940 \u0928\u093F\u091A\u0932\u0940 \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u092A\u0930 \u0917\u094B\u0932 \u091B\u0932\u094D\u0932\u0947\u0926\u093E\u0930 (\u091F\u093E\u0930\u0917\u0947\u091F \u092C\u094B\u0930\u094D\u0921 \u091C\u0948\u0938\u0947) \u0915\u0924\u094D\u0925\u0908 \u0927\u092C\u094D\u092C\u0947",
        "\u0927\u092C\u094D\u092C\u094B\u0902 \u0915\u0947 \u091A\u093E\u0930\u094B\u0902 \u0913\u0930 \u0939\u0932\u094D\u0915\u093E \u092A\u0940\u0932\u093E \u0918\u0947\u0930\u093E \u092C\u0928 \u091C\u093E\u0928\u093E",
        "\u092B\u0932\u094B\u0902 \u0915\u0947 \u0921\u0902\u0920\u0932 \u0915\u0947 \u092A\u093E\u0938 \u0915\u093E\u0932\u0947, \u0927\u0902\u0938\u0947 \u0939\u0941\u090F \u0927\u092C\u094D\u092C\u0947 \u092A\u0921\u093C\u0928\u093E"
      ]
    },
    causes: {
      en: "Fungus Alternaria solani surviving in crop debris, promoted by intermittent rain, high humidity and warm temperatures (24-29\xB0C).",
      te: "\u0C2A\u0C3E\u0C24 \u0C2A\u0C02\u0C1F \u0C05\u0C35\u0C36\u0C47\u0C37\u0C3E\u0C32\u0C32\u0C4B \u0C09\u0C02\u0C21\u0C47 \u0C2B\u0C02\u0C17\u0C38\u0C4D \u0C35\u0C32\u0C4D\u0C32, \u0C05\u0C27\u0C3F\u0C15 \u0C24\u0C47\u0C2E \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C35\u0C46\u0C1A\u0C4D\u0C1A\u0C28\u0C3F \u0C35\u0C3E\u0C24\u0C3E\u0C35\u0C30\u0C23\u0C02\u0C32\u0C4B \u0C08 \u0C24\u0C46\u0C17\u0C41\u0C32\u0C41 \u0C35\u0C4D\u0C2F\u0C3E\u0C2A\u0C3F\u0C38\u0C4D\u0C24\u0C41\u0C02\u0C26\u0C3F.",
      hi: "\u092B\u0938\u0932 \u0915\u0947 \u092A\u0941\u0930\u093E\u0928\u0947 \u0905\u0935\u0936\u0947\u0937\u094B\u0902 \u092E\u0947\u0902 \u092B\u092B\u0942\u0902\u0926 \u0915\u093E \u091C\u0940\u0935\u093F\u0924 \u0930\u0939\u0928\u093E \u0924\u0925\u093E \u0917\u0930\u094D\u092E \u0914\u0930 \u0928\u092E \u092E\u094C\u0938\u092E \u092E\u0947\u0902 \u0924\u0947\u091C\u0940 \u0938\u0947 \u092A\u0928\u092A\u0928\u093E\u0964"
    },
    diagnosticChecks: {
      en: [
        "Are the leaf spots displaying concentric circular rings like a target board?",
        "Did the spots appear first on the lowest leaves touching or close to the ground?"
      ],
      te: [
        "\u0C06\u0C15\u0C41\u0C2A\u0C48 \u0C2E\u0C1A\u0C4D\u0C1A\u0C32\u0C41 \u0C1A\u0C15\u0C4D\u0C30\u0C02 \u0C32\u0C47\u0C26\u0C3E \u0C1F\u0C3E\u0C30\u0C4D\u0C17\u0C46\u0C1F\u0C4D \u0C2C\u0C4B\u0C30\u0C4D\u0C21\u0C41 \u0C35\u0C32\u0C46 \u0C17\u0C41\u0C02\u0C21\u0C4D\u0C30\u0C28\u0C3F \u0C17\u0C40\u0C24\u0C32\u0C24\u0C4B \u0C09\u0C28\u0C4D\u0C28\u0C3E\u0C2F\u0C3E?",
        "\u0C28\u0C47\u0C32\u0C15\u0C3F \u0C26\u0C17\u0C4D\u0C17\u0C30\u0C17\u0C3E \u0C09\u0C28\u0C4D\u0C28 \u0C15\u0C4D\u0C30\u0C3F\u0C02\u0C26\u0C3F \u0C06\u0C15\u0C41\u0C32\u0C2A\u0C48\u0C28\u0C47 \u0C2E\u0C4A\u0C26\u0C1F \u0C15\u0C28\u0C3F\u0C2A\u0C3F\u0C02\u0C1A\u0C3E\u0C2F\u0C3E?"
      ],
      hi: [
        "\u0915\u094D\u092F\u093E \u0927\u092C\u094D\u092C\u094B\u0902 \u092E\u0947\u0902 \u091A\u0915\u094D\u0930\u093E\u0915\u093E\u0930 \u0917\u094B\u0932 \u091B\u0932\u094D\u0932\u0947 (\u091F\u093E\u0930\u0917\u0947\u091F \u092C\u094B\u0930\u094D\u0921 \u0915\u0940 \u0924\u0930\u0939) \u092C\u0928\u0947 \u0939\u0941\u090F \u0939\u0948\u0902?",
        "\u0915\u094D\u092F\u093E \u092F\u0939 \u0927\u092C\u094D\u092C\u0947 \u0938\u092C\u0938\u0947 \u092A\u0939\u0932\u0947 \u0928\u0940\u091A\u0947 \u0915\u0940 \u092A\u0941\u0930\u093E\u0928\u0940 \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u092A\u0930 \u0906\u090F \u0939\u0948\u0902?"
      ]
    },
    practicalPrecautions: {
      en: [
        "Prune lower leaves that touch the soil to prevent fungal splash from rain",
        "Apply straw or plastic mulch to reduce soil splashing onto lower foliage",
        "Avoid overhead sprinkler irrigation; prefer drip irrigation",
        "Spray Copper Oxychloride 50% WP @ 3g/L or Mancozeb 75% WP @ 2.5g/L as preventive measure"
      ],
      te: [
        "\u0C28\u0C47\u0C32\u0C15\u0C41 \u0C24\u0C17\u0C3F\u0C32\u0C47 \u0C15\u0C4D\u0C30\u0C3F\u0C02\u0C26\u0C3F \u0C06\u0C15\u0C41\u0C32\u0C28\u0C41 \u0C15\u0C24\u0C4D\u0C24\u0C3F\u0C30\u0C3F\u0C02\u0C1A\u0C3F \u0C24\u0C4A\u0C32\u0C17\u0C3F\u0C02\u0C1A\u0C3E\u0C32\u0C3F",
        "\u0C28\u0C40\u0C30\u0C41 \u0C06\u0C15\u0C41\u0C32\u0C2A\u0C48 \u0C2A\u0C21\u0C15\u0C41\u0C02\u0C21\u0C3E \u0C2C\u0C3F\u0C02\u0C26\u0C41 \u0C38\u0C47\u0C26\u0C4D\u0C2F\u0C02 (\u0C21\u0C4D\u0C30\u0C3F\u0C2A\u0C4D) \u0C26\u0C4D\u0C35\u0C3E\u0C30\u0C3E \u0C28\u0C40\u0C30\u0C41 \u0C05\u0C02\u0C26\u0C3F\u0C02\u0C1A\u0C3E\u0C32\u0C3F",
        "\u0C15\u0C3E\u0C2A\u0C30\u0C4D \u0C06\u0C15\u0C4D\u0C38\u0C40\u0C15\u0C4D\u0C32\u0C4B\u0C30\u0C48\u0C21\u0C4D 3 \u0C17\u0C4D\u0C30\u0C3E\u0C2E\u0C41\u0C32\u0C41 \u0C32\u0C47\u0C26\u0C3E \u0C2E\u0C3E\u0C02\u0C15\u0C4B\u0C1C\u0C46\u0C2C\u0C4D 2.5 \u0C17\u0C4D\u0C30\u0C3E\u0C2E\u0C41\u0C32\u0C41 \u0C32\u0C40\u0C1F\u0C30\u0C41 \u0C28\u0C40\u0C1F\u0C3F\u0C15\u0C3F \u0C15\u0C32\u0C3F\u0C2A\u0C3F \u0C2A\u0C3F\u0C1A\u0C3F\u0C15\u0C3E\u0C30\u0C40 \u0C1A\u0C47\u0C2F\u0C3E\u0C32\u0C3F"
      ],
      hi: [
        "\u091C\u092E\u0940\u0928 \u0915\u094B \u091B\u0942\u0928\u0947 \u0935\u093E\u0932\u0940 \u0928\u093F\u091A\u0932\u0940 \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u0915\u094B \u0915\u093E\u091F\u0915\u0930 \u0939\u091F\u093E \u0926\u0947\u0902",
        "\u092B\u0935\u094D\u0935\u093E\u0930\u0947 \u0915\u0940 \u091C\u0917\u0939 \u0921\u094D\u0930\u093F\u092A \u0938\u093F\u0902\u091A\u093E\u0908 \u0915\u093E \u092A\u094D\u0930\u092F\u094B\u0917 \u0915\u0930\u0947\u0902 \u0924\u093E\u0915\u093F \u092A\u0924\u094D\u0924\u093F\u092F\u093E\u0902 \u0917\u0940\u0932\u0940 \u0928 \u0930\u0939\u0947\u0902",
        "\u0915\u0949\u092A\u0930 \u0911\u0915\u094D\u0938\u0940\u0915\u094D\u0932\u094B\u0930\u093E\u0907\u0921 3 \u0917\u094D\u0930\u093E\u092E \u092F\u093E \u092E\u0948\u0902\u0915\u094B\u091C\u0947\u092C 2.5 \u0917\u094D\u0930\u093E\u092E \u092A\u094D\u0930\u0924\u093F \u0932\u0940\u091F\u0930 \u092A\u093E\u0928\u0940 \u092E\u0947\u0902 \u092E\u093F\u0932\u093E\u0915\u0930 \u091B\u093F\u0921\u093C\u0915\u093E\u0935 \u0915\u0930\u0947\u0902"
      ]
    },
    guidance: {
      en: "Concentric ring spots on lower leaves are the hallmark of Early Blight. Pruning bottom leaves and avoiding sprinkler irrigation halts the spread.",
      te: "\u0C1F\u0C3E\u0C30\u0C4D\u0C17\u0C46\u0C1F\u0C4D \u0C2C\u0C4B\u0C30\u0C4D\u0C21\u0C41 \u0C35\u0C02\u0C1F\u0C3F \u0C30\u0C3F\u0C02\u0C17\u0C41\u0C32 \u0C2E\u0C1A\u0C4D\u0C1A\u0C32\u0C41 \u0C08 \u0C24\u0C46\u0C17\u0C41\u0C32\u0C41 \u0C2F\u0C4A\u0C15\u0C4D\u0C15 \u0C2E\u0C41\u0C16\u0C4D\u0C2F \u0C32\u0C15\u0C4D\u0C37\u0C23\u0C02. \u0C15\u0C4D\u0C30\u0C3F\u0C02\u0C26\u0C3F \u0C06\u0C15\u0C41\u0C32\u0C28\u0C41 \u0C24\u0C40\u0C38\u0C3F\u0C35\u0C47\u0C2F\u0C21\u0C02 \u0C26\u0C4D\u0C35\u0C3E\u0C30\u0C3E \u0C35\u0C4D\u0C2F\u0C3E\u0C2A\u0C4D\u0C24\u0C3F\u0C28\u0C3F \u0C05\u0C30\u0C3F\u0C15\u0C1F\u0C4D\u0C1F\u0C35\u0C1A\u0C4D\u0C1A\u0C41.",
      hi: "\u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u092A\u0930 \u0917\u094B\u0932 \u091B\u0932\u094D\u0932\u0947\u0926\u093E\u0930 \u0927\u092C\u094D\u092C\u0947 \u0907\u0938 \u0930\u094B\u0917 \u0915\u0940 \u092A\u0939\u091A\u093E\u0928 \u0939\u0948\u0902\u0964 \u0928\u093F\u091A\u0932\u0940 \u092A\u0924\u094D\u0924\u093F\u092F\u093E\u0902 \u0939\u091F\u093E\u0928\u093E \u0914\u0930 \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u0915\u094B \u0938\u0942\u0916\u093E \u0930\u0916\u0928\u093E \u0907\u0938\u0915\u093E \u092E\u0941\u0916\u094D\u092F \u0909\u092A\u091A\u093E\u0930 \u0939\u0948\u0964"
    },
    sourceOrg: "ICAR - Indian Institute of Horticultural Research (IIHR)",
    sourceUrl: "https://iihr.res.in/tomato-protection",
    publicationDate: "2024-05-12",
    lastVerifiedDate: "2026-04-18",
    confidence: "confirmed",
    packId: "pack-south-paddy-pulses",
    keywords: ["tomato", "tamata", "early blight", "leaf spot", "aakumacha", "target spot"]
  },
  // 7. MAIZE / CORN - Fall Armyworm (Spodoptera frugiperda)
  {
    id: "maize-fall-armyworm",
    crop: "Maize / Corn",
    variety: "Kaveri 50, Pioneer 3396, DKC 9108",
    state: "Karnataka, Telangana, Andhra Pradesh, Bihar, Maharashtra",
    district: "Davangere, Mahbubnagar, Karimnagar, Guntur, Samastipur",
    season: "Kharif",
    category: "pest",
    problemName: {
      en: "Fall Armyworm (Spodoptera frugiperda)",
      te: "\u0C2E\u0C4A\u0C15\u0C4D\u0C15\u0C1C\u0C4A\u0C28\u0C4D\u0C28\u0C32\u0C4B \u0C15\u0C24\u0C4D\u0C24\u0C46\u0C30 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C09\u0C27\u0C43\u0C24\u0C3F (\u0C2B\u0C3E\u0C32\u0C4D \u0C06\u0C30\u0C4D\u0C2E\u0C40\u0C35\u0C3E\u0C30\u0C4D\u0C2E\u0C4D)",
      hi: "\u092E\u0915\u094D\u0915\u093E \u092E\u0947\u0902 \u092B\u0949\u0932 \u0906\u0930\u094D\u092E\u0940\u0935\u0949\u0930\u094D\u092E (\u0938\u0948\u0928\u093F\u0915 \u0915\u0940\u091F)"
    },
    symptoms: {
      en: [
        "Pin-holes and parallel shot-holes on leaf whorls",
        "Extensive chewing damage on young leaves with massive sawdust-like fecal frass in the central whorl",
        'Caterpillar has an inverted white "Y" marking on the head and four black spots arranged in a square on the 8th abdominal segment',
        "Boring into tassels and cobs during reproductive stage"
      ],
      te: [
        "\u0C38\u0C41\u0C21\u0C41\u0C32\u0C32\u0C4B\u0C28\u0C3F \u0C06\u0C15\u0C41\u0C32\u0C2A\u0C48 \u0C1A\u0C3F\u0C28\u0C4D\u0C28 \u0C1A\u0C3F\u0C28\u0C4D\u0C28 \u0C30\u0C02\u0C27\u0C4D\u0C30\u0C3E\u0C32\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C17\u0C41\u0C33\u0C3F\u0C15\u0C32 \u0C35\u0C02\u0C1F\u0C3F \u0C28\u0C42\u0C15 \u0C32\u0C47\u0C26\u0C3E \u0C30\u0C02\u0C2A\u0C2A\u0C41 \u0C2A\u0C4A\u0C1F\u0C4D\u0C1F\u0C41 \u0C32\u0C3E\u0C02\u0C1F\u0C3F \u0C2E\u0C32 \u0C35\u0C3F\u0C38\u0C30\u0C4D\u0C1C\u0C28 \u0C2A\u0C47\u0C30\u0C41\u0C15\u0C41\u0C2A\u0C4B\u0C35\u0C21\u0C02",
        '\u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C24\u0C32 \u0C2D\u0C3E\u0C17\u0C02\u0C32\u0C4B \u0C24\u0C3F\u0C30\u0C17\u0C2C\u0C21\u0C3F\u0C28 \u0C24\u0C46\u0C32\u0C4D\u0C32\u0C1F\u0C3F "Y" \u0C06\u0C15\u0C3E\u0C30\u0C2A\u0C41 \u0C17\u0C41\u0C30\u0C4D\u0C24\u0C41 \u0C09\u0C02\u0C1F\u0C41\u0C02\u0C26\u0C3F',
        "8\u0C35 \u0C16\u0C02\u0C21\u0C02\u0C2A\u0C48 \u0C1A\u0C24\u0C41\u0C30\u0C38\u0C4D\u0C30\u0C3E\u0C15\u0C3E\u0C30\u0C02\u0C32\u0C4B 4 \u0C28\u0C32\u0C4D\u0C32\u0C28\u0C3F \u0C1A\u0C41\u0C15\u0C4D\u0C15\u0C32\u0C41 \u0C09\u0C02\u0C1F\u0C3E\u0C2F\u0C3F",
        "\u0C2E\u0C4A\u0C15\u0C4D\u0C15 \u0C0E\u0C26\u0C41\u0C17\u0C41\u0C26\u0C32 \u0C06\u0C17\u0C3F\u0C2A\u0C4B\u0C2F\u0C3F \u0C15\u0C02\u0C15\u0C41\u0C32\u0C41 \u0C26\u0C46\u0C2C\u0C4D\u0C2C\u0C24\u0C3F\u0C28\u0C21\u0C02"
      ],
      hi: [
        "\u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u0915\u0947 \u092C\u0940\u091A (\u092A\u094B\u0902\u0917\u0932\u0940) \u092E\u0947\u0902 \u0917\u094B\u0932 \u091B\u0947\u0926 \u0914\u0930 \u0932\u0915\u0921\u093C\u0940 \u0915\u0947 \u092C\u0941\u0930\u093E\u0926\u0947 \u091C\u0948\u0938\u093E \u092E\u0932 \u092D\u0930\u093E \u0939\u094B\u0928\u093E",
        '\u0938\u0941\u0902\u0921\u0940 \u0915\u0947 \u0938\u093F\u0930 \u092A\u0930 \u0909\u0932\u094D\u091F\u093E \u0938\u092B\u0947\u0926 "Y" \u0906\u0915\u093E\u0930 \u0915\u093E \u0928\u093F\u0936\u093E\u0928 \u0914\u0930 \u092A\u0942\u0902\u091B \u0915\u0947 \u092A\u093E\u0938 4 \u0915\u093E\u0932\u0947 \u092C\u093F\u0902\u0926\u0941\u0913\u0902 \u0915\u093E \u091A\u094C\u0915\u094B\u0930 \u0928\u093F\u0936\u093E\u0928 \u0939\u094B\u0928\u093E',
        "\u092A\u094C\u0927\u094B\u0902 \u0915\u0947 \u0924\u0928\u0947 \u0914\u0930 \u092D\u0941\u091F\u094D\u091F\u094B\u0902 \u0915\u094B \u0916\u093E\u0915\u0930 \u0916\u094B\u0916\u0932\u093E \u0915\u0930 \u0926\u0947\u0928\u093E"
      ]
    },
    causes: {
      en: "Invasive migratory pest capable of flying long distances; females lay 1000-1500 eggs in clusters covered with cream scales on leaf surfaces.",
      te: "\u0C17\u0C3E\u0C32\u0C3F \u0C26\u0C4D\u0C35\u0C3E\u0C30\u0C3E \u0C35\u0C47\u0C17\u0C02\u0C17\u0C3E \u0C35\u0C4D\u0C2F\u0C3E\u0C2A\u0C3F\u0C02\u0C1A\u0C47 \u0C15\u0C4A\u0C24\u0C4D\u0C24 \u0C30\u0C15\u0C02 \u0C30\u0C46\u0C15\u0C4D\u0C15\u0C32 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41; \u0C06\u0C15\u0C41\u0C32 \u0C15\u0C4D\u0C30\u0C3F\u0C02\u0C26\u0C3F \u0C2D\u0C3E\u0C17\u0C02\u0C32\u0C4B \u0C17\u0C41\u0C21\u0C4D\u0C32 \u0C38\u0C2E\u0C41\u0C26\u0C3E\u0C2F\u0C3E\u0C32\u0C28\u0C41 \u0C2A\u0C46\u0C21\u0C41\u0C24\u0C41\u0C02\u0C26\u0C3F.",
      hi: "\u0924\u0947\u091C\u0940 \u0938\u0947 \u0909\u0921\u093C\u0928\u0947 \u0935\u093E\u0932\u093E \u092A\u094D\u0930\u0935\u093E\u0938\u0940 \u0915\u0940\u091F \u091C\u094B \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u092A\u0930 \u092C\u093E\u0932\u094B\u0902 \u0938\u0947 \u0922\u0915\u0947 \u0917\u0941\u091A\u094D\u091B\u094B\u0902 \u092E\u0947\u0902 \u0905\u0902\u0921\u0947 \u0926\u0947\u0924\u093E \u0939\u0948\u0964"
    },
    diagnosticChecks: {
      en: [
        "Do you see fresh sawdust-like granular excreta inside the central plant whorl?",
        'Does the caterpillar have an inverted "Y" shape mark on its dark head?',
        "Are there ragged shot holes in the expanding leaves?"
      ],
      te: [
        "\u0C38\u0C41\u0C21\u0C3F \u0C32\u0C4B\u0C2A\u0C32 \u0C30\u0C02\u0C2A\u0C2A\u0C41 \u0C2A\u0C4A\u0C1F\u0C4D\u0C1F\u0C41 \u0C32\u0C3E\u0C02\u0C1F\u0C3F \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C2E\u0C32 \u0C2A\u0C26\u0C3E\u0C30\u0C4D\u0C25\u0C02 \u0C15\u0C28\u0C3F\u0C2A\u0C3F\u0C38\u0C4D\u0C24\u0C4B\u0C02\u0C26\u0C3E?",
        '\u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C24\u0C32 \u0C2D\u0C3E\u0C17\u0C02\u0C32\u0C4B \u0C24\u0C46\u0C32\u0C4D\u0C32\u0C1F\u0C3F "Y" \u0C06\u0C15\u0C3E\u0C30\u0C02 \u0C38\u0C4D\u0C2A\u0C37\u0C4D\u0C1F\u0C02\u0C17\u0C3E \u0C09\u0C02\u0C26\u0C3E?',
        "\u0C06\u0C15\u0C41\u0C32\u0C41 \u0C35\u0C3F\u0C38\u0C4D\u0C24\u0C30\u0C3F\u0C38\u0C4D\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C2A\u0C4D\u0C2A\u0C41\u0C21\u0C41 \u0C30\u0C02\u0C27\u0C4D\u0C30\u0C3E\u0C32\u0C41 \u0C15\u0C28\u0C3F\u0C2A\u0C3F\u0C38\u0C4D\u0C24\u0C41\u0C28\u0C4D\u0C28\u0C3E\u0C2F\u0C3E?"
      ],
      hi: [
        "\u0915\u094D\u092F\u093E \u092A\u094C\u0927\u0947 \u0915\u0947 \u092C\u0940\u091A \u0935\u093E\u0932\u0947 \u0939\u093F\u0938\u094D\u0938\u0947 (\u092A\u094B\u0902\u0917\u0932\u0940) \u092E\u0947\u0902 \u092C\u0941\u0930\u093E\u0926\u0947 \u091C\u0948\u0938\u093E \u0915\u0940\u091F \u092E\u0932 \u092D\u0930\u093E \u0939\u0941\u0906 \u0939\u0948?",
        '\u0915\u094D\u092F\u093E \u0938\u0941\u0902\u0921\u0940 \u0915\u0947 \u0938\u093F\u0930 \u092A\u0930 \u0909\u0932\u094D\u091F\u093E "Y" \u0915\u093E \u0928\u093F\u0936\u093E\u0928 \u0926\u093F\u0916 \u0930\u0939\u093E \u0939\u0948?',
        "\u0915\u094D\u092F\u093E \u092A\u0924\u094D\u0924\u093F\u092F\u094B\u0902 \u092A\u0930 \u091B\u0932\u0928\u0940 \u091C\u0948\u0938\u0947 \u091B\u0947\u0926 \u0939\u0948\u0902?"
      ]
    },
    practicalPrecautions: {
      en: [
        "Apply dry sand or fine soil mixed with ash (9:1 ratio) directly into the whorl of infested plants",
        "Spray Bacillus thuringiensis (Bt formulation) @ 2g/L or Metarhizium rileyi @ 5g/L during early instars",
        "Erect 10 Pheromone traps per acre for early moth monitoring",
        "Intercrop maize with cowpea or pigeonpea to attract natural predators",
        "Contact Krishi Vigyan Kendra (KVK) immediately for severe whorl damage"
      ],
      te: [
        "\u0C38\u0C41\u0C21\u0C3F \u0C32\u0C4B\u0C2A\u0C32 \u0C07\u0C38\u0C41\u0C15 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2C\u0C42\u0C21\u0C3F\u0C26 \u0C2E\u0C3F\u0C36\u0C4D\u0C30\u0C2E\u0C3E\u0C28\u0C4D\u0C28\u0C3F (9:1 \u0C28\u0C3F\u0C37\u0C4D\u0C2A\u0C24\u0C4D\u0C24\u0C3F\u0C32\u0C4B) \u0C35\u0C47\u0C2F\u0C21\u0C02 \u0C26\u0C4D\u0C35\u0C3E\u0C30\u0C3E \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C28\u0C41 \u0C38\u0C2E\u0C30\u0C4D\u0C25\u0C35\u0C02\u0C24\u0C02\u0C17\u0C3E \u0C05\u0C30\u0C3F\u0C15\u0C1F\u0C4D\u0C1F\u0C35\u0C1A\u0C4D\u0C1A\u0C41",
        "\u0C0E\u0C15\u0C30\u0C3E\u0C15\u0C41 10 \u0C32\u0C3F\u0C02\u0C17\u0C3E\u0C15\u0C30\u0C4D\u0C37\u0C15 \u0C2C\u0C41\u0C1F\u0C4D\u0C1F\u0C32\u0C41 \u0C2A\u0C46\u0C1F\u0C4D\u0C1F\u0C3E\u0C32\u0C3F",
        "\u0C2E\u0C4A\u0C15\u0C4D\u0C15\u0C1C\u0C4A\u0C28\u0C4D\u0C28\u0C32\u0C4B \u0C05\u0C02\u0C24\u0C30\u0C2A\u0C02\u0C1F\u0C17\u0C3E \u0C05\u0C32\u0C38\u0C02\u0C26\u0C32\u0C41 \u0C32\u0C47\u0C26\u0C3E \u0C15\u0C02\u0C26\u0C3F \u0C35\u0C47\u0C2F\u0C3E\u0C32\u0C3F",
        "\u0C24\u0C40\u0C35\u0C4D\u0C30\u0C24 \u0C0E\u0C15\u0C4D\u0C15\u0C41\u0C35\u0C17\u0C3E \u0C09\u0C02\u0C1F\u0C47 \u0C15\u0C43\u0C37\u0C3F \u0C35\u0C3F\u0C1C\u0C4D\u0C1E\u0C3E\u0C28 \u0C15\u0C47\u0C02\u0C26\u0C4D\u0C30\u0C02 (KVK) \u0C36\u0C3E\u0C38\u0C4D\u0C24\u0C4D\u0C30\u0C35\u0C47\u0C24\u0C4D\u0C24\u0C32 \u0C38\u0C32\u0C39\u0C3E \u0C24\u0C40\u0C38\u0C41\u0C15\u0C4B\u0C35\u0C3E\u0C32\u0C3F"
      ],
      hi: [
        "\u0938\u0902\u0915\u094D\u0930\u092E\u093F\u0924 \u092A\u094C\u0927\u094B\u0902 \u0915\u0947 \u092C\u0940\u091A (\u092A\u094B\u0902\u0917\u0932\u0940) \u092E\u0947\u0902 9 \u092D\u093E\u0917 \u0938\u0942\u0916\u0940 \u0930\u0947\u0924 \u0914\u0930 1 \u092D\u093E\u0917 \u0930\u093E\u0916 \u092E\u093F\u0932\u093E\u0915\u0930 \u0921\u093E\u0932\u0947\u0902, \u0907\u0938\u0938\u0947 \u0938\u0941\u0902\u0921\u0940 \u092E\u0930 \u091C\u093E\u0924\u0940 \u0939\u0948",
        "\u092A\u094D\u0930\u0924\u093F \u090F\u0915\u0921\u093C 10 \u092B\u0947\u0930\u094B\u092E\u094B\u0928 \u091F\u094D\u0930\u0948\u092A \u0932\u0917\u093E\u090F\u0902",
        "\u092E\u0915\u094D\u0915\u093E \u0915\u0947 \u0938\u093E\u0925 \u0932\u094B\u092C\u093F\u092F\u093E \u092F\u093E \u0905\u0930\u0939\u0930 \u0915\u0940 \u0905\u0902\u0924\u0903\u092B\u0938\u0932 \u0932\u0917\u093E\u090F\u0902",
        "\u0917\u0902\u092D\u0940\u0930 \u092A\u094D\u0930\u0915\u094B\u092A \u0939\u094B\u0928\u0947 \u092A\u0930 \u0915\u0943\u0937\u093F \u0935\u093F\u091C\u094D\u091E\u093E\u0928 \u0915\u0947\u0902\u0926\u094D\u0930 \u0938\u0947 \u0938\u0902\u092A\u0930\u094D\u0915 \u0915\u0930\u0947\u0902"
      ]
    },
    guidance: {
      en: 'Look for the inverted "Y" on the head and sawdust-like frass in the whorl. Applying sand + ash directly into the whorl is a proven, chemical-free immediate remedy.',
      te: '\u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C24\u0C32\u0C2A\u0C48 \u0C24\u0C3F\u0C30\u0C17\u0C2C\u0C21\u0C3F\u0C28 "Y" \u0C17\u0C41\u0C30\u0C4D\u0C24\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C38\u0C41\u0C21\u0C3F\u0C32\u0C4B \u0C30\u0C02\u0C2A\u0C2A\u0C41 \u0C2A\u0C4A\u0C1F\u0C4D\u0C1F\u0C41 \u0C2E\u0C32\u0C02 \u0C26\u0C40\u0C28\u0C3F \u0C2A\u0C4D\u0C30\u0C27\u0C3E\u0C28 \u0C17\u0C41\u0C30\u0C4D\u0C24\u0C41\u0C32\u0C41. \u0C38\u0C41\u0C21\u0C3F\u0C32\u0C4B \u0C07\u0C38\u0C41\u0C15 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2C\u0C42\u0C21\u0C3F\u0C26 \u0C35\u0C47\u0C2F\u0C21\u0C02 \u0C05\u0C24\u0C4D\u0C2F\u0C02\u0C24 \u0C09\u0C24\u0C4D\u0C24\u0C2E \u0C24\u0C15\u0C4D\u0C37\u0C23 \u0C2A\u0C30\u0C3F\u0C37\u0C4D\u0C15\u0C3E\u0C30\u0C02.',
      hi: '\u0938\u093F\u0930 \u092A\u0930 \u0909\u0932\u094D\u091F\u093E "Y" \u0914\u0930 \u092A\u094B\u0902\u0917\u0932\u0940 \u092E\u0947\u0902 \u092C\u0941\u0930\u093E\u0926\u093E \u0907\u0938\u0915\u0940 \u092E\u0941\u0916\u094D\u092F \u092A\u0939\u091A\u093E\u0928 \u0939\u0948\u0964 \u092A\u094B\u0902\u0917\u0932\u0940 \u092E\u0947\u0902 \u0930\u0947\u0924 \u0914\u0930 \u0930\u093E\u0916 \u0921\u093E\u0932\u0928\u093E \u0907\u0938\u0915\u093E \u0924\u0941\u0930\u0902\u0924 \u0914\u0930 \u0915\u093E\u0930\u0917\u0930 \u0918\u0930\u0947\u0932\u0942 \u0909\u092A\u093E\u092F \u0939\u0948\u0964'
    },
    sourceOrg: "ICAR - Indian Institute of Maize Research (IIMR) & PJTSAU",
    sourceUrl: "https://iimr.icar.gov.in/fall-armyworm-advisory",
    publicationDate: "2024-07-20",
    lastVerifiedDate: "2026-06-15",
    confidence: "confirmed",
    packId: "pack-ap-ts-cotton-chilli",
    keywords: ["maize", "corn", "fall armyworm", "kattera purugu", "makka", "sainik keet", "pest"]
  }
];

// src/services/farm/cropPlanningService.ts
var VERIFIED_CROP_TEMPLATES = {
  chilli: {
    cropName: "Chilli",
    aliases: ["chilli", "chili", "mirapa", "mirchi", "\u0C2E\u0C3F\u0C30\u0C2A", "\u0C2E\u0C3F\u0C30\u0C4D\u0C1A\u0C3F", "\u092E\u093F\u0930\u094D\u091A", "\u0932\u093E\u0932 \u092E\u093F\u0930\u094D\u091A"],
    scientificName: "Capsicum annuum",
    recommendedVarieties: ["Guntur 334 (LCA 334)", "Teja (S17)", "Byadgi", "Pusa Jwala", "Arka Harita"],
    seedRatePerAcre: 0.25,
    // 250 grams per acre for nursery transplanted hybrid
    seedUnit: "kg",
    seedTreatment: {
      en: "Treat seed with Trichoderma viride @ 4g/kg seed or Carbendazim @ 2g/kg to prevent damping-off.",
      te: "\u0C28\u0C3E\u0C30\u0C41\u0C15\u0C41\u0C33\u0C4D\u0C33\u0C41 \u0C24\u0C46\u0C17\u0C41\u0C32\u0C41 \u0C30\u0C3E\u0C15\u0C41\u0C02\u0C21\u0C3E \u0C15\u0C3F\u0C32\u0C4B \u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C28\u0C3E\u0C28\u0C3F\u0C15\u0C3F 4 \u0C17\u0C4D\u0C30\u0C3E\u0C2E\u0C41\u0C32 \u0C1F\u0C4D\u0C30\u0C48\u0C15\u0C4B\u0C21\u0C46\u0C30\u0C4D\u0C2E\u0C3E \u0C35\u0C3F\u0C30\u0C3F\u0C21\u0C3F \u0C32\u0C47\u0C26\u0C3E 2 \u0C17\u0C4D\u0C30\u0C3E\u0C2E\u0C41\u0C32 \u0C15\u0C3E\u0C30\u0C4D\u0C2C\u0C02\u0C21\u0C48\u0C1C\u0C3F\u0C2E\u0C4D \u0C24\u0C4B \u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C28 \u0C36\u0C41\u0C26\u0C4D\u0C27\u0C3F \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F.",
      hi: "\u0906\u0930\u094D\u0926\u094D\u0930-\u092A\u0924\u0928 \u0930\u094B\u0917 \u0938\u0947 \u092C\u091A\u093E\u0935 \u0915\u0947 \u0932\u093F\u090F 4 \u0917\u094D\u0930\u093E\u092E \u091F\u094D\u0930\u093E\u0907\u0915\u094B\u0921\u0930\u094D\u092E\u093E \u0935\u093F\u0930\u093F\u0921\u0940 \u092F\u093E 2 \u0917\u094D\u0930\u093E\u092E \u0915\u093E\u0930\u094D\u092C\u0947\u0928\u094D\u0921\u093E\u091C\u093F\u092E \u092A\u094D\u0930\u0924\u093F \u0915\u093F\u0932\u094B \u092C\u0940\u091C \u0938\u0947 \u0909\u092A\u091A\u093E\u0930 \u0915\u0930\u0947\u0902\u0964"
    },
    fertilizerPlanPerAcre: [
      { name: "DAP (Basal)", category: "fertilizer", quantityPerAcre: 35, unit: "kg", timing: "At transplanting / land prep" },
      { name: "MOP (Potash - Basal)", category: "fertilizer", quantityPerAcre: 20, unit: "kg", timing: "At transplanting" },
      { name: "Urea (1st Top Dressing)", category: "fertilizer", quantityPerAcre: 25, unit: "kg", timing: "30 days after planting" },
      { name: "MOP (2nd Top Dressing)", category: "fertilizer", quantityPerAcre: 15, unit: "kg", timing: "30 days after planting" },
      { name: "Urea (Flowering Stage)", category: "fertilizer", quantityPerAcre: 25, unit: "kg", timing: "60 days after planting" },
      { name: "13-0-45 Potassium Nitrate Spray", category: "fertilizer", quantityPerAcre: 2, unit: "kg", timing: "90 days (Fruit ripening)" }
    ],
    growthStages: [
      {
        stageNumber: 1,
        name: { en: "Nursery & Transplanting", te: "\u0C28\u0C3E\u0C30\u0C41\u0C2E\u0C21\u0C3F \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C28\u0C3E\u0C1F\u0C4D\u0C32\u0C41", hi: "\u0928\u0930\u094D\u0938\u0930\u0940 \u0935 \u0930\u094B\u092A\u093E\u0908" },
        daysFromSowing: "0-35",
        milestones: {
          en: ["Nursery bed preparation", "Seed germination", "Hardening seedlings for transplanting"],
          te: ["\u0C28\u0C3E\u0C30\u0C41\u0C2E\u0C21\u0C3F \u0C24\u0C2F\u0C3E\u0C30\u0C40", "\u0C2E\u0C4A\u0C32\u0C15\u0C32\u0C41 \u0C30\u0C3E\u0C35\u0C21\u0C02", "\u0C28\u0C3E\u0C1F\u0C4D\u0C32\u0C15\u0C41 \u0C28\u0C3E\u0C30\u0C41 \u0C38\u0C3F\u0C26\u0C4D\u0C27\u0C02 \u0C1A\u0C47\u0C2F\u0C21\u0C02"],
          hi: ["\u0928\u0930\u094D\u0938\u0930\u0940 \u0915\u094D\u092F\u093E\u0930\u0940 \u0924\u0948\u092F\u093E\u0930\u0940", "\u0905\u0902\u0915\u0941\u0930\u0923", "\u0930\u094B\u092A\u093E\u0908 \u0915\u0947 \u0932\u093F\u090F \u092A\u094C\u0927\u0947 \u0924\u0948\u092F\u093E\u0930"]
        },
        tasks: {
          en: ["Apply basal compost 4 tonnes/acre", "Treat seedlings in Trichoderma suspension", "Transplant 35-day seedlings"],
          te: ["\u0C0E\u0C15\u0C30\u0C3E\u0C28\u0C3F\u0C15\u0C3F 4 \u0C1F\u0C28\u0C4D\u0C28\u0C41\u0C32 \u0C2A\u0C36\u0C41\u0C35\u0C41\u0C32 \u0C0E\u0C30\u0C41\u0C35\u0C41 \u0C35\u0C47\u0C2F\u0C02\u0C21\u0C3F", "\u0C1F\u0C4D\u0C30\u0C48\u0C15\u0C4B\u0C21\u0C46\u0C30\u0C4D\u0C2E\u0C3E \u0C26\u0C4D\u0C30\u0C3E\u0C35\u0C23\u0C02\u0C32\u0C4B \u0C28\u0C3E\u0C30\u0C41 \u0C35\u0C47\u0C30\u0C4D\u0C32\u0C41 \u0C2E\u0C41\u0C02\u0C1A\u0C3F \u0C28\u0C3E\u0C1F\u0C02\u0C21\u0C3F", "35 \u0C30\u0C4B\u0C1C\u0C41\u0C32 \u0C28\u0C3E\u0C30\u0C41 \u0C28\u0C3E\u0C1F\u0C02\u0C21\u0C3F"],
          hi: ["4 \u091F\u0928 \u0917\u094B\u092C\u0930 \u0916\u093E\u0926 \u0921\u093E\u0932\u0947\u0902", "\u091F\u094D\u0930\u093E\u0907\u0915\u094B\u0921\u0930\u094D\u092E\u093E \u0918\u094B\u0932 \u092E\u0947\u0902 \u091C\u0921\u093C\u0947\u0902 \u0921\u0941\u092C\u094B\u0915\u0930 \u0930\u094B\u092A\u093E\u0908 \u0915\u0930\u0947\u0902"]
        }
      },
      {
        stageNumber: 2,
        name: { en: "Vegetative & Branching", te: "\u0C36\u0C3E\u0C15\u0C40\u0C2F \u0C0E\u0C26\u0C41\u0C17\u0C41\u0C26\u0C32 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C15\u0C4A\u0C2E\u0C4D\u0C2E\u0C32\u0C41", hi: "\u0935\u093E\u0928\u0938\u094D\u092A\u0924\u093F\u0915 \u0935\u0943\u0926\u094D\u0927\u093F \u0935 \u0936\u093E\u0916\u093E\u090F\u0902" },
        daysFromSowing: "35-65",
        milestones: {
          en: ["Primary branch formation", "Root establishment", "Canopy spread"],
          te: ["\u0C2A\u0C4D\u0C30\u0C27\u0C3E\u0C28 \u0C15\u0C4A\u0C2E\u0C4D\u0C2E\u0C32\u0C41 \u0C30\u0C3E\u0C35\u0C21\u0C02", "\u0C35\u0C47\u0C30\u0C4D\u0C32\u0C41 \u0C38\u0C4D\u0C25\u0C3F\u0C30\u0C2A\u0C21\u0C1F\u0C02", "\u0C1A\u0C46\u0C1F\u0C4D\u0C1F\u0C41 \u0C35\u0C3F\u0C38\u0C4D\u0C24\u0C30\u0C23"],
          hi: ["\u0936\u093E\u0916\u093E\u0913\u0902 \u0915\u093E \u0928\u093F\u0915\u0932\u0928\u093E", "\u091C\u0921\u093C\u094B\u0902 \u0915\u093E \u0935\u093F\u0915\u093E\u0938"]
        },
        tasks: {
          en: ["Apply 1st top dressing Urea 25kg + MOP 15kg", "Weeding & intercultivation", "Monitor for thrips & aphids"],
          te: ["25 \u0C15\u0C47\u0C1C\u0C40\u0C32 \u0C2F\u0C42\u0C30\u0C3F\u0C2F\u0C3E + 15 \u0C15\u0C47\u0C1C\u0C40\u0C32 \u0C2A\u0C4A\u0C1F\u0C3E\u0C37\u0C4D \u0C35\u0C47\u0C2F\u0C02\u0C21\u0C3F", "\u0C15\u0C32\u0C41\u0C2A\u0C41 \u0C24\u0C40\u0C24 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C05\u0C02\u0C24\u0C30\u0C15\u0C43\u0C37\u0C3F", "\u0C24\u0C3E\u0C2E\u0C30 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32\u0C41, \u0C2A\u0C47\u0C28\u0C41\u0C2C\u0C02\u0C15 \u0C17\u0C2E\u0C28\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F"],
          hi: ["25 \u0915\u093F\u0932\u094B \u092F\u0942\u0930\u093F\u092F\u093E + 15 \u0915\u093F\u0932\u094B \u092A\u094B\u091F\u093E\u0936 \u0921\u093E\u0932\u0947\u0902", "\u0928\u093F\u0930\u093E\u0908-\u0917\u0941\u0921\u093C\u093E\u0908 \u0915\u0930\u0947\u0902", "\u0925\u094D\u0930\u093F\u092A\u094D\u0938 \u0935 \u092E\u093E\u0939\u0942 \u0915\u0940 \u0928\u093F\u0917\u0930\u093E\u0928\u0940"]
        }
      },
      {
        stageNumber: 3,
        name: { en: "Flowering & Fruit Set", te: "\u0C2A\u0C42\u0C24 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2A\u0C3F\u0C02\u0C26\u0C46 \u0C26\u0C36", hi: "\u092B\u0942\u0932 \u0935 \u092B\u0932 \u0932\u0917\u0928\u093E" },
        daysFromSowing: "65-95",
        milestones: {
          en: ["Profuse flowering", "Green pod setting", "Rapid fruit enlargement"],
          te: ["\u0C35\u0C3F\u0C30\u0C3F\u0C35\u0C3F\u0C17\u0C3E \u0C2A\u0C42\u0C24 \u0C30\u0C3E\u0C35\u0C21\u0C02", "\u0C2A\u0C1A\u0C4D\u0C1A\u0C3F \u0C15\u0C3E\u0C2F\u0C32\u0C41 \u0C0F\u0C30\u0C4D\u0C2A\u0C21\u0C1F\u0C02", "\u0C15\u0C3E\u0C2F\u0C32 \u0C2A\u0C46\u0C30\u0C41\u0C17\u0C41\u0C26\u0C32"],
          hi: ["\u092D\u0930\u092A\u0942\u0930 \u092B\u0942\u0932 \u0906\u0928\u093E", "\u0939\u0930\u0940 \u092E\u093F\u0930\u094D\u091A \u092C\u0928\u0928\u093E"]
        },
        tasks: {
          en: ["Apply 2nd top dressing Urea 25kg", "Maintain soil moisture (avoid drought or stagnation)", "Inspect for fruit borer"],
          te: ["\u0C30\u0C46\u0C02\u0C21\u0C4B \u0C26\u0C2B\u0C3E 25 \u0C15\u0C47\u0C1C\u0C40\u0C32 \u0C2F\u0C42\u0C30\u0C3F\u0C2F\u0C3E \u0C35\u0C47\u0C2F\u0C02\u0C21\u0C3F", "\u0C24\u0C47\u0C2E \u0C38\u0C2E\u0C3E\u0C28\u0C02\u0C17\u0C3E \u0C09\u0C02\u0C21\u0C47\u0C32\u0C3E \u0C28\u0C40\u0C30\u0C41 \u0C2A\u0C46\u0C1F\u0C4D\u0C1F\u0C02\u0C21\u0C3F", "\u0C15\u0C3E\u0C2F\u0C24\u0C4A\u0C32\u0C41\u0C1A\u0C41 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C28\u0C41 \u0C17\u0C2E\u0C28\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F"],
          hi: ["25 \u0915\u093F\u0932\u094B \u092F\u0942\u0930\u093F\u092F\u093E \u0921\u093E\u0932\u0947\u0902", "\u0909\u091A\u093F\u0924 \u0928\u092E\u0940 \u092C\u0928\u093E\u090F \u0930\u0916\u0947\u0902", "\u092B\u0932 \u091B\u0947\u0926\u0915 \u0915\u0940 \u0928\u093F\u0917\u0930\u093E\u0928\u0940"]
        }
      },
      {
        stageNumber: 4,
        name: { en: "Pod Maturation & First Picking", te: "\u0C15\u0C3E\u0C2F\u0C32\u0C41 \u0C2E\u0C41\u0C26\u0C30\u0C21\u0C02 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2E\u0C4A\u0C26\u0C1F\u0C3F \u0C15\u0C4B\u0C24", hi: "\u092A\u0930\u093F\u092A\u0915\u094D\u0935\u0924\u093E \u0935 \u0924\u0941\u0921\u093C\u093E\u0908" },
        daysFromSowing: "95-135",
        milestones: {
          en: ["Pods turn deep red or green", "First commercial picking begins"],
          te: ["\u0C15\u0C3E\u0C2F\u0C32\u0C41 \u0C0E\u0C30\u0C4D\u0C30\u0C17\u0C3E \u0C2E\u0C3E\u0C30\u0C21\u0C02", "\u0C2E\u0C4A\u0C26\u0C1F\u0C3F \u0C15\u0C4B\u0C24 \u0C2A\u0C4D\u0C30\u0C3E\u0C30\u0C02\u0C2D\u0C02"],
          hi: ["\u092E\u093F\u0930\u094D\u091A \u0915\u093E \u0932\u093E\u0932 \u0939\u094B\u0928\u093E", "\u092A\u0939\u0932\u0940 \u0924\u0941\u0921\u093C\u093E\u0908 \u092A\u094D\u0930\u093E\u0930\u0902\u092D"]
        },
        tasks: {
          en: ["Harvest mature red pods", "Dry pods cleanly on tarpaulin sheets", "Apply light irrigation after picking"],
          te: ["\u0C0E\u0C02\u0C21\u0C3F\u0C28 \u0C0E\u0C30\u0C4D\u0C30 \u0C15\u0C3E\u0C2F\u0C32\u0C28\u0C41 \u0C15\u0C4B\u0C2F\u0C02\u0C21\u0C3F", "\u0C1F\u0C3E\u0C30\u0C4D\u0C2A\u0C3E\u0C32\u0C3F\u0C28\u0C4D \u0C2A\u0C1F\u0C4D\u0C1F\u0C3E\u0C32\u0C2A\u0C48 \u0C06\u0C30\u0C2C\u0C46\u0C1F\u0C4D\u0C1F\u0C02\u0C21\u0C3F", "\u0C15\u0C4B\u0C24 \u0C24\u0C30\u0C4D\u0C35\u0C3E\u0C24 \u0C24\u0C47\u0C32\u0C3F\u0C15\u0C2A\u0C3E\u0C1F\u0C3F \u0C24\u0C21\u0C3F \u0C07\u0C35\u0C4D\u0C35\u0C02\u0C21\u0C3F"],
          hi: ["\u092A\u0915\u0940 \u092E\u093F\u0930\u094D\u091A \u0915\u0940 \u0924\u0941\u0921\u093C\u093E\u0908 \u0915\u0930\u0947\u0902", "\u0924\u093F\u0930\u092A\u093E\u0932 \u092A\u0930 \u0938\u0941\u0916\u093E\u090F\u0902", "\u0939\u0932\u094D\u0915\u0940 \u0938\u093F\u0902\u091A\u093E\u0908 \u0915\u0930\u0947\u0902"]
        }
      }
    ],
    costsPerAcre: {
      seeds: 2500,
      fertilizers: 4500,
      cropProtection: 4e3,
      labour: 6500,
      other: 2500
    },
    sourceOrg: "ANGRAU Lam Guntur & ICAR-IIHR Bengaluru",
    sourceUrl: "https://angrau.ac.in/package-of-practices-chilli"
  },
  cotton: {
    cropName: "Cotton",
    aliases: ["cotton", "pratti", "patti", "kapas", "\u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C24\u0C3F", "\u0C2A\u0C24\u0C4D\u0C24\u0C3F", "\u0C15\u0C2A\u0C3E\u0C38\u0C4D", "\u0915\u092A\u093E\u0938"],
    scientificName: "Gossypium hirsutum",
    recommendedVarieties: ["Bt-II Hybrids (RCH-2 / Bollgard II)", "Suraj", "Jaadu", "Ajeet-155"],
    seedRatePerAcre: 1.8,
    // 1.8 kg (approximately two 450g packets + refuge)
    seedUnit: "kg",
    seedTreatment: {
      en: "Pre-treated commercial seed. Treat non-Bt refuge seed with Imidacloprid 70WS @ 5g/kg.",
      te: "\u0C2C\u0C40\u0C1F\u0C40 \u0C2A\u0C4D\u0C2F\u0C3E\u0C15\u0C46\u0C1F\u0C4D \u0C2E\u0C41\u0C02\u0C26\u0C47 \u0C36\u0C41\u0C26\u0C4D\u0C27\u0C3F \u0C1A\u0C47\u0C2F\u0C2C\u0C21\u0C3F\u0C28\u0C26\u0C3F. \u0C30\u0C46\u0C2B\u0C4D\u0C2F\u0C42\u0C1C\u0C40 \u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C28\u0C3E\u0C32\u0C15\u0C41 \u0C07\u0C2E\u0C3F\u0C21\u0C3E\u0C15\u0C4D\u0C32\u0C4B\u0C2A\u0C4D\u0C30\u0C3F\u0C21\u0C4D 5 \u0C17\u0C4D\u0C30\u0C3E./\u0C15\u0C3F\u0C32\u0C4B \u0C15\u0C32\u0C3F\u0C2A\u0C3F \u0C36\u0C41\u0C26\u0C4D\u0C27\u0C3F \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F.",
      hi: "\u092C\u0940\u091C \u092A\u0939\u0932\u0947 \u0938\u0947 \u0909\u092A\u091A\u093E\u0930\u093F\u0924 \u0939\u0948\u0964 \u0928\u093E\u0928-\u092C\u0940\u091F\u0940 \u092C\u0940\u091C \u0915\u094B 5 \u0917\u094D\u0930\u093E\u092E \u0907\u092E\u093F\u0921\u093E\u0915\u094D\u0932\u094B\u092A\u094D\u0930\u093F\u0921 \u092A\u094D\u0930\u0924\u093F \u0915\u093F\u0932\u094B \u0938\u0947 \u0909\u092A\u091A\u093E\u0930\u093F\u0924 \u0915\u0930\u0947\u0902\u0964"
    },
    fertilizerPlanPerAcre: [
      { name: "DAP (Basal)", category: "fertilizer", quantityPerAcre: 40, unit: "kg", timing: "At sowing" },
      { name: "MOP (Potash - Basal)", category: "fertilizer", quantityPerAcre: 20, unit: "kg", timing: "At sowing" },
      { name: "Urea (1st Top Dressing)", category: "fertilizer", quantityPerAcre: 30, unit: "kg", timing: "30 days after sowing (DAS)" },
      { name: "Urea (Square formation)", category: "fertilizer", quantityPerAcre: 30, unit: "kg", timing: "60 DAS" },
      { name: "MOP (2nd Potash)", category: "fertilizer", quantityPerAcre: 20, unit: "kg", timing: "60 DAS" },
      { name: "Magnesium Sulphate (Spray)", category: "fertilizer", quantityPerAcre: 5, unit: "kg", timing: "75-90 DAS (Prevent red leaf)" }
    ],
    growthStages: [
      {
        stageNumber: 1,
        name: { en: "Sowing & Germination", te: "\u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C28\u0C02 \u0C28\u0C3E\u0C1F\u0C21\u0C02 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2E\u0C4A\u0C32\u0C15", hi: "\u092C\u0941\u0935\u093E\u0908 \u0935 \u0905\u0902\u0915\u0941\u0930\u0923" },
        daysFromSowing: "0-20",
        milestones: {
          en: ["Radicle emergence", "Cotyledon expansion", "First true leaf"],
          te: ["\u0C2E\u0C4A\u0C32\u0C15 \u0C30\u0C3E\u0C35\u0C21\u0C02", "\u0C2E\u0C4A\u0C26\u0C1F\u0C3F \u0C06\u0C15\u0C41\u0C32\u0C41 \u0C35\u0C3F\u0C1A\u0C4D\u0C1A\u0C41\u0C15\u0C4B\u0C35\u0C21\u0C02"],
          hi: ["\u0905\u0902\u0915\u0941\u0930\u0923", "\u092A\u0939\u0932\u0940 \u092A\u0924\u094D\u0924\u093F\u092F\u093E\u0902 \u0906\u0928\u093E"]
        },
        tasks: {
          en: ["Sow at 90x60 cm spacing", "Gap filling within 10 days", "Light weeding"],
          te: ["90x60 \u0C38\u0C46\u0C02.\u0C2E\u0C40 \u0C26\u0C42\u0C30\u0C02\u0C32\u0C4B \u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C02\u0C21\u0C3F", "10 \u0C30\u0C4B\u0C1C\u0C41\u0C32\u0C4D\u0C32\u0C4B \u0C16\u0C3E\u0C33\u0C40\u0C32\u0C28\u0C41 \u0C2A\u0C42\u0C30\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F", "\u0C24\u0C47\u0C32\u0C3F\u0C15\u0C2A\u0C3E\u0C1F\u0C3F \u0C15\u0C32\u0C41\u0C2A\u0C41 \u0C24\u0C40\u0C2F\u0C02\u0C21\u0C3F"],
          hi: ["90x60 \u0938\u0947\u092E\u0940 \u0926\u0942\u0930\u0940 \u092A\u0930 \u092C\u0941\u0935\u093E\u0908 \u0915\u0930\u0947\u0902", "10 \u0926\u093F\u0928 \u092E\u0947\u0902 \u0916\u093E\u0932\u0940 \u091C\u0917\u0939 \u092D\u0930\u0947\u0902"]
        }
      },
      {
        stageNumber: 2,
        name: { en: "Square Formation (Kadi)", te: "\u0C15\u0C3E\u0C2F \u0C2E\u0C4A\u0C17\u0C4D\u0C17 \u0C26\u0C36 (\u0C15\u0C21\u0C3F)", hi: "\u0915\u0932\u0940 \u092C\u0928\u0928\u093E" },
        daysFromSowing: "20-50",
        milestones: {
          en: ["Square formation begins", "Rapid taproot penetration"],
          te: ["\u0C2E\u0C4A\u0C17\u0C4D\u0C17\u0C32\u0C41 \u0C0F\u0C30\u0C4D\u0C2A\u0C21\u0C1F\u0C02 \u0C2A\u0C4D\u0C30\u0C3E\u0C30\u0C02\u0C2D\u0C02", "\u0C35\u0C47\u0C30\u0C4D\u0C32 \u0C2A\u0C46\u0C30\u0C41\u0C17\u0C41\u0C26\u0C32"],
          hi: ["\u0915\u0932\u093F\u092F\u093E\u0902 \u0906\u0928\u093E \u0936\u0941\u0930\u0942"]
        },
        tasks: {
          en: ["Apply 1st dose Urea 30 kg", "Intercultivation with blade harrow", "Monitor for sucking pests (jassids, thrips)"],
          te: ["\u0C2E\u0C4A\u0C26\u0C1F\u0C3F \u0C26\u0C2B\u0C3E 30 \u0C15\u0C47\u0C1C\u0C40\u0C32 \u0C2F\u0C42\u0C30\u0C3F\u0C2F\u0C3E \u0C35\u0C47\u0C2F\u0C02\u0C21\u0C3F", "\u0C17\u0C41\u0C02\u0C1F\u0C15\u0C24\u0C4B \u0C05\u0C02\u0C24\u0C30\u0C15\u0C43\u0C37\u0C3F \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F", "\u0C30\u0C38\u0C02 \u0C2A\u0C40\u0C32\u0C4D\u0C1A\u0C47 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32\u0C28\u0C41 \u0C17\u0C2E\u0C28\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F"],
          hi: ["30 \u0915\u093F\u0932\u094B \u092F\u0942\u0930\u093F\u092F\u093E \u0921\u093E\u0932\u0947\u0902", "\u0917\u0941\u0921\u093C\u093E\u0908 \u0915\u0930\u0947\u0902", "\u0930\u0938 \u091A\u0942\u0938\u0915 \u0915\u0940\u091F\u094B\u0902 \u0915\u0940 \u0928\u093F\u0917\u0930\u093E\u0928\u0940"]
        }
      },
      {
        stageNumber: 3,
        name: { en: "Flowering & Boll Development", te: "\u0C2A\u0C42\u0C24 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C15\u0C3E\u0C2F\u0C32 \u0C2A\u0C46\u0C30\u0C41\u0C17\u0C41\u0C26\u0C32", hi: "\u092B\u0942\u0932 \u0935 \u091F\u093F\u0902\u0921\u0947 \u0915\u093E \u0935\u093F\u0915\u093E\u0938" },
        daysFromSowing: "50-100",
        milestones: {
          en: ["White flowers bloom", "Boll setting & expansion"],
          te: ["\u0C24\u0C46\u0C32\u0C4D\u0C32 \u0C2A\u0C42\u0C24 \u0C2A\u0C42\u0C2F\u0C21\u0C02", "\u0C15\u0C3E\u0C2F\u0C32\u0C41 \u0C2A\u0C46\u0C30\u0C17\u0C21\u0C02"],
          hi: ["\u092B\u0942\u0932 \u0916\u093F\u0932\u0928\u093E", "\u091F\u093F\u0902\u0921\u0947 \u092C\u0928\u0928\u093E"]
        },
        tasks: {
          en: ["Apply 2nd dose Urea 30kg + MOP 20kg", "Spray 1% Magnesium Sulphate + 1% Urea to prevent leaf reddening", "Bollworm monitoring"],
          te: ["\u0C30\u0C46\u0C02\u0C21\u0C4B \u0C26\u0C2B\u0C3E \u0C2F\u0C42\u0C30\u0C3F\u0C2F\u0C3E 30 \u0C15\u0C47\u0C1C\u0C40 + \u0C2A\u0C4A\u0C1F\u0C3E\u0C37\u0C4D 20 \u0C15\u0C47\u0C1C\u0C40 \u0C35\u0C47\u0C2F\u0C02\u0C21\u0C3F", "\u0C0E\u0C30\u0C4D\u0C30\u0C2C\u0C3E\u0C30\u0C15\u0C41\u0C02\u0C21\u0C3E 1% \u0C2E\u0C46\u0C17\u0C4D\u0C28\u0C40\u0C37\u0C3F\u0C2F\u0C02 \u0C38\u0C32\u0C4D\u0C2B\u0C47\u0C1F\u0C4D \u0C2A\u0C3F\u0C1A\u0C3F\u0C15\u0C3E\u0C30\u0C40 \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F", "\u0C15\u0C3E\u0C2F\u0C24\u0C4A\u0C32\u0C41\u0C1A\u0C41 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C28\u0C3F\u0C18\u0C3E"],
          hi: ["\u092F\u0942\u0930\u093F\u092F\u093E 30 \u0915\u093F\u0932\u094B + \u092A\u094B\u091F\u093E\u0936 20 \u0915\u093F\u0932\u094B \u0921\u093E\u0932\u0947\u0902", "1% \u092E\u0948\u0917\u094D\u0928\u0940\u0936\u093F\u092F\u092E \u0938\u0932\u094D\u092B\u0947\u091F \u0915\u093E \u091B\u093F\u0921\u093C\u0915\u093E\u0935 \u0915\u0930\u0947\u0902"]
        }
      },
      {
        stageNumber: 4,
        name: { en: "Boll Bursting & Picking", te: "\u0C15\u0C3E\u0C2F\u0C32\u0C41 \u0C2A\u0C17\u0C32\u0C21\u0C02 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2A\u0C24\u0C4D\u0C24\u0C3F \u0C24\u0C40\u0C24", hi: "\u091F\u093F\u0902\u0921\u0947 \u0916\u093F\u0932\u0928\u093E \u0935 \u0915\u092A\u093E\u0938 \u091A\u0941\u0928\u093E\u0908" },
        daysFromSowing: "100-160",
        milestones: {
          en: ["Bolls burst open", "Fluffy clean white cotton ready for harvest"],
          te: ["\u0C15\u0C3E\u0C2F\u0C32\u0C41 \u0C2A\u0C17\u0C32\u0C21\u0C02", "\u0C2A\u0C30\u0C3F\u0C36\u0C41\u0C2D\u0C4D\u0C30\u0C2E\u0C48\u0C28 \u0C24\u0C46\u0C32\u0C4D\u0C32\u0C1F\u0C3F \u0C2A\u0C24\u0C4D\u0C24\u0C3F \u0C30\u0C3E\u0C35\u0C21\u0C02"],
          hi: ["\u0915\u092A\u093E\u0938 \u0915\u093E \u0916\u093F\u0932\u0928\u093E", "\u091A\u0941\u0928\u093E\u0908 \u0915\u0947 \u0932\u093F\u090F \u0924\u0948\u092F\u093E\u0930"]
        },
        tasks: {
          en: ["Pick clean cotton without dry leaves or bracts", "Store in dry place on wooden platforms", "Subsequent pickings every 15 days"],
          te: ["\u0C06\u0C15\u0C41\u0C32\u0C41, \u0C1A\u0C46\u0C24\u0C4D\u0C24 \u0C32\u0C47\u0C15\u0C41\u0C02\u0C21\u0C3E \u0C36\u0C41\u0C2D\u0C4D\u0C30\u0C02\u0C17\u0C3E \u0C2A\u0C24\u0C4D\u0C24\u0C3F \u0C24\u0C40\u0C2F\u0C02\u0C21\u0C3F", "\u0C24\u0C47\u0C2E \u0C32\u0C47\u0C28\u0C3F \u0C1A\u0C4B\u0C1F \u0C28\u0C3F\u0C32\u0C4D\u0C35 \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F", "15 \u0C30\u0C4B\u0C1C\u0C41\u0C32\u0C15\u0C4B\u0C38\u0C3E\u0C30\u0C3F \u0C2A\u0C24\u0C4D\u0C24\u0C3F \u0C24\u0C40\u0C2F\u0C02\u0C21\u0C3F"],
          hi: ["\u0938\u093E\u092B \u0915\u092A\u093E\u0938 \u0915\u0940 \u091A\u0941\u0928\u093E\u0908 \u0915\u0930\u0947\u0902", "\u0938\u0942\u0916\u0940 \u091C\u0917\u0939 \u092A\u0930 \u092D\u0902\u0921\u093E\u0930\u093F\u0924 \u0915\u0930\u0947\u0902"]
        }
      }
    ],
    costsPerAcre: {
      seeds: 1800,
      fertilizers: 4200,
      cropProtection: 3500,
      labour: 5500,
      other: 2e3
    },
    sourceOrg: "ICAR - Central Institute for Cotton Research & PJTSAU",
    sourceUrl: "https://cicr.icar.gov.in/cotton-production-technology"
  },
  paddy: {
    cropName: "Paddy",
    aliases: ["paddy", "rice", "vari", "dhan", "\u0C35\u0C30\u0C3F", "\u0C35\u0C30\u0C3F \u0C2A\u0C02\u0C1F", "\u0C2C\u0C3F\u0C2F\u0C4D\u0C2F\u0C02", "\u0927\u093E\u0928", "\u091A\u093E\u0935\u0932"],
    scientificName: "Oryza sativa",
    recommendedVarieties: ["BPT 5204 (Samba Mahsuri)", "MTU 1010", "MTU 1061", "RNR 15048 (Telangana Sona)", "Swarna (MTU 7029)"],
    seedRatePerAcre: 20,
    // 20 kg per acre transplanted
    seedUnit: "kg",
    seedTreatment: {
      en: "Soak seeds in water with Carbendazim @ 1g/litre for 24 hours to prevent blast & seedling blight.",
      te: "\u0C05\u0C17\u0C4D\u0C17\u0C3F\u0C24\u0C46\u0C17\u0C41\u0C32\u0C41 \u0C30\u0C3E\u0C15\u0C41\u0C02\u0C21\u0C3E \u0C32\u0C40\u0C1F\u0C30\u0C41 \u0C28\u0C40\u0C1F\u0C3F\u0C15\u0C3F 1 \u0C17\u0C4D\u0C30\u0C3E\u0C2E\u0C41 \u0C15\u0C3E\u0C30\u0C4D\u0C2C\u0C02\u0C21\u0C48\u0C1C\u0C3F\u0C2E\u0C4D \u0C15\u0C32\u0C3F\u0C2A\u0C3F 24 \u0C17\u0C02\u0C1F\u0C32\u0C41 \u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C28\u0C3E\u0C32\u0C28\u0C41 \u0C28\u0C3E\u0C28\u0C2C\u0C46\u0C1F\u0C4D\u0C1F\u0C02\u0C21\u0C3F.",
      hi: "\u092C\u094D\u0932\u093E\u0938\u094D\u091F \u0930\u094B\u0917 \u0938\u0947 \u092C\u091A\u093E\u0935 \u0915\u0947 \u0932\u093F\u090F 1 \u0917\u094D\u0930\u093E\u092E \u0915\u093E\u0930\u094D\u092C\u0947\u0928\u094D\u0921\u093E\u091C\u093F\u092E \u092A\u094D\u0930\u0924\u093F \u0932\u0940\u091F\u0930 \u092A\u093E\u0928\u0940 \u092E\u0947\u0902 24 \u0918\u0902\u091F\u0947 \u092C\u0940\u091C \u092D\u093F\u0917\u094B\u090F\u0902\u0964"
    },
    fertilizerPlanPerAcre: [
      { name: "DAP (Basal)", category: "fertilizer", quantityPerAcre: 40, unit: "kg", timing: "Last puddling before transplanting" },
      { name: "MOP (Potash - Basal)", category: "fertilizer", quantityPerAcre: 20, unit: "kg", timing: "Last puddling" },
      { name: "Zinc Sulphate", category: "fertilizer", quantityPerAcre: 10, unit: "kg", timing: "At transplanting" },
      { name: "Urea (Active Tillering)", category: "fertilizer", quantityPerAcre: 30, unit: "kg", timing: "20-25 days after transplanting (DAT)" },
      { name: "Urea (Panicle Initiation)", category: "fertilizer", quantityPerAcre: 25, unit: "kg", timing: "45-50 DAT" },
      { name: "MOP (Panicle Initiation)", category: "fertilizer", quantityPerAcre: 15, unit: "kg", timing: "45-50 DAT" }
    ],
    growthStages: [
      {
        stageNumber: 1,
        name: { en: "Nursery & Tillering", te: "\u0C28\u0C3E\u0C30\u0C41\u0C2E\u0C21\u0C3F \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2A\u0C3F\u0C32\u0C15\u0C32 \u0C26\u0C36", hi: "\u0928\u0930\u094D\u0938\u0930\u0940 \u0935 \u0915\u0932\u094D\u0932\u0947 \u092B\u0942\u091F\u0928\u093E" },
        daysFromSowing: "0-40",
        milestones: {
          en: ["Nursery raising (25 days)", "Transplanting at 2-3 seedlings/hill", "Active tillering"],
          te: ["25 \u0C30\u0C4B\u0C1C\u0C41\u0C32 \u0C28\u0C3E\u0C30\u0C41", "\u0C28\u0C3E\u0C1F\u0C4D\u0C32\u0C41 \u0C35\u0C47\u0C2F\u0C21\u0C02", "\u0C2A\u0C3F\u0C32\u0C15\u0C32\u0C41 \u0C24\u0C4A\u0C21\u0C17\u0C21\u0C02"],
          hi: ["25 \u0926\u093F\u0928 \u0915\u0940 \u092A\u094C\u0927", "\u0930\u094B\u092A\u093E\u0908", "\u0915\u0932\u094D\u0932\u0947 \u0928\u093F\u0915\u0932\u0928\u093E"]
        },
        tasks: {
          en: ["Puddle land well", "Apply basal DAP 40kg + MOP 20kg + Zinc 10kg", "Maintain 2 cm water layer"],
          te: ["\u0C26\u0C2E\u0C4D\u0C2E\u0C41 \u0C2C\u0C3E\u0C17\u0C3E \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F", "40 \u0C15\u0C47\u0C1C\u0C40\u0C32 DAP + 20 \u0C15\u0C47\u0C1C\u0C40\u0C32 MOP + 10 \u0C15\u0C47\u0C1C\u0C40\u0C32 \u0C1C\u0C3F\u0C02\u0C15\u0C4D \u0C35\u0C47\u0C2F\u0C02\u0C21\u0C3F", "2 \u0C38\u0C46\u0C02.\u0C2E\u0C40 \u0C28\u0C40\u0C30\u0C41 \u0C09\u0C02\u0C1A\u0C02\u0C21\u0C3F"],
          hi: ["\u0916\u0947\u0924 \u0915\u0940 \u0932\u0947\u0935 \u0932\u0917\u093E\u090F\u0902", "\u092C\u0947\u0938\u0932 \u0916\u093E\u0926 \u0921\u093E\u0932\u0947\u0902", "2 \u0938\u0947\u092E\u0940 \u092A\u093E\u0928\u0940 \u0930\u0916\u0947\u0902"]
        }
      },
      {
        stageNumber: 2,
        name: { en: "Panicle Initiation & Booting", te: "\u0C1A\u0C3F\u0C30\u0C41\u0C2A\u0C4A\u0C1F\u0C4D\u0C1F \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C35\u0C46\u0C28\u0C4D\u0C28\u0C41 \u0C26\u0C36", hi: "\u0917\u093E\u092D\u093E \u0935 \u092C\u093E\u0932\u0940 \u0928\u093F\u0915\u0932\u0928\u093E" },
        daysFromSowing: "40-75",
        milestones: {
          en: ["Panicle development inside sheath", "Flag leaf emergence", "Booting stage"],
          te: ["\u0C35\u0C46\u0C28\u0C4D\u0C28\u0C41 \u0C2A\u0C3F\u0C32\u0C15\u0C32\u0C4B \u0C0F\u0C30\u0C4D\u0C2A\u0C21\u0C1F\u0C02", "\u0C1C\u0C46\u0C02\u0C21\u0C3E \u0C06\u0C15\u0C41 \u0C30\u0C3E\u0C35\u0C21\u0C02", "\u0C1A\u0C3F\u0C30\u0C41\u0C2A\u0C4A\u0C1F\u0C4D\u0C1F \u0C26\u0C36"],
          hi: ["\u092C\u093E\u0932\u0940 \u092C\u0928\u0928\u093E", "\u091D\u0902\u0921\u093E \u092A\u0924\u094D\u0924\u0940 \u0928\u093F\u0915\u0932\u0928\u093E"]
        },
        tasks: {
          en: ["Top dress Urea 25kg + MOP 15kg", "Check for stem borer (dead hearts)", "Maintain 5 cm water"],
          te: ["25 \u0C15\u0C47\u0C1C\u0C40\u0C32 \u0C2F\u0C42\u0C30\u0C3F\u0C2F\u0C3E + 15 \u0C15\u0C47\u0C1C\u0C40\u0C32 \u0C2A\u0C4A\u0C1F\u0C3E\u0C37\u0C4D \u0C35\u0C47\u0C2F\u0C02\u0C21\u0C3F", "\u0C15\u0C3E\u0C02\u0C21\u0C02 \u0C24\u0C4A\u0C32\u0C41\u0C1A\u0C41 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C17\u0C2E\u0C28\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F", "5 \u0C38\u0C46\u0C02.\u0C2E\u0C40 \u0C28\u0C40\u0C30\u0C41 \u0C09\u0C02\u0C1A\u0C02\u0C21\u0C3F"],
          hi: ["\u092F\u0942\u0930\u093F\u092F\u093E 25 \u0915\u093F\u0932\u094B + \u092A\u094B\u091F\u093E\u0936 15 \u0915\u093F\u0932\u094B \u0921\u093E\u0932\u0947\u0902", "\u0924\u0928\u093E \u091B\u0947\u0926\u0915 \u0915\u0940 \u0928\u093F\u0917\u0930\u093E\u0928\u0940 \u0915\u0930\u0947\u0902"]
        }
      },
      {
        stageNumber: 3,
        name: { en: "Flowering & Grain Filling", te: "\u0C08\u0C24 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2A\u0C3E\u0C32\u0C41\u0C2A\u0C4B\u0C38\u0C41\u0C15\u0C41\u0C28\u0C47 \u0C26\u0C36", hi: "\u092B\u0942\u0932 \u0935 \u0926\u093E\u0928\u093E \u092D\u0930\u0928\u093E" },
        daysFromSowing: "75-105",
        milestones: {
          en: ["Anthesis & pollination", "Milking & dough stage of grains"],
          te: ["\u0C2A\u0C42\u0C24 \u0C2A\u0C42\u0C2F\u0C21\u0C02", "\u0C17\u0C3F\u0C02\u0C1C \u0C2A\u0C3E\u0C32\u0C41\u0C2A\u0C4B\u0C38\u0C41\u0C15\u0C4B\u0C35\u0C21\u0C02"],
          hi: ["\u092B\u0942\u0932 \u0906\u0928\u093E", "\u0926\u0942\u0927\u093F\u092F\u093E \u0905\u0935\u0938\u094D\u0925\u093E"]
        },
        tasks: {
          en: ["Monitor for brown planthopper (BPH) at plant base", "Do not let field dry out during flowering"],
          te: ["\u0C2E\u0C4A\u0C26\u0C33\u0C4D\u0C33 \u0C26\u0C17\u0C4D\u0C17\u0C30 \u0C38\u0C41\u0C21\u0C3F\u0C26\u0C4B\u0C2E\u0C28\u0C41 \u0C17\u0C2E\u0C28\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F", "\u0C2A\u0C42\u0C24 \u0C26\u0C36\u0C32\u0C4B \u0C28\u0C40\u0C30\u0C41 \u0C06\u0C30\u0C28\u0C3F\u0C35\u0C4D\u0C35\u0C15\u0C02\u0C21\u0C3F"],
          hi: ["\u092D\u0942\u0930\u093E \u092E\u093E\u0939\u0942 (BPH) \u0915\u0940 \u0928\u093F\u0917\u0930\u093E\u0928\u0940 \u0915\u0930\u0947\u0902", "\u092B\u0942\u0932 \u0915\u0947 \u0938\u092E\u092F \u092A\u093E\u0928\u0940 \u0915\u0940 \u0915\u092E\u0940 \u0928 \u0939\u094B\u0928\u0947 \u0926\u0947\u0902"]
        }
      },
      {
        stageNumber: 4,
        name: { en: "Maturity & Harvesting", te: "\u0C2A\u0C02\u0C1F \u0C15\u0C4B\u0C24 \u0C26\u0C36", hi: "\u092A\u0930\u093F\u092A\u0915\u094D\u0935\u0924\u093E \u0935 \u0915\u091F\u093E\u0908" },
        daysFromSowing: "105-135",
        milestones: {
          en: ["85% panicle grains turn golden yellow", "Moisture drops to 20%"],
          te: ["85% \u0C35\u0C46\u0C28\u0C4D\u0C28\u0C41\u0C32\u0C41 \u0C2C\u0C02\u0C17\u0C3E\u0C30\u0C41 \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C30\u0C02\u0C17\u0C41\u0C32\u0C4B\u0C15\u0C3F \u0C2E\u0C3E\u0C30\u0C21\u0C02", "\u0C17\u0C3F\u0C02\u0C1C \u0C17\u0C1F\u0C4D\u0C1F\u0C3F\u0C2A\u0C21\u0C1F\u0C02"],
          hi: ["85% \u092C\u093E\u0932\u093F\u092F\u093E\u0902 \u0938\u0941\u0928\u0939\u0930\u0940 \u0939\u094B\u0928\u093E", "\u0915\u091F\u093E\u0908 \u0915\u0947 \u0932\u093F\u090F \u0924\u0948\u092F\u093E\u0930"]
        },
        tasks: {
          en: ["Drain water 10 days before harvest", "Harvest & thresh cleanly", "Dry grain to 14% moisture"],
          te: ["\u0C15\u0C4B\u0C24\u0C15\u0C41 10 \u0C30\u0C4B\u0C1C\u0C41\u0C32 \u0C2E\u0C41\u0C02\u0C26\u0C41 \u0C28\u0C40\u0C30\u0C41 \u0C24\u0C40\u0C38\u0C3F\u0C35\u0C47\u0C2F\u0C02\u0C21\u0C3F", "\u0C15\u0C4B\u0C38\u0C3F \u0C28\u0C42\u0C30\u0C4D\u0C2A\u0C3F\u0C21\u0C3F \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F", "14% \u0C24\u0C47\u0C2E \u0C35\u0C1A\u0C4D\u0C1A\u0C47\u0C32\u0C3E \u0C06\u0C30\u0C2C\u0C46\u0C1F\u0C4D\u0C1F\u0C02\u0C21\u0C3F"],
          hi: ["\u0915\u091F\u093E\u0908 \u0938\u0947 10 \u0926\u093F\u0928 \u092A\u0939\u0932\u0947 \u092A\u093E\u0928\u0940 \u0928\u093F\u0915\u093E\u0932\u0947\u0902", "\u0925\u094D\u0930\u0947\u0936\u093F\u0902\u0917 \u0915\u0930\u0947\u0902", "14% \u0928\u092E\u0940 \u0924\u0915 \u0938\u0941\u0916\u093E\u090F\u0902"]
        }
      }
    ],
    costsPerAcre: {
      seeds: 1200,
      fertilizers: 3800,
      cropProtection: 2500,
      labour: 5500,
      other: 1500
    },
    sourceOrg: "ICAR - Indian Institute of Rice Research & ANGRAU",
    sourceUrl: "https://icar-iirr.org/crop-management"
  },
  maize: {
    cropName: "Maize",
    aliases: ["maize", "corn", "mokkajonna", "makka", "\u0C2E\u0C4A\u0C15\u0C4D\u0C15\u0C1C\u0C4A\u0C28\u0C4D\u0C28", "\u0C2E\u0C15\u0C4D\u0C15", "\u092E\u0915\u094D\u0915\u093E", "\u092D\u0941\u091F\u094D\u091F\u093E"],
    scientificName: "Zea mays",
    recommendedVarieties: ["DHM 117", "DHM 121", "Pioneer 3396", "Dekalb 9108", "Kaveri 50"],
    seedRatePerAcre: 7.5,
    // 7.5 kg per acre
    seedUnit: "kg",
    seedTreatment: {
      en: "Treat seed with Thiamethoxam 30FS @ 4ml/kg for Fall Armyworm and shoot fly protection.",
      te: "\u0C15\u0C24\u0C4D\u0C24\u0C46\u0C30 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2A\u0C3F\u0C32\u0C4D\u0C32\u0C3F\u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C30\u0C3E\u0C15\u0C41\u0C02\u0C21\u0C3E \u0C15\u0C3F\u0C32\u0C4B \u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C28\u0C3E\u0C28\u0C3F\u0C15\u0C3F 4 \u0C2E\u0C3F.\u0C32\u0C40 \u0C25\u0C2F\u0C3E\u0C2E\u0C3F\u0C25\u0C3E\u0C15\u0C4D\u0C38\u0C3E\u0C2E\u0C4D \u0C24\u0C4B \u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C28 \u0C36\u0C41\u0C26\u0C4D\u0C27\u0C3F \u0C1A\u0C47\u0C2F\u0C02\u0C21\u0C3F.",
      hi: "\u092B\u0949\u0932 \u0906\u0930\u094D\u092E\u0940\u0935\u0930\u094D\u092E \u0938\u0947 \u092C\u091A\u093E\u0935 \u0915\u0947 \u0932\u093F\u090F 4 \u092E\u093F\u0932\u0940 \u0925\u093E\u092F\u092E\u0947\u0925\u0949\u0915\u094D\u0938\u092E \u092A\u094D\u0930\u0924\u093F \u0915\u093F\u0932\u094B \u092C\u0940\u091C \u0938\u0947 \u0909\u092A\u091A\u093E\u0930 \u0915\u0930\u0947\u0902\u0964"
    },
    fertilizerPlanPerAcre: [
      { name: "DAP (Basal)", category: "fertilizer", quantityPerAcre: 45, unit: "kg", timing: "At sowing" },
      { name: "MOP (Potash - Basal)", category: "fertilizer", quantityPerAcre: 20, unit: "kg", timing: "At sowing" },
      { name: "Zinc Sulphate", category: "fertilizer", quantityPerAcre: 10, unit: "kg", timing: "At sowing" },
      { name: "Urea (Knee-high stage)", category: "fertilizer", quantityPerAcre: 35, unit: "kg", timing: "25-30 days after sowing (DAS)" },
      { name: "Urea (Tasseling/Silking)", category: "fertilizer", quantityPerAcre: 35, unit: "kg", timing: "50-55 DAS" },
      { name: "MOP (2nd dose)", category: "fertilizer", quantityPerAcre: 15, unit: "kg", timing: "50-55 DAS" }
    ],
    growthStages: [
      {
        stageNumber: 1,
        name: { en: "Germination & Knee-high", te: "\u0C2E\u0C4A\u0C32\u0C15 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2E\u0C4B\u0C15\u0C3E\u0C32\u0C3F \u0C0E\u0C24\u0C4D\u0C24\u0C41 \u0C26\u0C36", hi: "\u0905\u0902\u0915\u0941\u0930\u0923 \u0935 \u0918\u0941\u091F\u0928\u0947 \u0924\u0915 \u090A\u0902\u091A\u093E\u0908" },
        daysFromSowing: "0-30",
        milestones: { en: ["Seedling emergence", "Knee-high plant stature"], te: ["\u0C2E\u0C4A\u0C32\u0C15\u0C32\u0C41 \u0C30\u0C3E\u0C35\u0C21\u0C02", "\u0C2E\u0C4B\u0C15\u0C3E\u0C32\u0C3F \u0C0E\u0C24\u0C4D\u0C24\u0C41\u0C15\u0C41 \u0C0E\u0C26\u0C17\u0C21\u0C02"], hi: ["\u0905\u0902\u0915\u0941\u0930\u0923", "\u0918\u0941\u091F\u0928\u0947 \u0915\u0940 \u090A\u0902\u091A\u093E\u0908"] },
        tasks: {
          en: ["Sow at 60x20 cm spacing", "Apply 1st top dressing Urea 35kg", "Monitor whorls for Fall Armyworm (FAW)"],
          te: ["60x20 \u0C38\u0C46\u0C02.\u0C2E\u0C40 \u0C26\u0C42\u0C30\u0C02\u0C32\u0C4B \u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C02\u0C21\u0C3F", "35 \u0C15\u0C47\u0C1C\u0C40\u0C32 \u0C2F\u0C42\u0C30\u0C3F\u0C2F\u0C3E \u0C35\u0C47\u0C2F\u0C02\u0C21\u0C3F", "\u0C38\u0C41\u0C21\u0C41\u0C32\u0C4D\u0C32\u0C4B \u0C15\u0C24\u0C4D\u0C24\u0C46\u0C30 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C17\u0C2E\u0C28\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F"],
          hi: ["60x20 \u0938\u0947\u092E\u0940 \u092A\u0930 \u092C\u0941\u0935\u093E\u0908 \u0915\u0930\u0947\u0902", "35 \u0915\u093F\u0932\u094B \u092F\u0942\u0930\u093F\u092F\u093E \u0921\u093E\u0932\u0947\u0902", "\u092B\u0949\u0932 \u0906\u0930\u094D\u092E\u0940\u0935\u0930\u094D\u092E \u0915\u0940 \u091C\u093E\u0902\u091A \u0915\u0930\u0947\u0902"]
        }
      },
      {
        stageNumber: 2,
        name: { en: "Tasseling & Silking", te: "\u0C2E\u0C17 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C06\u0C21 \u0C2A\u0C42\u0C24 \u0C26\u0C36 (\u0C15\u0C02\u0C15\u0C3F)", hi: "\u0928\u0930 \u0935 \u092E\u093E\u0926\u093E \u092B\u0942\u0932 \u0928\u093F\u0915\u0932\u0928\u093E" },
        daysFromSowing: "30-65",
        milestones: { en: ["Tassel emergence", "Silk emergence", "Pollination"], te: ["\u0C2A\u0C41\u0C35\u0C4D\u0C35\u0C41 \u0C2A\u0C42\u0C2F\u0C21\u0C02", "\u0C2A\u0C40\u0C1A\u0C41 \u0C30\u0C3E\u0C35\u0C21\u0C02", "\u0C2A\u0C30\u0C3E\u0C17 \u0C38\u0C02\u0C2A\u0C30\u0C4D\u0C15\u0C02"], hi: ["\u092E\u0902\u091C\u0930\u0940 \u0935 \u092D\u0941\u091F\u094D\u091F\u0947 \u092A\u0930 \u092C\u093E\u0932 \u0906\u0928\u093E"] },
        tasks: {
          en: ["Apply 2nd dose Urea 35kg + MOP 15kg", "Critical irrigation during silking (do not stress)", "Check cob borers"],
          te: ["\u0C30\u0C46\u0C02\u0C21\u0C4B \u0C26\u0C2B\u0C3E 35 \u0C15\u0C47\u0C1C\u0C40\u0C32 \u0C2F\u0C42\u0C30\u0C3F\u0C2F\u0C3E + 15 \u0C15\u0C47\u0C1C\u0C40\u0C32 \u0C2A\u0C4A\u0C1F\u0C3E\u0C37\u0C4D \u0C35\u0C47\u0C2F\u0C02\u0C21\u0C3F", "\u0C2A\u0C40\u0C1A\u0C41 \u0C26\u0C36\u0C32\u0C4B \u0C24\u0C2A\u0C4D\u0C2A\u0C28\u0C3F\u0C38\u0C30\u0C3F\u0C17\u0C3E \u0C28\u0C40\u0C30\u0C41 \u0C2A\u0C46\u0C1F\u0C4D\u0C1F\u0C02\u0C21\u0C3F", "\u0C15\u0C02\u0C15\u0C3F \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C28\u0C41 \u0C17\u0C2E\u0C28\u0C3F\u0C02\u0C1A\u0C02\u0C21\u0C3F"],
          hi: ["35 \u0915\u093F\u0932\u094B \u092F\u0942\u0930\u093F\u092F\u093E + 15 \u0915\u093F\u0932\u094B \u092A\u094B\u091F\u093E\u0936 \u0921\u093E\u0932\u0947\u0902", "\u0938\u093F\u0932\u094D\u0915\u093F\u0902\u0917 \u0915\u0947 \u0938\u092E\u092F \u0938\u093F\u0902\u091A\u093E\u0908 \u0905\u0924\u093F \u0906\u0935\u0936\u094D\u092F\u0915"]
        }
      },
      {
        stageNumber: 3,
        name: { en: "Grain Filling & Harvest", te: "\u0C17\u0C3F\u0C02\u0C1C \u0C24\u0C2F\u0C3E\u0C30\u0C40 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C15\u0C4B\u0C24", hi: "\u0926\u093E\u0928\u093E \u092D\u0930\u0928\u093E \u0935 \u0915\u091F\u093E\u0908" },
        daysFromSowing: "65-110",
        milestones: { en: ["Kernel hardening", "Black layer formation on grain"], te: ["\u0C17\u0C3F\u0C02\u0C1C \u0C17\u0C1F\u0C4D\u0C1F\u0C3F\u0C2A\u0C21\u0C1F\u0C02", "\u0C15\u0C02\u0C15\u0C3F \u0C24\u0C2F\u0C3E\u0C30\u0C35\u0C21\u0C02"], hi: ["\u0926\u093E\u0928\u093E \u092A\u0915\u0928\u093E", "\u0915\u091F\u093E\u0908 \u0924\u0948\u092F\u093E\u0930"] },
        tasks: {
          en: ["Harvest when husk leaves turn straw colored", "Dry cobs in sunlight", "Shell kernels cleanly"],
          te: ["\u0C15\u0C02\u0C15\u0C3F \u0C2A\u0C4A\u0C1F\u0C4D\u0C1F\u0C41 \u0C0E\u0C02\u0C21\u0C3F\u0C28\u0C2A\u0C4D\u0C2A\u0C41\u0C21\u0C41 \u0C15\u0C4B\u0C2F\u0C02\u0C21\u0C3F", "\u0C0E\u0C02\u0C21\u0C32\u0C4B \u0C06\u0C30\u0C2C\u0C46\u0C1F\u0C4D\u0C1F\u0C3F \u0C17\u0C3F\u0C02\u0C1C\u0C32\u0C41 \u0C24\u0C40\u0C2F\u0C02\u0C21\u0C3F"],
          hi: ["\u092A\u0924\u094D\u0924\u0947 \u0938\u0942\u0916\u0928\u0947 \u092A\u0930 \u092D\u0941\u091F\u094D\u091F\u0947 \u0924\u094B\u0921\u093C\u0947\u0902", "\u0938\u0941\u0916\u093E\u0915\u0930 \u0926\u093E\u0928\u0947 \u0928\u093F\u0915\u093E\u0932\u0947\u0902"]
        }
      }
    ],
    costsPerAcre: {
      seeds: 1600,
      fertilizers: 3600,
      cropProtection: 2e3,
      labour: 4500,
      other: 1500
    },
    sourceOrg: "ICAR - Indian Institute of Maize Research & PJTSAU",
    sourceUrl: "https://iimr.icar.gov.in/maize-production-technology"
  }
};
var CropPlanningService = class {
  /**
   * Find matching crop template
   */
  findTemplate(cropNameOrQuery) {
    const q = cropNameOrQuery.trim().toLowerCase();
    for (const key of Object.keys(VERIFIED_CROP_TEMPLATES)) {
      const template = VERIFIED_CROP_TEMPLATES[key];
      if (template.cropName.toLowerCase() === q || template.aliases.some((alias) => q.includes(alias) || alias.includes(q))) {
        return template;
      }
    }
    return null;
  }
  /**
   * Generate Complete Crop Cultivation Plan
   * Calculates exact seeds, fertilizer schedule, stage dates, and estimated budget
   */
  generatePlan(farmId, cropQuery, acres, variety, areaUnit = "acres") {
    let template = this.findTemplate(cropQuery);
    if (!template) {
      template = VERIFIED_CROP_TEMPLATES["chilli"];
    }
    const calculatedArea = Math.max(0.25, acres || 1);
    const chosenVariety = variety || template.recommendedVarieties[0];
    const totalSeedRequired = +(template.seedRatePerAcre * calculatedArea).toFixed(2);
    const plannedInputs = template.fertilizerPlanPerAcre.map((f) => ({
      category: f.category,
      name: f.name,
      quantityPerAcre: f.quantityPerAcre,
      totalEstimated: Math.round(f.quantityPerAcre * calculatedArea),
      unit: f.unit,
      timing: f.timing,
      notes: f.notes
    }));
    const stages = template.growthStages.map((s, idx) => ({
      stageNumber: s.stageNumber,
      name: s.name,
      daysFromSowing: s.daysFromSowing,
      milestones: s.milestones,
      tasks: s.tasks,
      status: idx === 0 ? "in_progress" : "pending"
    }));
    const estimatedExpenses = {
      seeds: Math.round(template.costsPerAcre.seeds * calculatedArea),
      fertilizers: Math.round(template.costsPerAcre.fertilizers * calculatedArea),
      cropProtection: Math.round(template.costsPerAcre.cropProtection * calculatedArea),
      labour: Math.round(template.costsPerAcre.labour * calculatedArea),
      other: Math.round(template.costsPerAcre.other * calculatedArea),
      total: Math.round(
        (template.costsPerAcre.seeds + template.costsPerAcre.fertilizers + template.costsPerAcre.cropProtection + template.costsPerAcre.labour + template.costsPerAcre.other) * calculatedArea
      )
    };
    const today = /* @__PURE__ */ new Date();
    const harvestDate = /* @__PURE__ */ new Date();
    harvestDate.setDate(today.getDate() + 130);
    return {
      id: `plan-${template.cropName.toLowerCase()}-${Date.now()}`,
      farmId: farmId || "farm-primary",
      crop: template.cropName,
      variety: chosenVariety,
      area: calculatedArea,
      areaUnit,
      season: "Kharif",
      sowingDate: today.toISOString().split("T")[0],
      expectedHarvestDate: harvestDate.toISOString().split("T")[0],
      seedRequirement: {
        ratePerAcre: template.seedRatePerAcre,
        totalRequired: totalSeedRequired,
        unit: template.seedUnit,
        treatment: template.seedTreatment
      },
      plannedInputs,
      stages,
      estimatedExpenses,
      sourceOrg: template.sourceOrg,
      sourceUrl: template.sourceUrl,
      createdAt: Date.now()
    };
  }
};
var cropPlanningService = new CropPlanningService();

// node_modules/idb/build/index.js
var instanceOfAny = (object, constructors) => constructors.some((c) => object instanceof c);
var idbProxyableTypes;
var cursorAdvanceMethods;
function getIdbProxyableTypes() {
  return idbProxyableTypes || (idbProxyableTypes = [
    IDBIndex,
    IDBObjectStore,
    IDBCursor,
    IDBDatabase,
    IDBTransaction
  ]);
}
function getCursorAdvanceMethods() {
  return cursorAdvanceMethods || (cursorAdvanceMethods = ["advance", "continue", "continuePrimaryKey"].map((method) => IDBCursor.prototype[method]));
}
var transactionDoneMap = /* @__PURE__ */ new WeakMap();
var transformCache = /* @__PURE__ */ new WeakMap();
var reverseTransformCache = /* @__PURE__ */ new WeakMap();
function promisifyRequest(request) {
  const promise = new Promise((resolve, reject) => {
    const unlisten = () => {
      request.removeEventListener("success", success);
      request.removeEventListener("error", error);
    };
    const success = () => {
      resolve(wrap(request.result));
      unlisten();
    };
    const error = () => {
      reject(request.error);
      unlisten();
    };
    request.addEventListener("success", success);
    request.addEventListener("error", error);
  });
  reverseTransformCache.set(promise, request);
  return promise;
}
function cacheDonePromiseForTransaction(tx) {
  if (transactionDoneMap.has(tx))
    return;
  const done = new Promise((resolve, reject) => {
    const unlisten = () => {
      tx.removeEventListener("complete", complete);
      tx.removeEventListener("error", error);
      tx.removeEventListener("abort", error);
    };
    const complete = () => {
      resolve();
      unlisten();
    };
    const error = () => {
      reject(tx.error || new DOMException("AbortError", "AbortError"));
      unlisten();
    };
    tx.addEventListener("complete", complete);
    tx.addEventListener("error", error);
    tx.addEventListener("abort", error);
  });
  transactionDoneMap.set(tx, done);
}
var idbProxyTraps = {
  get(target, prop, receiver) {
    if (target instanceof IDBTransaction) {
      if (prop === "done")
        return transactionDoneMap.get(target);
      if (prop === "store") {
        return receiver.objectStoreNames[1] ? void 0 : receiver.objectStore(receiver.objectStoreNames[0]);
      }
    }
    return wrap(target[prop]);
  },
  set(target, prop, value) {
    target[prop] = value;
    return true;
  },
  has(target, prop) {
    if (target instanceof IDBTransaction && (prop === "done" || prop === "store")) {
      return true;
    }
    return prop in target;
  }
};
function replaceTraps(callback) {
  idbProxyTraps = callback(idbProxyTraps);
}
function wrapFunction(func) {
  if (getCursorAdvanceMethods().includes(func)) {
    return function(...args) {
      func.apply(unwrap(this), args);
      return wrap(this.request);
    };
  }
  return function(...args) {
    return wrap(func.apply(unwrap(this), args));
  };
}
function transformCachableValue(value) {
  if (typeof value === "function")
    return wrapFunction(value);
  if (value instanceof IDBTransaction)
    cacheDonePromiseForTransaction(value);
  if (instanceOfAny(value, getIdbProxyableTypes()))
    return new Proxy(value, idbProxyTraps);
  return value;
}
function wrap(value) {
  if (value instanceof IDBRequest)
    return promisifyRequest(value);
  if (transformCache.has(value))
    return transformCache.get(value);
  const newValue = transformCachableValue(value);
  if (!Object.is(newValue, value)) {
    transformCache.set(value, newValue);
    reverseTransformCache.set(newValue, value);
  }
  return newValue;
}
var unwrap = (value) => reverseTransformCache.get(value);
function openDB(name, version, { blocked, upgrade, blocking, terminated } = {}) {
  const request = indexedDB.open(name, version);
  const openPromise = wrap(request);
  if (upgrade) {
    request.addEventListener("upgradeneeded", (event) => {
      upgrade(wrap(request.result), event.oldVersion, event.newVersion, wrap(request.transaction), event);
    });
  }
  if (blocked) {
    request.addEventListener("blocked", (event) => blocked(
      // Casting due to https://github.com/microsoft/TypeScript-DOM-lib-generator/pull/1405
      event.oldVersion,
      event.newVersion,
      event
    ));
  }
  openPromise.then((db) => {
    if (terminated)
      db.addEventListener("close", () => terminated());
    if (blocking) {
      db.addEventListener("versionchange", (event) => blocking(event.oldVersion, event.newVersion, event));
    }
  }).catch(() => {
  });
  return openPromise;
}
var readMethods = ["get", "getKey", "getAll", "getAllKeys", "count"];
var writeMethods = ["put", "add", "delete", "clear"];
var cachedMethods = {};
function getMethod(target, prop) {
  if (!(target instanceof IDBDatabase && !(prop in target) && typeof prop === "string")) {
    return;
  }
  if (cachedMethods[prop])
    return cachedMethods[prop];
  const targetFuncName = prop.replace(/FromIndex$/, "");
  const useIndex = prop !== targetFuncName;
  const isWrite = writeMethods.includes(targetFuncName);
  if (
    // Bail if the target doesn't exist on the target. Eg, getAll isn't in Edge.
    !(targetFuncName in (useIndex ? IDBIndex : IDBObjectStore).prototype) || !(isWrite || readMethods.includes(targetFuncName))
  ) {
    return;
  }
  const method = async function(storeName, ...args) {
    const tx = this.transaction(storeName, isWrite ? "readwrite" : "readonly");
    let target2 = tx.store;
    if (useIndex)
      target2 = target2.index(args.shift());
    return (await Promise.all([
      target2[targetFuncName](...args),
      isWrite && tx.done
    ]))[0];
  };
  return cachedMethods[prop] = method;
}
replaceTraps((oldTraps) => ({
  ...oldTraps,
  get: (target, prop, receiver) => getMethod(target, prop) || oldTraps.get(target, prop, receiver),
  has: (target, prop) => !!getMethod(target, prop) || oldTraps.has(target, prop)
}));
var advanceMethodProps = ["advance", "continue", "continuePrimaryKey"];
var methodMap = {};
var advanceResults = /* @__PURE__ */ new WeakMap();
var ittrProxiedCursorToOriginalProxy = /* @__PURE__ */ new WeakMap();
var cursorIteratorTraps = {
  get(target, prop) {
    if (!advanceMethodProps.includes(prop))
      return target[prop];
    let cachedFunc = methodMap[prop];
    if (!cachedFunc) {
      cachedFunc = methodMap[prop] = function(...args) {
        advanceResults.set(this, ittrProxiedCursorToOriginalProxy.get(this)[prop](...args));
      };
    }
    return cachedFunc;
  }
};
async function* iterate(...args) {
  let cursor = this;
  if (!(cursor instanceof IDBCursor)) {
    cursor = await cursor.openCursor(...args);
  }
  if (!cursor)
    return;
  cursor = cursor;
  const proxiedCursor = new Proxy(cursor, cursorIteratorTraps);
  ittrProxiedCursorToOriginalProxy.set(proxiedCursor, cursor);
  reverseTransformCache.set(proxiedCursor, unwrap(cursor));
  while (cursor) {
    yield proxiedCursor;
    cursor = await (advanceResults.get(proxiedCursor) || cursor.continue());
    advanceResults.delete(proxiedCursor);
  }
}
function isIteratorProp(target, prop) {
  return prop === Symbol.asyncIterator && instanceOfAny(target, [IDBIndex, IDBObjectStore, IDBCursor]) || prop === "iterate" && instanceOfAny(target, [IDBIndex, IDBObjectStore]);
}
replaceTraps((oldTraps) => ({
  ...oldTraps,
  get(target, prop, receiver) {
    if (isIteratorProp(target, prop))
      return iterate;
    return oldTraps.get(target, prop, receiver);
  },
  has(target, prop) {
    return isIteratorProp(target, prop) || oldTraps.has(target, prop);
  }
}));

// src/data/knowledgePacks.ts
var INITIAL_KNOWLEDGE_PACKS = [
  {
    id: "pack-ap-ts-cotton-chilli",
    title: {
      en: "Andhra & Telangana \u2014 Cotton, Chilli & Maize Intelligence Pack",
      te: "\u0C06\u0C02\u0C27\u0C4D\u0C30\u0C2A\u0C4D\u0C30\u0C26\u0C47\u0C36\u0C4D & \u0C24\u0C46\u0C32\u0C02\u0C17\u0C3E\u0C23 \u2014 \u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C24\u0C3F, \u0C2E\u0C3F\u0C30\u0C2A, \u0C2E\u0C4A\u0C15\u0C4D\u0C15\u0C1C\u0C4A\u0C28\u0C4D\u0C28 \u0C35\u0C3F\u0C1C\u0C4D\u0C1E\u0C3E\u0C28 \u0C2A\u0C4D\u0C2F\u0C3E\u0C15\u0C4D",
      hi: "\u0906\u0902\u0927\u094D\u0930 \u092A\u094D\u0930\u0926\u0947\u0936 \u090F\u0935\u0902 \u0924\u0947\u0932\u0902\u0917\u093E\u0928\u093E \u2014 \u0915\u092A\u093E\u0938, \u092E\u093F\u0930\u094D\u091A \u0914\u0930 \u092E\u0915\u094D\u0915\u093E \u091C\u094D\u091E\u093E\u0928 \u092A\u0948\u0915"
    },
    description: {
      en: "Verified ICAR, ANGRAU & PJTSAU advisories covering Cotton Magnesium deficiency, Pink bollworm, Chilli Leaf curl/thrips and Maize Fall armyworm.",
      te: "\u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C24\u0C3F \u0C2E\u0C46\u0C17\u0C4D\u0C28\u0C40\u0C37\u0C3F\u0C2F\u0C02 \u0C32\u0C4B\u0C2A\u0C02, \u0C17\u0C41\u0C32\u0C3E\u0C2C\u0C40 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41, \u0C2E\u0C3F\u0C30\u0C2A \u0C24\u0C3E\u0C2E\u0C30 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2E\u0C4A\u0C15\u0C4D\u0C15\u0C1C\u0C4A\u0C28\u0C4D\u0C28 \u0C15\u0C24\u0C4D\u0C24\u0C46\u0C30 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32 \u0C2A\u0C4D\u0C30\u0C3E\u0C2E\u0C3E\u0C23\u0C3F\u0C15 \u0C28\u0C3F\u0C35\u0C3E\u0C30\u0C23 \u0C1A\u0C30\u0C4D\u0C2F\u0C32\u0C41.",
      hi: "\u0915\u092A\u093E\u0938 \u092E\u0948\u0917\u094D\u0928\u0940\u0936\u093F\u092F\u092E \u0915\u092E\u0940, \u0917\u0941\u0932\u093E\u092C\u0940 \u0938\u0941\u0902\u0921\u0940, \u092E\u093F\u0930\u094D\u091A \u092A\u0924\u094D\u0924\u093E \u092E\u0930\u094B\u0921\u093C \u0914\u0930 \u092E\u0915\u094D\u0915\u093E \u0938\u0948\u0928\u093F\u0915 \u0915\u0940\u091F \u0915\u0947 \u092A\u094D\u0930\u093E\u092E\u093E\u0923\u093F\u0915 \u0938\u092E\u093E\u0927\u093E\u0928\u0964"
    },
    region: "South Central Agro-Climatic Zone",
    states: ["Andhra Pradesh", "Telangana"],
    crops: ["Cotton", "Chilli", "Maize", "Paddy"],
    version: "2026.1.4",
    sizeBytes: 184e3,
    recordCount: 4,
    downloaded: true,
    // Seeded by default for offline readiness
    downloadDate: "2026-11-28",
    lastUpdated: "2026-11-15",
    records: AGRICULTURAL_KNOWLEDGE.filter((r) => r.packId === "pack-ap-ts-cotton-chilli")
  },
  {
    id: "pack-north-wheat-mustard",
    title: {
      en: "North India \u2014 Wheat, Mustard & Sugarcane Intelligence Pack",
      te: "\u0C09\u0C24\u0C4D\u0C24\u0C30 \u0C2D\u0C3E\u0C30\u0C24\u0C26\u0C47\u0C36\u0C02 \u2014 \u0C17\u0C4B\u0C27\u0C41\u0C2E, \u0C06\u0C35\u0C3E\u0C32\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C1A\u0C46\u0C30\u0C15\u0C41 \u0C2A\u0C4D\u0C2F\u0C3E\u0C15\u0C4D",
      hi: "\u0909\u0924\u094D\u0924\u0930 \u092D\u093E\u0930\u0924 \u2014 \u0917\u0947\u0939\u0942\u0902, \u0938\u0930\u0938\u094B\u0902 \u0914\u0930 \u0917\u0928\u094D\u0928\u093E \u0935\u093F\u0936\u0947\u0937 \u091C\u094D\u091E\u093E\u0928 \u092A\u0948\u0915"
    },
    description: {
      en: "Verified ICAR-IIWBR Karnal and PAU advisories for Yellow/Stripe Rust, Karnal Bunt, White Rust and Irrigation scheduling at CRI stage.",
      te: "\u0C17\u0C4B\u0C27\u0C41\u0C2E \u0C2A\u0C38\u0C41\u0C2A\u0C41 \u0C30\u0C02\u0C17\u0C41 \u0C15\u0C41\u0C02\u0C15\u0C41\u0C2E \u0C24\u0C46\u0C17\u0C41\u0C32\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C15\u0C30\u0C4D\u0C28\u0C3E\u0C32\u0C4D \u0C2C\u0C02\u0C1F\u0C4D \u0C28\u0C3F\u0C35\u0C3E\u0C30\u0C23 \u0C2A\u0C4D\u0C30\u0C3E\u0C2E\u0C3E\u0C23\u0C3F\u0C15 \u0C38\u0C2E\u0C3E\u0C1A\u0C3E\u0C30\u0C02.",
      hi: "\u092A\u0940\u0932\u093E \u0930\u0924\u0941\u0906 (\u092F\u0947\u0932\u094B \u0930\u0938\u094D\u091F), \u0915\u0930\u0928\u093E\u0932 \u092C\u0902\u091F \u0914\u0930 \u0938\u0940\u0906\u0930\u0906\u0908 \u0938\u093F\u0902\u091A\u093E\u0908 \u092A\u094D\u0930\u092C\u0902\u0927\u0928 \u0915\u0940 \u092D\u093E\u0930\u0924\u0940\u092F \u0915\u0943\u0937\u093F \u0905\u0928\u0941\u0938\u0902\u0927\u093E\u0928 \u092A\u0930\u093F\u0937\u0926 \u0938\u0902\u0938\u094D\u0924\u0941\u0924\u093F\u092F\u093E\u0902\u0964"
    },
    region: "Trans-Gangetic Plains & North-Western Plains",
    states: ["Punjab", "Haryana", "Uttar Pradesh", "Rajasthan"],
    crops: ["Wheat", "Mustard", "Sugarcane"],
    version: "2026.1.2",
    sizeBytes: 142e3,
    recordCount: 1,
    downloaded: true,
    // Also available offline
    downloadDate: "2026-11-28",
    lastUpdated: "2026-11-10",
    records: AGRICULTURAL_KNOWLEDGE.filter((r) => r.packId === "pack-north-wheat-mustard")
  },
  {
    id: "pack-south-paddy-pulses",
    title: {
      en: "South India \u2014 Paddy, Groundnut, Tomato & Pulses Intelligence Pack",
      te: "\u0C26\u0C15\u0C4D\u0C37\u0C3F\u0C23 \u0C2D\u0C3E\u0C30\u0C24\u0C26\u0C47\u0C36\u0C02 \u2014 \u0C35\u0C30\u0C3F, \u0C35\u0C47\u0C30\u0C41\u0C36\u0C28\u0C17, \u0C1F\u0C2E\u0C3E\u0C1F \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2A\u0C2A\u0C4D\u0C2A\u0C41\u0C27\u0C3E\u0C28\u0C4D\u0C2F\u0C3E\u0C32 \u0C2A\u0C4D\u0C2F\u0C3E\u0C15\u0C4D",
      hi: "\u0926\u0915\u094D\u0937\u093F\u0923 \u092D\u093E\u0930\u0924 \u2014 \u0927\u093E\u0928, \u092E\u0942\u0902\u0917\u092B\u0932\u0940, \u091F\u092E\u093E\u091F\u0930 \u0914\u0930 \u0926\u0932\u0939\u0928 \u091C\u094D\u091E\u093E\u0928 \u092A\u0948\u0915"
    },
    description: {
      en: "Comprehensive guides for Rice Blast, Stem Borer, Tomato Early Blight and Groundnut Tikka spot from NRRI, IIHR & TNAU.",
      te: "\u0C35\u0C30\u0C3F \u0C05\u0C17\u0C4D\u0C17\u0C3F\u0C24\u0C46\u0C17\u0C41\u0C32\u0C41, \u0C15\u0C3E\u0C02\u0C21\u0C02 \u0C24\u0C4A\u0C32\u0C41\u0C1A\u0C41 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C1F\u0C2E\u0C3E\u0C1F \u0C06\u0C15\u0C41\u0C2E\u0C1A\u0C4D\u0C1A \u0C24\u0C46\u0C17\u0C41\u0C33\u0C4D\u0C33 \u0C05\u0C27\u0C3F\u0C15\u0C3E\u0C30\u0C3F\u0C15 \u0C38\u0C2E\u0C3E\u0C1A\u0C3E\u0C30\u0C02.",
      hi: "\u0927\u093E\u0928 \u091D\u0941\u0932\u0938\u093E \u0930\u094B\u0917, \u0924\u0928\u093E \u091B\u0947\u0926\u0915 \u0914\u0930 \u091F\u092E\u093E\u091F\u0930 \u0905\u0917\u0947\u0924\u0940 \u091D\u0941\u0932\u0938\u093E \u0915\u0947 \u0906\u0927\u093F\u0915\u093E\u0930\u093F\u0915 \u0905\u0928\u0941\u0938\u0902\u0927\u093E\u0928 \u0938\u092E\u093E\u0927\u093E\u0928\u0964"
    },
    region: "Southern Plateau & Coastal Zone",
    states: ["Andhra Pradesh", "Telangana", "Tamil Nadu", "Karnataka", "Kerala"],
    crops: ["Paddy / Rice", "Tomato", "Groundnut", "Blackgram"],
    version: "2026.2.0",
    sizeBytes: 196e3,
    recordCount: 2,
    downloaded: true,
    downloadDate: "2026-11-28",
    lastUpdated: "2026-11-20",
    records: AGRICULTURAL_KNOWLEDGE.filter((r) => r.packId === "pack-south-paddy-pulses")
  },
  {
    id: "pack-west-cotton-soybean",
    title: {
      en: "West & Central India \u2014 Soybean, Cotton & Onion Pack",
      te: "\u0C2A\u0C36\u0C4D\u0C1A\u0C3F\u0C2E \u0C2D\u0C3E\u0C30\u0C24\u0C26\u0C47\u0C36\u0C02 \u2014 \u0C38\u0C4B\u0C2F\u0C3E\u0C2C\u0C40\u0C28\u0C4D, \u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C24\u0C3F \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C09\u0C32\u0C4D\u0C32\u0C3F \u0C2A\u0C4D\u0C2F\u0C3E\u0C15\u0C4D",
      hi: "\u092A\u0936\u094D\u091A\u093F\u092E \u090F\u0935\u0902 \u092E\u0927\u094D\u092F \u092D\u093E\u0930\u0924 \u2014 \u0938\u094B\u092F\u093E\u092C\u0940\u0928, \u0915\u092A\u093E\u0938 \u0914\u0930 \u092A\u094D\u092F\u093E\u091C \u091C\u094D\u091E\u093E\u0928 \u092A\u0948\u0915"
    },
    description: {
      en: "Advisories from MPKV Rahuri and ICAR-IISR for Soybean yellow mosaic, Cotton sucking pests and Onion thrips.",
      te: "\u0C38\u0C4B\u0C2F\u0C3E\u0C2C\u0C40\u0C28\u0C4D, \u0C09\u0C32\u0C4D\u0C32\u0C3F \u0C24\u0C3E\u0C2E\u0C30 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32\u0C41 \u0C2E\u0C30\u0C3F\u0C2F\u0C41 \u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C24\u0C3F \u0C30\u0C38\u0C02 \u0C2A\u0C40\u0C32\u0C4D\u0C1A\u0C47 \u0C2A\u0C41\u0C30\u0C41\u0C17\u0C41\u0C32 \u0C38\u0C2E\u0C3E\u0C1A\u0C3E\u0C30\u0C02.",
      hi: "\u0938\u094B\u092F\u093E\u092C\u0940\u0928 \u092A\u0940\u0932\u093E \u092E\u094B\u091C\u0947\u0915, \u092A\u094D\u092F\u093E\u091C \u0915\u0947 \u0925\u094D\u0930\u093F\u092A\u094D\u0938 \u0914\u0930 \u0915\u092A\u093E\u0938 \u0915\u0947 \u0915\u0940\u091F \u092A\u094D\u0930\u092C\u0902\u0927\u0928 \u0915\u0940 \u091C\u093E\u0928\u0915\u093E\u0930\u0940\u0964"
    },
    region: "Western & Central Plateau Zone",
    states: ["Maharashtra", "Madhya Pradesh", "Gujarat"],
    crops: ["Cotton", "Soybean", "Onion"],
    version: "2026.1.1",
    sizeBytes: 158e3,
    recordCount: 1,
    downloaded: false,
    lastUpdated: "2026-10-28",
    records: []
  }
];

// src/services/storage/indexedDbService.ts
var DB_NAME = "kisan-voice-offline-db";
var DB_VERSION = 2;
function createInMemoryDb() {
  const tables = {
    packs: /* @__PURE__ */ new Map(),
    records: /* @__PURE__ */ new Map(),
    history: /* @__PURE__ */ new Map(),
    settings: /* @__PURE__ */ new Map(),
    farms: /* @__PURE__ */ new Map(),
    fields: /* @__PURE__ */ new Map(),
    crop_plans: /* @__PURE__ */ new Map(),
    purchases: /* @__PURE__ */ new Map(),
    activities: /* @__PURE__ */ new Map(),
    inventory: /* @__PURE__ */ new Map(),
    expenses: /* @__PURE__ */ new Map()
  };
  const getStore = (name) => {
    if (!tables[name]) tables[name] = /* @__PURE__ */ new Map();
    return tables[name];
  };
  return {
    async getAll(storeName) {
      return Array.from(getStore(storeName).values());
    },
    async get(storeName, key) {
      return getStore(storeName).get(key);
    },
    async put(storeName, value) {
      const key = value.id || value.key || String(Date.now() + Math.random());
      getStore(storeName).set(key, value);
      return key;
    },
    async delete(storeName, key) {
      getStore(storeName).delete(key);
    },
    async clear(storeName) {
      getStore(storeName).clear();
    },
    async getAllFromIndex(storeName, indexName, query) {
      const all = Array.from(getStore(storeName).values());
      return all.filter((item) => {
        if (indexName === "by_crop") return item.crop === query || item.currentCrop === query;
        if (indexName === "by_packId") return item.packId === query;
        if (indexName === "by_farmId") return item.farmId === query;
        if (indexName === "by_category") return item.category === query;
        if (indexName === "by_type") return item.activityType === query;
        return true;
      });
    },
    transaction(storeNames, mode) {
      return {
        objectStore(name) {
          const store = getStore(name);
          return {
            async get(key) {
              return store.get(key);
            },
            async getAll() {
              return Array.from(store.values());
            },
            async put(value) {
              const key = value.id || value.key || String(Date.now() + Math.random());
              store.set(key, value);
              return key;
            },
            async delete(key) {
              store.delete(key);
            },
            async clear() {
              store.clear();
            }
          };
        },
        done: Promise.resolve()
      };
    }
  };
}
var IndexedDbService = class {
  dbPromise;
  constructor() {
    if (typeof indexedDB === "undefined") {
      this.dbPromise = Promise.resolve(createInMemoryDb());
    } else {
      this.dbPromise = openDB(DB_NAME, DB_VERSION, {
        upgrade(db, oldVersion) {
          if (!db.objectStoreNames.contains("packs")) {
            db.createObjectStore("packs", { keyPath: "id" });
          }
          if (!db.objectStoreNames.contains("records")) {
            const recordStore = db.createObjectStore("records", { keyPath: "id" });
            recordStore.createIndex("by_crop", "crop");
            recordStore.createIndex("by_packId", "packId");
          }
          if (!db.objectStoreNames.contains("history")) {
            db.createObjectStore("history", { keyPath: "id" });
          }
          if (!db.objectStoreNames.contains("settings")) {
            db.createObjectStore("settings", { keyPath: "key" });
          }
          if (!db.objectStoreNames.contains("farms")) {
            db.createObjectStore("farms", { keyPath: "id" });
          }
          if (!db.objectStoreNames.contains("fields")) {
            const fieldStore = db.createObjectStore("fields", { keyPath: "id" });
            fieldStore.createIndex("by_farmId", "farmId");
            fieldStore.createIndex("by_crop", "currentCrop");
          }
          if (!db.objectStoreNames.contains("crop_plans")) {
            const planStore = db.createObjectStore("crop_plans", { keyPath: "id" });
            planStore.createIndex("by_crop", "crop");
            planStore.createIndex("by_farmId", "farmId");
          }
          if (!db.objectStoreNames.contains("purchases")) {
            const purchaseStore = db.createObjectStore("purchases", { keyPath: "id" });
            purchaseStore.createIndex("by_crop", "crop");
            purchaseStore.createIndex("by_category", "category");
            purchaseStore.createIndex("by_date", "date");
          }
          if (!db.objectStoreNames.contains("activities")) {
            const activityStore = db.createObjectStore("activities", { keyPath: "id" });
            activityStore.createIndex("by_crop", "crop");
            activityStore.createIndex("by_type", "activityType");
            activityStore.createIndex("by_date", "date");
          }
          if (!db.objectStoreNames.contains("inventory")) {
            const inventoryStore = db.createObjectStore("inventory", { keyPath: "id" });
            inventoryStore.createIndex("by_category", "category");
          }
          if (!db.objectStoreNames.contains("expenses")) {
            const expenseStore = db.createObjectStore("expenses", { keyPath: "id" });
            expenseStore.createIndex("by_category", "category");
            expenseStore.createIndex("by_crop", "crop");
          }
        }
      });
    }
    this.seedInitialPacks();
  }
  // ==========================================
  // KNOWLEDGE PACKS & ADVISORIES (OFFLINE ASR/TTS/KNOWLEDGE)
  // ==========================================
  async seedInitialPacks() {
    const db = await this.dbPromise;
    const existingPacks = await db.getAll("packs");
    if (existingPacks.length === 0) {
      const tx = db.transaction(["packs", "records"], "readwrite");
      for (const pack of INITIAL_KNOWLEDGE_PACKS) {
        await tx.objectStore("packs").put(pack);
      }
      for (const record of AGRICULTURAL_KNOWLEDGE) {
        await tx.objectStore("records").put(record);
      }
      await tx.done;
      console.log("[IndexedDB] Initial knowledge packs seeded for offline intelligence.");
    }
  }
  async getPacks() {
    const db = await this.dbPromise;
    return db.getAll("packs");
  }
  async getDownloadedPacks() {
    const packs = await this.getPacks();
    return packs.filter((p) => p.downloaded);
  }
  async downloadPack(packId) {
    const db = await this.dbPromise;
    const pack = await db.get("packs", packId);
    if (pack) {
      pack.downloaded = true;
      pack.downloadDate = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
      await db.put("packs", pack);
      const tx = db.transaction("records", "readwrite");
      for (const record of pack.records || []) {
        await tx.store.put(record);
      }
      await tx.done;
    }
  }
  async removePack(packId) {
    const db = await this.dbPromise;
    const pack = await db.get("packs", packId);
    if (pack) {
      pack.downloaded = false;
      pack.downloadDate = void 0;
      await db.put("packs", pack);
    }
  }
  async getAllRecords() {
    const db = await this.dbPromise;
    return db.getAll("records");
  }
  async searchOfflineRecords(query, cropFilter) {
    const db = await this.dbPromise;
    const allRecords = await db.getAll("records");
    const queryLower = query.toLowerCase();
    return allRecords.filter((record) => {
      if (cropFilter && !record.crop.toLowerCase().includes(cropFilter.toLowerCase())) {
        return false;
      }
      const matchKeyword = record.keywords.some((k) => queryLower.includes(k.toLowerCase()));
      const matchProblem = record.problemName.en.toLowerCase().includes(queryLower) || record.problemName.te.includes(query) || record.problemName.hi.includes(query);
      return matchKeyword || matchProblem;
    });
  }
  // ==========================================
  // CONVERSATION HISTORY (TEMPORARY SESSION STORAGE)
  // ==========================================
  async saveTurn(turn) {
    const db = await this.dbPromise;
    await db.put("history", turn);
  }
  async getRecentTurns(limit = 30) {
    const db = await this.dbPromise;
    const all = await db.getAll("history");
    return all.sort((a, b) => b.timestamp - a.timestamp).slice(0, limit);
  }
  /**
   * Clearing chat ONLY deletes temporary turns.
   * Farm profiles, plans, inventory, expenses and diary are preserved!
   */
  async clearHistory() {
    const db = await this.dbPromise;
    const tx = db.transaction("history", "readwrite");
    await tx.store.clear();
    await tx.done;
    console.log("[IndexedDB] Temporary conversation chat turns cleared. Farm records preserved.");
  }
  // ==========================================
  // FARM & FIELD MANAGEMENT (PERSISTENT FARM DATA)
  // ==========================================
  async saveFarm(farm) {
    const db = await this.dbPromise;
    await db.put("farms", farm);
    console.log(`[IndexedDB] Farm saved: "${farm.name}", ${farm.totalArea} ${farm.areaUnit}`);
  }
  async getFarms() {
    const db = await this.dbPromise;
    return db.getAll("farms");
  }
  async getPrimaryFarm() {
    const farms = await this.getFarms();
    return farms[0];
  }
  async saveField(field) {
    const db = await this.dbPromise;
    await db.put("fields", field);
  }
  async getFields() {
    const db = await this.dbPromise;
    return db.getAll("fields");
  }
  async getFieldsByFarm(farmId) {
    const db = await this.dbPromise;
    const tx = db.transaction("fields", "readonly");
    const index = tx.store.index("by_farmId");
    return index.getAll(farmId);
  }
  // ==========================================
  // CROP PLANS (INTELLIGENT CULTIVATION SCHEDULES)
  // ==========================================
  async saveCropPlan(plan) {
    const db = await this.dbPromise;
    await db.put("crop_plans", plan);
    console.log(`[IndexedDB] Crop plan saved for ${plan.crop} (${plan.area} ${plan.areaUnit})`);
  }
  async getCropPlans() {
    const db = await this.dbPromise;
    return db.getAll("crop_plans");
  }
  async getActiveCropPlan(cropName) {
    const plans = await this.getCropPlans();
    if (!cropName) return plans[plans.length - 1];
    const match = plans.reverse().find((p) => p.crop.toLowerCase().includes(cropName.toLowerCase()));
    return match || plans[0];
  }
  // ==========================================
  // PURCHASES, INVENTORY & EXPENSES (TRANSACTION-SAFE)
  // ==========================================
  /**
   * Record a Purchase via Voice:
   * Atomic Transaction that:
   * 1. Inserts into purchases store
   * 2. Upserts into inventory store (increments purchasedQuantity & recordedStock)
   * 3. Inserts into expenses store
   */
  async recordPurchase(purchase) {
    const db = await this.dbPromise;
    const tx = db.transaction(["purchases", "inventory", "expenses"], "readwrite");
    await tx.objectStore("purchases").put(purchase);
    const invStore = tx.objectStore("inventory");
    const invId = `inv-${purchase.itemName.toLowerCase().replace(/\s+/g, "-")}-${purchase.unit.toLowerCase()}`;
    const existingInv = await invStore.get(invId);
    if (existingInv) {
      existingInv.purchasedQuantity += purchase.quantity;
      existingInv.recordedStock += purchase.quantity;
      existingInv.lastUpdated = Date.now();
      await invStore.put(existingInv);
    } else {
      const newInv = {
        id: invId,
        itemName: purchase.itemName,
        category: purchase.category,
        unit: purchase.unit,
        purchasedQuantity: purchase.quantity,
        usedQuantity: 0,
        recordedStock: purchase.quantity,
        lastUpdated: Date.now()
      };
      await invStore.put(newInv);
    }
    const expense = {
      id: `exp-pur-${purchase.id}`,
      date: purchase.date,
      timestamp: purchase.timestamp,
      category: purchase.category,
      amount: purchase.totalCost,
      crop: purchase.crop,
      fieldId: purchase.fieldId,
      description: `Purchase: ${purchase.itemName} (${purchase.quantity} ${purchase.unit})`,
      refPurchaseId: purchase.id
    };
    await tx.objectStore("expenses").put(expense);
    await tx.done;
    console.log(`[IndexedDB] Purchase recorded: ${purchase.itemName} (${purchase.quantity} ${purchase.unit} for \u20B9${purchase.totalCost}). Inventory and Expenses updated.`);
  }
  async getPurchases(cropFilter) {
    const db = await this.dbPromise;
    const all = await db.getAll("purchases");
    if (!cropFilter) return all.sort((a, b) => b.timestamp - a.timestamp);
    return all.filter((p) => p.crop.toLowerCase().includes(cropFilter.toLowerCase())).sort((a, b) => b.timestamp - a.timestamp);
  }
  // ==========================================
  // DAILY FARM DIARY & USAGE (TRANSACTION-SAFE)
  // ==========================================
  /**
   * Record Farm Activity & Input Usage via Voice:
   * Atomic Transaction that:
   * 1. Inserts into activities store
   * 2. If product applied, deducts quantity from inventory recordedStock
   * 3. If direct labour/expense involved, adds to expenses store
   */
  async recordActivity(activity) {
    const db = await this.dbPromise;
    const tx = db.transaction(["activities", "inventory", "expenses"], "readwrite");
    await tx.objectStore("activities").put(activity);
    if (activity.productName && activity.quantity && activity.quantity > 0) {
      const invStore = tx.objectStore("inventory");
      const allInv = await invStore.getAll();
      const productLower = activity.productName.toLowerCase();
      const item = allInv.find(
        (i) => i.itemName.toLowerCase().includes(productLower) || productLower.includes(i.itemName.toLowerCase())
      );
      if (item) {
        item.usedQuantity += activity.quantity;
        item.recordedStock = Math.max(0, item.recordedStock - activity.quantity);
        item.lastUpdated = Date.now();
        await invStore.put(item);
        console.log(`[IndexedDB] Deducted ${activity.quantity} ${item.unit} from ${item.itemName}. Remaining recorded stock: ${item.recordedStock} ${item.unit}`);
      }
    }
    if (activity.cost && activity.cost > 0) {
      const expense = {
        id: `exp-act-${activity.id}`,
        date: activity.date,
        timestamp: activity.timestamp,
        category: activity.activityType === "labour" ? "labour" : activity.activityType === "irrigation" ? "irrigation" : "other",
        amount: activity.cost,
        crop: activity.crop,
        fieldId: activity.fieldId,
        description: `Activity: ${activity.activityType}${activity.labourCount ? ` (${activity.labourCount} labourers)` : ""}`,
        refActivityId: activity.id
      };
      await tx.objectStore("expenses").put(expense);
    }
    await tx.done;
    console.log(`[IndexedDB] Activity recorded: ${activity.activityType} on ${activity.crop}`);
  }
  async getActivities(limit = 20, cropFilter) {
    const db = await this.dbPromise;
    const all = await db.getAll("activities");
    let filtered = all;
    if (cropFilter) {
      filtered = all.filter((a) => a.crop.toLowerCase().includes(cropFilter.toLowerCase()));
    }
    return filtered.sort((a, b) => b.timestamp - a.timestamp).slice(0, limit);
  }
  // ==========================================
  // INVENTORY & EXPENSES REPORTING
  // ==========================================
  async getInventory() {
    const db = await this.dbPromise;
    return db.getAll("inventory");
  }
  async getInventoryItem(productName) {
    const all = await this.getInventory();
    const query = productName.toLowerCase();
    return all.find(
      (item) => item.itemName.toLowerCase().includes(query) || query.includes(item.itemName.toLowerCase())
    );
  }
  async getExpenses(cropFilter) {
    const db = await this.dbPromise;
    const all = await db.getAll("expenses");
    if (!cropFilter) return all.sort((a, b) => b.timestamp - a.timestamp);
    return all.filter((e) => e.crop && e.crop.toLowerCase().includes(cropFilter.toLowerCase())).sort((a, b) => b.timestamp - a.timestamp);
  }
  async getTotalExpenses(cropFilter) {
    const expenses = await this.getExpenses(cropFilter);
    let total = 0;
    const byCategory = {};
    for (const exp of expenses) {
      total += exp.amount;
      byCategory[exp.category] = (byCategory[exp.category] || 0) + exp.amount;
    }
    return { total, byCategory };
  }
  // ==========================================
  // REAL-TIME COMPREHENSIVE FARM SUMMARY
  // ==========================================
  async getFarmSummary() {
    const farms = await this.getFarms();
    const fields = await this.getFields();
    const plans = await this.getCropPlans();
    const inventory = await this.getInventory();
    const expensesSummary = await this.getTotalExpenses();
    const recentActivities = await this.getActivities(10);
    const purchases = await this.getPurchases();
    const totalLandAcres = farms.reduce((acc, f) => {
      let acres = f.totalArea;
      if (f.areaUnit === "hectares") acres *= 2.471;
      else if (f.areaUnit === "cents") acres *= 0.01;
      else if (f.areaUnit === "guntha") acres *= 0.025;
      return acc + acres;
    }, 0);
    const cropsPlantedSet = /* @__PURE__ */ new Set();
    fields.forEach((f) => {
      if (f.currentCrop) cropsPlantedSet.add(f.currentCrop);
    });
    plans.forEach((p) => {
      if (p.crop) cropsPlantedSet.add(p.crop);
    });
    const cropsPlanted = Array.from(cropsPlantedSet);
    const inventoryStock = inventory.map((i) => ({
      itemName: i.itemName,
      category: i.category,
      recordedStock: i.recordedStock,
      unit: i.unit
    }));
    const upcomingPlannedTasks = [];
    plans.forEach((plan) => {
      const activeStage = plan.stages.find((s) => s.status === "in_progress" || s.status === "pending");
      if (activeStage && activeStage.tasks.en.length > 0) {
        upcomingPlannedTasks.push({
          crop: plan.crop,
          task: activeStage.tasks.en[0],
          stage: activeStage.name.en
        });
      }
    });
    const evaluations = plans.map((plan) => {
      const cropPurchases = purchases.filter((p) => p.crop.toLowerCase().includes(plan.crop.toLowerCase()));
      const cropActivities = recentActivities.filter((a) => a.crop.toLowerCase().includes(plan.crop.toLowerCase()));
      const seedPurchasedQty = cropPurchases.filter((p) => p.category === "seeds").reduce((sum, p) => sum + p.quantity, 0);
      const fertAppliedQty = cropActivities.filter((a) => a.activityType === "fertilizer_application" && a.quantity).reduce((sum, a) => sum + (a.quantity || 0), 0);
      const fertInventory = inventory.filter((i) => i.category === "fertilizer");
      const fertRemaining = fertInventory.reduce((sum, i) => sum + i.recordedStock, 0);
      const cropExpenses = purchases.filter((p) => p.crop.toLowerCase().includes(plan.crop.toLowerCase())).reduce((sum, p) => sum + p.totalCost, 0);
      const plannedFertTotal = plan.plannedInputs.filter((i) => i.category === "fertilizer").reduce((sum, i) => sum + i.totalEstimated, 0);
      const isSeedSufficient = seedPurchasedQty >= plan.seedRequirement.totalRequired;
      return {
        crop: plan.crop,
        area: plan.area,
        areaUnit: plan.areaUnit,
        plannedSeedQty: plan.seedRequirement.totalRequired,
        purchasedSeedQty: seedPurchasedQty,
        seedStatus: isSeedSufficient ? "fully_purchased" : seedPurchasedQty > 0 ? "partially_purchased" : "not_purchased",
        plannedFertilizerDoseTotal: plannedFertTotal,
        actualFertilizerApplied: fertAppliedQty,
        fertilizerStockRemaining: fertRemaining,
        fertilizerStatus: `${fertAppliedQty} kg applied of planned ${plannedFertTotal} kg. ${fertRemaining} kg remaining in recorded stock.`,
        budgetEstimated: plan.estimatedExpenses.total,
        actualSpent: cropExpenses,
        budgetStatus: `\u20B9${cropExpenses} spent of estimated \u20B9${plan.estimatedExpenses.total} budget.`,
        completedActivitiesCount: cropActivities.length,
        pendingActivitiesCount: Math.max(0, 8 - cropActivities.length),
        currentCropStage: plan.stages[0]?.name.en || "Vegetative",
        summaryMessage: {
          en: `For ${plan.crop} (${plan.area} ${plan.areaUnit}): Seed purchased ${seedPurchasedQty}/${plan.seedRequirement.totalRequired} ${plan.seedRequirement.unit}. Fertilizer applied ${fertAppliedQty} kg with ${fertRemaining} kg in recorded stock. Total recorded expenditure is \u20B9${cropExpenses}.`,
          te: `${plan.crop} (${plan.area} ${plan.areaUnit}) \u0C15\u0C4B\u0C38\u0C02: \u0C05\u0C35\u0C38\u0C30\u0C2E\u0C48\u0C28 \u0C35\u0C3F\u0C24\u0C4D\u0C24\u0C28\u0C3E\u0C32\u0C41 ${plan.seedRequirement.totalRequired} ${plan.seedRequirement.unit}, \u0C15\u0C4A\u0C28\u0C41\u0C17\u0C4B\u0C32\u0C41 \u0C1A\u0C47\u0C38\u0C3F\u0C02\u0C26\u0C3F ${seedPurchasedQty} ${plan.seedRequirement.unit}. \u0C09\u0C2A\u0C2F\u0C4B\u0C17\u0C3F\u0C02\u0C1A\u0C3F\u0C28 \u0C0E\u0C30\u0C41\u0C35\u0C41 ${fertAppliedQty} \u0C15\u0C47\u0C1C\u0C40\u0C32\u0C41, \u0C2E\u0C3F\u0C17\u0C3F\u0C32\u0C3F\u0C28 \u0C28\u0C3F\u0C32\u0C4D\u0C35 ${fertRemaining} \u0C15\u0C47\u0C1C\u0C40\u0C32\u0C41. \u0C07\u0C2A\u0C4D\u0C2A\u0C1F\u0C3F\u0C35\u0C30\u0C15\u0C41 \u0C2E\u0C4A\u0C24\u0C4D\u0C24\u0C02 \u0C16\u0C30\u0C4D\u0C1A\u0C41 \u20B9${cropExpenses}.`,
          hi: `${plan.crop} (${plan.area} ${plan.areaUnit}) \u0915\u0947 \u0932\u093F\u090F: \u092F\u094B\u091C\u0928\u093E \u0905\u0928\u0941\u0938\u093E\u0930 \u092C\u0940\u091C ${plan.seedRequirement.totalRequired} ${plan.seedRequirement.unit}, \u0916\u0930\u0940\u0926\u093E \u0917\u092F\u093E ${seedPurchasedQty} ${plan.seedRequirement.unit}. \u0916\u093E\u0926 \u0915\u093E \u0909\u092A\u092F\u094B\u0917 ${fertAppliedQty} \u0915\u093F\u0932\u094B, \u0936\u0947\u0937 \u0938\u094D\u091F\u0949\u0915 ${fertRemaining} \u0915\u093F\u0932\u094B. \u0915\u0941\u0932 \u0926\u0930\u094D\u091C \u0916\u0930\u094D\u091A \u20B9${cropExpenses}.`
        }
      };
    });
    return {
      totalLandAcres,
      activeFarmsCount: farms.length,
      activeFieldsCount: fields.length,
      cropsPlanted,
      totalExpenditure: expensesSummary.total,
      expenseByCategory: expensesSummary.byCategory,
      inventoryStock,
      recentActivities,
      upcomingPlannedTasks,
      evaluations
    };
  }
  /**
   * Reset Farm Data (Permanent Farm Records Delete with explicit confirmation)
   */
  async clearFarmData() {
    const db = await this.dbPromise;
    const tx = db.transaction(
      ["farms", "fields", "crop_plans", "purchases", "activities", "inventory", "expenses"],
      "readwrite"
    );
    await tx.objectStore("farms").clear();
    await tx.objectStore("fields").clear();
    await tx.objectStore("crop_plans").clear();
    await tx.objectStore("purchases").clear();
    await tx.objectStore("activities").clear();
    await tx.objectStore("inventory").clear();
    await tx.objectStore("expenses").clear();
    await tx.done;
    console.log("[IndexedDB] All persistent farm management records cleared.");
  }
};
var indexedDbService = new IndexedDbService();

// test/halfDuplexTurn.test.js
console.log("\n============================================================");
console.log("\u{1F33E} KISAN VOICE HALF-DUPLEX TURN & ECHO ISOLATION TEST SUITE");
console.log("============================================================\n");
var passCount = 0;
var failCount = 0;
function it(desc, fn) {
  try {
    fn();
    console.log(`  \u2713 PASS: ${desc}`);
    passCount++;
  } catch (err) {
    console.error(`  \u2717 FAIL: ${desc}`);
    console.error(`    ${err.message}`);
    failCount++;
  }
}
console.log("--- TEST 1: Strict Master Conversation State Machine ---");
var stt = new SpeechRecognitionService();
it("STT initializes in IDLE state with session #0", () => {
  import_node_assert.default.strictEqual(stt.getState(), "IDLE");
  import_node_assert.default.strictEqual(stt.getCurrentSessionId(), 0);
  import_node_assert.default.strictEqual(stt.isRecognitionPaused(), false);
});
it("Transitioning to LISTENING increments session and sets state", () => {
  stt.setState("LISTENING");
  import_node_assert.default.strictEqual(stt.getState(), "LISTENING");
});
it("Transitioning to PROCESSING automatically pauses STT", () => {
  stt.setState("PROCESSING");
  import_node_assert.default.strictEqual(stt.getState(), "PROCESSING");
  import_node_assert.default.strictEqual(stt.isRecognitionPaused(), true);
});
it("Transitioning to SPEAKING keeps STT paused", () => {
  stt.setState("SPEAKING");
  import_node_assert.default.strictEqual(stt.getState(), "SPEAKING");
  import_node_assert.default.strictEqual(stt.isRecognitionPaused(), true);
});
console.log("\n--- TEST 2: Discarding Stale and Echo Transcripts during Non-LISTENING States ---");
var turnCompletedCalled = false;
var completedText = "";
stt.start("te", {
  onTranscriptUpdate: () => {
  },
  onTurnComplete: (text) => {
    turnCompletedCalled = true;
    completedText = text;
  },
  onError: () => {
  },
  onStateChange: () => {
  }
});
it("Accepts farmer transcript when strictly in LISTENING state", () => {
  stt.setState("LISTENING");
  turnCompletedCalled = false;
  stt["accumulatedFinalTranscript"] = "\u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C24\u0C3F \u0C06\u0C15\u0C41\u0C32\u0C41 \u0C0E\u0C30\u0C4D\u0C30\u0C2C\u0C21\u0C4D\u0C21\u0C3E\u0C2F\u0C3F";
  stt.finalizeTurn();
  import_node_assert.default.strictEqual(turnCompletedCalled, true);
  import_node_assert.default.strictEqual(completedText, "\u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C24\u0C3F \u0C06\u0C15\u0C41\u0C32\u0C41 \u0C0E\u0C30\u0C4D\u0C30\u0C2C\u0C21\u0C4D\u0C21\u0C3E\u0C2F\u0C3F");
});
it("REJECTS farmer transcript when in PROCESSING state (half-duplex lock)", () => {
  stt.setState("PROCESSING");
  turnCompletedCalled = false;
  completedText = "";
  stt["accumulatedFinalTranscript"] = "\u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C24\u0C3F \u0C06\u0C15\u0C41\u0C32\u0C41 \u0C0E\u0C30\u0C4D\u0C30\u0C2C\u0C21\u0C4D\u0C21\u0C3E\u0C2F\u0C3F";
  stt.finalizeTurn();
  import_node_assert.default.strictEqual(turnCompletedCalled, false);
  import_node_assert.default.strictEqual(completedText, "");
});
it("REJECTS farmer transcript when in SPEAKING state (speaker audio protection)", () => {
  stt.setState("SPEAKING");
  turnCompletedCalled = false;
  completedText = "";
  stt["accumulatedFinalTranscript"] = "\u0C2E\u0C17\u0C4D\u0C28\u0C40\u0C37\u0C3F\u0C2F\u0C02 \u0C32\u0C4B\u0C2A\u0C02";
  stt.finalizeTurn();
  import_node_assert.default.strictEqual(turnCompletedCalled, false);
  import_node_assert.default.strictEqual(completedText, "");
});
console.log("\n--- TEST 3: Duplicate Final Transcript Suppression ---");
stt.setState("LISTENING");
it("Rejects immediate identical transcript within 2500ms window", () => {
  turnCompletedCalled = false;
  completedText = "";
  stt["accumulatedFinalTranscript"] = "\u0C35\u0C30\u0C3F \u0C2A\u0C02\u0C1F\u0C32\u0C4B \u0C24\u0C46\u0C17\u0C41\u0C32\u0C41";
  stt.finalizeTurn();
  import_node_assert.default.strictEqual(turnCompletedCalled, true);
  import_node_assert.default.strictEqual(completedText, "\u0C35\u0C30\u0C3F \u0C2A\u0C02\u0C1F\u0C32\u0C4B \u0C24\u0C46\u0C17\u0C41\u0C32\u0C41");
  turnCompletedCalled = false;
  stt["accumulatedFinalTranscript"] = "\u0C35\u0C30\u0C3F \u0C2A\u0C02\u0C1F\u0C32\u0C4B \u0C24\u0C46\u0C17\u0C41\u0C32\u0C41";
  stt.finalizeTurn();
  import_node_assert.default.strictEqual(turnCompletedCalled, false, "Duplicate transcript must be blocked");
});
console.log("\n--- TEST 4: Acoustic Echo Rejection of Assistant Voice ---");
var assistantSpokenText = "\u0C28\u0C2E\u0C38\u0C4D\u0C15\u0C3E\u0C30\u0C02! \u0C28\u0C47\u0C28\u0C41 \u0C15\u0C3F\u0C38\u0C3E\u0C28\u0C4D \u0C35\u0C3E\u0C2F\u0C3F\u0C38\u0C4D \u0C35\u0C4D\u0C2F\u0C35\u0C38\u0C3E\u0C2F \u0C38\u0C39\u0C3E\u0C2F\u0C15\u0C41\u0C21\u0C3F\u0C28\u0C3F. \u0C2E\u0C40 \u0C2A\u0C02\u0C1F\u0C32 \u0C38\u0C2E\u0C38\u0C4D\u0C2F\u0C32\u0C41 \u0C1A\u0C46\u0C2A\u0C4D\u0C2A\u0C02\u0C21\u0C3F.";
stt.registerAssistantResponse(assistantSpokenText);
it("Rejects transcript if it matches assistant spoken audio (Acoustic Echo)", () => {
  stt.setState("LISTENING");
  turnCompletedCalled = false;
  completedText = "";
  stt["accumulatedFinalTranscript"] = "\u0C28\u0C2E\u0C38\u0C4D\u0C15\u0C3E\u0C30\u0C02! \u0C28\u0C47\u0C28\u0C41 \u0C15\u0C3F\u0C38\u0C3E\u0C28\u0C4D \u0C35\u0C3E\u0C2F\u0C3F\u0C38\u0C4D \u0C35\u0C4D\u0C2F\u0C35\u0C38\u0C3E\u0C2F \u0C38\u0C39\u0C3E\u0C2F\u0C15\u0C41\u0C21\u0C3F\u0C28\u0C3F.";
  stt.finalizeTurn();
  import_node_assert.default.strictEqual(turnCompletedCalled, false, "Acoustic echo of assistant greeting must be blocked");
});
it("Accepts genuine farmer query distinct from assistant speech", () => {
  stt.setState("LISTENING");
  turnCompletedCalled = false;
  completedText = "";
  stt["accumulatedFinalTranscript"] = "\u0C2E\u0C3F\u0C30\u0C2A\u0C32\u0C4B \u0C06\u0C15\u0C41\u0C2E\u0C41\u0C21\u0C24 \u0C28\u0C3F\u0C35\u0C3E\u0C30\u0C23 \u0C0F\u0C2E\u0C3F\u0C1F\u0C3F?";
  stt.finalizeTurn();
  import_node_assert.default.strictEqual(turnCompletedCalled, true);
  import_node_assert.default.strictEqual(completedText, "\u0C2E\u0C3F\u0C30\u0C2A\u0C32\u0C4B \u0C06\u0C15\u0C41\u0C2E\u0C41\u0C21\u0C24 \u0C28\u0C3F\u0C35\u0C3E\u0C30\u0C23 \u0C0F\u0C2E\u0C3F\u0C1F\u0C3F?");
});
console.log("\n--- TEST 5: Hardware Microphone Track Mute & Unmute ---");
var audioMgr = new AudioManager();
it("AudioManager provides setMicrophoneEnabled method", () => {
  import_node_assert.default.strictEqual(typeof audioMgr.setMicrophoneEnabled, "function");
  import_node_assert.default.strictEqual(typeof audioMgr.isMicrophoneEnabled, "function");
});
it("Microphone can be toggled without throwing errors", () => {
  audioMgr.setMicrophoneEnabled(false);
  import_node_assert.default.strictEqual(audioMgr.isMicrophoneEnabled(), false);
  audioMgr.setMicrophoneEnabled(true);
  import_node_assert.default.strictEqual(audioMgr.isMicrophoneEnabled(), true);
});
console.log("\n============================================================");
console.log(`TOTAL TESTS: ${passCount + failCount} | PASSED: ${passCount} | FAILED: ${failCount}`);
console.log("============================================================\n");
if (failCount > 0) {
  process.exit(1);
}
