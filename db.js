// MedVoice AI Medicine Database and Translations
const medicineDatabase = [
  {
    id: "paracetamol",
    name: "Paracetamol",
    strength: "650 mg",
    purpose: {
      en: "Fever and Body Pain",
      hi: "बुखार और बदन दर्द",
      kn: "ಜ್ವರ ಮತ್ತು ಮೈ ಕೈ ನೋವು",
      te: "జ్వరం మరియు ఒంటి నొప్పులు"
    },
    dosage: {
      en: "1 Tablet after food (As needed, max 4 per day)",
      hi: "भोजन के बाद 1 गोली (आवश्यकता होने पर, अधिकतम 4 प्रतिदिन)",
      kn: "ಊಟದ ನಂತರ 1 ಮಾತ್ರೆ (ಅವಶ್ಯಕತೆ ಇದ್ದಲ್ಲಿ, ದಿನಕ್ಕೆ ಗರಿಷ್ಠ 4)",
      te: "భోజనం తర్వాత 1 టాబ్లెట్ (అవసరమైతే, రోజుకు గరిష్టంగా 4)"
    },
    timings: { morning: true, afternoon: true, night: true, food: "after" },
    warnings: {
      en: "Do not exceed the recommended dose. Avoid alcohol.",
      hi: "अनुशंसित खुराक से अधिक न लें। शराब से बचें।",
      kn: "ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣವನ್ನು मೀರಬೇಡಿ. ಆಲ್ಕೋಹಾಲ್ ತಪ್ಪಿಸಿ.",
      te: "సిఫార్సు చేసిన మోతాదును మించవద్దు. మద్యం సేవించవద్దు."
    },
    sideEffects: {
      en: "Nausea, sweating, skin rash (rare).",
      hi: "जी मिचलाना, पसीना आना, त्वचा पर चकत्ते (दुर्लभ)।",
      kn: "ವಾಕರಿಕೆ, ಬೆವರುವುದು, ಚರ್ಮದ ದದ್ದು (ಅಪರೂಪ).",
      te: "వికారం, చెమటలు పట్టడం, చర్మంపై దద్దుర్లు (అరుదుగా)."
    },
    doctorAdvice: {
      en: "Consult doctor if fever lasts more than 3 days.",
      hi: "यदि बुखार 3 दिनों से अधिक रहे तो डॉक्टर से संपर्क करें।",
      kn: "ಜ್ವರ 3 ದಿನಕ್ಕಿಂತ ಹೆಚ್ಚು ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
      te: "జ్వరం 3 రోజుల కంటే ఎక్కువ ఉంటే వైద్యుడిని సంప్రదించండి."
    },
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=150&auto=format&fit=crop&q=60",
    voiceScripts: {
      en: "This is Paracetamol 650 milligram. Used for fever and pain. Take one tablet after food if prescribed by your doctor. Do not exceed the recommended dose.",
      hi: "यह पैरासिटामोल 650 मिलीग्राम है। इसका उपयोग बुखार और दर्द के लिए किया जाता है। यदि आपके डॉक्टर द्वारा सलाह दी गई हो, तो भोजन के बाद एक गोली लें। अनुशंसित खुराक से अधिक न लें।",
      kn: "ಇದು ಪ್ಯಾರಸಿಟಮಾಲ್ 650 ಮಿಲಿಗ್ರಾಂ. ಜ್ವರ ಮತ್ತು ನೋವಿಗೆ ಬಳಸಲಾಗುತ್ತದೆ. ವೈದ್ಯರು ಸೂಚಿಸಿದರೆ ಊಟದ ನಂತರ ಒಂದು ಮಾತ್ರೆ ತೆಗೆದುಕೊಳ್ಳಿ. ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣವನ್ನು ಮೀರಬೇಡಿ.",
      te: "ఇది పారాసిటమాల్ 650 మిల్లీగ్రాములు. జ్వరం మరియు నొప్పుల కోసం ఉపయోగిస్తారు. మీ డాక్టర్ సూచించినట్లయితే భోజనం తర్వాత ఒక టాబ్లెట్ తీసుకోండి. సిఫార్సు చేసిన మోతాదును మించవద్దు."
    }
  },
  {
    id: "metformin",
    name: "Metformin",
    strength: "500 mg",
    purpose: {
      en: "Diabetes / Blood Sugar Control",
      hi: "मधुमेह / ब्लड शुगर नियंत्रण",
      kn: "ಮಧುಮೇಹ / ರಕ್ತದ ಸಕ್ಕರೆ ನಿಯಂತ್ರಣ",
      te: "మధుమేహం / రక్తంలో చక్కెర నియంత్రణ"
    },
    dosage: {
      en: "1 Tablet with or after dinner",
      hi: "रात के भोजन के साथ या बाद में 1 गोली",
      kn: "ರಾತ್ರಿಯ ಊಟದ ಜೊತೆ ಅಥವಾ ನಂತರ 1 ಮಾತ್ರೆ",
      te: "రాత్రి భోజనంతో లేదా భోజనం తర్వాత 1 టాబ్లెట్"
    },
    timings: { morning: false, afternoon: false, night: true, food: "after" },
    warnings: {
      en: "Take with food to avoid stomach upset. Do not skip meals.",
      hi: "पेट की खराबी से बचने के लिए भोजन के साथ लें। भोजन न छोड़ें।",
      kn: "ಹೊಟ್ಟೆಯ ತೊಂದರೆ ತಪ್ಪಿಸಲು ಊಟದ ಜೊತೆ ತೆಗೆದುಕೊಳ್ಳಿ. ಊಟವನ್ನು ಬಿಡಬೇಡಿ.",
      te: "కడుపు నొప్పి రాకుండా ఉండటానికి భోజనంతో పాటు తీసుకోండి. భోజనం మానవద్దు."
    },
    sideEffects: {
      en: "Diarrhea, gas, metallic taste in mouth.",
      hi: "दस्त, गैस, मुंह में धातु जैसा स्वाद।",
      kn: "ಅತಿಸಾರ, ಗ್ಯಾಸ್, ಬಾಯಿಯಲ್ಲಿ ಲೋಹದ ರುಚಿ.",
      te: "అతిసారం, గ్యాస్, నోటిలో లోహపు రుచి."
    },
    doctorAdvice: {
      en: "Get kidney function tested regularly.",
      hi: "नियमित रूप से गुर्दे की कार्यप्रणाली की जांच करवाएं।",
      kn: "ಕಿಡ್ನಿ ಕಾರ್ಯನಿರ್ವಹಣೆಯನ್ನು ನಿಯಮಿತವಾಗಿ ತಪಾಸಣೆ ಮಾಡಿಸಿ.",
      te: "ಕಿడ్నీ పనితీరును క్రమం తప్పకుండా పరీక్షించుకోండి."
    },
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=150&auto=format&fit=crop&q=60",
    voiceScripts: {
      en: "This is Metformin 500 milligram. Used to control high blood sugar in diabetes. Take one tablet with or after meals to avoid stomach upset.",
      hi: "यह मेटफॉर्मिन 500 मिलीग्राम है। इसका उपयोग मधुमेह में उच्च रक्त शर्करा को नियंत्रित करने के लिए किया जाता है। पेट की खराबी से बचने के लिए भोजन के साथ या बाद में एक गोली लें।",
      kn: "ಇದು ಮೆಟ್‌ಫಾರ್ಮಿನ್ 500 ಮಿಲಿಗ್ರಾಂ. ಮಧುಮೇಹದಲ್ಲಿ ರಕ್ತದ ಸಕ್ಕರೆ ನಿಯಂತ್ರಿಸಲು ಬಳಸಲಾಗುತ್ತದೆ. ಹೊಟ್ಟೆಯ ತೊಂದರೆ ತಪ್ಪಿಸಲು ಊಟದ ಜೊತೆ ಅಥವಾ ನಂತರ ಒಂದು ಮಾತ್ರೆ ತೆಗೆದುಕೊಳ್ಳಿ.",
      te: "ఇది మెట్‌ఫార్మిన్ 500 మిల్లీగ్రాములు. మధుమేహంలో రక్తంలో చక్కెరను నియంత్రించడానికి ఉపయోగిస్తారు. కడుపు నొప్పి రాకుండా ఉండటానికి భోజనంతో పాటు లేదా భోజనం తర్వాత ఒక టాబ్లెట్ తీసుకోండి."
    }
  },
  {
    id: "amlodipine",
    name: "Amlodipine",
    strength: "5 mg",
    purpose: {
      en: "High Blood Pressure",
      hi: "उच्च रक्तचाप (बीपी)",
      kn: "ಅಧಿಕ ರಕ್ತದೊತ್ತಡ (ಬಿಪಿ)",
      te: "అధిక రక్తపోటు (బీపీ)"
    },
    dosage: {
      en: "1 Tablet in the morning",
      hi: "सुबह 1 गोली",
      kn: "ಬೆಳಿಗ್ಗೆ 1 ಮಾತ್ರೆ",
      te: "ఉదయం 1 టాబ్లెట్"
    },
    timings: { morning: true, afternoon: false, night: false, food: "either" },
    warnings: {
      en: "May cause dizziness. Stand up slowly from sitting position.",
      hi: "चक्कर आ सकता है। बैठने की स्थिति से धीरे-धीरे उठें।",
      kn: "ತಲೆತಿರುಗುವಿಕೆ ಬರಬಹುದು. ಕುಳಿತ ಜಾಗದಿಂದ ನಿಧಾನವಾಗಿ ಎದ್ದೇಳಿ.",
      te: "తలతిరగడం సంభవించవచ్చు. కూర్చున్న స్థానం నుండి నెమ్మదిగా లేవండి."
    },
    sideEffects: {
      en: "Swelling in ankles, headache, tiredness.",
      hi: "टखनों में सूजन, सिरदर्द, थकान।",
      kn: "ಹಿಮ್ಮಡಿಯಲ್ಲಿ ಊತ, ತಲೆನೋವು, ಆಯಾಸ.",
      te: "మడమలలో వాపు, తలనొప్పి, అలసట."
    },
    doctorAdvice: {
      en: "Check BP regularly. Do not stop suddenly.",
      hi: "नियमित रूप से बीपी की जांच करें। अचानक दवा बंद न करें।",
      kn: "ಬಿಪಿ ನಿಯಮಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ. ಇದ್ದಕ್ಕಿದ್ದಂತೆ ನಿಲ್ಲಿಸಬೇಡಿ.",
      te: "బీపీని క్రమం తప్పకుండా తనిఖీ చేయండి. హఠాత్తుగా ఆపవద్దు."
    },
    image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=150&auto=format&fit=crop&q=60",
    voiceScripts: {
      en: "This is Amlodipine 5 milligram. Used for high blood pressure. Take one tablet daily, preferably in the morning, with or without food.",
      hi: "यह एम्लोडिपिन 5 मिलीग्राम है। इसका उपयोग उच्च रक्तचाप के लिए किया जाता है। भोजन के साथ या बिना, प्रतिदिन एक गोली लें, अधिमानतः सुबह के समय।",
      kn: "ಇದು ಆಮ್ಲೋಡಿಪೈನ್ 5 ಮಿಲಿಗ್ರಾಂ. ರಕ್ತದೊತ್ತಡ ನಿಯಂತ್ರಣಕ್ಕಾಗಿ ಬಳಸಲಾಗುತ್ತದೆ. ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ ಊಟಕ್ಕೆ ಮುಂಚೆ ಅಥವಾ ನಂತರ ಒಂದು ಮಾತ್ರೆ ತೆಗೆದುಕೊಳ್ಳಿ.",
      te: "ఇది ఆమ్లోడిపైన్ 5 మిల్లీగ్రాములు. రక్తపోటు నియంత్రణ కోసం ఉపయోగిస్తారు. ప్రతిరోజూ ఉదయం భోజనంతో లేదా భోజనం లేకుండా ఒక టాబ్లెట్ తీసుకోండి."
    }
  },
  {
    id: "aspirin",
    name: "Aspirin",
    strength: "75 mg",
    purpose: {
      en: "Heart Attack Prevention / Blood Thinner",
      hi: "दिल के दौरे से बचाव / खून पतला करना",
      kn: "ಹೃದಯಾಘಾತ ತಡೆಗಟ್ಟುವಿಕೆ / ರಕ್ತ ತೆಳುಗೊಳಿಸುವುದು",
      te: "గుండెపోటు నివారణ / రక్తాన్ని పలచబరచడం"
    },
    dosage: {
      en: "1 Tablet after food once daily",
      hi: "भोजन के बाद प्रतिदिन एक बार 1 गोली",
      kn: "ಊಟದ ನಂತರ ದಿನಕ್ಕೆ ಒಂದು ಬಾರಿ 1 ಮಾತ್ರೆ",
      te: "భోజనం తర్వాత రోజుకు ఒకసారి 1 టాబ్లెట్"
    },
    timings: { morning: true, afternoon: false, night: false, food: "after" },
    warnings: {
      en: "Do not take on empty stomach. Watch for dark stools.",
      hi: "खाली पेट न लें। गहरे रंग के मल पर ध्यान दें।",
      kn: "ಖಾಲಿ ಹೊಟ್ಟೆಯಲ್ಲಿ ತೆಗೆದುಕೊಳ್ಳಬೇಡಿ. ಕಪ್ಪು ಮಲದ ಬಗ್ಗೆ ಎಚ್ಚರವಿರಲಿ.",
      te: "ఖాళీ కడుపుతో తీసుకోవద్దు. నల్లటి మలం వస్తే గమనించండి."
    },
    sideEffects: {
      en: "Stomach irritation, increased bleeding risk.",
      hi: "पेट में जलन, रक्तस्राव का बढ़ा हुआ खतरा।",
      kn: "ಹೊಟ್ಟೆಯ ಕಿರಿಕಿರಿ, ರಕ್ತಸ್ರಾವದ ಅಪಾಯ ಹೆಚ್ಚಳ.",
      te: "కడుపు మంట, రక్తస్రావం అయ్యే ప్రమాదం పెరగడం."
    },
    doctorAdvice: {
      en: "Inform surgeon/dentist about this before surgery.",
      hi: "सर्जरी से पहले सर्जन या दंत चिकित्सक को इसके बारे में सूचित करें।",
      kn: "ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಗೆ ಮುನ್ನ ವೈದ್ಯರಿಗೆ ಅಥವಾ ದಂತವೈದ್ಯರಿಗೆ ಈ ಬಗ್ಗೆ ತಿಳಿಸಿ.",
      te: "సర్జరీకి ముందు దీని గురించి సర్జన్ లేదా దంతవైద్యునికి తెలియజేయండి."
    },
    image: "https://images.unsplash.com/photo-1628771065518-0d82f15e8562?w=150&auto=format&fit=crop&q=60",
    voiceScripts: {
      en: "This is Aspirin 75 milligram. Used to prevent heart attacks by thinning the blood. Take one tablet daily after food as prescribed.",
      hi: "यह एस्पिरिन 75 मिलीग्राम है। इसका उपयोग रक्त को पतला करके दिल के दौरे को रोकने के लिए किया जाता है। डॉक्टर की सलाह के अनुसार भोजन के बाद प्रतिदिन एक गोली लें।",
      kn: "ಇದು ಆಸ್ಪಿರಿನ್ 75 ಮಿಲಿಗ್ರಾಂ. ರಕ್ತವನ್ನು ತೆಳುಗೊಳಿಸುವ ಮೂಲಕ ಹೃದಯಾಘಾತ ತಡೆಯಲು ಬಳಸಲಾಗುತ್ತದೆ. ಪ್ರತಿದಿನ ಊಟದ ನಂತರ ಒಂದು ಮಾತ್ರೆ ತೆಗೆದುಕೊಳ್ಳಿ.",
      te: "ఇది ఆస్పిరిన్ 75 మిల్లీగ్రాములు. రక్తాన్ని పలచబరచడం ద్వారా గుండెపోటును నివారించడానికి ఉపయోగిస్తారు. వైద్యుల సలహా మేరకు ప్రతిరోజూ భోజనం తర్వాత ఒక టాబ్లెట్ తీసుకోండి."
    }
  },
  {
    id: "omeprazole",
    name: "Omeprazole",
    strength: "20 mg",
    purpose: {
      en: "Acidity, Heartburn & Gas",
      hi: "एसिडिटी, सीने में जलन और गैस",
      kn: "ಅಸಿಡಿಟಿ, ಎದೆಯುರಿ ಮತ್ತು ಗ್ಯಾಸ್",
      te: "ఎసిడిటీ, గుండెల్లో మంట మరియు గ్యాస్"
    },
    dosage: {
      en: "1 Capsule on empty stomach in the morning",
      hi: "सुबह खाली पेट 1 कैप्सूल",
      kn: "ಬೆಳಿಗ್ಗೆ ಖಾಲಿ ಹೊಟ್ಟೆಯಲ್ಲಿ 1 ಕ್ಯಾಪ್ಸುಲ್",
      te: "ఉదయం ఖాళీ కడుపుతో 1 క్యాప్సూల్"
    },
    timings: { morning: true, afternoon: false, night: false, food: "before" },
    warnings: {
      en: "Take at least 30 minutes before breakfast.",
      hi: "नाश्ते से कम से कम 30 मिनट पहले लें।",
      kn: "ಉಪಾಹಾರಕ್ಕೆ ಕನಿಷ್ಠ 30 ನಿಮಿಷಗಳ ಮೊದಲು ತೆಗೆದುಕೊಳ್ಳಿ.",
      te: "టిఫిన్ కంటే కనీసం 30 నిమిషాల ముందు తీసుకోండి."
    },
    sideEffects: {
      en: "Headache, mild diarrhea, stomach pain.",
      hi: "सिरदर्द, हल्का दस्त, पेट दर्द।",
      kn: "ತಲೆನೋವು, ಸೌಮ್ಯ ಭೇದಿ, ಹೊಟ್ಟೆ ನೋವು.",
      te: "తలనొప్పి, స్వల్ప విరేచనాలు, కడుపు నొప్పి."
    },
    doctorAdvice: {
      en: "Do not use long term without medical advice.",
      hi: "चिकित्सीय सलाह के बिना लंबे समय तक उपयोग न करें।",
      kn: "ವೈದ್ಯರ ಸಲಹೆಯಿಲ್ಲದೆ ದೀರ್ಘಕಾಲ ಬಳಸಬೇಡಿ.",
      te: "వైద్యుల సలహా లేకుండా ఎక్కువ కాలం ఉపయోగించవద్దు."
    },
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=150&auto=format&fit=crop&q=60",
    voiceScripts: {
      en: "This is Omeprazole 20 milligram. Used for acidity, heartburn, and stomach ulcers. Take one capsule in the morning on an empty stomach, at least thirty minutes before breakfast.",
      hi: "यह ओमेप्राजोल 20 मिलीग्राम है। इसका उपयोग एसिडिटी, सीने में जलन और पेट के अल्सर के लिए किया जाता है। सुबह खाली पेट, नाश्ते से कम से कम तीस मिनट पहले एक कैप्सूल लें।",
      kn: "ಇದು ಒಮೆಪ್ರಜೋಲ್ 20 ಮಿಲಿಗ್ರಾಂ. ಅಸಿಡಿಟಿ, ಎದೆಯುರಿ ಮತ್ತು ಹೊಟ್ಟೆಯ ಹುಣ್ಣುಗಳಿಗಾಗಿ ಬಳಸಲಾಗುತ್ತದೆ. ಬೆಳಿಗ್ಗೆ ಉಪಾಹಾರಕ್ಕೆ ಕನಿಷ್ಠ 30 ನಿಮಿಷಗಳ ಮೊದಲು ಖಾಲಿ ಹೊಟ್ಟೆಯಲ್ಲಿ ಒಂದು ಕ್ಯಾಪ್ಸುಲ್ ತೆಗೆದುಕೊಳ್ಳಿ.",
      te: "ఇది ఒమెప్రజోల్ 20 మిల్లీగ్రాములు. ఎసిడిటీ, గుండెల్లో మంట మరియు కడుపు పూతలకు ఉపయోగిస్తారు. ఉదయం టిఫిన్ కంటే కనీసం 30 నిమిషాల ముందు ఖాళీ కడుపుతో ఒక క్యాప్సూల్ తీసుకోండి."
    }
  },
  {
    id: "cetirizine",
    name: "Cetirizine",
    strength: "10 mg",
    purpose: {
      en: "Allergy, Cold & Itching",
      hi: "एलर्जी, सर्दी और खुजली",
      kn: "ಅಲರ್ಜಿ, ನೆಗಡಿ ಮತ್ತು ತುರಿಕೆ",
      te: "అలర్జీ, జలుబు మరియు దురద"
    },
    dosage: {
      en: "1 Tablet at night before sleep",
      hi: "रात को सोने से पहले 1 गोली",
      kn: "ರಾತ್ರಿ ಮಲಗುವ ಮುನ್ನ 1 ಮಾತ್ರೆ",
      te: "రాత్రి పడుకునే ముందు 1 టాబ్లెట్"
    },
    timings: { morning: false, afternoon: false, night: true, food: "either" },
    warnings: {
      en: "Causes drowsiness. Do not drive or operate machinery.",
      hi: "नींद आती है। वाहन न चलाएं या मशीनरी का संचालन न करें।",
      kn: "ತೂಕಡಿಕೆ ತರಬಹುದು. ವಾಹನ ಚಾಲನೆ ಮಾಡಬೇಡಿ.",
      te: "నిద్రను కలిగిస్తుంది. వాహనాలు నడపవద్దు లేదా యంత్రాలు ఉపయోగించవద్దు."
    },
    sideEffects: {
      en: "Sleepiness, dry mouth, tiredness.",
      hi: "नींद आना, मुंह सूखना, थकान।",
      kn: "ನಿದ್ದೆ ಬರುವುದು, ಒಣ ಬಾಯಿ, ಆಯಾಸ.",
      te: "మత్తుగా ఉండటం, నోరు ఎండిపోవడం, అలసట."
    },
    doctorAdvice: {
      en: "Avoid taking with alcohol or sleeping pills.",
      hi: "शराब या नींद की गोलियों के साथ लेने से बचें।",
      kn: "ಮದ್ಯಪಾನ ಅಥವಾ ನಿದ್ದೆ ಮಾತ್ರೆಗಳೊಂದಿಗೆ ತೆಗೆದುಕೊಳ್ಳುವುದನ್ನು ತಪ್ಪಿಸಿ.",
      te: "మద్యంతో లేదా నిద్ర మాత్రలతో కలిపి తీసుకోవద్దు."
    },
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=150&auto=format&fit=crop&q=60",
    voiceScripts: {
      en: "This is Cetirizine 10 milligram. Used for allergies, running nose, sneezing, and itching. Take one tablet at night before sleeping, as it may cause drowsiness.",
      hi: "यह सेटिरिज़िन 10 मिलीग्राम है। इसका उपयोग एलर्जी, बहती नाक, छींकने और खुजली के लिए किया जाता है। रात को सोने से पहले एक गोली लें, क्योंकि इससे नींद आ सकती है।",
      kn: "ಇದು ಸೆಟಿರಿಜಿನ್ 10 ಮಿಲಿಗ್ರಾಂ. ಅಲರ್ಜಿ, ನೆಗಡಿ, ಸೀನು ಮತ್ತು ತುರಿಕೆಗೆ ಬಳಸಲಾಗುತ್ತದೆ. ರಾತ್ರಿ ಮಲಗುವ ಮುನ್ನ ಒಂದು ಮಾತ್ರೆ ತೆಗೆದುಕೊಳ್ಳಿ, ಇದು ತೂಕಡಿಕೆ ತರಬಹುದು.",
      te: "ఇది సెటిరిజిన్ 10 మిల్లీగ్రాములు. అలర్జీలు, జలుబు, తుమ్ములు మరియు దురదలకు ఉపయోగిస్తారు. రాత్రి పడుకునే ముందు ఒక టాబ్లెట్ తీసుకోండి, ఇది నిద్రను కలిగిస్తుంది."
    }
  },
  {
    id: "thyroxine",
    name: "Thyroxine",
    strength: "50 mcg",
    purpose: {
      en: "Thyroid Control",
      hi: "थायराइड नियंत्रण",
      kn: "ಥೈರಾಯ್ಡ್ ನಿಯಂತ್ರಣ",
      te: "థైరాయిడ్ నియంత్రణ"
    },
    dosage: {
      en: "1 Tablet early morning on empty stomach",
      hi: "सुबह जल्दी खाली पेट 1 गोली",
      kn: "ಮುಂಜಾನೆ ಖಾಲಿ ಹೊಟ್ಟೆಯಲ್ಲಿ 1 ಮಾತ್ರೆ",
      te: "ఉదయం ఖాళీ కడుపుతో 1 టాబ్లెట్"
    },
    timings: { morning: true, afternoon: false, night: false, food: "before" },
    warnings: {
      en: "Take with plain water. Do not eat/drink tea for 1 hour.",
      hi: "सादे पानी के साथ लें। 1 घंटे तक चाय या भोजन न लें।",
      kn: "ಸಾಮಾನ್ಯ ನೀರಿನೊಂದಿಗೆ ತೆಗೆದುಕೊಳ್ಳಿ. 1 ಗಂಟೆಯವರೆಗೆ ಚಹಾ ಅಥವಾ ಆಹಾರ ಸೇವಿಸಬೇಡಿ.",
      te: "మంచినీటితో తీసుకోండి. 1 గంట వరకు టీ లేదా ఆహారం తీసుకోవద్దు."
    },
    sideEffects: {
      en: "Heart palpitations, nervousness, sweating (if dose high).",
      hi: "दिल की धड़कन तेज होना, घबराहट, पसीना (यदि खुराक अधिक हो)।",
      kn: "ಹೃದಯ ಬಡಿತ ಹೆಚ್ಚಳ, ಹೆದರಿಕೆ, ಬೆವರುವುದು (ಪ್ರಮಾಣ ಹೆಚ್ಚಾದರೆ).",
      te: "గుండె వేగంగా కొట్టుకోవడం, ఆందోళన, చెమటలు (మోతాదు ఎక్కువైతే)."
    },
    doctorAdvice: {
      en: "Do blood test for TSH every 3 to 6 months.",
      hi: "हर 3 से 6 महीने में टीएसएच (TSH) के लिए रक्त परीक्षण करें।",
      kn: "ಪ್ರತಿ 3 ರಿಂದ 6 ತಿಂಗಳಿಗೊಮ್ಮೆ ಥೈರಾಯ್ಡ್ ರಕ್ತ ಪರೀಕ್ಷೆ ಮಾಡಿಸಿ.",
      te: "ప్రతి 3 నుండి 6 నెలలకోసారి థైరాయిడ్ రక్త పరీక్ష చేయించుకోండి."
    },
    image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=150&auto=format&fit=crop&q=60",
    voiceScripts: {
      en: "This is Thyroxine 50 microgram. Used for underactive thyroid gland. Take one tablet early in the morning on an empty stomach with water. Do not eat anything for one hour after taking it.",
      hi: "यह थायरोक्सिन 50 माइक्रोग्राम है। इसका उपयोग थायरॉयड ग्रंथि के कम सक्रिय होने पर किया जाता है। सुबह जल्दी खाली पेट पानी के साथ एक गोली लें। इसे लेने के बाद एक घंटे तक कुछ न खाएं।",
      kn: "ಇದು ಥೈರಾಕ್ಸಿನ್ 50 ಮೈಕ್ರೋಗ್ರಾಂ. ಥೈರಾಯ್ಡ್ ಕೊರತೆಗೆ ಬಳಸಲಾಗುತ್ತದೆ. ಬೆಳಿಗ್ಗೆ ಎದ್ದ ತಕ್ಷಣ ಖಾಲಿ ಹೊಟ್ಟೆಯಲ್ಲಿ ನೀರಿನೊಂದಿಗೆ ಒಂದು ಮಾತ್ರೆ ತೆಗೆದುಕೊಳ್ಳಿ. ತೆಗೆದುಕೊಂಡ ನಂತರ ಒಂದು ಗಂಟೆಯವರೆಗೆ ಏನನ್ನೂ ತಿನ್ನಬೇಡಿ.",
      te: "ఇది థైరాక్సిన్ 50 మైక్రోగ్రాములు. థైరాయిడ్ లోపం కోసం ఉపయోగిస్తారు. ఉదయం లేచిన వెంటనే ఖాళీ కడుపుతో నీటితో ఒక టాబ్లెట్ తీసుకోండి. దీనిని తీసుకున్న తర్వాత ఒక గంట వరకు ఏమీ తినవద్దు."
    }
  },
  {
    id: "atorvastatin",
    name: "Atorvastatin",
    strength: "10 mg",
    purpose: {
      en: "Cholesterol Control",
      hi: "कोलेस्ट्रॉल नियंत्रण",
      kn: "ಕೊಲೆಸ್ಟ್ರಾಲ್ ನಿಯಂತ್ರಣ",
      te: "కొలెస్ట్రాల్ నియంత్రణ"
    },
    dosage: {
      en: "1 Tablet at bedtime once daily",
      hi: "सोते समय दिन में एक बार 1 गोली",
      kn: "ರಾತ್ರಿ ಮಲಗುವ ಮುನ್ನ ದಿನಕ್ಕೆ ಒಂದು ಬಾರಿ 1 ಮಾತ್ರೆ",
      te: "రాత్రి పడుకునే ముందు రోజుకు ఒకసారి 1 టాబ్లెట్"
    },
    timings: { morning: false, afternoon: false, night: true, food: "either" },
    warnings: {
      en: "Avoid grapefruit juice. Inform doctor if muscle pain occurs.",
      hi: "चकोतरा (ग्रेपफ्रूट) के रस से बचें। मांसपेशियों में दर्द होने पर डॉक्टर को बताएं।",
      kn: "ದ್ರಾಕ್ಷಿ ಹಣ್ಣಿನ ರಸ ತಪ್ಪಿಸಿ. ಮಾಂಸಖಂಡಗಳ ನೋವು ಬಂದರೆ ವೈದ್ಯರಿಗೆ ತಿಳಿಸಿ.",
      te: "గ్రేప్‌ఫ్రూట్ రసం తీసుకోవద్దు. కండరాల నొప్పి వస్తే వైద్యుడికి చెప్పండి."
    },
    sideEffects: {
      en: "Headache, muscle ache, mild stomach upset.",
      hi: "सिरदर्द, मांसपेशियों में दर्द, हल्का पेट खराब होना।",
      kn: "ತಲೆನೋವು, ಸ್ನಾಯು ನೋವು, ಸೌಮ್ಯ ಹೊಟ್ಟೆ ನೋವು.",
      te: "తలనొప్పి, కండరాల నొప్పులు, కడుపులో అసౌకర్యం."
    },
    doctorAdvice: {
      en: "Avoid heavy, fatty food for best cholesterol control.",
      hi: "बेहतर कोलेस्ट्रॉल नियंत्रण के लिए भारी, वसायुक्त भोजन से बचें।",
      kn: "ಉತ್ತಮ ಫಲಿತಾಂಶಕ್ಕಾಗಿ ಎಣ್ಣೆ ಮತ್ತು ಕೊಬ್ಬಿನ ಆಹಾರವನ್ನು ಕಡಿಮೆ ಮಾಡಿ.",
      te: "ఉత్తమ కొలెస్ట్రాల్ నియంత్రణ కోసం కొవ్వు పదార్ధాలను తగ్గించండి."
    },
    image: "https://images.unsplash.com/photo-1550572017-edd951b55104?w=150&auto=format&fit=crop&q=60",
    voiceScripts: {
      en: "This is Atorvastatin 10 milligram. Used to lower bad cholesterol and prevent heart diseases. Take one tablet daily, usually in the evening or at bedtime, with or without food.",
      hi: "यह एटोरवास्टेटिन 10 मिलीग्राम है। इसका उपयोग खराब कोलेस्ट्रॉल को कम करने और हृदय रोगों को रोकने के लिए किया जाता है। भोजन के साथ या बिना, आमतौर पर शाम को या सोते समय प्रतिदिन एक गोली लें।",
      kn: "ಇದು ಅಟೋರ್ವಾಸ್ಟಾಟಿನ್ 10 ಮಿಲಿಗ್ರಾಂ. ಕೆಟ್ಟ ಕೊಲೆಸ್ಟ್ರಾಲ್ ಕಡಿಮೆ ಮಾಡಲು ಮತ್ತು ಹೃದಯ ಕಾಯಿಲೆ ತಡೆಯಲು ಬಳಸಲಾಗುತ್ತದೆ. ಪ್ರತಿದಿನ ರಾತ್ರಿ ಮಲಗುವ ಮುನ್ನ ಒಂದು ಮಾತ್ರೆ ತೆಗೆದುಕೊಳ್ಳಿ.",
      te: "ఇది అటోర్వాస్టాటిన్ 10 మిల్లీగ్రాములు. చెడు కొలెస్ట్రాల్‌ను తగ్గించడానికి మరియు గుండె జబ్బులను నివారించడానికి ఉపయోగిస్తారు. ప్రతిరోజూ రాత్రి పడుకునే ముందు ఒక టాబ్లెట్ తీసుకోండి."
    }
  },
  {
    id: "salbutamol",
    name: "Salbutamol",
    strength: "4 mg",
    purpose: {
      en: "Asthma / Breathing Ease",
      hi: "अस्थमा / सांस लेने में आसानी",
      kn: "ಅಸ್ತಮಾ / ಉಸಿರಾಟದ ಸುಲಭತೆ",
      te: "ఆస్తమా / శ్వాస తీసుకోవడం సులభతరం"
    },
    dosage: {
      en: "1 Tablet up to 3 times daily, as prescribed",
      hi: "डॉक्टर के पर्चे के अनुसार दिन में 3 बार तक 1 गोली",
      kn: "ವೈದ್ಯರ ಸಲಹೆಯಂತೆ ದಿನಕ್ಕೆ 3 ಬಾರಿಯವರೆಗೆ 1 ಮಾತ್ರೆ",
      te: "వైద్యుల సలహా మేరకు రోజుకు 3 సార్లు 1 టాబ్లెట్"
    },
    timings: { morning: true, afternoon: true, night: true, food: "either" },
    warnings: {
      en: "May cause minor hand trembling or faster heartbeat.",
      hi: "हाथों में कंपन या दिल की धड़कन तेज हो सकती है।",
      kn: "ಕೈ ನಡುಕ ಅಥವಾ ಹೃದಯ ಬಡಿತ ಹೆಚ್ಚಾಗಬಹುದು.",
      te: "చేతులు వణకడం లేదా గుండె వేగంగా కొట్టుకోవడం సంభవించవచ్చు."
    },
    sideEffects: {
      en: "Tremor, headache, muscle cramps.",
      hi: "कंपकंपी, सिरदर्द, मांसपेशियों में ऐंठन।",
      kn: "ನಡುಕ, ತಲೆನೋವು, ಸ್ನಾಯು ಸೆಳೆತ.",
      te: "వణుకు, తలనొప్పి, కండరాల తిమ్మిరి."
    },
    doctorAdvice: {
      en: "Use inhaler instead for faster relief if prescribed.",
      hi: "तेजी से राहत के लिए डॉक्टर द्वारा बताए जाने पर इनहेलर का उपयोग करें।",
      kn: "ತ್ವರಿತ ಪರಿಹಾರಕ್ಕಾಗಿ ವೈದ್ಯರು ಸೂಚಿಸಿದರೆ ಇನ್ಹೇಲರ್ ಬಳಸಿ.",
      te: "త్వరిత ఉపశమనం కోసం డాక్టర్ సూచించిన ఇన్హేలర్ ఉపయోగించండి."
    },
    image: "https://images.unsplash.com/photo-1628771065518-0d82f15e8562?w=150&auto=format&fit=crop&q=60",
    voiceScripts: {
      en: "This is Salbutamol 4 milligram. Used to treat breathing difficulties and asthma. Take one tablet when needed or as prescribed by your doctor. It may cause mild hand shaking.",
      hi: "यह साल्बुटामोल 4 मिलीग्राम है। इसका उपयोग सांस लेने में कठिनाई और अस्थमा के इलाज के लिए किया जाता है। आवश्यकता होने पर या डॉक्टर की सलाह के अनुसार एक गोली लें। इससे हाथों में हल्की कंपन हो सकती है।",
      kn: "ಇದು ಸಾಲ್ಬುಟಮಾಲ್ 4 ಮಿಲಿಗ್ರಾಂ. ಉಸಿರಾಟದ ತೊಂದರೆ ಮತ್ತು ಅಸ್ತಮಾ ಚಿಕಿತ್ಸೆಗೆ ಬಳಸಲಾಗುತ್ತದೆ. ಅವಶ್ಯಕತೆ ಇದ್ದಾಗ ಅಥವಾ ವೈದ್ಯರು ಸೂಚಿಸಿದಂತೆ ಒಂದು ಮಾತ್ರೆ ತೆಗೆದುಕೊಳ್ಳಿ. ಇದು ಕೈ ನಡುಕಕ್ಕೆ ಕಾರಣವಾಗಬಹುದು.",
      te: "ఇది సాల్బుటమాల్ 4 మిల్లీగ్రాములు. శ్వాస తీసుకోవడంలో ఇబ్బంది మరియు ఆస్తమా చికిత్స కోసం ఉపయోగిస్తారు. అవసరమైనప్పుడు లేదా వైద్యుల సలహా మేరకు ఒక టాబ్లెట్ తీసుకోండి. ఇది చేతులు వణకడానికి దారితీయవచ్చు."
    }
  },
  {
    id: "atenolol",
    name: "Atenolol",
    strength: "50 mg",
    purpose: {
      en: "Blood Pressure / Heart Rate Control",
      hi: "ब्लड प्रेशर / हृदय गति नियंत्रण",
      kn: "ರಕ್ತದೊತ್ತಡ / ಹೃದಯ ಬಡಿತ ನಿಯಂತ್ರಣ",
      te: "రక్తపోటు / గుండె కొట్టుకునే వేగం నియంత్రణ"
    },
    dosage: {
      en: "1 Tablet in the morning",
      hi: "सुबह 1 गोली",
      kn: "ಬೆಳಿಗ್ಗೆ 1 ಮಾತ್ರೆ",
      te: "ఉదయం 1 టాబ్లెట్"
    },
    timings: { morning: true, afternoon: false, night: false, food: "before" },
    warnings: {
      en: "Do not stop taking suddenly. May cause cold hands/feet.",
      hi: "अचानक लेना बंद न करें। हाथ-पैर ठंडे हो सकते हैं।",
      kn: "ಇದ್ದಕ್ಕಿದ್ದಂತೆ ನಿಲ್ಲಿಸಬೇಡಿ. ಕೈ ಮತ್ತು ಕಾಲುಗಳು ತಣ್ಣಗಾಗಬಹುದು.",
      te: "హఠాత్తుగా ఆపవద్దు. చేతులు మరియు కాళ్లు చల్లబడవచ్చు."
    },
    sideEffects: {
      en: "Slow heart rate, fatigue, dizziness.",
      hi: "धीमी हृदय गति, थकान, चक्कर आना।",
      kn: "ಕಡಿಮೆ ಹೃದಯ ಬಡಿತ, ಸುಸ್ತು, ತಲೆತಿರುಗುವಿಕೆ.",
      te: "గుండె నిదానంగా కొట్టుకోవడం, అలసట, తలతిరగడం."
    },
    doctorAdvice: {
      en: "Monitor pulse rate regularly. Consult doctor if below 50.",
      hi: "नियमित रूप से नाड़ी की गति की निगरानी करें। 50 से कम होने पर डॉक्टर से सलाह लें।",
      kn: "ನಾಡಿ ಬಡಿತವನ್ನು ನಿಯಮಿತವಾಗಿ ಗಮನಿಸಿ. 50 ಕ್ಕಿಂತ ಕಡಿಮೆಯಾದರೆ ವೈದ್ಯರನ್ನು ಕಾಣಿ.",
      te: "నాడి వేగాన్ని క్రమం తప్పకుండా గమనించండి. 50 కంటే తగ్గితే వైద్యుడిని సంప్రదించండి."
    },
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=150&auto=format&fit=crop&q=60",
    voiceScripts: {
      en: "This is Atenolol 50 milligram. Used to treat high blood pressure and irregular heartbeats. Take one tablet in the morning, at the same time every day, before or after food.",
      hi: "यह एटेनोलोल 50 मिलीग्राम है। इसका उपयोग उच्च रक्तचाप और अनियमित दिल की धड़कन के इलाज के लिए किया जाता है। भोजन से पहले या बाद में, हर दिन एक ही समय पर सुबह एक गोली लें।",
      kn: "ಇದು ಅಟೆನೊಲೊಲ್ 50 ಮಿಲಿಗ್ರಾಂ. ರಕ್ತದೊತ್ತಡ ಮತ್ತು ಅನಿಯಮಿತ ಹೃದಯ ಬಡಿತದ ಚಿಕಿತ್ಸೆಗಾಗಿ ಬಳಸಲಾಗುತ್ತದೆ. ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ ಒಂದೇ ಸಮಯಕ್ಕೆ ಒಂದು ಮಾತ್ರೆ ತೆಗೆದುಕೊಳ್ಳಿ.",
      te: "ఇది అటెనోలాల్ 50 మిల్లీగ్రాములు. రోడ్డుపోటు మరియు క్రమరహిత గుండె కొట్టుకోవడం చికిత్స కోసం ఉపయోగిస్తారు. ప్రతిరోజూ ఉదయం ఒకే సమయానికి ఒక టాబ్లెట్ తీసుకోండి."
    }
  }
];

const translations = {
  en: {
    welcome: "Welcome. I will help you identify your medicine. Please show the medicine strip to the camera.",
    homeAnnounce: "What would you like to do? You can scan a medicine, check reminders, or view saved medicines.",
    speakNow: "Please speak now: Yes, No, Repeat, or Back.",
    emergencyAnnounce: "Emergency options are available. You can call your caregiver, doctor, or an ambulance.",
    reminderCreated: "Reminder created successfully.",
    medicineSaved: "Medicine saved. Reminder created.",
    scanAgain: "Please scan again.",
    saveQuery: "Would you like to save this medicine?",
    savingBtn: "Saving...",
    yesBtn: "Yes",
    noBtn: "No",
    repeatBtn: "Repeat Voice",
    scanTitle: "Scan Medicine",
    savedTitle: "My Medicines",
    remindersTitle: "Reminders",
    caregiverTitle: "Caregiver Mode",
    settingsTitle: "Settings",
    emergencyTitle: "Emergency Help",
    dosageTime: "Dosage Timeline",
    morning: "Morning",
    afternoon: "Afternoon",
    night: "Night",
    beforeFood: "Before Food",
    afterFood: "After Food",
    warnings: "Warnings",
    sideEffects: "Side Effects",
    doctorAdvice: "Doctor's Advice",
    backBtn: "Back",
    deleteBtn: "Delete",
    addMed: "Add Medicine",
    saveSuccess: "Saved!",
    deleteSuccess: "Deleted successfully",
    volume: "Volume",
    voiceSpeed: "Voice Speed",
    darkMode: "Dark Mode",
    offlineDb: "Offline Database Update",
    updated: "Database is up to date",
    offlineMode: "Offline Mode Status",
    active: "Active (Working Offline)",
    about: "About MedVoice AI",
    aboutText: "Voice-first smart medical assistant designed for illiterate and elderly users. Works completely offline.",
    statusSyncing: "Syncing when internet is available...",
    cameraPrompt: "Align medicine strip in the green frame",
    processing: "Processing OCR...",
    noCamera: "Camera feed not available. Use Simulated Scan below.",
    simulateSelect: "Select Medicine to Simulate",
    ocrSuccess: "Medicine identified successfully!",
    nextReminder: "Next: Today",
    reminderAlert: "It is time to take your ",
    caregiverDesc: "Add, Edit, and Manage medicine database and history log",
    historyTitle: "Patient History Logs",
    addSuccessVoice: "New medicine added to database.",
    callCaregiver: "Call Caregiver",
    callDoctor: "Call Doctor",
    callAmbulance: "Call Ambulance",
    calling: "Calling...",
    speechNotSupported: "Speech synthesis or recognition is not supported in this browser. Please use the onscreen buttons.",
    listening: "Listening for voice command...",
    stopListening: "Voice recognition stopped."
  },
  hi: {
    welcome: "स्वागत है। मैं आपकी दवा की पहचान करने में आपकी मदद करूँगा। कृपया दवा की पट्टी को कैमरे में दिखाएं।",
    homeAnnounce: "आप क्या करना चाहेंगे? आप दवा को स्कैन कर सकते हैं, रिमाइंडर देख सकते हैं, या बचाई हुई दवाएं देख सकते हैं।",
    speakNow: "कृपया अब बोलें: हाँ, नहीं, फिर से, या वापस।",
    emergencyAnnounce: "आपातकालीन विकल्प उपलब्ध हैं। आप अपने देखभालकर्ता, डॉक्टर या एम्बुलेंस को कॉल कर सकते हैं।",
    reminderCreated: "रिमाइंडर सफलतापूर्वक बन गया है।",
    medicineSaved: "दवा सुरक्षित कर ली गई है। रिमाइंडर बन गया है।",
    scanAgain: "कृपया फिर से स्कैन करें।",
    saveQuery: "क्या आप इस दवा को सहेजना चाहेंगे?",
    savingBtn: "सहेज रहे हैं...",
    yesBtn: "हाँ",
    noBtn: "नहीं",
    repeatBtn: "आवाज दोहराएं",
    scanTitle: "दवा स्कैन करें",
    savedTitle: "मेरी दवाएं",
    remindersTitle: "रिमाइंडर",
    caregiverTitle: "केयरगिवर मोड",
    settingsTitle: "सेटिंग्स",
    emergencyTitle: "आपातकालीन सहायता",
    dosageTime: "खुराक का समय",
    morning: "सुबह",
    afternoon: "दोपहर",
    night: "रात",
    beforeFood: "भोजन से पहले",
    afterFood: "भोजन के बाद",
    warnings: "चेतावनी",
    sideEffects: "दुष्प्रभाव",
    doctorAdvice: "डॉक्टर की सलाह",
    backBtn: "वापस",
    deleteBtn: "हटाएं",
    addMed: "दवा जोड़ें",
    saveSuccess: "सुरक्षित किया!",
    deleteSuccess: "सफलतापूर्वक हटाया गया",
    volume: "आवाज़",
    voiceSpeed: "आवाज़ की गति",
    darkMode: "डार्क मोड",
    offlineDb: "ऑफ़लाइन डेटाबेस अपडेट",
    updated: "डेटाबेस अपडेटेड है",
    offlineMode: "ऑफ़लाइन मोड स्थिति",
    active: "सक्रिय (ऑफ़लाइन काम कर रहा है)",
    about: "मेडवॉइस एआई के बारे में",
    aboutText: "अनपढ़ और बुजुर्ग उपयोगकर्ताओं के लिए डिज़ाइन किया गया वॉयस-फर्स्ट स्मार्ट मेडिकल सहायक। पूरी तरह से ऑफलाइन काम करता है।",
    statusSyncing: "इंटरनेट उपलब्ध होने पर सिंक किया जाएगा...",
    cameraPrompt: "दवा की पट्टी को हरे फ्रेम में संरेखित करें",
    processing: "ओसीआर प्रोसेसिंग...",
    noCamera: "कैमरा फीड उपलब्ध नहीं है। नीचे सिम्युलेटेड स्कैन का उपयोग करें।",
    simulateSelect: "सिम्युलेट करने के लिए दवा चुनें",
    ocrSuccess: "दवा की सफलतापूर्वक पहचान हो गई!",
    nextReminder: "अगला: आज",
    reminderAlert: "आपके दवा लेने का समय हो गया है: ",
    caregiverDesc: "दवा डेटाबेस और इतिहास लॉग जोड़ें, संपादित करें और प्रबंधित करें",
    historyTitle: "मरीज का इतिहास लॉग",
    addSuccessVoice: "डेटाबेस में नई दवा जोड़ी गई।",
    callCaregiver: "केयरगिवर को कॉल करें",
    callDoctor: "डॉक्टर को कॉल करें",
    callAmbulance: "एम्बुलेंस को कॉल करें",
    calling: "कॉल किया जा रहा है...",
    speechNotSupported: "इस ब्राउज़र में स्पीच सिंथेसिस या रिकग्निशन समर्थित नहीं है। कृपया ऑनस्क्रीन बटन का उपयोग करें।",
    listening: "आवाज कमांड सुन रहे हैं...",
    stopListening: "आवाज की पहचान बंद हो गई।"
  },
  kn: {
    welcome: "ಸ್ವಾಗತ. ನಿಮ್ಮ ಔಷಧಿಯನ್ನು ಗುರುತಿಸಲು ನಾನು ಸಹಾಯ ಮಾಡುತ್ತೇನೆ. ದಯವಿಟ್ಟು ಔಷಧಿಯ ಪಟ್ಟಿಯನ್ನು ಕ್ಯಾಮರಾಗೆ ತೋರಿಸಿ.",
    homeAnnounce: "ನೀವು ಏನು ಮಾಡಲು ಬಯಸುತ್ತೀರಿ? ನೀವು ಔಷಧಿಯನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಬಹುದು, ಜ್ಞಾಪನೆಗಳನ್ನು ಪರಿಶೀಲಿಸಬಹುದು ಅಥವಾ ಉಳಿಸಿದ ಔಷಧಿಗಳನ್ನು ನೋಡಬಹುದು.",
    speakNow: "ದಯವಿಟ್ಟು ಈಗ ಮಾತನಾಡಿ: ಹೌದು, ಇಲ್ಲ, ಮತ್ತೊಮ್ಮೆ, ಅಥವಾ ಹಿಂದೆ.",
    emergencyAnnounce: "ತುರ್ತು ಆಯ್ಕೆಗಳು ಲಭ್ಯವಿವೆ. ನಿಮ್ಮ ಆರೈಕೆದಾರರು, ವೈದ್ಯರು ಅಥವಾ ಅಂಬ್ಯುಲೆನ್ಸ್‌ಗೆ ಕರೆ ಮಾಡಬಹುದು.",
    reminderCreated: "ಜ್ಞಾಪನೆಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ರಚಿಸಲಾಗಿದೆ.",
    medicineSaved: "ಔಷಧಿಯನ್ನು ಉಳಿಸಲಾಗಿದೆ. ಜ್ಞಾಪನೆಯನ್ನು ರಚಿಸಲಾಗಿದೆ.",
    scanAgain: "ದಯವಿಟ್ಟು ಮತ್ತೊಮ್ಮೆ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ.",
    saveQuery: "ನೀವು ಈ ಔಷಧಿಯನ್ನು ಉಳಿಸಲು ಬಯಸುವಿರಾ?",
    savingBtn: "ಉಳಿಸಲಾಗುತ್ತಿದೆ...",
    yesBtn: "ಹೌದು",
    noBtn: "ಇಲ್ಲ",
    repeatBtn: "ಧ್ವನಿ ಪುನರಾವರ್ತಿಸಿ",
    scanTitle: "ಔಷಧಿ ಸ್ಕ್ಯಾನ್",
    savedTitle: "ನನ್ನ ಔಷಧಿಗಳು",
    remindersTitle: "ಜ್ಞಾಪನೆಗಳು",
    caregiverTitle: "ಆರೈಕೆದಾರರ ಮೋಡ್",
    settingsTitle: "ಸಂಯೋಜನೆಗಳು",
    emergencyTitle: "ತುರ್ತು ಸಹಾಯ",
    dosageTime: "ಔಷಧಿಯ ಸಮಯ",
    morning: "ಬೆಳಿಗ್ಗೆ",
    afternoon: "ಮಧ್ಯಾಹ್ನ",
    night: "ರಾತ್ರಿ",
    beforeFood: "ಊಟಕ್ಕೆ ಮುಂಚೆ",
    afterFood: "ಊಟದ ನಂತರ",
    warnings: "ಎಚ್ಚರಿಕೆಗಳು",
    sideEffects: "ಅಡ್ಡ ಪರಿಣಾಮಗಳು",
    doctorAdvice: "ವೈದ್ಯರ ಸಲಹೆ",
    backBtn: "ಹಿಂದೆ",
    deleteBtn: "ಅಳಿಸಿ",
    addMed: "ಔಷಧಿ ಸೇರಿಸಿ",
    saveSuccess: "ಉಳಿಸಲಾಗಿದೆ!",
    deleteSuccess: "ಯಶಸ್ವಿಯಾಗಿ ಅಳಿಸಲಾಗಿದೆ",
    volume: "ಧ್ವನಿ ಮಟ್ಟ",
    voiceSpeed: "ಧ್ವನಿ ವೇಗ",
    darkMode: "ಡಾರ್ಕ್ ಮೋಡ್",
    offlineDb: "ಆಫ್‌ಲೈನ್ ಡೇಟಾಬೇಸ್ ಅಪ್‌ಡೇಟ್",
    updated: "ಡೇಟಾಬೇಸ್ ನವೀಕೃತವಾಗಿದೆ",
    offlineMode: "ಆಫ್‌ಲೈನ್ ಮೋಡ್ ಸ್ಥಿತಿ",
    active: "ಸಕ್ರಿಯವಾಗಿದೆ (ಆಫ್‌ಲೈನ್ ಕೆಲಸ)",
    about: "ಮೆಡ್‌ವಾಯ್ಸ್ ಎಐ ಬಗ್ಗೆ",
    aboutText: "ಅನಕ್ಷರಸ್ಥರು ಮತ್ತು ವೃದ್ಧ ಬಳಕೆದಾರರಿಗಾಗಿ ವಿನ್ಯಾಸಗೊಳಿಸಲಾದ ಧ್ವನಿ-ಮೊದಲ ಸ್ಮಾರ್ಟ್ ವೈದ್ಯಕೀಯ ಸಹಾಯಕ. ಸಂಪೂರ್ಣವಾಗಿ ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ.",
    statusSyncing: "ಇಂಟರ್ನೆಟ್ ಲಭ್ಯವಿದ್ದಾಗ ಸಿಂಕ್ ಆಗುತ್ತದೆ...",
    cameraPrompt: "ಔಷಧಿಯ ಪಟ್ಟಿಯನ್ನು ಹಸಿರು ಚೌಕಟ್ಟಿನಲ್ಲಿ ಇರಿಸಿ",
    processing: "ಒಸಿಆರ್ ಪ್ರಕ್ರಿಯೆಯಲ್ಲಿದೆ...",
    noCamera: "ಕ್ಯಾಮೆರಾ ಲಭ್ಯವಿಲ್ಲ. ಕೆಳಗಿನ ಸಿಮ್ಯುಲೇಟೆಡ್ ಸ್ಕ್ಯಾನ್ ಬಳಸಿ.",
    simulateSelect: "ಸಿಮ್ಯುಲೇಟ್ ಮಾಡಲು ಔಷಧಿ ಆರಿಸಿ",
    ocrSuccess: "ಔಷಧಿಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಗುರುತಿಸಲಾಗಿದೆ!",
    nextReminder: "ಮುಂದಿನದು: ಇಂದು",
    reminderAlert: "ಔಷಧಿ ತೆಗೆದುಕೊಳ್ಳುವ ಸಮಯವಾಗಿದೆ: ",
    caregiverDesc: "ಔಷಧಿ ಡೇಟಾಬೇಸ್ ಮತ್ತು ಇತಿಹಾಸ ಲಾಗ್ ಸೇರಿಸಿ, ಸಂಪಾದಿಸಿ ಮತ್ತು ನಿರ್ವಹಿಸಿ",
    historyTitle: "ರೋಗಿಯ ಇತಿಹಾಸ ಲಾಗ್‌ಗಳು",
    addSuccessVoice: "ಡೇಟಾಬೇಸ್‌ಗೆ ಹೊಸ ಔಷಧಿಯನ್ನು ಸೇರಿಸಲಾಗಿದೆ.",
    callCaregiver: "ಆರೈಕೆದಾರರಿಗೆ ಕರೆ ಮಾಡಿ",
    callDoctor: "ವೈದ್ಯರಿಗೆ ಕರೆ ಮಾಡಿ",
    callAmbulance: "ಅಂಬ್ಯುಲೆನ್ಸ್ ಕರೆ ಮಾಡಿ",
    calling: "ಕರೆ ಮಾಡಲಾಗುತ್ತಿದೆ...",
    speechNotSupported: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಪ್ರಕ್ರಿಯೆ ಬೆಂಬಲಿಸುವುದಿಲ್ಲ. ದಯವಿಟ್ಟು ಪರದೆಯ ಮೇಲಿನ ಬಟನ್ ಬಳಸಿ.",
    listening: "ಧ್ವನಿ ಆಜ್ಞೆಗಾಗಿ ಆಲಿಸಲಾಗುತ್ತಿದೆ...",
    stopListening: "ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ನಿಲ್ಲಿಸಲಾಗಿದೆ."
  },
  te: {
    welcome: "స్వాగతం. మీ మందులను గుర్తించడంలో నేను మీకు సహాయం చేస్తాను. దయచేసి మందుల పట్టీని కెమెరాకు చూపించండి.",
    homeAnnounce: "మీరు ఏమి చేయాలనుకుంటున్నారు? మీరు మందును స్కాన్ చేయవచ్చు, రిమైండర్‌లను తనిఖీ చేయవచ్చు లేదా సేవ్ చేసిన మందులను చూడవచ్చు.",
    speakNow: "దయచేసి ఇప్పుడు మాట్లాడండి: అవును, కాదు, మళ్ళీ, లేదా వెనుకకు.",
    emergencyAnnounce: "అత్యవసర ఎంపికలు అందుబాటులో ఉన్నాయి. మీరు మీ కేర్ గివర్, డాక్టర్ లేదా అంబులెన్స్‌కు కాల్ చేయవచ్చు.",
    reminderCreated: "రిమైండర్ విజయవంతంగా సృష్టించబడింది.",
    medicineSaved: "మందు సేవ్ చేయబడింది. రిమైండర్ సృష్టించబడింది.",
    scanAgain: "దయచేసి మళ్ళీ స్కాన్ చేయండి.",
    saveQuery: "మీరు ఈ మందును సేవ్ చేయాలనుకుంటున్నారా?",
    savingBtn: "సేవ్ అవుతోంది...",
    yesBtn: "అవును",
    noBtn: "కాదు",
    repeatBtn: "వాయిస్ మళ్ళీ వినిపించు",
    scanTitle: "మందు స్కాన్ చేయండి",
    savedTitle: "నా మందులు",
    remindersTitle: "రిమైండర్లు",
    caregiverTitle: "కేర్ గివర్ మోడ్",
    settingsTitle: "సెట్టింగులు",
    emergencyTitle: "అत्यవసర సహాయం",
    dosageTime: "మందుల సమయ పట్టిక",
    morning: "ఉదయం",
    afternoon: "మధ్యాహ్నం",
    night: "రాత్రి",
    beforeFood: "భోజనానికి ముందు",
    afterFood: "భోజనం తర్వాత",
    warnings: "హెచ్చరికలు",
    sideEffects: "దుష్ప్రభావాలు",
    doctorAdvice: "వైద్యుడి సలహా",
    backBtn: "వెనుకకు",
    deleteBtn: "తొలగించు",
    addMed: "మందును జోడించు",
    saveSuccess: "సేవ్ చేయబడింది!",
    deleteSuccess: "విజయవంతంగా తొలగించబడింది",
    volume: "వాల్యూమ్",
    voiceSpeed: "వాయిస్ వేగం",
    darkMode: "డార్క్ మోడ్",
    offlineDb: "ఆఫ్‌లైన్ డేటాబేస్ అప్‌డేట్",
    updated: "డేటాబేస్ అప్‌డేట్ చేయబడింది",
    offlineMode: "ఆఫ్‌లైన్ మోడ్ స్థితి",
    active: "సక్రియంగా ఉంది (ఆఫ్‌లైన్ పని)",
    about: "మెడ్ వాయిస్ ఐ గురించి",
    aboutText: "అక్షరాస్యత లేని మరియు వృద్ధుల కోసం రూపొందించబడిన వాయిస్-ఫస్ట్ స్మార్ట్ మెడికల్ అసిస్టెంట్. పూర్తిగా ఆఫ్‌లైన్‌లో పనిచేస్తుంది.",
    statusSyncing: "ఇంటర్నెట్ అందుబాటులో ఉన్నప్పుడు సమకాలీకరించబడుతుంది...",
    cameraPrompt: "మందుల పట్టీని గ్రీన్ ఫ్రేమ్‌లో ఉంచండి",
    processing: "ఓసిఆర్ ప్రాసెసింగ్...",
    noCamera: "కెమెరా ఫీడ్ అందుబాటులో లేదు. క్రింది సిమ్యులేటెడ్ స్కాన్ ఉపయోగించండి.",
    simulateSelect: "సిమ్యులేట్ చేయడానికి మందును ఎంచుకోండి",
    ocrSuccess: "మందు విజయవంతంగా గుర్తించబడింది!",
    nextReminder: "తదుపరిది: ఈ రోజు",
    reminderAlert: "మీరు మందులు వేసుకునే సమయం అయింది: ",
    caregiverDesc: "మందుల డేటాబేస్ మరియు హిస్టరీ లాగ్‌ను జోడించండి, సవరించండి మరియు నిర్వహించండి",
    historyTitle: "రోగి చరిత్ర లాగ్స్",
    addSuccessVoice: "డేటాబేస్‌కు కొత్త మందు జోడించబడింది.",
    callCaregiver: "కేర్ గివర్ కి కాల్ చేయండి",
    callDoctor: "డాక్టర్ కి కాల్ చేయండి",
    callAmbulance: "అంబులెన్స్ కి కాల్ చేయండి",
    calling: "కాల్ అవుతోంది...",
    speechNotSupported: "ఈ బ్రౌజర్‌లో స్పీచ్ సింథసిస్ లేదా రికగ్నిషన్ సపోర్ట్ లేదు. దయచేసి ఆన్‌స్క్రీన్ బటన్‌లను ఉపయోగించండి.",
    listening: "వాయిస్ కమాండ్ కోసం వింటున్నాము...",
    stopListening: "వాయిస్ గుర్తింపు నిలిపివేయబడింది."
  }
};

// Make database and translations accessible globally
window.medicineDatabase = medicineDatabase;
window.translations = translations;
