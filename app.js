// MedVoice AI - Core Logic

// App State
let currentLanguage = 'en';
let navHistory = ['screen-home'];
let activeMed = null;
let savedMeds = [];
let alarmReminders = [];
let historyLogs = [];
let localDb = [];
let webcamStream = null;
let isSpeaking = false;
let autoSpeakTimeout = null;

// Speech synthesis and recognition instances
let voices = [];
let recognition = null;
let speakQueue = [];

// Initialize DOM Elements
document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

// App Initialization
function initApp() {
  // Load local database and merge custom meds
  loadDatabase();

  // Load Saved meds & Reminders
  loadSavedData();

  // Initialize Speech engines
  initSpeech();

  // Bind UI Events
  bindEvents();

  // Load Settings
  loadSettings();

  // Populate dynamic select boxes
  populateMedSelectors();

  // Render lists
  renderSavedMeds();
  renderReminders();
  renderHistory();

  // Start Splash Screen timer (2.5s)
  setTimeout(() => {
    // Navigate from splash to language screen
    showScreen('screen-language');
    speakWelcome();
  }, 2500);
}

// Load static & custom medicine database
function loadDatabase() {
  const customMedsRaw = localStorage.getItem('mv_custom_medicines');
  const customMeds = customMedsRaw ? JSON.parse(customMedsRaw) : [];
  localDb = [...medicineDatabase, ...customMeds];
}

// Load saved medicines and reminders
function loadSavedData() {
  const savedRaw = localStorage.getItem('mv_saved_medicines');
  savedMeds = savedRaw ? JSON.parse(savedRaw) : [];

  const remindersRaw = localStorage.getItem('mv_reminders');
  alarmReminders = remindersRaw ? JSON.parse(remindersRaw) : [];

  const logsRaw = localStorage.getItem('mv_history_logs');
  historyLogs = logsRaw ? JSON.parse(logsRaw) : [
    { text: "System initialized offline database", time: new Date().toLocaleTimeString() }
  ];
}

// Speech Systems Setup
function initSpeech() {
  // TTS Setup
  function populateVoices() {
    voices = window.speechSynthesis.getVoices();
  }
  populateVoices();
  if (window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = populateVoices;
  }

  // STT Setup
  if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    
    recognition.onstart = () => {
      console.log("Speech recognition active");
    };
    
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript.trim();
      console.log("Raw speech heard:", transcript);
      handleVoiceCommand(transcript);
    };

    recognition.onend = () => {
      document.getElementById('voice-mic-pill').style.display = 'none';
      document.getElementById('voice-mic-pill').classList.remove('listening');
    };

    recognition.onerror = (err) => {
      console.error("STT Error:", err);
      document.getElementById('voice-mic-pill').style.display = 'none';
    };
  } else {
    console.warn("SpeechRecognition not supported in this browser.");
  }
}

// Bind Navigation and Button Handlers
function bindEvents() {
  // Back button
  document.getElementById('btn-header-back').addEventListener('click', goBack);
  
  // Home button
  document.getElementById('btn-header-home').addEventListener('click', () => {
    showScreen('screen-home');
  });

  // Language screen selection
  const langCards = document.querySelectorAll('#screen-language .lang-card');
  langCards.forEach(card => {
    card.addEventListener('click', () => {
      // Highlight selected
      langCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      
      const lang = card.dataset.lang;
      setLanguage(lang);
      
      // Speak guidance and redirect to home
      setTimeout(() => {
        showScreen('screen-home');
      }, 1000);
    });
  });

  // Home Screen Cards
  document.getElementById('card-goto-scan').addEventListener('click', () => showScreen('screen-scan'));
  document.getElementById('card-goto-saved').addEventListener('click', () => showScreen('screen-saved-meds'));
  document.getElementById('card-goto-reminders').addEventListener('click', () => showScreen('screen-reminders'));
  document.getElementById('card-goto-caregiver').addEventListener('click', () => showScreen('screen-caregiver'));
  document.getElementById('card-goto-settings').addEventListener('click', () => showScreen('screen-settings'));
  document.getElementById('card-goto-emergency').addEventListener('click', () => showScreen('screen-emergency'));

  // Scanner Screen Buttons
  document.getElementById('btn-trigger-scan').addEventListener('click', runSimulatedOCR);
  
  // Detail Screen Actions
  document.getElementById('btn-detail-save').addEventListener('click', () => saveActiveMedicine(true));
  document.getElementById('btn-detail-repeat').addEventListener('click', speakActiveMedDetails);
  document.getElementById('btn-detail-cancel').addEventListener('click', () => {
    showToast("Cancelled", "info");
    showScreen('screen-home');
  });

  // Reminder Screen
  document.getElementById('btn-save-reminder').addEventListener('click', saveNewReminder);

  // Caregiver Screen
  document.getElementById('btn-cg-add-med').addEventListener('click', addNewCustomMedicine);
  document.getElementById('btn-sync-db').addEventListener('click', triggerSyncAnimation);

  // Settings Screen Bindings
  document.getElementById('settings-lang-select').addEventListener('change', (e) => {
    setLanguage(e.target.value);
  });
  document.getElementById('settings-voice-speed').addEventListener('input', (e) => {
    localStorage.setItem('mv_voice_speed', e.target.value);
  });
  document.getElementById('settings-voice-volume').addEventListener('input', (e) => {
    localStorage.setItem('mv_voice_volume', e.target.value);
  });
  document.getElementById('settings-dark-mode').addEventListener('change', (e) => {
    toggleDarkMode(e.target.checked);
  });

  // Emergency Huge Buttons
  const emergencyBtns = document.querySelectorAll('.emergency-btn-huge');
  emergencyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.call;
      triggerEmergencyCall(target);
    });
  });

  // Persistent Mic Tap to speak/listen manual toggle
  document.getElementById('voice-mic-pill').addEventListener('click', () => {
    if (recognition) {
      recognition.stop();
    }
  });
}

// Load Settings from LocalStorage
function loadSettings() {
  const lang = localStorage.getItem('mv_language') || 'en';
  currentLanguage = lang;
  
  // Set selected in language selector cards
  const activeLangCard = document.querySelector(`#screen-language .lang-card[data-lang="${lang}"]`);
  if (activeLangCard) {
    activeLangCard.classList.add('selected');
  }

  // Set selected in dropdown
  document.getElementById('settings-lang-select').value = lang;

  // Voice configurations
  const speed = localStorage.getItem('mv_voice_speed') || '0.9';
  document.getElementById('settings-voice-speed').value = speed;

  const vol = localStorage.getItem('mv_voice_volume') || '1.0';
  document.getElementById('settings-voice-volume').value = vol;

  const dark = localStorage.getItem('mv_dark_mode') === 'true';
  document.getElementById('settings-dark-mode').checked = dark;
  toggleDarkMode(dark);
}

// Set Dark Theme
function toggleDarkMode(isDark) {
  if (isDark) {
    document.body.classList.add('dark-theme');
  } else {
    document.body.classList.remove('dark-theme');
  }
  localStorage.setItem('mv_dark_mode', isDark);
}

// Set System Language
function setLanguage(lang) {
  currentLanguage = lang;
  localStorage.setItem('mv_language', lang);
  document.getElementById('settings-lang-select').value = lang;
  
  // Refresh UI Strings
  updateUIStrings();
  
  // Speak new language welcome
  speakWelcome();
}

// Translate Static Elements in DOM
function updateUIStrings() {
  const stringNodes = document.querySelectorAll('[data-string]');
  stringNodes.forEach(node => {
    const key = node.dataset.string;
    const text = getTranslation(key);
    if (text) {
      node.textContent = text;
    }
  });
}

// Helper to fetch translation value
function getTranslation(key) {
  if (translations[currentLanguage] && translations[currentLanguage][key]) {
    return translations[currentLanguage][key];
  }
  return translations['en'][key] || key;
}

// Screen Router
function showScreen(screenId) {
  // Cancel active speak on screen change
  window.speechSynthesis.cancel();
  clearTimeout(autoSpeakTimeout);
  hideCaption();
  hideMic();

  // Stop Webcam stream if leaving scan screen
  if (screenId !== 'screen-scan' && webcamStream) {
    webcamStream.getTracks().forEach(track => track.stop());
    webcamStream = null;
  }

  // Update navigation stack
  if (navHistory[navHistory.length - 1] !== screenId) {
    navHistory.push(screenId);
  }

  // Show/Hide Screens
  const screens = document.querySelectorAll('.screen');
  screens.forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');

  // Header Visibility
  const header = document.getElementById('app-header');
  const backBtn = document.getElementById('btn-header-back');
  
  if (screenId === 'screen-splash' || screenId === 'screen-language') {
    header.style.display = 'none';
  } else {
    header.style.display = 'flex';
    // Hide back button on Home Screen
    if (screenId === 'screen-home') {
      backBtn.style.visibility = 'hidden';
    } else {
      backBtn.style.visibility = 'visible';
    }
  }

  // Scroll screen to top
  document.getElementById(screenId).scrollTop = 0;

  // Screen Auto Voice Triggers
  triggerScreenVoiceGuide(screenId);
}

// Back navigation handler
function goBack() {
  if (navHistory.length > 1) {
    navHistory.pop(); // Remove current screen
    const prevScreen = navHistory[navHistory.length - 1];
    showScreen(prevScreen);
  }
}

// Populate Dropdowns for simulated scan and reminders
function populateMedSelectors() {
  const scanSelect = document.getElementById('scan-simulator-select');
  const remSelect = document.getElementById('reminder-med-select');

  scanSelect.innerHTML = '';
  remSelect.innerHTML = '';

  localDb.forEach(med => {
    // Simulated Scanner Dropdown
    const optScan = document.createElement('option');
    optScan.value = med.id;
    optScan.textContent = `${med.name} (${med.strength})`;
    scanSelect.appendChild(optScan);

    // Reminder Dropdown
    const optRem = document.createElement('option');
    optRem.value = med.id;
    optRem.textContent = med.name;
    remSelect.appendChild(optRem);
  });
}

// Auto speak announcements for screens
function triggerScreenVoiceGuide(screenId) {
  let announceText = "";
  
  switch(screenId) {
    case 'screen-home':
      announceText = getTranslation('homeAnnounce');
      speak(announceText, () => {
        listenForVoiceCommands(['scan', 'saved', 'reminder', 'caregiver', 'settings', 'emergency']);
      });
      break;
      
    case 'screen-scan':
      // Request webcam feed
      requestWebcam();
      announceText = getTranslation('welcome');
      speak(announceText);
      break;
      
    case 'screen-emergency':
      announceText = getTranslation('emergencyAnnounce');
      speak(announceText);
      break;
      
    case 'screen-settings':
      announceText = getTranslation('settingsTitle');
      speak(announceText);
      break;
  }
}

// Web Speech Synthesis (TTS) Helper
function speak(text, callback) {
  if (!('speechSynthesis' in window)) {
    showToast(getTranslation('speechNotSupported'), "warning");
    if (callback) callback();
    return;
  }

  window.speechSynthesis.cancel(); // Clear any ongoing speech
  
  const utterance = new SpeechSynthesisUtterance(text);
  
  // Set configuration rates
  const speed = parseFloat(document.getElementById('settings-voice-speed').value) || 0.9;
  const vol = parseFloat(document.getElementById('settings-voice-volume').value) || 1.0;
  
  utterance.rate = speed;
  utterance.volume = vol;

  // Match voice lang
  const voice = selectVoiceForLanguage(currentLanguage);
  if (voice) {
    utterance.voice = voice;
  }
  utterance.lang = getLangLocaleCode(currentLanguage);

  // Setup Visual Caption
  utterance.onstart = () => {
    showCaption(text);
    isSpeaking = true;
  };

  utterance.onend = () => {
    isSpeaking = false;
    hideCaption();
    if (callback) callback();
  };

  utterance.onerror = (e) => {
    console.error("Utterance error:", e);
    isSpeaking = false;
    hideCaption();
    if (callback) callback();
  };

  window.speechSynthesis.speak(utterance);
}

// Find appropriate TTS voice engine
function selectVoiceForLanguage(lang) {
  const code = getLangLocaleCode(lang).toLowerCase();
  
  // Exact match search
  let voice = voices.find(v => v.lang.toLowerCase().replace('_', '-') === code);
  
  // Fuzzy match search
  if (!voice) {
    voice = voices.find(v => v.lang.toLowerCase().startsWith(lang));
  }
  
  // Fallbacks
  if (!voice && lang !== 'en') {
    // Try Hindi for other Indian regional fallback
    voice = voices.find(v => v.lang.toLowerCase().startsWith('hi')) || 
            voices.find(v => v.lang.toLowerCase().startsWith('en'));
  }
  return voice || null;
}

// Convert short lang to full ISO locale code
function getLangLocaleCode(lang) {
  switch(lang) {
    case 'kn': return 'kn-IN';
    case 'te': return 'te-IN';
    case 'hi': return 'hi-IN';
    default: return 'en-IN';
  }
}

// Show Text Caption Overlay
function showCaption(text) {
  const cap = document.getElementById('caption-overlay');
  const capText = document.getElementById('caption-text');
  capText.textContent = text;
  cap.classList.add('visible');
}

function hideCaption() {
  document.getElementById('caption-overlay').classList.remove('visible');
}

// Speech Recognition (STT) Trigger
function listenForVoiceCommands(expectedCmds, successCallback) {
  if (!recognition) return;

  // Set recognition lang
  recognition.lang = getLangLocaleCode(currentLanguage);

  const micPill = document.getElementById('voice-mic-pill');
  const micText = document.getElementById('voice-mic-text');
  
  micPill.style.display = 'flex';
  micPill.classList.add('listening');
  micText.textContent = getTranslation('speakNow');

  // Override onresult for this specific instance if callback provided
  if (successCallback) {
    recognition.onresult = (event) => {
      const speech = event.results[0][0].transcript.toLowerCase();
      console.log("Custom speech heard:", speech);
      const cmd = parseCommandMatch(speech, expectedCmds);
      if (cmd) {
        successCallback(cmd);
      } else {
        showToast("Didn't catch that: " + speech, "warning");
      }
    };
  } else {
    // Reset to default command router
    recognition.onresult = (event) => {
      const speech = event.results[0][0].transcript.toLowerCase();
      console.log("Global speech heard:", speech);
      handleGlobalVoiceCommand(speech);
    };
  }

  try {
    recognition.start();
  } catch(e) {
    console.log("Recognition start warning:", e);
  }
}

function hideMic() {
  const micPill = document.getElementById('voice-mic-pill');
  micPill.classList.remove('listening');
  micPill.style.display = 'none';
}

// Universal Speech Command Parser
function parseCommandMatch(speechText, expectedArray) {
  // Map speech commands in all 4 languages to English keys
  const matchMap = {
    yes: ['yes', 'yeah', 'save', 'ok', 'sure', 'ಹೌದು', 'ಉಳಿಸು', 'ಸರಿ', 'అవును', 'సేవ్', 'సరే', 'हाँ', 'सहेजें', 'ठीक है'],
    no: ['no', 'cancel', 'stop', 'ಇಲ್ಲ', 'ಬೇಡ', 'ರದ್ದು', 'వద్దు', 'కాదు', 'రద్దు', 'नहीं', 'रद्द'],
    repeat: ['repeat', 'again', 'ಮತ್ತೊಮ್ಮೆ', 'ಮತ್ತೆ', 'ಪುನರಾವರ್ತಿಸಿ', 'మళ్ళీ', 'మరోసారి', 'फिर से', 'दोहराएं', 'फिरसे'],
    back: ['back', 'go back', 'ಹಿಂದೆ', 'ಹೋಗು', 'వెనుకకు', 'पीछे', 'वापस'],
    scan: ['scan', 'camera', 'photo', 'ಕ್ಯಾಮರಾ', 'ಸ್ಕ್ಯಾನ್', 'స్కాన్', 'కెమెరా', 'स्कैन', 'कैमरा'],
    saved: ['saved', 'medicine', 'medicines', 'ನನ್ನ ಔಷಧಿಗಳು', 'ಔಷಧಿ', 'మందులు', 'సేవ్ చేసిన', 'दवाएं', 'मेरी दवाएं'],
    reminder: ['reminder', 'reminders', 'alarm', 'ಅಲಾರಾಂ', 'ಜ್ಞಾಪನೆಗಳು', 'రిమైండర్', 'రిమైండర్లు', 'रिमाइंडर', 'अलार्म'],
    caregiver: ['caregiver', 'doctor', 'ಆರೈಕೆದಾರರ', 'కేర్ గివర్', 'केयरगिवर'],
    settings: ['settings', 'options', 'ಸಂಯೋಜನೆಗಳು', 'ಸೆಟ್ಟಿಂಗ್ಸ್', 'సెట్టింగులు', 'सेटिंग्स'],
    emergency: ['emergency', 'help', 'ambulance', 'ತುರ್ತು', 'ಸಹಾಯ', 'అత్యవసర', 'सहायता', 'आपातकालीन']
  };

  for (let key of expectedArray) {
    const list = matchMap[key] || [];
    if (list.some(item => speechText.includes(item))) {
      return key;
    }
  }
  return null;
}

// Global voice command router for main screen navigation
function handleGlobalVoiceCommand(speech) {
  const route = parseCommandMatch(speech, ['scan', 'saved', 'reminder', 'caregiver', 'settings', 'emergency', 'back']);
  if (route === 'back') {
    goBack();
  } else if (route) {
    const targetScreen = {
      scan: 'screen-scan',
      saved: 'screen-saved-meds',
      reminder: 'screen-reminders',
      caregiver: 'screen-caregiver',
      settings: 'screen-settings',
      emergency: 'screen-emergency'
    }[route];
    
    if (targetScreen) showScreen(targetScreen);
  }
}

// Simulated webcam feed logic
function requestWebcam() {
  const video = document.getElementById('webcam-stream');
  const placeholder = document.getElementById('camera-placeholder');

  navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
    .then(stream => {
      webcamStream = stream;
      video.srcObject = stream;
      video.style.display = 'block';
      placeholder.style.display = 'none';
    })
    .catch(err => {
      console.log("Webcam access rejected or not available. Emulating static scanner frame.", err);
      video.style.display = 'none';
      placeholder.style.display = 'flex';
    });
}

// Simulated OCR Scanning Sequence
function runSimulatedOCR() {
  const frameBox = document.getElementById('scan-frame-box');
  const ocrBound = document.getElementById('ocr-mock-bound');
  const btnText = document.getElementById('scan-btn-text');
  
  // Transition scanner styles to active scanning
  frameBox.classList.add('scanning');
  btnText.textContent = getTranslation('processing');
  ocrBound.style.display = 'none';

  // Retrieve selected medicine from simulated dropdown
  const medId = document.getElementById('scan-simulator-select').value;
  activeMed = localDb.find(m => m.id === medId);

  // Trigger OCR timer
  setTimeout(() => {
    // Scanning finished
    frameBox.classList.remove('scanning');
    frameBox.classList.add('success');
    
    // Highlight detected box overlay
    ocrBound.textContent = `${activeMed.name} ${activeMed.strength || ""}`;
    ocrBound.style.display = 'flex';
    showToast(getTranslation('ocrSuccess'), "success");
    
    speak(getTranslation('ocrSuccess'), () => {
      setTimeout(() => {
        // Reset scanner styles and route to details
        frameBox.classList.remove('success');
        ocrBound.style.display = 'none';
        btnText.textContent = "Start OCR Scan";
        
        loadActiveMedicineDetails();
        showScreen('screen-med-detail');
      }, 1000);
    });

  }, 2500);
}

// Load Identified medicine details into screen-med-detail
function loadActiveMedicineDetails() {
  if (!activeMed) return;

  document.getElementById('detail-med-name').textContent = activeMed.name;
  document.getElementById('detail-med-strength').textContent = activeMed.strength || "";
  document.getElementById('detail-med-img').src = activeMed.image;

  // Purpose localization
  const purposeText = activeMed.purpose[currentLanguage] || activeMed.purpose['en'];
  document.getElementById('detail-med-purpose').textContent = purposeText;

  // Timings Highlights
  updateTimelineSlots(activeMed.timings);

  // Food timing localization
  const foodTime = activeMed.timings.food;
  const foodBadge = document.getElementById('detail-food-badge');
  const foodText = document.getElementById('detail-food-text');
  
  if (foodTime === 'after') {
    foodText.textContent = getTranslation('afterFood');
    foodBadge.style.background = 'var(--md-secondary-container)';
    foodBadge.style.color = 'var(--md-on-secondary-container)';
  } else if (foodTime === 'before') {
    foodText.textContent = getTranslation('beforeFood');
    foodBadge.style.background = '#FFE0B2';
    foodBadge.style.color = '#E65100';
  } else {
    foodText.textContent = getTranslation('beforeFood') + " / " + getTranslation('afterFood');
    foodBadge.style.background = 'var(--md-surface-variant)';
    foodBadge.style.color = 'var(--md-on-surface-variant)';
  }

  // Warnings / Advice localization
  const warningText = activeMed.warnings[currentLanguage] || activeMed.warnings['en'];
  document.getElementById('detail-med-warnings').textContent = warningText;

  const sideEffects = activeMed.sideEffects[currentLanguage] || activeMed.sideEffects['en'];
  document.getElementById('detail-med-sideeffects').textContent = sideEffects;

  const adviceText = activeMed.doctorAdvice[currentLanguage] || activeMed.doctorAdvice['en'];
  document.getElementById('detail-med-advice').textContent = adviceText;
}

// Highlight schedule timeline UI blocks
function updateTimelineSlots(timings) {
  const morningSlot = document.getElementById('slot-morning');
  const afternoonSlot = document.getElementById('slot-afternoon');
  const nightSlot = document.getElementById('slot-night');

  morningSlot.classList.toggle('active', !!timings.morning);
  afternoonSlot.classList.toggle('active', !!timings.afternoon);
  nightSlot.classList.toggle('active', !!timings.night);
}

// Speak details of scanned medicine + Yes/No voice check
function speakActiveMedDetails() {
  if (!activeMed) return;

  const medScript = activeMed.voiceScripts[currentLanguage] || activeMed.voiceScripts['en'];
  const saveAskText = getTranslation('saveQuery');
  const fullText = `${medScript} ${saveAskText}`;

  speak(fullText, () => {
    // Automatically prompt listen for "Yes" / "No" command to save
    setTimeout(() => {
      listenForVoiceCommands(['yes', 'no', 'repeat'], (command) => {
        if (command === 'yes') {
          saveActiveMedicine(true);
        } else if (command === 'no') {
          showToast("Cancelled", "info");
          showScreen('screen-home');
        } else if (command === 'repeat') {
          speakActiveMedDetails();
        }
      });
    }, 500);
  });
}

// Trigger automatic speak once active-med details screen launches
function speakWelcome() {
  const welcomeText = getTranslation('welcome');
  speak(welcomeText);
}

// Watch navigation events to launch details voice script automatically
const originalShowScreen = showScreen;
showScreen = function(screenId) {
  originalShowScreen(screenId);
  if (screenId === 'screen-med-detail') {
    // Trigger auto speak on delay so screen loading is visually smooth
    autoSpeakTimeout = setTimeout(speakActiveMedDetails, 600);
  }
};

// Save Scanned medicine locally
function saveActiveMedicine(addHistoryLog = true) {
  if (!activeMed) return;

  // Check duplicate
  if (savedMeds.some(m => m.id === activeMed.id)) {
    showToast("Medicine already saved", "info");
    showScreen('screen-saved-meds');
    return;
  }

  savedMeds.push(activeMed);
  localStorage.setItem('mv_saved_medicines', JSON.stringify(savedMeds));
  renderSavedMeds();

  // Create default alarms automatically
  createAutomaticAlarms(activeMed);

  if (addHistoryLog) {
    addHistory(`Saved medicine: ${activeMed.name} to shelf`);
  }

  showToast(getTranslation('medicineSaved'), "success");
  
  // Voice feedback
  speak(getTranslation('medicineSaved'), () => {
    showScreen('screen-saved-meds');
  });
}

// Delete medicine card
function deleteSavedMedicine(medId) {
  savedMeds = savedMeds.filter(m => m.id !== medId);
  localStorage.setItem('mv_saved_medicines', JSON.stringify(savedMeds));
  renderSavedMeds();
  
  // Clean alarms relating to this medicine
  alarmReminders = alarmReminders.filter(r => r.medId !== medId);
  localStorage.setItem('mv_reminders', JSON.stringify(alarmReminders));
  renderReminders();

  addHistory(`Deleted medicine ID: ${medId}`);
  showToast(getTranslation('deleteSuccess'), "info");
}

// Render dynamic medicine shelf (My Medicines screen)
function renderSavedMeds() {
  const list = document.getElementById('saved-meds-list');
  list.innerHTML = '';

  if (savedMeds.length === 0) {
    list.innerHTML = `
      <div style="text-align:center; padding: 40px 20px; opacity: 0.6;">
        <i class="material-icons-round" style="font-size: 64px; color:var(--md-outline);">medication_liquid</i>
        <p style="margin-top:10px; font-weight:500;">No medicines saved yet.</p>
      </div>
    `;
    return;
  }

  savedMeds.forEach(med => {
    const card = document.createElement('div');
    card.className = 'saved-med-card';
    
    // Dosage representation summary
    let dosageSummary = [];
    if (med.timings.morning) dosageSummary.push(getTranslation('morning'));
    if (med.timings.afternoon) dosageSummary.push(getTranslation('afternoon'));
    if (med.timings.night) dosageSummary.push(getTranslation('night'));

    card.innerHTML = `
      <img src="${med.image}" alt="" class="med-avatar">
      <div class="saved-med-info">
        <h3>${med.name}</h3>
        <p>${med.strength || ""} - ${dosageSummary.join(' + ')}</p>
        <p style="font-size:11px; color:var(--md-secondary); font-weight:600; margin-top:4px;">
          <i class="material-icons-round" style="font-size:10px; vertical-align:middle;">alarm</i> ${getTranslation('nextReminder')}
        </p>
      </div>
      <button class="delete-btn" onclick="event.stopPropagation(); deleteSavedMedicine('${med.id}')">
        <i class="material-icons-round">delete</i>
      </button>
    `;

    // Tap card to read out details
    card.addEventListener('click', () => {
      const script = med.voiceScripts[currentLanguage] || med.voiceScripts['en'];
      speak(script);
    });

    list.appendChild(card);
  });
}

// Auto create reminders when a medicine is saved
function createAutomaticAlarms(med) {
  let created = false;
  if (med.timings.morning) {
    alarmReminders.push({ id: Date.now() + 1, medId: med.id, name: med.name, time: "08:00 AM", slot: "morning" });
    created = true;
  }
  if (med.timings.afternoon) {
    alarmReminders.push({ id: Date.now() + 2, medId: med.id, name: med.name, time: "01:00 PM", slot: "afternoon" });
    created = true;
  }
  if (med.timings.night) {
    alarmReminders.push({ id: Date.now() + 3, medId: med.id, name: med.name, time: "08:30 PM", slot: "night" });
    created = true;
  }

  if (created) {
    localStorage.setItem('mv_reminders', JSON.stringify(alarmReminders));
    renderReminders();
  }
}

// Save reminder manually in Reminders screen
function saveNewReminder() {
  const medId = document.getElementById('reminder-med-select').value;
  const med = localDb.find(m => m.id === medId);
  
  const morn = document.getElementById('rem-check-morning').checked;
  const aft = document.getElementById('rem-check-afternoon').checked;
  const night = document.getElementById('rem-check-night').checked;

  if (!morn && !aft && !night) {
    showToast("Select at least one alarm time", "warning");
    return;
  }

  if (morn) alarmReminders.push({ id: Date.now() + 4, medId: med.id, name: med.name, time: "08:00 AM", slot: "morning" });
  if (aft) alarmReminders.push({ id: Date.now() + 5, medId: med.id, name: med.name, time: "01:00 PM", slot: "afternoon" });
  if (night) alarmReminders.push({ id: Date.now() + 6, medId: med.id, name: med.name, time: "08:30 PM", slot: "night" });

  localStorage.setItem('mv_reminders', JSON.stringify(alarmReminders));
  renderReminders();
  
  addHistory(`Created custom alarm for ${med.name}`);
  showToast(getTranslation('reminderCreated'), "success");
  
  speak(getTranslation('reminderCreated'), () => {
    // Navigate home
    showScreen('screen-home');
  });
}

// Delete reminder alarm
function deleteReminder(id) {
  alarmReminders = alarmReminders.filter(r => r.id !== id);
  localStorage.setItem('mv_reminders', JSON.stringify(alarmReminders));
  renderReminders();
  showToast("Reminder deleted", "info");
}

// Play/Test reminder voice alarm simulation
function testReminderSpeech(medName) {
  const alertText = `${getTranslation('reminderAlert')} ${medName}.`;
  speak(alertText);
}

// Render reminder schedules list
function renderReminders() {
  const list = document.getElementById('reminders-list');
  list.innerHTML = '';

  if (alarmReminders.length === 0) {
    list.innerHTML = `<p style="text-align:center; padding: 20px; opacity: 0.6;">No alarms scheduled.</p>`;
    return;
  }

  alarmReminders.forEach(rem => {
    const item = document.createElement('div');
    item.className = 'saved-med-card';
    item.style.padding = '12px 16px';
    
    // Choose appropriate slot icon
    let icon = "alarm";
    if (rem.slot === 'morning') icon = "light_mode";
    else if (rem.slot === 'afternoon') icon = "wb_sunny";
    else if (rem.slot === 'night') icon = "bedtime";

    item.innerHTML = `
      <div style="background:var(--md-primary-container); color:var(--md-primary); width:40px; height:40px; border-radius:50%; display:flex; align-items:center; justify-content:center;">
        <i class="material-icons-round">${icon}</i>
      </div>
      <div class="saved-med-info">
        <h4 style="font-size:16px; font-weight:700;">${rem.name}</h4>
        <p style="margin-top:1px;">Alarm Scheduled at ${rem.time}</p>
      </div>
      <div style="display:flex; gap: 8px;">
        <button class="header-action-btn" onclick="event.stopPropagation(); testReminderSpeech('${rem.name}')" style="background:var(--md-secondary-container); color:var(--md-on-secondary-container);">
          <i class="material-icons-round">volume_up</i>
        </button>
        <button class="delete-btn" style="width:40px; height:40px;" onclick="event.stopPropagation(); deleteReminder(${rem.id})">
          <i class="material-icons-round">delete</i>
        </button>
      </div>
    `;
    list.appendChild(item);
  });
}

// Caregiver - Add custom medicine to local database
function addNewCustomMedicine() {
  const name = document.getElementById('cg-med-name').value.trim();
  const strength = document.getElementById('cg-med-strength').value.trim();
  const purpose = document.getElementById('cg-med-purpose').value.trim();
  const food = document.getElementById('cg-med-food').value;
  
  const morn = document.getElementById('cg-time-morning').checked;
  const aft = document.getElementById('cg-time-afternoon').checked;
  const night = document.getElementById('cg-time-night').checked;
  const voiceScriptText = document.getElementById('cg-med-voicescript').value.trim();

  if (!name || !strength || !purpose) {
    showToast("Please fill all mandatory fields", "warning");
    return;
  }

  // Create local medication structure
  const newMedId = "custom_" + name.toLowerCase().replace(/\s+/g, '_');
  const defaultScript = `This is ${name} ${strength}. Used for ${purpose}. Take ${food === 'before' ? 'before' : 'after'} food as scheduled.`;
  const voiceScript = voiceScriptText || defaultScript;

  const newMed = {
    id: newMedId,
    name: name,
    strength: strength,
    purpose: { en: purpose, hi: purpose, kn: purpose, te: purpose },
    dosage: { en: `1 tablet ${food} food`, hi: `1 गोली भोजन के ${food === 'before' ? 'पहले' : 'बाद'}`, kn: `ಊಟದ ${food === 'before' ? 'ಮುಂಚೆ' : 'ನಂತರ'} 1 ಮಾತ್ರೆ`, te: `భోజనం ${food === 'before' ? 'ముందు' : 'తర్వాత'} 1 టాబ్లెట్` },
    timings: { morning: morn, afternoon: aft, night: night, food: food },
    warnings: { en: "Take as directed by caregiver.", hi: "केयरगिवर के निर्देशानुसार लें।", kn: "ಆರೈಕೆದಾರರು ಸೂಚಿಸಿದಂತೆ ತೆಗೆದುಕೊಳ್ಳಿ.", te: "కేర్ గివర్ సూచించినట్లు తీసుకోండి." },
    sideEffects: { en: "Mild drowsiness.", hi: "हल्की नींद आना।", kn: "ಸೌಮ್ಯ ತೂಕಡಿಕೆ.", te: "స్వల్ప మగత." },
    doctorAdvice: { en: "Keep out of reach of children.", hi: "बच्चों की पहुंच से दूर रखें।", kn: "ಮಕ್ಕಳಿಂದ ದೂರವಿಡಿ.", te: "పిల్లలకు దూరంగా ఉంచండి." },
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=150&auto=format&fit=crop&q=60",
    voiceScripts: { en: voiceScript, hi: voiceScript, kn: voiceScript, te: voiceScript }
  };

  // Save to local custom store
  const customMedsRaw = localStorage.getItem('mv_custom_medicines');
  const customMeds = customMedsRaw ? JSON.parse(customMedsRaw) : [];
  customMeds.push(newMed);
  localStorage.setItem('mv_custom_medicines', JSON.stringify(customMeds));

  // Reload Database
  loadDatabase();
  populateMedSelectors();

  // Clear inputs
  document.getElementById('cg-med-name').value = '';
  document.getElementById('cg-med-strength').value = '';
  document.getElementById('cg-med-purpose').value = '';
  document.getElementById('cg-med-voicescript').value = '';

  addHistory(`Caregiver added medicine: ${name}`);
  showToast(getTranslation('addSuccessVoice'), "success");

  // Voice confirmation
  speak(getTranslation('addSuccessVoice'), () => {
    showScreen('screen-home');
  });
}

// Patient History Logs Setup
function addHistory(text) {
  const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  historyLogs.unshift({ text, time: timestamp });
  localStorage.setItem('mv_history_logs', JSON.stringify(historyLogs));
  renderHistory();
}

function renderHistory() {
  const list = document.getElementById('caregiver-history-list');
  list.innerHTML = '';
  historyLogs.forEach(log => {
    const item = document.createElement('div');
    item.className = 'history-item';
    item.innerHTML = `
      <span>${log.text}</span>
      <span style="opacity:0.6; font-size:11px;">${log.time}</span>
    `;
    list.appendChild(item);
  });
}

// Simulated Emergency Call Flow
function triggerEmergencyCall(target) {
  const callingText = `${getTranslation('calling')} ${target.toUpperCase()}`;
  
  // Speak alert
  speak(callingText, () => {
    // Show Full-screen fake dialing overlay
    const overlay = document.createElement('div');
    overlay.style.position = 'absolute';
    overlay.style.top = '0';
    overlay.style.left = '0';
    overlay.style.right = '0';
    overlay.style.bottom = '0';
    overlay.style.background = 'rgba(211, 47, 47, 0.95)';
    overlay.style.color = 'white';
    overlay.style.display = 'flex';
    overlay.style.flexDirection = 'column';
    overlay.style.justifyContent = 'center';
    overlay.style.alignItems = 'center';
    overlay.style.zIndex = '2000';
    overlay.style.animation = 'fadeIn 0.2s';

    overlay.innerHTML = `
      <i class="material-icons-round" style="font-size: 96px; animation: callShake 1.5s infinite;">phone_in_talk</i>
      <h2 style="font-size:28px; margin-top:24px;">Dialing...</h2>
      <p style="font-size:18px; margin-top:8px; opacity:0.8;">Emergency Hotline: ${target.toUpperCase()}</p>
      
      <button class="btn btn-outline" id="btn-cancel-call" style="margin-top: 60px; max-width: 200px; border-color:white; color:white;">
        <i class="material-icons-round">call_end</i> End Call
      </button>
    `;

    document.getElementById('app-container').appendChild(overlay);

    document.getElementById('btn-cancel-call').addEventListener('click', () => {
      overlay.remove();
      showToast("Call Ended", "info");
      addHistory(`Emergency call ended to: ${target}`);
    });

    addHistory(`Triggered emergency dial: ${target}`);

    // Automatically end call after 5 seconds
    setTimeout(() => {
      if (document.body.contains(overlay)) {
        overlay.remove();
        showToast("Call Complete", "success");
      }
    }, 5000);
  });
}

// Database Force Sync Action
function triggerSyncAnimation() {
  const btn = document.getElementById('btn-sync-db');
  const label = document.getElementById('offline-sync-status');
  
  btn.innerHTML = `<i class="material-icons-round" style="animation: ripple 1s infinite linear;">sync</i> Syncing...`;
  label.textContent = "Syncing database with Firestore...";

  setTimeout(() => {
    btn.innerHTML = `<i class="material-icons-round">sync</i> Force Sync Data`;
    label.textContent = getTranslation('updated');
    showToast("Sync Successful. Cloud database matches SQLite cache.", "success");
  }, 1800);
}

// Helper to show dynamic Toast Banner alerts
function showToast(text, type = "success") {
  const toast = document.getElementById('toast-alert');
  const toastText = document.getElementById('toast-text');
  const toastIcon = document.getElementById('toast-icon');

  toastText.textContent = text;
  
  // Icon configuration
  if (type === 'success') {
    toastIcon.textContent = "check_circle";
    toastIcon.style.color = "var(--md-secondary)";
    toast.style.borderLeftColor = "var(--md-secondary)";
  } else if (type === 'warning') {
    toastIcon.textContent = "error";
    toastIcon.style.color = "var(--md-error)";
    toast.style.borderLeftColor = "var(--md-error)";
  } else {
    toastIcon.textContent = "info";
    toastIcon.style.color = "var(--md-primary)";
    toast.style.borderLeftColor = "var(--md-primary)";
  }

  toast.classList.add('visible');
  
  setTimeout(() => {
    toast.classList.remove('visible');
  }, 3000);
}

// Explicit window bindings for inline HTML onclick handlers
window.deleteSavedMedicine = deleteSavedMedicine;
window.deleteReminder = deleteReminder;
window.testReminderSpeech = testReminderSpeech;

