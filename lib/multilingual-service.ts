export type SupportedLanguage = "en" | "hi" | "te" | "ta" | "bn" | "mr" | "gu" | "kn" | "ml" | "or"

interface Translations {
  emergency_header: string
  critical_info: string
  blood_group: string
  allergies: string
  emergency_contacts: string
  call_now: string
  send_sos: string
  hospital_nearby: string
  ambulance_nearby: string
  police_nearby: string
  medical_conditions: string
  medications: string
  location: string
  scan_time: string
}

class MultilingualService {
  private translations: Record<SupportedLanguage, Translations> = {
    en: {
      emergency_header: "🚨 EMERGENCY MEDICAL ACCESS 🚨",
      critical_info: "CRITICAL MEDICAL INFORMATION",
      blood_group: "Blood Group",
      allergies: "ALLERGIES",
      emergency_contacts: "Emergency Contacts",
      call_now: "Call Now",
      send_sos: "SEND SOS ALERT",
      hospital_nearby: "Hospital",
      ambulance_nearby: "Ambulance",
      police_nearby: "Police",
      medical_conditions: "Medical Conditions",
      medications: "Current Medications",
      location: "Current Location",
      scan_time: "Scanned at",
    },
    hi: {
      emergency_header: "🚨 आपातकालीन चिकित्सा पहुंच 🚨",
      critical_info: "महत्वपूर्ण चिकित्सा जानकारी",
      blood_group: "रक्त समूह",
      allergies: "एलर्जी",
      emergency_contacts: "आपातकालीन संपर्क",
      call_now: "अभी कॉल करें",
      send_sos: "SOS अलर्ट भेजें",
      hospital_nearby: "अस्पताल",
      ambulance_nearby: "एम्बुलेंस",
      police_nearby: "पुलिस",
      medical_conditions: "चिकित्सा स्थितियां",
      medications: "वर्तमान दवाएं",
      location: "वर्तमान स्थान",
      scan_time: "स्कैन समय",
    },
    te: {
      emergency_header: "🚨 అత్యవసర వైద్య ప్రవేశం 🚨",
      critical_info: "క్రిటికల్ మెడికల్ ఇన్ఫర్మేషన్",
      blood_group: "రక్త వర్గం",
      allergies: "అలర్జీలు",
      emergency_contacts: "అత్యవసర పరిచయాలు",
      call_now: "ఇప్పుడే కాల్ చేయండి",
      send_sos: "SOS అలర్ట్ పంపండి",
      hospital_nearby: "ఆసుపత్రి",
      ambulance_nearby: "అంబులెన్స్",
      police_nearby: "పోలీసు",
      medical_conditions: "వైద్య పరిస్థితులు",
      medications: "ప్రస్తుత మందులు",
      location: "ప్రస్తుత స్థానం",
      scan_time: "స్కాన్ సమయం",
    },
    ta: {
      emergency_header: "🚨 அவசர மருத்துவ அணுகல் 🚨",
      critical_info: "முக்கியமான மருத்துவ தகவல்",
      blood_group: "இரத்த வகை",
      allergies: "ஒவ்வாமை",
      emergency_contacts: "அவசர தொடர்புகள்",
      call_now: "இப்போது அழைக்கவும்",
      send_sos: "SOS எச்சரிக்கை அனுப்பவும்",
      hospital_nearby: "மருத்துவமனை",
      ambulance_nearby: "ஆம்புலன்ஸ்",
      police_nearby: "காவல்துறை",
      medical_conditions: "மருத்துவ நிலைமைகள்",
      medications: "தற்போதைய மருந்துகள்",
      location: "தற்போதைய இடம்",
      scan_time: "ஸ்கேன் நேரம்",
    },
    bn: {
      emergency_header: "🚨 জরুরি চিকিৎসা অ্যাক্সেস 🚨",
      critical_info: "গুরুত্বপূর্ণ চিকিৎসা তথ্য",
      blood_group: "রক্তের গ্রুপ",
      allergies: "অ্যালার্জি",
      emergency_contacts: "জরুরি যোগাযোগ",
      call_now: "এখনই কল করুন",
      send_sos: "SOS সতর্কতা পাঠান",
      hospital_nearby: "হাসপাতাল",
      ambulance_nearby: "অ্যাম্বুলেন্স",
      police_nearby: "পুলিশ",
      medical_conditions: "চিকিৎসা অবস্থা",
      medications: "বর্তমান ওষুধ",
      location: "বর্তমান অবস্থান",
      scan_time: "স্ক্যান সময়",
    },
    mr: {
      emergency_header: "🚨 आपत्कालीन वैद्यकीय प्रवेश 🚨",
      critical_info: "गंभीर वैद्यकीय माहिती",
      blood_group: "रक्त गट",
      allergies: "ऍलर्जी",
      emergency_contacts: "आपत्कालीन संपर्क",
      call_now: "आता कॉल करा",
      send_sos: "SOS अलर्ट पाठवा",
      hospital_nearby: "रुग्णालय",
      ambulance_nearby: "रुग्णवाहिका",
      police_nearby: "पोलिस",
      medical_conditions: "वैद्यकीय स्थिती",
      medications: "सध्याची औषधे",
      location: "सध्याचे स्थान",
      scan_time: "स्कॅन वेळ",
    },
    gu: {
      emergency_header: "🚨 કટોકટી તબીબી પ્રવેશ 🚨",
      critical_info: "મહત્વપૂર્ણ તબીબી માહિતી",
      blood_group: "બ્લડ ગ્રુપ",
      allergies: "એલર્જી",
      emergency_contacts: "કટોકટી સંપર્કો",
      call_now: "હવે કૉલ કરો",
      send_sos: "SOS અલર્ટ મોકલો",
      hospital_nearby: "હોસ્પિટલ",
      ambulance_nearby: "એમ્બ્યુલન્સ",
      police_nearby: "પોલીસ",
      medical_conditions: "તબીબી સ્થિતિઓ",
      medications: "વર્તમાન દવાઓ",
      location: "વર્તમાન સ્થાન",
      scan_time: "સ્કેન સમય",
    },
    kn: {
      emergency_header: "🚨 ತುರ್ತು ವೈದ್ಯಕೀಯ ಪ್ರವೇಶ 🚨",
      critical_info: "ನಿರ್ಣಾಯಕ ವೈದ್ಯಕೀಯ ಮಾಹಿತಿ",
      blood_group: "ರಕ್ತದ ಗುಂಪು",
      allergies: "ಅಲರ್ಜಿಗಳು",
      emergency_contacts: "ತುರ್ತು ಸಂಪರ್ಕಗಳು",
      call_now: "ಈಗ ಕರೆ ಮಾಡಿ",
      send_sos: "SOS ಎಚ್ಚರಿಕೆ ಕಳುಹಿಸಿ",
      hospital_nearby: "ಆಸ್ಪತ್ರೆ",
      ambulance_nearby: "ಆಂಬ್ಯುಲೆನ್ಸ್",
      police_nearby: "ಪೊಲೀಸ್",
      medical_conditions: "ವೈದ್ಯಕೀಯ ಪರಿಸ್ಥಿತಿಗಳು",
      medications: "ಪ್ರಸ್ತುತ ಔಷಧಿಗಳು",
      location: "ಪ್ರಸ್ತುತ ಸ್ಥಳ",
      scan_time: "ಸ್ಕ್ಯಾನ್ ಸಮಯ",
    },
    ml: {
      emergency_header: "🚨 അടിയന്തര വൈദ്യ പ്രവേശനം 🚨",
      critical_info: "നിർണായക വൈദ്യ വിവരങ്ങൾ",
      blood_group: "രക്തഗ്രൂപ്പ്",
      allergies: "അലർജികൾ",
      emergency_contacts: "അടിയന്തര കോൺടാക്റ്റുകൾ",
      call_now: "ഇപ്പോൾ വിളിക്കുക",
      send_sos: "SOS അലേർട്ട് അയയ്ക്കുക",
      hospital_nearby: "ആശുപത്രി",
      ambulance_nearby: "ആംബുലൻസ്",
      police_nearby: "പോലീസ്",
      medical_conditions: "വൈദ്യ അവസ്ഥകൾ",
      medications: "നിലവിലെ മരുന്നുകൾ",
      location: "നിലവിലെ സ്ഥാനം",
      scan_time: "സ്കാൻ സമയം",
    },
    or: {
      emergency_header: "🚨 ଜରୁରୀକାଳୀନ ଚିକିତ୍ସା ପ୍ରବେଶ 🚨",
      critical_info: "ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ଚିକିତ୍ସା ସୂଚନା",
      blood_group: "ରକ୍ତ ଗୋଷ୍ଠୀ",
      allergies: "ଆଲର୍ଜି",
      emergency_contacts: "ଜରୁରୀକାଳୀନ ଯୋଗାଯୋଗ",
      call_now: "ବର୍ତ୍ତମାନ କଲ କରନ୍ତୁ",
      send_sos: "SOS ଆଲର୍ଟ ପଠାନ୍ତୁ",
      hospital_nearby: "ଡାକ୍ତରଖାନା",
      ambulance_nearby: "ଆମ୍ବୁଲାନ୍ସ",
      police_nearby: "ପୋଲିସ",
      medical_conditions: "ଚିକିତ୍ସା ଅବସ୍ଥା",
      medications: "ବର୍ତ୍ତମାନର ଔଷଧ",
      location: "ବର୍ତ୍ତମାନର ସ୍ଥାନ",
      scan_time: "ସ୍କାନ ସମୟ",
    },
  }

  detectLanguage(): SupportedLanguage {
    // Try browser language first
    const browserLang = navigator.language.split("-")[0] as SupportedLanguage
    if (this.translations[browserLang]) {
      return browserLang
    }

    // Fallback to English
    return "en"
  }

  async detectLanguageByLocation(lat: number, lng: number): Promise<SupportedLanguage> {
    // Simple region-based language detection for India
    // In production, this could use a more sophisticated geolocation API

    // South India - Telugu, Tamil, Kannada, Malayalam
    if (lat >= 8 && lat <= 20 && lng >= 74 && lng <= 85) {
      if (lat >= 12 && lat <= 20 && lng >= 77 && lng <= 85) return "te" // Telangana/Andhra
      if (lat >= 8 && lat <= 13 && lng >= 76 && lng <= 80) return "ta" // Tamil Nadu
      if (lat >= 11 && lat <= 18 && lng >= 74 && lng <= 78) return "kn" // Karnataka
      if (lat >= 8 && lat <= 12 && lng >= 74 && lng <= 77) return "ml" // Kerala
    }

    // West India - Gujarati, Marathi
    if (lat >= 15 && lat <= 24 && lng >= 68 && lng <= 77) {
      if (lat >= 20 && lat <= 24 && lng >= 68 && lng <= 74) return "gu" // Gujarat
      if (lat >= 15 && lat <= 22 && lng >= 72 && lng <= 77) return "mr" // Maharashtra
    }

    // East India - Bengali, Odia
    if (lat >= 18 && lat <= 27 && lng >= 85 && lng <= 93) {
      if (lat >= 21 && lat <= 27 && lng >= 87 && lng <= 93) return "bn" // West Bengal
      if (lat >= 18 && lat <= 22 && lng >= 82 && lng <= 87) return "or" // Odisha
    }

    // North India - Hindi (default for most of North India)
    if (lat >= 23 && lat <= 37 && lng >= 68 && lng <= 88) {
      return "hi"
    }

    return "en" // Default fallback
  }

  getTranslations(language: SupportedLanguage): Translations {
    return this.translations[language] || this.translations.en
  }

  getSupportedLanguages(): Array<{ code: SupportedLanguage; name: string; nativeName: string }> {
    return [
      { code: "en", name: "English", nativeName: "English" },
      { code: "hi", name: "Hindi", nativeName: "हिन्दी" },
      { code: "te", name: "Telugu", nativeName: "తెలుగు" },
      { code: "ta", name: "Tamil", nativeName: "தமிழ்" },
      { code: "bn", name: "Bengali", nativeName: "বাংলা" },
      { code: "mr", name: "Marathi", nativeName: "मराठी" },
      { code: "gu", name: "Gujarati", nativeName: "ગુજરાતી" },
      { code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ" },
      { code: "ml", name: "Malayalam", nativeName: "മലയാളം" },
      { code: "or", name: "Odia", nativeName: "ଓଡ଼ିଆ" },
    ]
  }
}

export const multilingualService = new MultilingualService()
