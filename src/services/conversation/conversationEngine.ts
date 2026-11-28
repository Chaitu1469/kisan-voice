import {
  AgriculturalRecord,
  ConversationContext,
  ConversationTurn,
  LanguageCode
} from '../../types';
import { AGRICULTURAL_KNOWLEDGE, searchKnowledgeBase } from '../../data/agriculturalKnowledge';

export interface ProcessedResponse {
  responseText: string;
  retrievedEvidence?: AgriculturalRecord;
  suggestedFollowUp?: string;
  isDiagnosticComplete: boolean;
}

export class ConversationEngine {
  private context: ConversationContext;
  private currentLanguage: LanguageCode;
  private conversationHistory: ConversationTurn[] = [];

  constructor(language: LanguageCode = 'te', state = 'Andhra Pradesh', district = 'Guntur') {
    this.currentLanguage = language;
    this.context = this.getInitialContext(state, district);
  }

  private getInitialContext(state: string, district: string): ConversationContext {
    return {
      activeCrop: null,
      cropVariety: null,
      detectedProblem: null,
      symptomsConfirmed: [],
      symptomsDenied: [],
      state,
      district,
      season: 'Kharif',
      questionsAsked: [],
      pendingClarification: null,
      possibleRecordIds: [],
      turnCount: 0
    };
  }

  public resetContext(state?: string, district?: string): void {
    this.context = this.getInitialContext(
      state || this.context.state,
      district || this.context.district
    );
    this.conversationHistory = [];
  }

  public setLanguage(language: LanguageCode): void {
    this.currentLanguage = language;
  }

  public setLocation(state: string, district: string): void {
    this.context.state = state;
    this.context.district = district;
  }

  public getContext(): ConversationContext {
    return { ...this.context };
  }

  public getHistory(): ConversationTurn[] {
    return [...this.conversationHistory];
  }

  public addTurn(turn: ConversationTurn): void {
    this.conversationHistory.push(turn);
  }

  /**
   * Process incoming farmer speech turn with context-aware agricultural diagnosis
   */
  public processFarmerTurn(farmerSpeech: string, isOffline = false): ProcessedResponse {
    this.context.turnCount++;
    const textLower = farmerSpeech.toLowerCase();

    // Add farmer turn to history
    this.addTurn({
      id: 'turn-' + Date.now(),
      speaker: 'farmer',
      text: farmerSpeech,
      language: this.currentLanguage,
      timestamp: Date.now(),
      isOffline
    });

    // 1. Identify Crop Mentioned (if not already locked in context)
    if (!this.context.activeCrop) {
      this.detectCrop(textLower);
    }

    // 2. Check if this is an answer to a pending clarification question
    if (this.context.pendingClarification) {
      return this.handleClarificationResponse(textLower, isOffline);
    }

    // 3. Perform agricultural knowledge retrieval
    const matches = searchKnowledgeBase(farmerSpeech, this.currentLanguage, {
      crop: this.context.activeCrop,
      state: this.context.state
    });

    if (matches.length > 0) {
      const topMatch = matches[0].record;
      this.context.possibleRecordIds = matches.map((m) => m.record.id);

      // Check if top match is Cotton Magnesium deficiency / Yellowing
      if (topMatch.id === 'cotton-mg-deficiency') {
        this.context.activeCrop = 'Cotton';
        this.context.detectedProblem = 'Magnesium Deficiency';

        // Multi-turn check 1: Lower vs Upper leaves
        if (!this.context.questionsAsked.includes('lower_vs_upper')) {
          this.context.questionsAsked.push('lower_vs_upper');
          this.context.pendingClarification = 'lower_vs_upper';

          return {
            responseText: this.getLocalizedText({
              en: 'I understand your cotton leaves are turning yellow or reddish. Are the lower older leaves affected first, or the upper top leaves?',
              te: 'మీ ప్రత్తి ఆకులు పసుపు లేదా ఎరుపు రంగులోకి మారుతున్నాయని అర్థమైంది. క్రింది పాత ఆకులు ముందుగా మారాయా లేక పై లేత ఆకులూ?',
              hi: 'कपास की पत्तियां पीली या लाल हो रही हैं। क्या पहले नीचे की पुरानी पत्तियां प्रभावित हुई हैं या ऊपर की नई पत्तियां?'
            }),
            suggestedFollowUp: 'lower_vs_upper',
            isDiagnosticComplete: false
          };
        }
      }

      // Check if top match is Pink Bollworm
      if (topMatch.id === 'cotton-pink-bollworm') {
        this.context.activeCrop = 'Cotton';
        this.context.detectedProblem = 'Pink Bollworm';

        if (!this.context.questionsAsked.includes('rosetted_flower')) {
          this.context.questionsAsked.push('rosetted_flower');
          this.context.pendingClarification = 'rosetted_flower';

          return {
            responseText: this.getLocalizedText({
              en: 'Are the flowers twisting into rosettes without opening, or do you see boreholes on the bolls?',
              te: 'పూలు విచ్చుకోకుండా ముడుచుకుపోయి రోజెట్ లాగా మారాయా లేక కాయలపై రంధ్రాలు ఉన్నాయా?',
              hi: 'क्या फूल खिल नहीं पा रहे और मुड़ रहे हैं, या टिंडों में छेद दिखाई दे रहे हैं?'
            }),
            suggestedFollowUp: 'rosetted_flower',
            isDiagnosticComplete: false
          };
        }
      }

      // Check if top match is Paddy Blast
      if (topMatch.id === 'paddy-blast-disease') {
        this.context.activeCrop = 'Paddy / Rice';
        this.context.detectedProblem = 'Rice Blast';

        if (!this.context.questionsAsked.includes('blast_spots')) {
          this.context.questionsAsked.push('blast_spots');
          this.context.pendingClarification = 'blast_spots';

          return {
            responseText: this.getLocalizedText({
              en: 'In your paddy crop, are the leaf spots spindle-shaped with greyish centers? Also, have you applied heavy urea recently?',
              te: 'వరి ఆకులపై మచ్చలు కండె ఆకారంలో ఉండి మధ్యలో బూడిద రంగులో ఉన్నాయా? ఇటీవల యూరియా ఎక్కువగా వేశారా?',
              hi: 'क्या धान की पत्तियों पर नाव या आंख के आकार के भूरे धब्बे हैं? क्या हाल ही में यूरिया अधिक मात्रा में डाला था?'
            }),
            suggestedFollowUp: 'blast_spots',
            isDiagnosticComplete: false
          };
        }
      }

      // Check if top match is Chilli Leaf Curl & Thrips
      if (topMatch.id === 'chilli-leaf-curl-thrips') {
        this.context.activeCrop = 'Chilli';
        this.context.detectedProblem = 'Chilli Murda Disease';

        if (!this.context.questionsAsked.includes('curl_direction')) {
          this.context.questionsAsked.push('curl_direction');
          this.context.pendingClarification = 'curl_direction';

          return {
            responseText: this.getLocalizedText({
              en: 'For chilli leaf curl, are the leaves curling upward like a boat, or curling downward like an inverted umbrella?',
              te: 'మిరపలో ఆకులు పైకి దోనెలా ముడుచుకున్నాయా లేక క్రిందికి గొడుగులా ముడుచుకున్నాయా?',
              hi: 'मिर्च में पत्तियां ऊपर की ओर नाव जैसी मुड़ी हैं या नीचे की ओर?'
            }),
            suggestedFollowUp: 'curl_direction',
            isDiagnosticComplete: false
          };
        }
      }

      // Direct diagnosis for specific match
      return this.generateDirectDiagnosis(topMatch);
    }

    // If no direct agricultural match found, provide helpful guidance
    return {
      responseText: this.getLocalizedText({
        en: 'Could you specify the crop name (such as Cotton, Paddy, Chilli, Wheat or Maize) and what symptoms you observe on the leaves or fruit?',
        te: 'దయచేసి మీ పంట పేరు (ప్రత్తి, వరి, మిరప, మొక్కజొన్న మొదలైనవి) మరియు ఆకులు లేదా కాయలపై కనిపిస్తున్న లక్షణాలను చెప్పండి.',
        hi: 'कृपया अपनी फसल का नाम (जैसे कपास, धान, मिर्च, गेहूं या मक्का) और पत्तियों पर दिखने वाले लक्षण स्पष्ट बताएं।'
      }),
      isDiagnosticComplete: false
    };
  }

  private handleClarificationResponse(textLower: string, isOffline: boolean): ProcessedResponse {
    const clarificationType = this.context.pendingClarification;
    this.context.pendingClarification = null;

    // 1. Lower vs Upper leaves for Cotton
    if (clarificationType === 'lower_vs_upper') {
      const mentionsLower =
        textLower.includes('lower') ||
        textLower.includes('bottom') ||
        textLower.includes('క్రింది') ||
        textLower.includes('కింద') ||
        textLower.includes('పాత') ||
        textLower.includes('नीचे') ||
        textLower.includes('निचली');

      if (mentionsLower) {
        this.context.symptomsConfirmed.push('lower_leaves_affected');

        // Follow up question 2: Leaf veins green?
        if (!this.context.questionsAsked.includes('veins_green')) {
          this.context.questionsAsked.push('veins_green');
          this.context.pendingClarification = 'veins_green';

          return {
            responseText: this.getLocalizedText({
              en: 'Understood. Are the leaf veins still green while the space between veins is yellowing or reddening?',
              te: 'సరే. ఆకు ఈనెలు ఆకుపచ్చగానే ఉండి, ఈనెల మధ్య భాగం మాత్రమే పసుపు లేదా ఎరుపు రంగులోకి మారిందా?',
              hi: 'समझ गया। क्या पत्तियों की नसें हरी हैं और केवल बीच का हिस्सा पीला या लाल हो रहा है?'
            }),
            suggestedFollowUp: 'veins_green',
            isDiagnosticComplete: false
          };
        }
      }
    }

    // 2. Leaf veins green check
    if (clarificationType === 'veins_green') {
      const isAffirmative =
        textLower.includes('yes') ||
        textLower.includes('green') ||
        textLower.includes('అవును') ||
        textLower.includes('ఆకుపచ్చ') ||
        textLower.includes('पत्ता') ||
        textLower.includes('हरी') ||
        textLower.includes('हां');

      if (isAffirmative) {
        this.context.symptomsConfirmed.push('veins_remain_green');
      }

      // Diagnosis confirmed for Magnesium deficiency
      const record = AGRICULTURAL_KNOWLEDGE.find((r) => r.id === 'cotton-mg-deficiency')!;
      return this.generateDirectDiagnosis(record);
    }

    // 3. Rosetted flower check for Pink Bollworm
    if (clarificationType === 'rosetted_flower') {
      const record = AGRICULTURAL_KNOWLEDGE.find((r) => r.id === 'cotton-pink-bollworm')!;
      return this.generateDirectDiagnosis(record);
    }

    // 4. Blast spots check for Paddy
    if (clarificationType === 'blast_spots') {
      const record = AGRICULTURAL_KNOWLEDGE.find((r) => r.id === 'paddy-blast-disease')!;
      return this.generateDirectDiagnosis(record);
    }

    // 5. Curl direction for Chilli
    if (clarificationType === 'curl_direction') {
      const record = AGRICULTURAL_KNOWLEDGE.find((r) => r.id === 'chilli-leaf-curl-thrips')!;
      return this.generateDirectDiagnosis(record);
    }

    // Fallback to top match
    const record = AGRICULTURAL_KNOWLEDGE[0];
    return this.generateDirectDiagnosis(record);
  }

  private generateDirectDiagnosis(record: AgriculturalRecord): ProcessedResponse {
    const lang = this.currentLanguage;
    let spokenText = '';

    if (lang === 'te') {
      spokenText = `ఇది ${record.problemName.te}గా నిర్ధారించబడింది. ${record.guidance.te} ${record.practicalPrecautions.te[0]}. ఆధారం: ${record.sourceOrg}.`;
    } else if (lang === 'hi') {
      spokenText = `यह ${record.problemName.hi} की समस्या है। ${record.guidance.hi} ${record.practicalPrecautions.hi[0]}। स्रोत: ${record.sourceOrg}।`;
    } else {
      spokenText = `This indicates ${record.problemName.en}. ${record.guidance.en} Recommended step: ${record.practicalPrecautions.en[0]}. Source: ${record.sourceOrg}.`;
    }

    // Add assistant turn to history
    this.addTurn({
      id: 'turn-' + Date.now(),
      speaker: 'assistant',
      text: spokenText,
      language: this.currentLanguage,
      timestamp: Date.now(),
      retrievedEvidence: record
    });

    return {
      responseText: spokenText,
      retrievedEvidence: record,
      isDiagnosticComplete: true
    };
  }

  private detectCrop(textLower: string): void {
    if (
      textLower.includes('cotton') ||
      textLower.includes('ప్రత్తి') ||
      textLower.includes('పత్తి') ||
      textLower.includes('कपास')
    ) {
      this.context.activeCrop = 'Cotton';
    } else if (
      textLower.includes('paddy') ||
      textLower.includes('rice') ||
      textLower.includes('వరి') ||
      textLower.includes('ధాన్యం') ||
      textLower.includes('धान')
    ) {
      this.context.activeCrop = 'Paddy / Rice';
    } else if (
      textLower.includes('chilli') ||
      textLower.includes('chili') ||
      textLower.includes('మిరప') ||
      textLower.includes('మిర్చి') ||
      textLower.includes('मिर्च')
    ) {
      this.context.activeCrop = 'Chilli';
    } else if (
      textLower.includes('wheat') ||
      textLower.includes('గోధుమ') ||
      textLower.includes('गेहूं')
    ) {
      this.context.activeCrop = 'Wheat';
    } else if (
      textLower.includes('maize') ||
      textLower.includes('corn') ||
      textLower.includes('మొక్కజొన్న') ||
      textLower.includes('मक्का')
    ) {
      this.context.activeCrop = 'Maize / Corn';
    } else if (
      textLower.includes('tomato') ||
      textLower.includes('టమాట') ||
      textLower.includes('टमाटर')
    ) {
      this.context.activeCrop = 'Tomato';
    }
  }

  private getLocalizedText(translations: { en: string; te: string; hi: string }): string {
    if (this.currentLanguage === 'te') return translations.te;
    if (this.currentLanguage === 'hi') return translations.hi;
    return translations.en;
  }
}
