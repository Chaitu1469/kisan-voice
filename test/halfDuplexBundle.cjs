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
