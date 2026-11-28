import {
  AgriculturalRecord,
  ConversationContext,
  ConversationTurn,
  ConversationIntent,
  LanguageCode
} from '../../types';
import { AGRICULTURAL_KNOWLEDGE, searchKnowledgeBase } from '../../data/agriculturalKnowledge';

export interface ProcessedResponse {
  responseText: string;
  retrievedEvidence?: AgriculturalRecord;
  suggestedFollowUp?: string;
  isDiagnosticComplete: boolean;
  intent?: ConversationIntent;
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
   * Process incoming farmer speech turn with context-aware natural conversation & agricultural diagnosis
   */
  public processFarmerTurn(farmerSpeech: string, isOffline = false): ProcessedResponse {
    this.context.turnCount++;
    const textTrimmed = farmerSpeech.trim();
    const textLower = textTrimmed.toLowerCase();

    // Add farmer turn to history
    this.addTurn({
      id: 'turn-' + Date.now(),
      speaker: 'farmer',
      text: farmerSpeech,
      language: this.currentLanguage,
      timestamp: Date.now(),
      isOffline
    });

    // 1. Check if user is responding to an active clarification question
    if (this.context.pendingClarification) {
      return this.handleClarificationResponse(textLower, isOffline);
    }

    // 2. Natural Conversation: Check for Greetings, Presence, Identity, Wellbeing, Gratitude
    const conversationalResponse = this.checkConversationalIntent(textLower, textTrimmed);
    if (conversationalResponse) {
      return conversationalResponse;
    }

    // 3. Identify Crop Mentioned (if not already locked in context)
    if (!this.context.activeCrop) {
      this.detectCrop(textLower);
    }

    // 4. Perform agricultural knowledge retrieval
    const matches = searchKnowledgeBase(farmerSpeech, this.currentLanguage, {
      crop: this.context.activeCrop,
      state: this.context.state
    });

    if (matches.length > 0) {
      const topMatch = matches[0].record;
      this.context.possibleRecordIds = matches.map((m) => m.record.id);

      // Multi-turn case: Cotton Magnesium deficiency / Yellowing
      if (topMatch.id === 'cotton-mg-deficiency') {
        this.context.activeCrop = 'Cotton';
        this.context.detectedProblem = 'Magnesium Deficiency';

        // Check if symptoms already answered in the single prompt
        const alreadyHasLower = textLower.includes('lower') || textLower.includes('bottom') || textLower.includes('క్రింది') || textLower.includes('పాత') || textLower.includes('नीचे') || textLower.includes('निचली');
        const alreadyHasVeins = textLower.includes('vein') || textLower.includes('ఈనెలు') || textLower.includes('नसें');

        if (alreadyHasLower && alreadyHasVeins) {
          return this.generateDirectDiagnosis(topMatch);
        }

        // Multi-turn check 1: Lower vs Upper leaves
        if (!this.context.questionsAsked.includes('lower_vs_upper')) {
          this.context.questionsAsked.push('lower_vs_upper');
          this.context.pendingClarification = 'lower_vs_upper';

          const responseText = this.getLocalizedText({
            en: 'I understand your cotton leaves are turning yellow or reddish. Are the lower older leaves affected first, or the upper top leaves?',
            te: 'మీ ప్రత్తి ఆకులు పసుపు లేదా ఎరుపు రంగులోకి మారుతున్నాయని అర్థమైంది. క్రింది పాత ఆకులు ముందుగా మారాయా లేక పై లేత ఆకులూ?',
            hi: 'कपास की पत्तियां पीली या लाल हो रही हैं। क्या पहले नीचे की पुरानी पत्तियां प्रभावित हुई हैं या ऊपर की नई पत्तियां?'
          });

          this.addAssistantTurn(responseText);
          return {
            responseText,
            suggestedFollowUp: 'lower_vs_upper',
            isDiagnosticComplete: false,
            intent: 'agricultural'
          };
        }
      }

      // Multi-turn case: Pink Bollworm in Cotton
      if (topMatch.id === 'cotton-pink-bollworm') {
        this.context.activeCrop = 'Cotton';
        this.context.detectedProblem = 'Pink Bollworm';

        if (!this.context.questionsAsked.includes('rosetted_flower')) {
          this.context.questionsAsked.push('rosetted_flower');
          this.context.pendingClarification = 'rosetted_flower';

          const responseText = this.getLocalizedText({
            en: 'Are the flowers twisting into rosettes without opening, or do you see boreholes on the bolls?',
            te: 'పూలు విచ్చుకోకుండా ముడుచుకుపోయి రోజెట్ లాగా మారాయా లేక కాయలపై రంధ్రాలు ఉన్నాయా?',
            hi: 'क्या फूल खिल नहीं पा रहे और मुड़ रहे हैं, या टिंडों में छेद दिखाई दे रहे हैं?'
          });

          this.addAssistantTurn(responseText);
          return {
            responseText,
            suggestedFollowUp: 'rosetted_flower',
            isDiagnosticComplete: false,
            intent: 'agricultural'
          };
        }
      }

      // Multi-turn case: Paddy Blast Disease
      if (topMatch.id === 'paddy-blast-disease') {
        this.context.activeCrop = 'Paddy / Rice';
        this.context.detectedProblem = 'Rice Blast';

        if (!this.context.questionsAsked.includes('blast_spots')) {
          this.context.questionsAsked.push('blast_spots');
          this.context.pendingClarification = 'blast_spots';

          const responseText = this.getLocalizedText({
            en: 'In your paddy crop, are the leaf spots spindle-shaped with greyish centers? Also, have you applied heavy urea recently?',
            te: 'వరి ఆకులపై మచ్చలు కండె ఆకారంలో ఉండి మధ్యలో బూడిద రంగులో ఉన్నాయా? ఇటీవల యూరియా ఎక్కువగా వేశారా?',
            hi: 'क्या धान की पत्तियों पर नाव या आंख के आकार के भूरे धब्बे हैं? क्या हाल ही में यूरिया अधिक मात्रा में डाला था?'
          });

          this.addAssistantTurn(responseText);
          return {
            responseText,
            suggestedFollowUp: 'blast_spots',
            isDiagnosticComplete: false,
            intent: 'agricultural'
          };
        }
      }

      // Multi-turn case: Chilli Leaf Curl & Thrips
      if (topMatch.id === 'chilli-leaf-curl-thrips') {
        this.context.activeCrop = 'Chilli';
        this.context.detectedProblem = 'Chilli Murda Disease';

        if (!this.context.questionsAsked.includes('curl_direction')) {
          this.context.questionsAsked.push('curl_direction');
          this.context.pendingClarification = 'curl_direction';

          const responseText = this.getLocalizedText({
            en: 'For chilli leaf curl, are the leaves curling upward like a boat, or curling downward like an inverted umbrella?',
            te: 'మిరపలో ఆకులు పైకి దోనెలా ముడుచుకున్నాయా లేక క్రిందికి గొడుగులా ముడుచుకున్నాయా?',
            hi: 'मिर्च में पत्तियां ऊपर की ओर नाव जैसी मुड़ी हैं या नीचे की ओर?'
          });

          this.addAssistantTurn(responseText);
          return {
            responseText,
            suggestedFollowUp: 'curl_direction',
            isDiagnosticComplete: false,
            intent: 'agricultural'
          };
        }
      }

      // Direct diagnosis for specific match
      return this.generateDirectDiagnosis(topMatch);
    }

    // 5. Friendly Agricultural Assistance Prompt when inquiry is open-ended
    const responseText = this.getLocalizedText({
      en: 'I am here to help with your farm! Please tell me what crop you are growing (such as Cotton, Paddy, Chilli, Wheat, Tomato, or Maize) and what symptoms or questions you have.',
      te: 'మీ వ్యవసాయానికి సహాయం చేయడానికి నేను ఇక్కడే ఉన్నాను! మీరు ఏ పంట వేశారు (ప్రత్తి, వరి, మిరప, గోధుమ, టమాట లేదా మొక్కజొన్న) మరియు ఆకులు లేదా కాయలపై కనిపిస్తున్న లక్షణాలు ఏమిటో చెప్పండి.',
      hi: 'मैं आपकी खेती में सहायता के लिए यहाँ हूँ! कृपया बताएं कि आप कौन सी फसल उगा रहे हैं (जैसे कपास, धान, मिर्च, गेहूं, टमाटर या मक्का) और उसमें क्या समस्या दिख रही है।'
    });

    this.addAssistantTurn(responseText);
    return {
      responseText,
      isDiagnosticComplete: false,
      intent: 'unclear'
    };
  }

  /**
   * Natural Conversation Recognizer:
   * Handles greetings, presence, identity, wellbeing, and gratitude without forcing agricultural diagnosis.
   */
  private checkConversationalIntent(textLower: string, rawText: string): ProcessedResponse | null {
    // 1. Presence / "Are you there?" / "Can you hear me?"
    const presencePatterns = [
      'are you there', 'you there', 'can you hear me', 'are you listening', 'are you listening to me',
      'hello are you there', 'can you hear', 'you listening',
      'నువ్వు ఉన్నావా', 'ఉన్నావా', 'ఉన్నారా', 'వింటున్నావా', 'వింటున్నారా', 'ఇక్కడే ఉన్నావా', 'నా మాట వినపడుతోందా',
      'क्या आप हैं', 'क्या आप सुन रहे हैं', 'सुन रहे हो', 'वहां हो', 'मेरी आवाज आ रही है'
    ];

    if (presencePatterns.some((p) => textLower.includes(p) || rawText.includes(p))) {
      const responseText = this.getLocalizedText({
        en: "Yes, I am right here and listening! Tell me what's happening with your crops.",
        te: 'అవును, నేను ఇక్కడే వింటున్నాను! మీ పంటలో ఏమి జరుగుతుందో చెప్పండి.',
        hi: 'हाँ, मैं यहीं हूँ और सुन रहा हूँ! अपनी फसल के बारे में बताएं कि क्या समस्या आ रही है।'
      });

      this.addAssistantTurn(responseText);
      return { responseText, isDiagnosticComplete: false, intent: 'presence' };
    }

    // 2. Greetings ("Hi", "Hello", "Hey", "Namaskaram", "Namaste", "Ram Ram")
    const isPureGreeting =
      textLower === 'hi' ||
      textLower === 'hello' ||
      textLower === 'hey' ||
      textLower === 'hi there' ||
      textLower === 'hello there' ||
      textLower.startsWith('good morning') ||
      textLower.startsWith('good afternoon') ||
      textLower.startsWith('good evening') ||
      rawText.includes('నమస్కారం') ||
      rawText.includes('నమస్తే') ||
      textLower === 'నమస్కారం' ||
      textLower === 'నమస్తే' ||
      rawText.includes('హలో') ||
      rawText.includes('హాయ్') ||
      rawText.includes('नमस्ते') ||
      rawText.includes('नमस्कार') ||
      rawText.includes('प्रणाम') ||
      rawText.includes('राम राम') ||
      textLower === 'नमस्ते';

    if (isPureGreeting) {
      const responseText = this.getLocalizedText({
        en: "Hello! I am Kisan Voice, your agricultural assistant. How can I help you with your farming today?",
        te: 'నమస్కారం! నేను కిసాన్ వాయిస్. ఈ రోజు మీ వ్యవసాయం లేదా పంటలలో ఎలా సహాయపడగలను?',
        hi: 'नमस्ते! मैं किसान वॉइस कृषि सहायक हूँ। आज आपकी खेती और फसलों में क्या सहायता कर सकता हूँ?'
      });

      this.addAssistantTurn(responseText);
      return { responseText, isDiagnosticComplete: false, intent: 'greeting' };
    }

    // 3. Wellbeing / "How are you?"
    const wellbeingPatterns = [
      'how are you', 'how are you doing', 'how do you do', 'hope you are good',
      'బాగున్నారా', 'ఎలా ఉన్నారు', 'క్షేమమా', 'బాగున్నారా అండి',
      'आप कैसे हैं', 'कैसे हो', 'क्या हाल है', 'सब ठीक है'
    ];

    if (wellbeingPatterns.some((p) => textLower.includes(p) || rawText.includes(p))) {
      const responseText = this.getLocalizedText({
        en: "I am doing well, ready to help with your farm! Tell me what's going on in your fields.",
        te: 'నేను బాగున్నాను! రైతు సోదరులకు సాయం చేయడానికి సిద్ధంగా ఉన్నాను. మీ చేనులో ఏ పంట వేశారు? సమస్య ఏమిటి?',
        hi: 'मैं ठीक हूँ और आपकी सहायता के लिए तैयार हूँ! बताएं, आपके खेत में क्या चल रहा है?'
      });

      this.addAssistantTurn(responseText);
      return { responseText, isDiagnosticComplete: false, intent: 'greeting' };
    }

    // 4. Identity / "Who are you?" / "What is your name?"
    const identityPatterns = [
      'who are you', 'what is your name', 'who made you', 'tell me about yourself',
      'నువ్వు ఎవరు', 'మీరు ఎవరు', 'మీ పేరు ఏమిటి', 'నీ పేరు ఏంటి', 'ఎవరు నువ్వు',
      'आप कौन हैं', 'तुम कौन हो', 'तुम्हारा नाम क्या है', 'आपका नाम क्या है'
    ];

    if (identityPatterns.some((p) => textLower.includes(p) || rawText.includes(p))) {
      const responseText = this.getLocalizedText({
        en: 'I am Kisan Voice, an offline-first agricultural voice assistant for Indian farmers. I help diagnose crop pests, diseases, fertilizers, and weather precautions. How can I assist you?',
        te: 'నేను కిసాన్ వాయిస్ — భారతీయ రైతుల కోసం రూపొందించిన వ్యవసాయ వాయిస్ అసిస్టెంట్ ని. పంటల తెగుళ్ళు, పురుగులు, ఎరువులు మరియు వాతావరణంపై ఖచ్చితమైన సలహాలు అందిస్తాను. మీ పంట సమస్య ఏమిటి?',
        hi: 'मैं किसान वॉइस हूँ — भारतीय किसानों का अपना कृषि वॉइस असिस्टेंट। मैं फसलों के रोग, कीट, खाद, सिंचाई और मौसम की प्रामाणिक जानकारी देता हूँ। आज आपकी क्या मदद करूँ?'
      });

      this.addAssistantTurn(responseText);
      return { responseText, isDiagnosticComplete: false, intent: 'identity' };
    }

    // 5. Help / Capabilities / "What can you do?"
    const helpPatterns = [
      'what can you do', 'how can you help', 'how do you work', 'help me',
      'నువ్వు ఏం చేయగలవు', 'నువ్వు ఏమి చేస్తావు', 'నాకు ఎలా సహాయం చేస్తావు', 'సహాయం చేయి',
      'आप क्या कर सकते हैं', 'तुम क्या कर सकते हो', 'मेरी क्या मदद कर सकते हैं', 'मदद करो'
    ];

    if (helpPatterns.some((p) => textLower.includes(p) || rawText.includes(p))) {
      const responseText = this.getLocalizedText({
        en: 'You can talk to me naturally about Cotton, Paddy, Chilli, Wheat, Tomato, or Maize. Ask about yellow leaves, worm damage, sticky pests, fertilizers, or local weather advice!',
        te: 'మీరు ప్రత్తి, వరి, మిరప, గోధుమ, టమాట లేదా మొక్కజొన్న పంటల గురించి నాతో మాట్లాడవచ్చు. ఆకుమచ్చలు, పురుగులు, పోషక లోపాలు మరియు వాతావరణ జాగ్రత్తలపై సహాయం చేస్తాను. నిర్భయంగా మాట్లాడండి!',
        hi: 'आप मुझसे कपास, धान, मिर्च, गेहूं, टमाटर या मक्का के बारे में बात कर सकते हैं। पत्तियों के धब्बे, कीड़े, खाद-पानी और मौसम से बचाव की जानकारी ले सकते हैं।'
      });

      this.addAssistantTurn(responseText);
      return { responseText, isDiagnosticComplete: false, intent: 'help' };
    }

    // 6. Gratitude / "Thank you" / "Thanks"
    const gratitudePatterns = [
      'thank you', 'thanks', 'thank you so much', 'thank u', 'thx',
      'ధన్యవాదాలు', 'థాంక్స్', 'చాలా సంతోషం', 'చాలా మంచిది',
      'धन्यवाद', 'शुक्रिया', 'बहुत धन्यवाद', 'थैंक यू'
    ];

    if (gratitudePatterns.some((p) => textLower.includes(p) || rawText.includes(p))) {
      const responseText = this.getLocalizedText({
        en: "You're very welcome! I'm always here to support your farming. Feel free to ask anytime you need advice.",
        te: 'చాలా సంతోషం! మీ పంటలు ఆరోగ్యంగా, సమృద్ధిగా పండాలని ఆశిస్తున్నాను. మీకు ఎప్పుడు సందేహం వచ్చినా నిస్సందేహంగా అడగండి.',
        hi: 'आपका बहुत-बहुत स्वागत है! आपकी फसल अच्छी और स्वस्थ रहे। जब भी जरूरत हो, आप बेझिझक पूछ सकते हैं।'
      });

      this.addAssistantTurn(responseText);
      return { responseText, isDiagnosticComplete: false, intent: 'gratitude' };
    }

    return null;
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
        textLower.includes('నీచే') ||
        textLower.includes('नीचे') ||
        textLower.includes('निचली');

      if (mentionsLower) {
        this.context.symptomsConfirmed.push('lower_leaves_affected');

        // Follow up question 2: Leaf veins green?
        if (!this.context.questionsAsked.includes('veins_green')) {
          this.context.questionsAsked.push('veins_green');
          this.context.pendingClarification = 'veins_green';

          const responseText = this.getLocalizedText({
            en: 'Understood. Are the leaf veins still green while the space between veins is yellowing or reddening?',
            te: 'సరే. ఆకు ఈనెలు ఆకుపచ్చగానే ఉండి, ఈనెల మధ్య భాగం మాత్రమే పసుపు లేదా ఎరుపు రంగులోకి మారిందా?',
            hi: 'समझ गया। क्या पत्तियों की नसें हरी हैं और केवल बीच का हिस्सा पीला या लाल हो रहा है?'
          });

          this.addAssistantTurn(responseText);
          return {
            responseText,
            suggestedFollowUp: 'veins_green',
            isDiagnosticComplete: false,
            intent: 'agricultural'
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

    this.addAssistantTurn(spokenText, record);

    return {
      responseText: spokenText,
      retrievedEvidence: record,
      isDiagnosticComplete: true,
      intent: 'agricultural'
    };
  }

  private addAssistantTurn(text: string, retrievedEvidence?: AgriculturalRecord): void {
    this.addTurn({
      id: 'turn-' + Date.now(),
      speaker: 'assistant',
      text,
      language: this.currentLanguage,
      timestamp: Date.now(),
      retrievedEvidence
    });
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
