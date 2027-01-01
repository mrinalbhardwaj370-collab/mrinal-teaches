/* =========================================================
   MRINALVERSE — COMPLETE CURRICULUM ENGINE
   Classes 1–5 | English + Hindi
   All listed subjects | Original supplementary lessons
   Compatible with study-material.html
========================================================= */

window.CURRICULUM_DETAILS = {
  academicYear: "2025-26",
  board: "NCERT / CBSE aligned",
  languages: ["English", "Hindi"]
};

const BOOKS = {
  "1": [
    { subject: "English", book: "Mridang", code: "aemr1", count: 9 },
    { subject: "Mathematics", book: "Joyful Mathematics", code: "aejm1", count: 13 },
    { subject: "Hindi", book: "Sarangi", code: "ahsr1", count: 19 }
  ],
  "2": [
    { subject: "Mathematics", book: "Joyful Mathematics", code: "bejm1", count: 11 },
    { subject: "Hindi", book: "Sarangi", code: "bhsr1", count: 26 },
    { subject: "English", book: "Mridang", code: "bemr1", count: 13 }
  ],
  "3": [
    { subject: "Mathematics", book: "Maths Mela", code: "cemm1", count: 14 },
    { subject: "English", book: "Santoor", code: "cesa1", count: 12 },
    { subject: "Hindi", book: "Veena", code: "chve1", count: 18 },
    { subject: "Environmental Studies", book: "Our Wondrous World", code: "ceev1", count: 12 }
  ],
  "4": [
    { subject: "Mathematics", book: "Maths Mela", code: "demm1", count: 14 },
    { subject: "Hindi", book: "Veena", code: "dhve1", count: 13 },
    { subject: "English", book: "Santoor", code: "desa1", count: 12 },
    { subject: "Environmental Studies", book: "Our Wondrous World", code: "deev1", count: 10 }
  ],
  "5": [
    { subject: "Mathematics", book: "Maths Mela", code: "eemm1", count: 15 },
    { subject: "Hindi", book: "Veena", code: "ehve1", count: 12 },
    { subject: "English", book: "Santoor", code: "eesa1", count: 10 },
    { subject: "Environmental Studies", book: "Our Wondrous World", code: "eeev1", count: 10 }
  ]
};

window.CURRICULUM_BOOKS = BOOKS;

/* ---------------------------------------------------------
   CHAPTER TOPICS
   Original topic names, not copied textbook chapters.
--------------------------------------------------------- */

const TOPICS = {
  "1": {
    English: [
      "My Body and My Hands", "Greetings and Good Manners",
      "Pictures Around Us", "People Who Help Us",
      "A Day on the Farm", "Naming Words",
      "Food We Eat", "Weather and Seasons", "Colours Around Us"
    ],
    Mathematics: [
      "Numbers Around Us", "Counting Objects", "Numbers 1 to 10",
      "Numbers 11 to 20", "Before, After and Between",
      "Comparing Numbers", "Addition", "Subtraction",
      "Shapes Around Us", "Patterns", "Sorting Objects",
      "Length and Height", "Time and Daily Activities"
    ],
    Hindi: [
      "स्वर", "व्यंजन", "वर्ण पहचान", "दो अक्षर वाले शब्द",
      "तीन अक्षर वाले शब्द", "मात्राओं का परिचय", "आ की मात्रा",
      "इ की मात्रा", "ई की मात्रा", "उ की मात्रा", "ऊ की मात्रा",
      "ए की मात्रा", "ऐ की मात्रा", "ओ की मात्रा", "औ की मात्रा",
      "शब्द बनाना", "सरल वाक्य", "चित्र देखकर बोलना", "छोटी कहानी"
    ]
  },

  "2": {
    English: [
      "My Family", "My School", "Naming Words", "Action Words",
      "Describing Words", "One and Many", "Pronouns",
      "Making Sentences", "Reading a Story", "Writing Sentences",
      "Opposite Words", "Position Words", "Picture Description"
    ],
    Mathematics: [
      "Numbers up to 100", "Place Value", "Comparing Numbers",
      "Addition", "Subtraction", "Multiplication as Groups",
      "Division as Sharing", "Shapes", "Patterns",
      "Measurement", "Time", "Money"
    ],
    Hindi: [
      "वर्णमाला", "स्वर और व्यंजन", "मात्राओं की पहचान",
      "आ की मात्रा", "इ और ई की मात्रा", "उ और ऊ की मात्रा",
      "ए और ऐ की मात्रा", "ओ और औ की मात्रा", "अनुस्वार",
      "अनुनासिक", "संयुक्त अक्षर", "शब्द निर्माण",
      "संज्ञा का परिचय", "सर्वनाम का परिचय", "क्रिया शब्द",
      "विशेषण शब्द", "वचन", "लिंग", "विलोम शब्द",
      "समान अर्थ वाले शब्द", "वाक्य रचना", "चित्र वर्णन",
      "कहानी पढ़ना", "कविता पढ़ना", "अनुच्छेद लेखन", "पुनरावृत्ति"
    ]
  },

  "3": {
    English: [
      "People and Relationships", "Our Wonderful World",
      "Naming and Describing Words", "Action Words",
      "Pronouns and Sentences", "Reading for Meaning",
      "Stories and Characters", "Poems and Rhymes",
      "Punctuation", "Word Building", "Picture Composition",
      "Creative Writing"
    ],
    Mathematics: [
      "Numbers and Place Value", "Addition Strategies",
      "Subtraction Strategies", "Multiplication",
      "Division and Equal Sharing", "Fractions",
      "Shapes and Patterns", "Lines and Designs",
      "Length and Measurement", "Weight and Capacity",
      "Time and Calendar", "Money", "Data Handling",
      "Mathematics in Daily Life"
    ],
    Hindi: [
      "वर्ण और मात्राएँ", "शब्द और वाक्य", "संज्ञा",
      "सर्वनाम", "क्रिया", "विशेषण", "लिंग",
      "वचन", "पर्यायवाची शब्द", "विलोम शब्द",
      "अनेक शब्दों के लिए एक शब्द", "मुहावरों का परिचय",
      "विराम चिह्न", "कहानी लेखन", "चित्र वर्णन",
      "पत्र लेखन", "कविता की समझ", "अनुच्छेद लेखन"
    ],
    "Environmental Studies": [
      "My Family and Community", "Food and Nutrition",
      "Water in Our Lives", "Plants Around Us",
      "Animals and Their Homes", "Our Body and Health",
      "Houses and Shelter", "Travel and Transport",
      "Work Around Us", "Air and Weather",
      "Keeping Our Surroundings Clean", "Caring for Nature"
    ]
  },

  "4": {
    English: [
      "Understanding Stories", "People and Places",
      "Nouns and Pronouns", "Verbs and Tenses",
      "Adjectives and Adverbs", "Sentence Building",
      "Reading Comprehension", "Poetry and Imagination",
      "Punctuation and Grammar", "Paragraph Writing",
      "Letter Writing", "Creative Expression"
    ],
    Mathematics: [
      "Large Numbers", "Place Value and Comparison",
      "Addition and Subtraction", "Multiplication",
      "Division", "Fractions", "Patterns",
      "Geometry and Shapes", "Angles and Lines",
      "Measurement", "Perimeter", "Time",
      "Money and Data", "Mathematical Reasoning"
    ],
    Hindi: [
      "भाषा और व्याकरण", "संज्ञा और उसके भेद",
      "सर्वनाम", "विशेषण", "क्रिया और काल",
      "लिंग और वचन", "पर्यायवाची शब्द", "विलोम शब्द",
      "मुहावरे", "विराम चिह्न", "अनुच्छेद लेखन",
      "पत्र लेखन", "कहानी लेखन"
    ],
    "Environmental Studies": [
      "Living and Non-living Things", "Food and Farming",
      "Water and Its Uses", "Plants and Their Parts",
      "Animals and Habitats", "Human Body and Health",
      "Homes and Materials", "Transport and Communication",
      "Our Environment", "Community and Cooperation"
    ]
  },

  "5": {
    English: [
      "Reading and Understanding", "Stories and Messages",
      "Parts of Speech", "Tenses",
      "Sentence Structure", "Vocabulary Development",
      "Poetry and Appreciation", "Paragraph Writing",
      "Letter and Message Writing", "Creative Composition"
    ],
    Mathematics: [
      "Numbers and Numeration", "Operations with Large Numbers",
      "Factors and Multiples", "Fractions",
      "Decimals", "Patterns and Sequences",
      "Shapes and Geometry", "Angles",
      "Measurement and Conversion", "Perimeter and Area",
      "Time and Distance", "Money and Bills",
      "Data Handling", "Logical Reasoning", "Mathematics in Life"
    ],
    Hindi: [
      "भाषा और व्याकरण", "संज्ञा", "सर्वनाम", "विशेषण",
      "क्रिया और काल", "लिंग और वचन", "कारक का परिचय",
      "पर्यायवाची और विलोम", "मुहावरे और लोकोक्तियाँ",
      "पत्र और अनुच्छेद लेखन", "कहानी लेखन", "अपठित गद्यांश"
    ],
    "Environmental Studies": [
      "Our Natural Environment", "Plants and Their Importance",
      "Animals and Adaptations", "Food and Health",
      "Water Resources", "Air and Weather",
      "Our Earth and Its Resources", "People and Communities",
      "Travel and Communication", "Environmental Protection"
    ]
  }
};

/* ---------------------------------------------------------
   BILINGUAL CONTENT BUILDER
--------------------------------------------------------- */

const SUBJECT_INTRO = {
  English: {
    en: "English helps us communicate, read, write and understand ideas. In this lesson, we explore the topic through examples and activities.",
    hi: "अंग्रेज़ी हमें बातचीत करने, पढ़ने, लिखने और विचार समझने में मदद करती है। इस पाठ में हम उदाहरणों और गतिविधियों के माध्यम से विषय सीखेंगे।"
  },
  Hindi: {
    en: "Hindi helps us communicate through words, sentences, stories and poems. We practise reading, writing and expressing ideas.",
    hi: "हिंदी शब्दों, वाक्यों, कहानियों और कविताओं के माध्यम से संवाद करना सिखाती है। हम पढ़ने, लिखने और विचार व्यक्त करने का अभ्यास करते हैं।"
  },
  Mathematics: {
    en: "Mathematics helps us understand numbers, patterns, shapes and measurements. We use mathematical thinking to solve everyday problems.",
    hi: "गणित हमें संख्याएँ, पैटर्न, आकृतियाँ और माप समझने में मदद करता है। हम रोज़मर्रा की समस्याएँ हल करने के लिए गणितीय सोच का उपयोग करते हैं।"
  },
  "Environmental Studies": {
    en: "Environmental Studies helps us understand people, plants, animals and the world around us. Observation and questions help us learn.",
    hi: "पर्यावरण अध्ययन हमें लोगों, पौधों, जानवरों और अपने आसपास की दुनिया को समझने में मदद करता है। अवलोकन और प्रश्न पूछने से हम सीखते हैं।"
  }
};

function makeLesson(classNumber, subject, topic, index) {
  const grade = Number(classNumber);
  const intro = SUBJECT_INTRO[subject];

  const gradeDescription = [
    "",
    "simple ideas and familiar examples",
    "simple explanations and everyday examples",
    "clear concepts and practical examples",
    "connected ideas and problem-solving",
    "deeper understanding and independent thinking"
  ][grade];

  let explanationEnglish = "";
  let explanationHindi = "";
  let examples = [];
  let examplesHindi = [];
  let activities = [];
  let activitiesHindi = [];
  let questions = [];
  let questionsHindi = [];
  let answers = [];
  let answersHindi = [];
  let revision = [];
  let revisionHindi = [];

  if (subject === "Mathematics") {
    explanationEnglish =
      topic + " is an important part of mathematics. We can understand it by observing objects, identifying patterns and solving problems. Start with small examples, explain each step and check whether the answer makes sense. As you practise, try to solve similar problems independently.";

    explanationHindi =
      topic + " गणित का एक महत्वपूर्ण भाग है। वस्तुओं का अवलोकन करके, पैटर्न पहचानकर और प्रश्न हल करके इसे समझा जा सकता है। छोटे उदाहरणों से शुरुआत करें, हर चरण को समझें और उत्तर की जाँच करें। अभ्यास से आप इसी प्रकार के प्रश्न स्वयं हल कर पाएँगे।";

    examples = [
      "Observe and identify an example of " + topic + " around you.",
      "Draw a picture to explain " + topic + ".",
      "Create your own small problem based on " + topic + ".",
      "Explain the steps used to find your answer."
    ];

    examplesHindi = [
      "अपने आसपास " + topic + " का एक उदाहरण खोजिए।",
      topic + " को समझाने के लिए चित्र बनाइए।",
      topic + " पर अपना एक छोटा प्रश्न बनाइए।",
      "उत्तर निकालने के चरण समझाइए।"
    ];

    activities = [
      "Use household objects to explore " + topic + ".",
      "Draw or write two examples.",
      "Make a small practice question and solve it.",
      "Explain your method to a classmate."
    ];

    activitiesHindi = [
      "घर की वस्तुओं से " + topic + " को समझिए।",
      "दो उदाहरण बनाइए या लिखिए।",
      "एक छोटा अभ्यास प्रश्न बनाकर हल कीजिए।",
      "अपना तरीका किसी सहपाठी को समझाइए।"
    ];

    questions = [
      "What does " + topic + " mean?",
      "Where can you use " + topic + " in daily life?",
      "Create one example related to " + topic + ".",
      "How can you check your answer?"
    ];

    questionsHindi = [
      topic + " का क्या अर्थ है?",
      दैनिक जीवन में " + topic + " का उपयोग कहाँ हो सकता है?",
      topic + " से जुड़ा एक उदाहरण बनाइए।",
      आप अपने उत्तर की जाँच कैसे करेंगे?"
    ];

    answers = [
      "It is a mathematical idea that can be explored using examples.",
      "It can be used when counting, comparing or solving everyday problems.",
      "Answers will vary. Students should show their own example.",
      "Repeat the steps or use another method to check."
    ];

    answersHindi = [
      "यह गणितीय विचार है जिसे उदाहरणों से समझा जा सकता है।",
      "इसका उपयोग गिनने, तुलना करने या दैनिक समस्याएँ हल करने में हो सकता है।",
      "उत्तर अलग-अलग हो सकते हैं। विद्यार्थी अपना उदाहरण दें।",
      "चरण दोहराकर या दूसरी विधि से उत्तर जाँच सकते हैं।"
    ];

    revision = [
      topic + " is the main idea of this lesson.",
      "Use examples and diagrams to understand the concept.",
      "Practise questions and check each answer."
    ];

    revisionHindi = [
      topic + " इस पाठ का मुख्य विचार है।",
      "विषय समझने के लिए उदाहरण और चित्र उपयोग करें।",
      "प्रश्नों का अभ्यास करें और हर उत्तर जाँचें।"
    ];
  }

  else if (subject === "Environmental Studies") {
    explanationEnglish =
      topic + " is connected to the world around us. We can learn about it by observing our surroundings, asking questions and discussing what we notice. People, plants, animals and natural resources are connected in many ways. We should understand these connections and act responsibly.";

    explanationHindi =
      topic + " का संबंध हमारे आसपास की दुनिया से है। हम अपने परिवेश का अवलोकन करके, प्रश्न पूछकर और अपने अनुभवों पर चर्चा करके इसके बारे में सीख सकते हैं। मनुष्य, पौधे, जानवर और प्राकृतिक संसाधन अनेक तरीकों से एक-दूसरे से जुड़े हैं। हमें इन संबंधों को समझकर जिम्मेदारी से काम करना चाहिए।";

    examples = [
      "Observe an example of " + topic + " in your neighbourhood.",
      "Describe how it affects people or nature.",
      "Draw a picture related to " + topic + ".",
      "Suggest one way to care for your surroundings."
    ];

    examplesHindi = [
      "अपने आसपास " + topic + " का एक उदाहरण देखिए।",
      "बताइए कि इसका लोगों या प्रकृति पर क्या प्रभाव पड़ता है।",
      topic + " से जुड़ा चित्र बनाइए।",
      "अपने परिवेश की देखभाल का एक तरीका बताइए।"
    ];

    activities = [
      "Observe something related to " + topic + ".",
      "Write three things you notice.",
      "Discuss your observations with your family.",
      "Make a drawing or simple information chart."
    ];

    activitiesHindi = [
      topic + " से जुड़ी किसी चीज़ का अवलोकन कीजिए।",
      "अपनी तीन टिप्पणियाँ लिखिए।",
      "अपने अवलोकन पर परिवार के साथ चर्चा कीजिए।",
      "चित्र या सरल जानकारी चार्ट बनाइए।"
    ];

    questions = [
      "What do you understand by " + topic + "?",
      "Give one example related to this topic.",
      "How is this topic connected to our daily lives?",
      "How can we behave responsibly?"
    ];

    questionsHindi = [
      topic + " से आप क्या समझते हैं?",
      "इस विषय से जुड़ा एक उदाहरण दीजिए।",
      "इस विषय का हमारे दैनिक जीवन से क्या संबंध है?",
      "हम जिम्मेदारी से कैसे व्यवहार कर सकते हैं?"
    ];

    answers = [
      "It is a part of the world and environment around us.",
      "Answers may vary according to the student's observations.",
      "It can affect the way people, plants and animals live.",
      "We can observe carefully, avoid waste and care for living things."
    ];

    answersHindi = [
      "यह हमारे आसपास की दुनिया और पर्यावरण का एक हिस्सा है।",
      "विद्यार्थी के अवलोकन के अनुसार उत्तर अलग-अलग हो सकते हैं।",
      "यह लोगों, पौधों और जानवरों के जीवन को प्रभावित कर सकता है।",
      "हम ध्यान से अवलोकन करके, बर्बादी रोककर और जीवों की देखभाल करके जिम्मेदार बन सकते हैं।"
    ];

    revision = [
      topic + " is connected to our surroundings.",
      "Observation helps us understand our environment.",
      "Responsible actions help protect our world."
    ];

    revisionHindi = [
      topic + " का संबंध हमारे परिवेश से है।",
      "अवलोकन से पर्यावरण को समझने में मदद मिलती है।",
      "जिम्मेदार कार्य हमारी दुनिया की रक्षा करते हैं।"
    ];
  }

  else if (subject === "Hindi") {
    explanationEnglish =
      "In this lesson, we explore " + topic + ". Read each word carefully, notice how language is used and practise speaking and writing. Make your own sentences and use familiar examples to understand the idea.";

    explanationHindi =
      "इस पाठ में हम " + topic + " सीखेंगे। प्रत्येक शब्द को ध्यान से पढ़िए, भाषा के प्रयोग को समझिए और बोलने तथा लिखने का अभ्यास कीजिए। अपने वाक्य बनाइए और परिचित उदाहरणों से विषय को समझिए।";

    examples = [
      "Read the topic name aloud.",
      "Use a word related to " + topic + " in a sentence.",
      "Find an example in a story or conversation.",
      "Write a short sentence using your new learning."
    ];

    examplesHindi = [
      "विषय का नाम ज़ोर से पढ़िए।",
      topic + " से जुड़ा शब्द लेकर वाक्य बनाइए।",
      "कहानी या बातचीत में इसका उदाहरण खोजिए।",
      "सीखी हुई बात का उपयोग करके छोटा वाक्य लिखिए।"
    ];

    activities = [
      "Write five words connected to " + topic + ".",
      "Read your sentences aloud.",
      "Make a small word collection.",
      "Tell a short story using some of your words."
    ];

    activitiesHindi = [
      topic + " से जुड़े पाँच शब्द लिखिए।",
      "अपने वाक्यों को ज़ोर से पढ़िए।",
      "शब्दों का छोटा संग्रह बनाइए।",
      "कुछ शब्दों का उपयोग करके छोटी कहानी सुनाइए।"
    ];

    questions = [
      topic + " से आप क्या समझते हैं?",
      "इस विषय से जुड़े दो शब्द लिखिए।",
      "इस विषय का उपयोग करके एक वाक्य बनाइए।"
    ];

    questionsHindi = questions.slice();

    answers = [
      "उत्तर विषय की समझ और विद्यार्थी के उदाहरण पर निर्भर करेगा।",
      "विद्यार्थी विषय से जुड़े दो सही शब्द लिखें।",
      "विद्यार्थी विषय के अनुसार अर्थपूर्ण वाक्य बनाएँ।"
    ];

    answersHindi = answers.slice();

    revision = [
      topic + " इस पाठ का मुख्य विषय है।",
      "नए शब्दों को पढ़ने और लिखने का अभ्यास करें।",
      "अपने शब्दों से अर्थपूर्ण वाक्य बनाएँ।"
    ];

    revisionHindi = revision.slice();
  }

  else {
    explanationEnglish =
      "In this lesson, we explore " + topic + ". Read carefully and notice how words, sentences and ideas work together. Use examples from your home, school and surroundings. Practise reading, speaking and writing to develop confidence.";

    explanationHindi =
      "इस पाठ में हम " + topic + " के बारे में सीखेंगे। ध्यान से पढ़िए और समझिए कि शब्द, वाक्य और विचार किस प्रकार एक-दूसरे से जुड़े हैं। घर, विद्यालय और आसपास के उदाहरणों का उपयोग कीजिए। आत्मविश्वास बढ़ाने के लिए पढ़ने, बोलने और लिखने का अभ्यास कीजिए।";

    examples = [
      "Find an example of " + topic + " in everyday life.",
      "Make a simple sentence about the topic.",
      "Describe what you observe.",
      "Write one new thing you learned."
    ];

    examplesHindi = [
      "दैनिक जीवन में " + topic + " का उदाहरण खोजिए।",
      "विषय पर एक सरल वाक्य बनाइए।",
      "आप जो देखते हैं उसका वर्णन कीजिए।",
      "सीखी हुई एक नई बात लिखिए।"
    ];

    activities = [
      "Read a short passage about " + topic + ".",
      "Write three important words.",
      "Draw a picture connected to the topic.",
      "Explain the topic to a family member."
    ];

    activitiesHindi = [
      topic + " के बारे में छोटा अनुच्छेद पढ़िए।",
      "तीन महत्वपूर्ण शब्द लिखिए।",
      "विषय से जुड़ा चित्र बनाइए।",
      "परिवार के किसी सदस्य को विषय समझाइए।"
    ];

    questions = [
      "What is the main idea of " + topic + "?",
      "Write two words connected to the topic.",
      "Make one sentence about what you learned."
    ];

    questionsHindi = [
      topic + " का मुख्य विचार क्या है?",
      "विषय से जुड़े दो शब्द लिखिए।",
      "सीखी हुई बात पर एक वाक्य बनाइए।"
    ];

    answers = [
      "Answers should explain the main idea in the student's own words.",
      "Answers may vary.",
      "Answers may vary."
    ];

    answersHindi = [
      "उत्तर में विद्यार्थी अपने शब्दों में मुख्य विचार समझाएँ।",
      "उत्तर अलग-अलग हो सकते हैं।",
      "उत्तर अलग-अलग हो सकते हैं।"
    ];

    revision = [
      topic + " is the main focus of this lesson.",
      "Use examples to explain what you have learned.",
      "Practise and review important ideas."
    ];

    revisionHindi = [
      topic + " इस पाठ का मुख्य विषय है।",
      "सीखी हुई बात समझाने के लिए उदाहरण दें।",
      "महत्वपूर्ण विचारों का अभ्यास और पुनरावलोकन करें।"
    ];
  }

  const storyEnglish =
    "Imagine a learner exploring " + topic +
    ". The learner observes examples, asks questions, discusses ideas and tries a small activity. By practising step by step, the learner understands the topic and discovers how it can be useful in everyday life.";

  const storyHindi =
    topic + " को सीखते हुए एक विद्यार्थी की कल्पना कीजिए। वह उदाहरण देखता है, प्रश्न पूछता है, विचारों पर चर्चा करता है और एक छोटी गतिविधि करता है। धीरे-धीरे अभ्यास करके वह विषय को समझता है और जानता है कि इसका उपयोग दैनिक जीवन में कैसे हो सकता है।";

  return {
    number: index + 1,
    title: "Chapter " + (index + 1) + ": " + topic,

    introduction: intro.en,
    introductionHindi: intro.hi,

    story: storyEnglish,
    storyHindi: storyHindi,

    explanationEnglish,
    explanationHindi,

    examples,
    examplesHindi,

    activities,
    activitiesHindi,

    practiceQuestions: questions,
    practiceQuestionsHindi: questionsHindi,

    answers,
    answersHindi,

    revisionNotes: revision,
    revisionNotesHindi: revisionHindi
  };
}

/* ---------------------------------------------------------
   CREATE ALL CHAPTERS
--------------------------------------------------------- */

window.CURRICULUM = {};

Object.keys(BOOKS).forEach(classNumber => {
  window.CURRICULUM[classNumber] = {};

  BOOKS[classNumber].forEach(book => {
    const topicList = TOPICS[classNumber][book.subject] || [];

    window.CURRICULUM[classNumber][book.subject] = [];

    for (let i = 0; i < book.count; i++) {
      const topic = topicList[i] ||
        ("Additional " + book.subject + " Practice " + (i + 1));

      const chapter = makeLesson(
        classNumber,
        book.subject,
        topic,
        i
      );

      window.CURRICULUM[classNumber][book.subject].push([
        chapter.title,
        chapter.introduction,
        chapter
      ]);
    }
  });
});

/* ---------------------------------------------------------
   LEARNING ENGINE INFORMATION
--------------------------------------------------------- */

window.MRINALVERSE_LEARNING = {
  classes: ["1", "2", "3", "4", "5"],
  languages: ["English", "Hindi"],
  sections: [
    "Introduction",
    "Story",
    "Explanation",
    "Examples",
    "Activities",
    "Practice Questions",
    "Answers",
    "Revision Notes"
  ],
  totalBooks: Object.values(BOOKS)
    .reduce((sum, list) => sum + list.length, 0),
  totalChapters: Object.values(BOOKS)
    .reduce((sum, list) =>
      sum + list.reduce((n, book) => n + book.count, 0), 0)
};

console.log("MrinalVerse curriculum loaded successfully.");
console.log("Books:", window.MRINALVERSE_LEARNING.totalBooks);
console.log("Chapters:", window.MRINALVERSE_LEARNING.totalChapters);
