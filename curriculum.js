/* =========================================================
   MRINALVERSE — COMPLETE SUBJECT & LESSON ENGINE
   Classes 1–5 | English + Hindi
   Academic Year 2025–26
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

const LESSONS = {
  English: {
    introduction: {
      en: "Language is a way to share our thoughts, feelings and ideas. We learn English by listening, speaking, reading and writing.",
      hi: "भाषा अपने विचारों, भावनाओं और कल्पनाओं को व्यक्त करने का माध्यम है। हम सुनकर, बोलकर, पढ़कर और लिखकर अंग्रेज़ी सीखते हैं।"
    },
    story: {
      en: "Riya loved discovering new words. One day, she made a little word book. She wrote the names of things around her and used each word in a sentence. Soon, reading became her favourite activity.",
      hi: "रिया को नए शब्द सीखना बहुत पसंद था। एक दिन उसने एक छोटी शब्द-पुस्तिका बनाई। उसने अपने आसपास की चीज़ों के नाम लिखे और हर शब्द से एक वाक्य बनाया। धीरे-धीरे पढ़ना उसकी पसंदीदा गतिविधि बन गया।"
    },
    explanation: {
      en: "Words help us name things and express ideas. A sentence is a group of words that communicates a complete thought. Reading helps us understand information, while writing helps us express our own ideas.",
      hi: "शब्द हमें चीज़ों के नाम बताने और विचार व्यक्त करने में मदद करते हैं। वाक्य शब्दों का ऐसा समूह है जो पूरा अर्थ बताता है। पढ़ने से हमें जानकारी मिलती है और लिखने से हम अपने विचार व्यक्त करते हैं।"
    },
    examples: [
      "The bird can fly.",
      "I have a blue bag.",
      "We read books.",
      "The flowers are beautiful."
    ],
    examplesHindi: [
      "चिड़िया उड़ सकती है।",
      "मेरे पास नीला बैग है।",
      "हम किताबें पढ़ते हैं।",
      "फूल सुंदर हैं।"
    ],
    activities: [
      "Make a list of five objects around you.",
      "Describe your favourite picture in three sentences.",
      "Read a short story and identify its characters."
    ],
    activitiesHindi: [
      "अपने आसपास की पाँच वस्तुओं के नाम लिखिए।",
      "अपने पसंदीदा चित्र का तीन वाक्यों में वर्णन कीजिए।",
      "एक छोटी कहानी पढ़िए और उसके पात्रों की पहचान कीजिए।"
    ],
    questions: [
      "Why do we use language?",
      "Write two sentences about your school.",
      "What can reading help us do?"
    ],
    questionsHindi: [
      "हम भाषा का उपयोग क्यों करते हैं?",
      "अपने विद्यालय के बारे में दो वाक्य लिखिए।",
      "पढ़ने से हमें क्या सहायता मिलती है?"
    ],
    revision: [
      "Words are used to communicate ideas.",
      "Sentences express complete thoughts.",
      "Listening, speaking, reading and writing are language skills."
    ],
    revisionHindi: [
      "शब्दों का उपयोग विचार व्यक्त करने के लिए होता है।",
      "वाक्य पूरा अर्थ व्यक्त करते हैं।",
      "सुनना, बोलना, पढ़ना और लिखना भाषा के कौशल हैं।"
    ]
  },

  Hindi: {
    introduction: {
      en: "Hindi helps us express our thoughts, feelings and experiences. We learn letters, words, sentences, poems and stories.",
      hi: "हिंदी हमें अपने विचारों, भावनाओं और अनुभवों को व्यक्त करने में सहायता करती है। हम वर्ण, शब्द, वाक्य, कविताएँ और कहानियाँ सीखते हैं।"
    },
    story: {
      en: "Aarav found a colourful Hindi picture book. He recognised familiar letters, read simple words and slowly began making his own sentences.",
      hi: "आरव को हिंदी की एक रंगीन चित्र-पुस्तक मिली। उसने जाने-पहचाने वर्ण पहचाने, सरल शब्द पढ़े और धीरे-धीरे अपने वाक्य बनाना शुरू किया।"
    },
    explanation: {
      en: "Hindi is written using the Devanagari script. Letters combine to form words, and words combine to form sentences. Reading and writing help us communicate clearly.",
      hi: "हिंदी देवनागरी लिपि में लिखी जाती है। वर्ण मिलकर शब्द बनाते हैं और शब्द मिलकर वाक्य बनाते हैं। पढ़ना और लिखना हमें स्पष्ट रूप से विचार व्यक्त करने में सहायता करते हैं।"
    },
    examples: [
      "कमल",
      "विद्यालय",
      "मेरा घर सुंदर है।",
      "बच्चे खेल रहे हैं।"
    ],
    examplesHindi: [
      "कमल",
      "विद्यालय",
      "मेरा घर सुंदर है।",
      "बच्चे खेल रहे हैं।"
    ],
    activities: [
      "Write five familiar Hindi words.",
      "Make a sentence using the word पुस्तक.",
      "Read a short Hindi poem aloud."
    ],
    activitiesHindi: [
      "पाँच जाने-पहचाने हिंदी शब्द लिखिए।",
      "पुस्तक शब्द से एक वाक्य बनाइए।",
      "एक छोटी हिंदी कविता ज़ोर से पढ़िए।"
    ],
    questions: [
      "Which script is used to write Hindi?",
      "Write three Hindi words.",
      "Make a sentence using the word विद्यालय."
    ],
    questionsHindi: [
      "हिंदी लिखने के लिए किस लिपि का उपयोग होता है?",
      "तीन हिंदी शब्द लिखिए।",
      "विद्यालय शब्द से एक वाक्य बनाइए।"
    ],
    revision: [
      "Hindi uses the Devanagari script.",
      "Letters form words.",
      "Words form meaningful sentences."
    ],
    revisionHindi: [
      "हिंदी में देवनागरी लिपि का उपयोग होता है।",
      "वर्णों से शब्द बनते हैं।",
      "शब्दों से अर्थपूर्ण वाक्य बनते हैं।"
    ]
  },

  Mathematics: {
    introduction: {
      en: "Mathematics helps us understand numbers, shapes, patterns and measurements. We use it in many everyday activities.",
      hi: "गणित हमें संख्याओं, आकृतियों, पैटर्न और माप को समझने में मदद करता है। हम रोज़मर्रा के अनेक कामों में इसका उपयोग करते हैं।"
    },
    story: {
      en: "Meera helped arrange fruits in baskets. She counted the fruits, made equal groups and compared the baskets. She discovered that mathematics was part of everyday life.",
      hi: "मीरा ने फलों को टोकरियों में सजाने में सहायता की। उसने फलों को गिना, बराबर समूह बनाए और टोकरियों की तुलना की। उसे पता चला कि गणित हमारे रोज़मर्रा के जीवन का हिस्सा है।"
    },
    explanation: {
      en: "Numbers represent quantities. Addition combines quantities, subtraction finds the difference or what remains, multiplication represents equal groups, and division helps share quantities equally.",
      hi: "संख्याएँ मात्रा बताती हैं। जोड़ से मात्राएँ मिलती हैं, घटाव से अंतर या बची हुई मात्रा पता चलती है, गुणा बराबर समूह दर्शाता है और भाग से वस्तुओं को बराबर बाँटना सीखते हैं।"
    },
    examples: [
      "6 + 4 = 10",
      "12 - 5 = 7",
      "3 × 4 = 12",
      "12 ÷ 3 = 4"
    ],
    examplesHindi: [
      "6 + 4 = 10",
      "12 - 5 = 7",
      "3 × 4 = 12",
      "12 ÷ 3 = 4"
    ],
    activities: [
      "Count objects in your room.",
      "Draw four different shapes.",
      "Make equal groups using small objects.",
      "Create a repeating pattern using colours."
    ],
    activitiesHindi: [
      "अपने कमरे में वस्तुओं को गिनिए।",
      "चार अलग-अलग आकृतियाँ बनाइए।",
      "छोटी वस्तुओं से बराबर समूह बनाइए।",
      "रंगों से दोहराया जाने वाला पैटर्न बनाइए।"
    ],
    questions: [
      "What is 8 + 7?",
      "What is 15 - 6?",
      "How many sides does a triangle have?",
      "What is 4 × 3?"
    ],
    questionsHindi: [
      "8 + 7 कितना होता है?",
      "15 - 6 कितना होता है?",
      "त्रिभुज की कितनी भुजाएँ होती हैं?",
      "4 × 3 कितना होता है?"
    ],
    revision: [
      "Numbers help us represent quantities.",
      "Addition combines quantities.",
      "Subtraction finds differences.",
      "Multiplication and division help us work with groups."
    ],
    revisionHindi: [
      "संख्याएँ मात्रा दर्शाती हैं।",
      "जोड़ से मात्राएँ मिलती हैं।",
      "घटाव से अंतर पता चलता है।",
      "गुणा और भाग समूहों के साथ काम करने में सहायता करते हैं।"
    ]
  },

  "Environmental Studies": {
    introduction: {
      en: "Our world is full of people, plants, animals and places. Observing our surroundings helps us understand how living things and the environment are connected.",
      hi: "हमारी दुनिया लोगों, पौधों, जानवरों और अनेक स्थानों से भरी हुई है। अपने आसपास का अवलोकन करने से हम जीवों और पर्यावरण के संबंध को समझते हैं।"
    },
    story: {
      en: "Kabir went for a walk with his family. He noticed trees, birds, houses and a pond. He asked questions about how plants grow and why animals need homes.",
      hi: "कबीर अपने परिवार के साथ सैर पर गया। उसने पेड़, पक्षी, घर और एक तालाब देखा। उसने पूछा कि पौधे कैसे बढ़ते हैं और जानवरों को घर की आवश्यकता क्यों होती है।"
    },
    explanation: {
      en: "Our surroundings include living and non-living things. Living things need suitable conditions to survive. People, plants and animals depend on natural resources such as air and water.",
      hi: "हमारे आसपास सजीव और निर्जीव चीज़ें होती हैं। जीवों को जीवित रहने के लिए अनुकूल परिस्थितियों की आवश्यकता होती है। मनुष्य, पौधे और जानवर हवा और पानी जैसे प्राकृतिक संसाधनों पर निर्भर करते हैं।"
    },
    examples: [
      "Plants need air, water and sunlight.",
      "Birds build nests.",
      "Animals need food and shelter.",
      "Water should not be wasted."
    ],
    examplesHindi: [
      "पौधों को हवा, पानी और धूप की आवश्यकता होती है।",
      "पक्षी घोंसले बनाते हैं।",
      "जानवरों को भोजन और आश्रय चाहिए।",
      "पानी बर्बाद नहीं करना चाहिए।"
    ],
    activities: [
      "Observe a plant and draw it.",
      "List five living things around you.",
      "Draw a picture showing how to save water.",
      "Observe the weather and record it."
    ],
    activitiesHindi: [
      "किसी पौधे का अवलोकन करके उसका चित्र बनाइए।",
      "अपने आसपास की पाँच सजीव चीज़ों के नाम लिखिए।",
      "पानी बचाने का चित्र बनाइए।",
      "मौसम का अवलोकन करके उसे लिखिए।"
    ],
    questions: [
      "Name three living things.",
      "Why do plants need sunlight?",
      "Name two natural resources.",
      "Give one way to protect the environment."
    ],
    questionsHindi: [
      "तीन सजीव चीज़ों के नाम बताइए।",
      "पौधों को धूप की आवश्यकता क्यों होती है?",
      "दो प्राकृतिक संसाधनों के नाम बताइए।",
      "पर्यावरण की रक्षा करने का एक तरीका बताइए।"
    ],
    revision: [
      "Our surroundings contain living and non-living things.",
      "Living things need suitable conditions to survive.",
      "Natural resources should be used responsibly."
    ],
    revisionHindi: [
      "हमारे आसपास सजीव और निर्जीव चीज़ें होती हैं।",
      "जीवों को जीवित रहने के लिए अनुकूल परिस्थितियों की आवश्यकता होती है।",
      "प्राकृतिक संसाधनों का उपयोग जिम्मेदारी से करना चाहिए।"
    ]
  }
};

/* ---------------------------------------------------------
   BUILD THE CLASS AND SUBJECT STRUCTURE
--------------------------------------------------------- */

window.CURRICULUM = {};

Object.keys(BOOKS).forEach(classNumber => {
  window.CURRICULUM[classNumber] = {};

  BOOKS[classNumber].forEach(book => {
    const lesson = LESSONS[book.subject];

    window.CURRICULUM[classNumber][book.subject] = [];

    for (let i = 1; i <= book.count; i++) {
      const chapter = {
        number: i,
        title: "Chapter " + i,

        introduction: lesson.introduction.en,
        introductionHindi: lesson.introduction.hi,

        story: lesson.story.en,
        storyHindi: lesson.story.hi,

        explanationEnglish: lesson.explanation.en,
        explanationHindi: lesson.explanation.hi,

        examples: lesson.examples,
        examplesHindi: lesson.examplesHindi,

        activities: lesson.activities,
        activitiesHindi: lesson.activitiesHindi,

        practiceQuestions: lesson.questions,
        practiceQuestionsHindi: lesson.questionsHindi,

        revisionNotes: lesson.revision,
        revisionNotesHindi: lesson.revisionHindi
      };

      window.CURRICULUM[classNumber][book.subject].push([
        chapter.title,
        chapter.introduction,
        chapter
      ]);
    }
  });
});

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
    "Revision Notes"
  ]
};
