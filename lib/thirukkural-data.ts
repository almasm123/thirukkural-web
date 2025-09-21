// Thirukkural data structure with multi-language support
export interface ThirukuralVerse {
  number: number
  tamil: string
  transliteration?: string
  english: string
  hindi?: string
  telugu?: string
  kannada?: string
  malayalam?: string
  meaning: string
  explanation: string
  athigaram: string
  athigaramNumber: number
  paal: "Virtue" | "Wealth" | "Love"
  paalTamil: "அறத்துப்பால்" | "பொருட்பால்" | "காமத்துப்பால்"
  keywords: string[]
}

export interface Athigaram {
  number: number
  name: string
  nameTamil: string
  paal: "Virtue" | "Wealth" | "Love"
  description: string
  verseCount: number
}

// Sample Thirukkural verses data
export const thirukuralVerses: ThirukuralVerse[] = [
  {
    number: 1,
    tamil: "அகர முதல எழுத்தெல்லாம் ஆதி\nபகவன் முதற்றே உலகு.",
    transliteration:
      "akara mudhala ezhuthellaam aathi\nbhagavan mudhatre ulagu",
    english:
      "A, as its first of letters, every speech maintains;\nThe Primal Deity is first through all the world's domains.",
    hindi: "जैसे अ सभी अक्षरों का पहला अक्षर है,\nवैसे ही परमेश्वर संसार का आदि है।",
    telugu: "అకారము మొదలైన అక్షరములన్నిటికిని ఆది\nభగవంతుడు మొదలైన లోకమునకు.",
    kannada: "ಅಕಾರ ಮೊದಲಾದ ಅಕ್ಷರಗಳೆಲ್ಲಕ್ಕೂ ಆದಿ\nಭಗವಂತನು ಮೊದಲಾದ ಲೋಕಕ್ಕೆ.",
    malayalam: "അകാരം മുതലായ അക്ഷരങ്ങൾക്കെല്ലാം ആദി\nഭഗവാൻ മുതലായത് ലോകത്തിന്.",
    meaning: "As the letter A is the first of all letters, so the eternal God is first in the world.",
    explanation:
      "This verse establishes the supremacy of the divine by comparing it to the letter 'A' which is fundamental to all speech and writing. Just as no word can be formed without vowels, no world can exist without the divine foundation.",
    athigaram: "Praise of God",
    athigaramNumber: 1,
    paal: "Virtue",
    paalTamil: "அறத்துப்பால்",
    keywords: ["god", "divine", "first", "supreme", "foundation", "praise"],
  },
  {
    number: 2,
    tamil: "கற்றதனால் ஆய பயனென்கொல் வாலறிவன்\nநற்றாள் தொழாஅர் எனின்.",
    transliteration:
      "katradhanaal aaya payanenkol vaalarivan\nnatrraal thozhaar enin",
    english:
      "What Profit have those derived from learning, who worship not\nThe good feet of Him who pure intelligence is thought?",
    hindi: "यदि शुद्ध बुद्धि वाले भगवान के चरणों की पूजा न करें,\nतो विद्या का क्या लाभ?",
    telugu: "నిర్మలమైన జ్ఞానము గల వాని పాదములను పూజించనిచో\nవిద్యాభ్యాసము వలన కలిగిన ఫలమేమిటి?",
    kannada: "ನಿರ್ಮಲವಾದ ಜ್ಞಾನವುಳ್ಳವನ ಪಾದಗಳನ್ನು ಪೂಜಿಸದಿದ್ದರೆ\nವಿದ್ಯಾಭ್ಯಾಸದಿಂದ ಏನು ಪ್ರಯೋಜನ?",
    malayalam: "നിർമ്മലമായ ജ്ഞാനമുള്ളവന്റെ പാദങ്ങളെ പൂജിക്കാതിരുന്നാൽ\nവിദ്യാഭ്യാസത്താൽ എന്ത് പ്രയോജനം?",
    meaning: "What is the use of learning if one does not worship the feet of the Almighty who is pure knowledge?",
    explanation:
      "True education should lead to humility and recognition of the divine source of all knowledge. Learning without devotion to the supreme intelligence is incomplete and purposeless.",
    athigaram: "Praise of God",
    athigaramNumber: 1,
    paal: "Virtue",
    paalTamil: "அறத்துப்பால்",
    keywords: ["learning", "knowledge", "worship", "humility", "education", "devotion"],
  },
  {
    number: 3,
    tamil: "மலர்மிசை ஏகினான் மாணடி சேர்ந்தார்\nநிலமிசை நீடுவாழ் வார்.",
    transliteration:
      "malarmisai aeginan maanadi serndhaar\nnilamisai needuvaazh vaar",
    english:
      "Who seek the feet of Him who o'er the full-blown flower moves,\nShall flourish long as earth endures, with all it loves.",
    hindi: "जो कमल पुष्प पर विराजमान भगवान के चरणों की शरण लेते हैं,\nवे पृथ्वी के समान चिरकाल तक जीवित रहते हैं।",
    telugu: "పుష్పముల మీద సంచరించువాని మంచి పాదములను చేరినవారు\nభూమి మీద దీర్ఘకాలము జీవించెదరు.",
    kannada: "ಹೂವಿನ ಮೇಲೆ ಸಂಚರಿಸುವವನ ಒಳ್ಳೆಯ ಪಾದಗಳನ್ನು ಸೇರಿದವರು\nಭೂಮಿಯ ಮೇಲೆ ದೀರ್ಘಕಾಲ ಬಾಳುವರು.",
    malayalam: "പൂവിന്മേൽ സഞ്ചരിക്കുന്നവന്റെ നല്ല പാദങ്ങളെ ചേർന്നവർ\nഭൂമിയിൽ ദീർഘകാലം വാഴും.",
    meaning: "Those who seek the gracious feet of God, who moves over the flower, will flourish long on earth.",
    explanation:
      "This verse refers to Lord Vishnu who moves over the lotus flower. Those who surrender to the divine will enjoy prosperity and longevity, blessed by divine grace.",
    athigaram: "Praise of God",
    athigaramNumber: 1,
    paal: "Virtue",
    paalTamil: "அறத்துப்பால்",
    keywords: ["lotus", "vishnu", "prosperity", "longevity", "divine grace", "surrender"],
  },
  {
    number: 4,
    tamil: "வேண்டுதல் வேண்டாமை இலானடி சேர்ந்தார்க்கு\nயாண்டும் இடும்பை இல.",
    english:
      "Who to His feet draw near, who wants nor wishes knows,\nShall never lack, and never feel the touch of woes.",
    hindi: "जिसके पास न इच्छा है न अनिच्छा, उसके चरणों में शरण लेने वालों को\nकहीं भी दुःख नहीं होता।",
    telugu: "కోరిక లేనివాని, అనిష్టము లేనివాని పాదములను చేరినవారికి\nఎక్కడైనా దుఃఖము లేదు.",
    kannada: "ಅಪೇಕ್ಷೆ ಇಲ್ಲದವನ, ದ್ವೇಷವಿಲ್ಲದವನ ಪಾದಗಳನ್ನು ಸೇರಿದವರಿಗೆ\nಎಲ್ಲಿಯೂ ದುಃಖವಿಲ್ಲ.",
    malayalam: "ആഗ്രഹമില്ലാത്തവന്റെ, വെറുപ്പില്ലാത്തവന്റെ പാദങ്ങളെ ചേർന്നവർക്ക്\nഎവിടെയും ദുഃഖമില്ല.",
    meaning:
      "Those who reach the feet of Him who has neither desire nor aversion will never experience sorrow anywhere.",
    explanation:
      "The divine is beyond human emotions of wanting and not wanting. Those who surrender to such a perfect being transcend worldly sufferings and achieve true peace.",
    athigaram: "Praise of God",
    athigaramNumber: 1,
    paal: "Virtue",
    paalTamil: "அறத்துப்பால்",
    keywords: ["desireless", "peace", "transcendence", "sorrow", "surrender", "divine nature"],
  },
  {
    number: 5,
    tamil: "இருள்சேர் இருவினையும் சேரா இறைவன்\nபொருள்சேர் புகழ்புரிந்தார் மாட்டு.",
    english: "On those who meditate with mind one-pointed on the Lord,\nDarkness and deeds of darkness come not nigh.",
    hindi: "जो भगवान की महिमा का चिंतन करते हैं,\nउन पर अंधकार और पाप कर्म नहीं आते।",
    telugu: "ఈశ్వరుని మహిమను స్మరించువారి మీదికి\nఅజ్ఞానము మరియు పాప కర్మలు రావు.",
    kannada: "ಈಶ್ವರನ ಮಹಿಮೆಯನ್ನು ಸ್ಮರಿಸುವವರ ಮೇಲೆ\nಅಜ್ಞಾನ ಮತ್ತು ಪಾಪ ಕರ್ಮಗಳು ಬರುವುದಿಲ್ಲ.",
    malayalam: "ഈശ്വരന്റെ മഹിമയെ സ്മരിക്കുന്നവരുടെ മേൽ\nഅജ്ഞാനവും പാപകർമ്മങ്ങളും വരുന്നില്ല.",
    meaning:
      "Darkness and the two-fold deeds of darkness do not come upon those who meditate on the glorious attributes of God.",
    explanation:
      "Those who constantly remember and praise the divine qualities are protected from ignorance and sinful actions. Divine contemplation purifies the mind and guides one toward righteousness.",
    athigaram: "Praise of God",
    athigaramNumber: 1,
    paal: "Virtue",
    paalTamil: "அறத்துப்பால்",
    keywords: ["meditation", "divine qualities", "protection", "righteousness", "purification", "contemplation"],
  },
  {
    number: 6,
    tamil: "பொறிவாயில் ஐந்தவித்தான் பொய்தீர் ஒழுக்க\nநெறிநின்றார் நீடுவாழ் வார்.",
    english:
      "Who rule the senses five, and follow virtue's way,\nWhose word is truth, shall flourish long as earth and sea.",
    hindi: "जो पांच इंद्रियों को वश में करके सत्य के मार्ग पर चलते हैं,\nवे दीर्घकाल तक जीवित रहते हैं।",
    telugu: "ఐదు ఇంద్రియములను అదుపులో ఉంచి సత్య మార్గములో నడచువారు\nదీర్ఘకాలము జీవించెదరు.",
    kannada: "ಐದು ಇಂದ್ರಿಯಗಳನ್ನು ನಿಯಂತ್ರಿಸಿ ಸತ್ಯ ಮಾರ್ಗದಲ್ಲಿ ನಡೆಯುವವರು\nದೀರ್ಘಕಾಲ ಬಾಳುವರು.",
    malayalam: "അഞ്ച് ഇന്ദ്രിയങ്ങളെ നിയന്ത്രിച്ച് സത്യമാർഗത്തിൽ നടക്കുന്നവർ\nദീർഘകാലം വാഴും.",
    meaning: "Those who control their five senses and walk in the path of truth will live long.",
    explanation:
      "Self-control over the five senses (sight, hearing, smell, taste, touch) combined with truthful living leads to a prosperous and long life. This verse emphasizes the importance of discipline and honesty.",
    athigaram: "Praise of God",
    athigaramNumber: 1,
    paal: "Virtue",
    paalTamil: "அறத்துப்பால்",
    keywords: ["self-control", "five senses", "truth", "discipline", "longevity", "virtue"],
  },
]

// Athigaram (Chapter) data
export const athigarams: Athigaram[] = [
  {
    number: 1,
    name: "Praise of God",
    nameTamil: "கடவுள் வாழ்த்து",
    paal: "Virtue",
    description: "The opening chapter that establishes the supremacy and praise of the divine",
    verseCount: 10,
  },
  {
    number: 2,
    name: "The Blessing of Rain",
    nameTamil: "வான்சிறப்பு",
    paal: "Virtue",
    description: "Celebrates the importance of rain for life and prosperity",
    verseCount: 10,
  },
  {
    number: 3,
    name: "The Greatness of Ascetics",
    nameTamil: "நீத்தார் பெருமை",
    paal: "Virtue",
    description: "Honors those who have renounced worldly pleasures for spiritual growth",
    verseCount: 10,
  },
]

// Utility functions
export function getVersesByPaal(paal: "Virtue" | "Wealth" | "Love"): ThirukuralVerse[] {
  return thirukuralVerses.filter((verse) => verse.paal === paal)
}

export function getVersesByAthigaram(athigaramNumber: number): ThirukuralVerse[] {
  return thirukuralVerses.filter((verse) => verse.athigaramNumber === athigaramNumber)
}

export function searchVerses(query: string): ThirukuralVerse[] {
  const lowercaseQuery = query.toLowerCase()
  return thirukuralVerses.filter(
    (verse) =>
      verse.tamil.toLowerCase().includes(lowercaseQuery) ||
      verse.english.toLowerCase().includes(lowercaseQuery) ||
      verse.meaning.toLowerCase().includes(lowercaseQuery) ||
      verse.athigaram.toLowerCase().includes(lowercaseQuery) ||
      verse.keywords.some((keyword) => keyword.toLowerCase().includes(lowercaseQuery)),
  )
}

export function getRandomVerse(): ThirukuralVerse {
  return thirukuralVerses[Math.floor(Math.random() * thirukuralVerses.length)]
}

export function getVerseByNumber(number: number): ThirukuralVerse | undefined {
  return thirukuralVerses.find((verse) => verse.number === number)
}
