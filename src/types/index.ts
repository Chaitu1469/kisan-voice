// Kisan Voice Type Definitions

export type LanguageCode = 'te' | 'hi' | 'en' | 'ta' | 'kn' | 'mr' | 'bn' | 'gu' | 'pa' | 'or';

export interface LanguageInfo {
  code: LanguageCode;
  name: string;
  nativeName: string;
  speechCode: string; // e.g. 'te-IN', 'hi-IN', 'en-IN'
  onlineASR: boolean;
  offlineASR: boolean;
  onlineTTS: boolean;
  offlineTTS: boolean;
  agriTerminology: boolean;
  testedStatus: 'fully_tested' | 'beta_tested' | 'ready_for_testing' | 'planned';
  sampleQuestions: {
    text: string;
    translation: string;
    crop: string;
  }[];
}

export type ProblemCategory = 
  | 'disease' 
  | 'pest' 
  | 'irrigation' 
  | 'fertilizer' 
  | 'soil' 
  | 'weather' 
  | 'cultivation' 
  | 'harvest' 
  | 'post-harvest';

export interface AgriculturalRecord {
  id: string;
  crop: string;
  variety?: string;
  state: string; // e.g. "Andhra Pradesh", "Telangana", "Punjab", "All India"
  district?: string; // e.g. "Guntur", "Warangal", "All"
  season: 'Kharif' | 'Rabi' | 'Zaid' | 'All';
  category: ProblemCategory;
  problemName: {
    en: string;
    te: string;
    hi: string;
  };
  symptoms: {
    en: string[];
    te: string[];
    hi: string[];
  };
  causes: {
    en: string;
    te: string;
    hi: string;
  };
  diagnosticChecks: {
    en: string[];
    te: string[];
    hi: string[];
  };
  practicalPrecautions: {
    en: string[];
    te: string[];
    hi: string[];
  };
  guidance: {
    en: string;
    te: string;
    hi: string;
  };
  sourceOrg: string; // e.g. "ICAR-CICR Nagpur", "ANGRAU Lam Guntur", "PJTSAU Hyderabad"
  sourceUrl: string;
  publicationDate: string;
  lastVerifiedDate: string;
  confidence: 'confirmed' | 'probable' | 'requires_kvk_referral';
  packId: string;
  keywords: string[];
}

export interface ConversationTurn {
  id: string;
  speaker: 'farmer' | 'assistant' | 'system';
  text: string;
  language: LanguageCode;
  timestamp: number;
  retrievedEvidence?: AgriculturalRecord;
  isInterrupted?: boolean;
  isOffline?: boolean;
}

export interface ConversationContext {
  activeCrop: string | null;
  cropVariety: string | null;
  detectedProblem: string | null;
  symptomsConfirmed: string[];
  symptomsDenied: string[];
  state: string;
  district: string;
  season: string;
  questionsAsked: string[];
  pendingClarification: string | null;
  possibleRecordIds: string[];
  turnCount: number;
}

export type MasterConversationState =
  | 'IDLE'
  | 'LISTENING'
  | 'PROCESSING'
  | 'SPEAKING'
  | 'INTERRUPTED'
  | 'ERROR';

export type ConversationState =
  | 'idle'
  | 'requesting_permission'
  | 'initializing'
  | 'listening'
  | 'speech_detected'
  | 'transcribing'
  | 'processing'
  | 'retrieving'
  | 'speaking'
  | 'interrupted'
  | 'muted'
  | 'offline_listening'
  | 'offline_processing'
  | 'offline_speaking'
  | 'error'
  | 'ended';

export interface AudioState {
  masterState: MasterConversationState;
  isListening: boolean;
  isSpeaking: boolean;
  isProcessing: boolean;
  isMuted: boolean;
  speechDetected: boolean;
  stateLabel: ConversationState;
  errorMessage: string | null;
  audioLevel: number; // 0 to 100 for visualizer
}

export interface KnowledgePack {
  id: string;
  title: {
    en: string;
    te: string;
    hi: string;
  };
  description: {
    en: string;
    te: string;
    hi: string;
  };
  region: string;
  states: string[];
  crops: string[];
  version: string;
  sizeBytes: number;
  recordCount: number;
  downloaded: boolean;
  downloadDate?: string;
  lastUpdated: string;
  records: AgriculturalRecord[];
}

export interface WeatherData {
  district: string;
  state: string;
  temperature: number;
  humidity: number;
  condition: string;
  conditionCode: number;
  windSpeed: number;
  precipitation: number;
  forecast: {
    day: string;
    tempMax: number;
    tempMin: number;
    rainProb: number;
    condition: string;
  }[];
  agriculturalAdvice: {
    en: string;
    te: string;
    hi: string;
  };
  retrievalTime: string;
  source: string;
}

export type ConnectivityStatus =
  | 'online'
  | 'connecting'
  | 'limited'
  | 'offline'
  | 'server_unavailable';

export interface ConnectivityState {
  status: ConnectivityStatus;
  isOnline: boolean;
  isChecking: boolean;
  lastChecked: string;
  apiServerReachable: boolean;
  internetReachable: boolean;
  statusLabel: string;
  statusDetails?: string;
}

export type ConversationIntent =
  | 'greeting'
  | 'presence'
  | 'identity'
  | 'help'
  | 'gratitude'
  | 'agricultural'
  | 'clarification'
  | 'unclear';

