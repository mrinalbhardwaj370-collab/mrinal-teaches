/*
  MRINALVERSE - COMPLETE CURRICULUM
  Classes 1 to 5
  18 subject books | 243 chapter entries

  Replace the complete contents of curriculum.js with this file.
*/

(function () {
  "use strict";

  const BOOKS = [
    { class: 1, subject: "English", title: "Mridang", code: "aemr1", count: 9 },
    { class: 1, subject: "Mathematics", title: "Joyful Mathematics", code: "aejm1", count: 13 },
    { class: 1, subject: "Hindi", title: "Sarangi", code: "ahsr1", count: 19 },

    { class: 2, subject: "Mathematics", title: "Joyful Mathematics", code: "bejm1", count: 11 },
    { class: 2, subject: "Hindi", title: "Sarangi", code: "bhsr1", count: 26 },
    { class: 2, subject: "English", title: "Mridang", code: "bemr1", count: 13 },

    { class: 3, subject: "Mathematics", title: "Maths Mela", code: "cemm1", count: 14 },
    { class: 3, subject: "English", title: "Santoor", code: "cesa1", count: 12 },
    { class: 3, subject: "Hindi", title: "Veena", code: "chve1", count: 18 },
    { class: 3, subject: "Environmental Studies", title: "Our Wondrous World", code: "ceev1", count: 12 },

    { class: 4, subject: "Mathematics", title: "Maths Mela", code: "demm1", count: 14 },
    { class: 4, subject: "Hindi", title: "Veena", code: "dhve1", count: 13 },
    { class: 4, subject: "English", title: "Santoor", code: "desa1", count: 12 },
    { class: 4, subject: "Environmental Studies", title: "Our Wondrous World", code: "deev1", count: 10 },

    { class: 5, subject: "Mathematics", title: "Maths Mela", code: "eemm1", count: 15 },
    { class: 5, subject: "Hindi", title: "Veena", code: "ehve1", count: 12 },
    { class: 5, subject: "English", title: "Santoor", code: "eesa1", count: 10 },
    { class: 5, subject: "Environmental Studies", title: "Our Wondrous World", code: "eeev1", count: 10 }
  ];

  const TOPICS = {
    English: [
      "Words and Their Meanings",
      "Reading and Understanding",
      "People Around Us",
      "Nature and Our Environment",
      "Stories and Imagination",
      "Poems and Rhymes",
      "Everyday Conversations",
      "Describing Things",
      "Learning Through Pictures",
      "Good Habits and Values",
      "Writing Simple Sentences",
      "Language and Communication",
      "Thinking and Expressing Ideas"
    ],

    Hindi: [
      "भाषा और शब्द",
      "आओ पढ़ना सीखें",
      "हमारा परिवार",
      "प्रकृति की सुंदरता",
      "कहानी की दुनिया",
      "कविता और लय",
      "अच्छी आदतें",
      "मित्रता और सहयोग",
      "रंग और चित्र",
      "जीवन के अनुभव",
      "वाक्य बनाना",
      "आस-पास की दुनिया",
      "कल्पना और रचनात्मकता"
    ],

    Mathematics: [
      "Numbers Around Us",
      "Counting and Number Names",
      "Addition in Daily Life",
      "Subtraction and Comparison",
      "Shapes Around Us",
      "Patterns and Sequences",
      "Measurement and Length",
      "Time and Daily Activities",
      "Money and Shopping",
      "Multiplication Basics",
      "Division and Sharing",
      "Fractions and Equal Parts",
      "Data and Information",
      "Mathematical Thinking",
      "Problem Solving"
    ],

    "Environmental Studies": [
      "My Family and Community",
      "Plants Around Us",
      "Animals and Their Homes",
      "Food and Nutrition",
      "Water and Its Importance",
      "Air and Weather",
      "Our Body and Health",
      "Homes and Shelter",
      "Travel and Transport",
      "People Who Help Us",
      "Our Earth and Environment",
      "Care for Nature"
    ]
  };

  const HINDI_SUBJECT_NAMES = {
    English: "अंग्रेज़ी",
    Hindi: "हिंदी",
    Mathematics: "गणित",
    "Environmental Studies": "पर्यावरण अध्ययन"
  };

  const INTRODUCTIONS = {
    English: "Language helps us share our thoughts, understand other people and discover the world through reading, speaking and writing.",
    Hindi: "भाषा हमें अपने विचार व्यक्त करने, दूसरों को समझने तथा पढ़ने और लिखने के माध्यम से नई बातें सीखने में सहायता करती है।",
    Mathematics: "Mathematics helps us understand numbers, shapes, patterns and measurements. We use mathematical thinking in many everyday situations.",
    "Environmental Studies": "Environmental Studies helps us understand ourselves, our families, our surroundings, nature and the responsibilities we share."
  };

  function escapeText(value) {
    return String(value);
  }

  function makeLesson(classNumber, subject, topic, index) {
    const chapterNumber = index + 1;
    const level = classNumber;
    const isEnglish = subject === "English";
    const isHindi = subject === "Hindi";
    const isMath = subject === "Mathematics";
    const isEVS = subject === "Environmental Studies";

    const title = "Chapter " + chapterNumber + ": " + topic;

    let introduction = "";
    let introductionHindi = "";
    let story = "";
    let storyHindi = "";
    let explanationEnglish = "";
    let explanationHindi = "";
    let examples = [];
    let examplesHindi = [];
    let activities = [];
    let activitiesHindi = [];
    let practiceQuestions = [];
    let practiceQuestionsHindi = [];
    let answers = [];
    let answersHindi = [];
    let revisionNotes = [];
    let revisionNotesHindi = [];
    let learningObjectives = [];
    let learningObjectivesHindi = [];
    let keyPoints = [];
    let keyPointsHindi = [];
    let challengeQuestions = [];
    let challengeQuestionsHindi = [];
    let homework = [];
    let homeworkHindi = [];

    if (isEnglish) {
      introduction =
        "Welcome to this chapter about " + topic + ". " +
        "In Class " + level + ", we will develop our English language skills " +
        "through observation, listening, speaking, reading and writing. " +
        "We will connect the topic with familiar situations so that learning " +
        "becomes meaningful and enjoyable.";

      introductionHindi =
        "इस अध्याय में हम " + topic + " के बारे में सीखेंगे। " +
        "हम नए शब्दों को समझेंगे, वाक्य पढ़ेंगे और अपने विचारों को " +
        "सरल भाषा में व्यक्त करने का अभ्यास करेंगे।";

      story =
        "One day, a child named Aarav discovered something interesting " +
        "while exploring the world around him. He noticed different people, " +
        "objects and activities. Instead of simply looking at them, he began " +
        "to describe what he saw using new English words. His teacher helped " +
        "him form clear sentences and explain his observations. Soon, Aarav " +
        "realised that language could help him share ideas and learn from others. " +
        "This story reminds us that everyday experiences can become opportunities " +
        "to improve our communication skills.";

      storyHindi =
        "एक दिन आरव ने अपने आसपास की दुनिया को ध्यान से देखा। उसने " +
        "अलग-अलग वस्तुओं और लोगों के बारे में नए शब्द सीखने शुरू किए। " +
        "उसकी शिक्षिका ने उसे पूरे वाक्य बोलना और लिखना सिखाया। " +
        "धीरे-धीरे आरव अपने विचार अधिक स्पष्ट रूप से व्यक्त करने लगा।";

      explanationEnglish =
        "The topic '" + topic + "' gives us an opportunity to improve our " +
        "understanding of English. First, read the words carefully. Try to " +
        "understand their meanings from the sentence in which they appear. " +
        "Next, observe how words are arranged to make meaningful sentences. " +
        "A sentence usually communicates a complete thought. Reading aloud " +
        "can improve pronunciation and confidence. Writing your own sentences " +
        "helps you remember new vocabulary. At this level, focus on understanding " +
        "meaning rather than memorising without understanding. Read a short " +
        "passage, identify its main idea and explain it in your own words.";

      explanationHindi =
        "इस विषय को समझने के लिए सबसे पहले शब्दों को ध्यान से पढ़ें। " +
        "उनके अर्थ को वाक्य के संदर्भ में समझने का प्रयास करें। " +
        "इसके बाद देखें कि शब्द मिलकर अर्थपूर्ण वाक्य कैसे बनाते हैं। " +
        "किसी छोटे अनुच्छेद को पढ़कर उसका मुख्य विचार अपने शब्दों में बताएं। " +
        "नियमित अभ्यास से पढ़ने, बोलने और लिखने की क्षमता विकसित होती है।";

      examples = [
        "Read a sentence and identify the person, place or thing it describes.",
        "Choose three new words and use each one in an original sentence.",
        "Describe an object around you using two or three meaningful sentences.",
        "Read a short paragraph and explain its main idea."
      ];

      examplesHindi = [
        "एक वाक्य पढ़कर बताइए कि उसमें किस व्यक्ति या वस्तु का वर्णन है।",
        "तीन नए शब्द चुनकर उनसे अपने वाक्य बनाइए।",
        "अपने आसपास की किसी वस्तु का दो वाक्यों में वर्णन कीजिए।"
      ];

      activities = [
        "Word collection: Write five useful words related to the topic.",
        "Speaking practice: Explain the topic aloud in your own words.",
        "Reading activity: Read a short passage and identify its main idea.",
        "Creative writing: Write a small paragraph using newly learned words."
      ];

      activitiesHindi = [
        "विषय से जुड़े पाँच नए शब्द लिखिए।",
        "इस विषय के बारे में अपने शब्दों में बोलिए।",
        "एक छोटा अनुच्छेद पढ़कर उसका मुख्य विचार बताइए।"
      ];

      practiceQuestions = [
        "What is the main idea of this chapter?",
        "Write the meanings of five important words.",
        "Make three original sentences related to the topic.",
        "Describe one example of this topic from everyday life.",
        "Write a short paragraph explaining what you learned."
      ];

      practiceQuestionsHindi = [
        "इस अध्याय का मुख्य विचार क्या है?",
        "पाँच महत्वपूर्ण शब्दों के अर्थ लिखिए।",
        "इस विषय से जुड़े तीन वाक्य बनाइए।",
        "इस विषय का एक दैनिक जीवन का उदाहरण दीजिए।"
      ];

      answers = [
        "The main idea is to understand the topic and communicate ideas clearly.",
        "Word meanings should be explained according to their context.",
        "Answers will vary because students create their own sentences.",
        "Students can select a suitable example from their surroundings.",
        "A good paragraph includes a clear beginning, connected ideas and an ending."
      ];

      answersHindi = [
        "मुख्य विचार विषय को समझना और अपने विचार स्पष्ट रूप से व्यक्त करना है।",
        "शब्दों के अर्थ उनके संदर्भ के अनुसार लिखे जाने चाहिए।",
        "वाक्यों के उत्तर विद्यार्थियों के अपने विचारों पर आधारित होंगे।"
      ];

      revisionNotes = [
        "Understand the meaning of important words.",
        "Read sentences carefully.",
        "Identify the main idea of a passage.",
        "Practise speaking and writing.",
        "Use new vocabulary in everyday communication."
      ];

      revisionNotesHindi = [
        "महत्वपूर्ण शब्दों के अर्थ समझें।",
        "वाक्यों को ध्यान से पढ़ें।",
        "अनुच्छेद का मुख्य विचार पहचानें।",
        "बोलने और लिखने का अभ्यास करें।"
      ];
    }

    if (isHindi) {
      introduction =
        "इस अध्याय में हम '" + topic + "' के माध्यम से हिंदी भाषा को " +
        "अधिक अच्छी तरह समझेंगे। हम पढ़ने, लिखने, सुनने और बोलने का अभ्यास " +
        "करेंगे। भाषा के माध्यम से हम अपने अनुभव और विचार दूसरों तक पहुँचाते हैं।";

      introductionHindi = introduction;

      story =
        "एक छोटे से गाँव में मीरा नाम की बच्ची रहती थी। उसे नई बातें जानना " +
        "और अपनी बात सबको बताना अच्छा लगता था। एक दिन उसने अपने आसपास " +
        "घटी एक रोचक घटना को ध्यान से देखा। उसने घर जाकर उस घटना को " +
        "अपने शब्दों में लिखा और परिवार को सुनाया। सभी ने उसकी प्रशंसा की। " +
        "मीरा ने समझा कि पढ़ना और लिखना हमें अपने अनुभव बाँटने में मदद करता है।";

      storyHindi = story;

      explanationEnglish =
        "This chapter develops Hindi language understanding through the topic " +
        topic + ". Read each sentence carefully and identify unfamiliar words. " +
        "Understand the meaning of a word by looking at how it is used. " +
        "Practise forming complete sentences. Notice the order of words and " +
        "the way ideas are connected. Reading aloud helps with fluency, while " +
        "writing short paragraphs develops expression. Try to explain the " +
        "chapter in your own words rather than memorising every sentence.";

      explanationHindi =
        "इस अध्याय को समझने के लिए सबसे पहले पाठ को ध्यानपूर्वक पढ़िए। " +
        "कठिन शब्दों को पहचानकर उनके अर्थ समझिए। फिर यह जानने का प्रयास " +
        "कीजिए कि वाक्यों में शब्दों का प्रयोग किस प्रकार हुआ है। " +
        "छोटे और स्पष्ट वाक्य बनाना सीखिए। पाठ का मुख्य विचार समझकर " +
        "उसे अपने शब्दों में बताइए। नियमित पठन से भाषा का ज्ञान बढ़ता है " +
        "और लेखन का अभ्यास विचारों को स्पष्ट बनाता है।";

      examples = [
        "Choose a word from the chapter and explain its meaning.",
        "Make a sentence using a new word.",
        "Describe a familiar person or place in Hindi.",
        "Read a paragraph and identify its central idea."
      ];

      examplesHindi = [
        "पाठ से एक शब्द चुनकर उसका अर्थ बताइए।",
        "एक नए शब्द से वाक्य बनाइए।",
        "किसी परिचित व्यक्ति या स्थान का वर्णन कीजिए।",
        "एक अनुच्छेद पढ़कर उसका मुख्य विचार बताइए।"
      ];

      activities = [
        "शब्द संग्रह: विषय से जुड़े पाँच शब्द लिखिए।",
        "वाचन: पाठ का एक अनुच्छेद स्पष्ट आवाज़ में पढ़िए।",
        "लेखन: विषय पर पाँच वाक्य लिखिए।",
        "चर्चा: अपने परिवार के किसी सदस्य को अध्याय का सार सुनाइए।"
      ];

      activitiesHindi = activities;

      practiceQuestions = [
        "इस अध्याय का मुख्य विषय क्या है?",
        "पाँच महत्वपूर्ण शब्दों के अर्थ लिखिए।",
        "विषय से संबंधित तीन वाक्य बनाइए।",
        "आपने इस अध्याय से क्या सीखा?",
        "अपने शब्दों में एक छोटा अनुच्छेद लिखिए।"
      ];

      practiceQuestionsHindi = practiceQuestions;

      answers = [
        "उत्तर अध्याय के मुख्य विचार और विद्यार्थी की समझ पर आधारित होगा।",
        "शब्दों के अर्थ उनके संदर्भ के अनुसार लिखे जाएँगे।",
        "वाक्य विद्यार्थी स्वयं बनाएँगे।",
        "उत्तर में अध्याय से मिली सीख बतानी चाहिए।",
        "अनुच्छेद में विषय से जुड़े विचार क्रम से लिखने चाहिए।"
      ];

      answersHindi = answers;

      revisionNotes = [
        "पाठ को ध्यान से पढ़ें।",
        "कठिन शब्दों के अर्थ समझें।",
        "मुख्य विचार पहचानें।",
        "अपने शब्दों में उत्तर लिखें।",
        "नियमित रूप से पढ़ने और लिखने का अभ्यास करें।"
      ];

      revisionNotesHindi = revisionNotes;
    }

    if (isMath) {
      introduction =
        "Welcome to '" + topic + "'. Mathematics is not only about writing " +
        "numbers; it is also about observing, comparing, reasoning and solving " +
        "problems. In Class " + level + ", we will connect mathematical ideas " +
        "with objects and situations that students can understand.";

      introductionHindi =
        "इस अध्याय में हम '" + topic + "' के बारे में सीखेंगे। " +
        "गणित हमें गिनती, तुलना, माप और समस्याओं को हल करना सिखाता है। " +
        "हम दैनिक जीवन के उदाहरणों से गणित को समझेंगे।";

      story =
        "Riya was helping her family arrange things at home. She noticed " +
        "that counting, comparing and grouping objects made the work easier. " +
        "She counted the books on a shelf, arranged toys into groups and " +
        "compared the lengths of different objects. Her teacher explained " +
        "that these everyday actions use mathematical thinking. Riya began " +
        "to notice mathematics everywhere around her.";

      storyHindi =
        "रिया घर में सामान व्यवस्थित करने में मदद कर रही थी। उसने किताबें " +
        "गिनीं, खिलौनों को समूहों में रखा और वस्तुओं की लंबाई की तुलना की। " +
        "उसकी शिक्षिका ने समझाया कि ये सभी काम गणित से जुड़े हैं। " +
        "रिया ने सीखा कि गणित हमारे दैनिक जीवन का हिस्सा है।";

      explanationEnglish =
        "The topic '" + topic + "' can be understood by connecting ideas " +
        "with real objects and familiar situations. Begin by observing what " +
        "the problem is asking. Identify the information that is already given. " +
        "Choose a suitable mathematical method and work through the steps " +
        "carefully. Use drawings, objects or number sentences whenever they " +
        "help explain your thinking. Check your answer to see whether it " +
        "makes sense. Remember that understanding why a method works is " +
        "more useful than memorising a procedure without understanding it.";

      explanationHindi =
        "इस विषय को समझने के लिए पहले प्रश्न को ध्यान से पढ़ें। " +
        "देखें कि प्रश्न में कौन-सी जानकारी दी गई है और क्या ज्ञात करना है। " +
        "फिर उपयुक्त गणितीय तरीका चुनें। जरूरत पड़ने पर चित्र, वस्तुएँ " +
        "या संख्याओं का प्रयोग करें। अंत में अपने उत्तर की जाँच करें। " +
        "केवल तरीका याद करने के बजाय यह समझना आवश्यक है कि वह काम " +
        "क्यों करता है।";

      examples = [
        "Use familiar objects to demonstrate the idea of " + topic + ".",
        "Create a simple everyday problem and solve it step by step.",
        "Draw a picture that represents the mathematical idea.",
        "Explain how this topic can be useful at home or school."
      ];

      examplesHindi = [
        "इस विषय को समझाने के लिए आसपास की वस्तुओं का उपयोग कीजिए।",
        "एक सरल दैनिक जीवन का प्रश्न बनाकर हल कीजिए।",
        "गणितीय विचार को दर्शाने वाला चित्र बनाइए।",
        "बताइए कि यह विषय घर या विद्यालय में कैसे उपयोगी है।"
      ];

      activities = [
        "Object activity: Find objects around you that demonstrate the topic.",
        "Drawing activity: Represent a mathematical idea with a picture.",
        "Problem-solving activity: Write and solve two original questions.",
        "Explain your method to a family member or classmate."
      ];

      activitiesHindi = [
        "अपने आसपास की वस्तुओं में इस विषय के उदाहरण खोजिए।",
        "गणितीय विचार को चित्र से समझाइए।",
        "दो नए प्रश्न बनाकर हल कीजिए।",
        "अपना हल करने का तरीका किसी दूसरे व्यक्ति को समझाइए।"
      ];

      practiceQuestions = [
        "Explain the meaning of " + topic + " in your own words.",
        "Give two examples of this topic from everyday life.",
        "Create and solve a simple problem related to this chapter.",
        "Draw a picture to explain the main idea.",
        "Why is it important to check a mathematical answer?"
      ];

      practiceQuestionsHindi = [
        "इस विषय का अर्थ अपने शब्दों में समझाइए।",
        "दैनिक जीवन से दो उदाहरण दीजिए।",
        "इस अध्याय से जुड़ा एक प्रश्न बनाकर हल कीजिए।",
        "मुख्य विचार समझाने के लिए चित्र बनाइए।",
        "गणितीय उत्तर की जाँच करना क्यों आवश्यक है?"
      ];

      answers = [
        "Students should explain the idea using suitable mathematical language.",
        "Examples may be selected from objects and situations around them.",
        "The answer depends on the numbers and method selected in the original problem.",
        "The drawing should clearly represent the mathematical idea.",
        "Checking helps identify mistakes and confirm that an answer is reasonable."
      ];

      answersHindi = [
        "विद्यार्थी को गणितीय विचार अपने शब्दों में समझाना चाहिए।",
        "उदाहरण आसपास की वस्तुओं से लिए जा सकते हैं।",
        "उत्तर चुनी गई संख्याओं और हल करने की विधि पर निर्भर करेगा।",
        "चित्र में गणितीय विचार स्पष्ट दिखाई देना चाहिए।",
        "जाँच करने से गलतियों का पता चलता है।"
      ];

      revisionNotes = [
        "Understand the main mathematical idea.",
        "Identify the information given in a question.",
        "Choose a suitable method.",
        "Show the steps clearly.",
        "Check whether the answer makes sense."
      ];

      revisionNotesHindi = [
        "मुख्य गणितीय विचार समझें।",
        "प्रश्न में दी गई जानकारी पहचानें।",
        "उपयुक्त तरीका चुनें।",
        "हल के सभी चरण स्पष्ट लिखें।",
        "उत्तर की जाँच करें।"
      ];
    }

    if (isEVS) {
      introduction =
        "Our surroundings are full of interesting things to observe and " +
        "understand. This chapter, '" + topic + "', helps us learn about " +
        "people, places, living things and the environment. We will explore " +
        "how our actions affect the world around us.";

      introductionHindi =
        "हमारे आसपास अनेक रोचक चीजें हैं। इस अध्याय में हम '" + topic +
        "' के बारे में जानेंगे। हम लोगों, स्थानों, जीव-जंतुओं और प्रकृति " +
        "को समझने का प्रयास करेंगे।";

      story =
        "One morning, Kabir went for a walk with his family. He observed " +
        "the trees, birds, houses and people around him. He asked questions " +
        "about how things worked and why nature was important. His family " +
        "encouraged him to observe carefully and care for his surroundings. " +
        "At school, he shared his observations with his classmates. Together, " +
        "they discovered that learning about the environment begins with " +
        "curiosity and responsible actions.";

      storyHindi =
        "एक सुबह कबीर अपने परिवार के साथ घूमने गया। उसने पेड़ों, पक्षियों, " +
        "घरों और आसपास के लोगों को ध्यान से देखा। उसने कई प्रश्न पूछे। " +
        "परिवार ने उसे प्रकृति की देखभाल करना और अपने आसपास को स्वच्छ रखना " +
        "समझाया। विद्यालय में उसने अपने अनुभव साथियों के साथ बाँटे।";

      explanationEnglish =
        "The chapter '" + topic + "' encourages us to observe the world " +
        "carefully. Begin by identifying the people, objects or natural " +
        "features connected with the topic. Think about their characteristics " +
        "and how they are related to one another. Many things in our environment " +
        "depend on each other. People use natural resources, animals and plants " +
        "form part of ecosystems, and our daily choices can affect the environment. " +
        "Learning about these connections helps us become thoughtful and " +
        "responsible members of our community. Ask questions, observe examples " +
        "and discuss what can be done to care for our surroundings.";

      explanationHindi =
        "यह अध्याय हमें अपने आसपास की दुनिया को ध्यान से देखने के लिए " +
        "प्रोत्साहित करता है। सबसे पहले विषय से जुड़ी वस्तुओं, लोगों या " +
        "प्राकृतिक चीजों की पहचान करें। उनके गुणों और आपसी संबंधों को समझें। " +
        "हमारे पर्यावरण की अनेक चीजें एक-दूसरे पर निर्भर करती हैं। " +
        "प्रकृति के संसाधनों का उपयोग सोच-समझकर करना चाहिए। " +
        "अवलोकन, प्रश्न पूछने और चर्चा करने से हमें अपने पर्यावरण की " +
        "देखभाल करना सीखने में सहायता मिलती है।";

      examples = [
        "Observe an example of this topic in your neighbourhood.",
        "Describe how people interact with their surroundings.",
        "Identify one way to care for the environment.",
        "Discuss how the topic connects with everyday life."
      ];

      examplesHindi = [
        "अपने आसपास इस विषय का एक उदाहरण देखिए।",
        "बताइए कि लोग अपने आसपास की दुनिया से कैसे जुड़े हैं।",
        "पर्यावरण की देखभाल का एक तरीका बताइए।",
        "समझाइए कि यह विषय दैनिक जीवन से कैसे जुड़ा है।"
      ];

      activities = [
        "Observation diary: Write down three things you notice around you.",
        "Drawing activity: Draw a scene related to the chapter.",
        "Discussion: Talk about the topic with your family.",
        "Care activity: Suggest one responsible action related to the topic."
      ];

      activitiesHindi = [
        "अपने आसपास देखी गई तीन चीजों को लिखिए।",
        "अध्याय से संबंधित एक चित्र बनाइए।",
        "परिवार के साथ इस विषय पर चर्चा कीजिए।",
        "इस विषय से जुड़ा एक जिम्मेदार कार्य सुझाइए।"
      ];

      practiceQuestions = [
        "What is the main idea of this chapter?",
        "Name two examples related to the topic.",
        "How is this topic connected with our surroundings?",
        "What can people do to act responsibly?",
        "Describe one thing you observed in everyday life."
      ];

      practiceQuestionsHindi = [
        "इस अध्याय का मुख्य विचार क्या है?",
        "इस विषय से जुड़े दो उदाहरण दीजिए।",
        "यह विषय हमारे आसपास की दुनिया से कैसे जुड़ा है?",
        "लोग जिम्मेदारी से कार्य करने के लिए क्या कर सकते हैं?",
        "दैनिक जीवन में देखी गई एक चीज का वर्णन कीजिए।"
      ];

      answers = [
        "The main idea is to understand the topic and its connection with our surroundings.",
        "Examples should be selected according to the topic.",
        "The topic connects with the people, places and natural things around us.",
        "People can observe carefully, avoid waste and care for their surroundings.",
        "Students may describe an observation from their neighbourhood."
      ];

      answersHindi = [
        "मुख्य विचार विषय और हमारे आसपास की दुनिया के संबंध को समझना है।",
        "उदाहरण विषय के अनुसार चुने जाने चाहिए।",
        "यह विषय लोगों, स्थानों और प्रकृति से जुड़ा है।",
        "लोग संसाधनों का सही उपयोग करके पर्यावरण की देखभाल कर सकते हैं।",
        "विद्यार्थी अपने आसपास देखी गई किसी चीज का वर्णन कर सकते हैं।"
      ];

      revisionNotes = [
        "Observe your surroundings carefully.",
        "Identify important people, places and natural things.",
        "Understand how different things are connected.",
        "Think about responsible everyday actions.",
        "Remember examples from your own experiences."
      ];

      revisionNotesHindi = [
        "अपने आसपास ध्यान से देखें।",
        "महत्वपूर्ण लोगों, स्थानों और प्राकृतिक चीजों को पहचानें।",
        "अलग-अलग चीजों के आपसी संबंध समझें।",
        "जिम्मेदार दैनिक कार्यों के बारे में सोचें।",
        "अपने अनुभवों से उदाहरण याद रखें।"
      ];
    }

    learningObjectives = [
      "Understand the main idea of " + topic + ".",
      "Connect the chapter with everyday experiences.",
      "Explain important ideas in your own words.",
      "Complete activities and practise questions independently."
    ];

    learningObjectivesHindi = [
      "इस विषय के मुख्य विचार को समझना।",
      "अध्याय को दैनिक जीवन के अनुभवों से जोड़ना।",
      "महत्वपूर्ण विचार अपने शब्दों में बताना।",
      "गतिविधियों और अभ्यास प्रश्नों को स्वयं हल करना।"
    ];

    keyPoints = [
      "The chapter introduces the topic: " + topic + ".",
      "Careful observation and understanding are important.",
      "Examples help connect learning with real life.",
      "Regular practice improves understanding."
    ];

    keyPointsHindi = [
      "इस अध्याय का विषय " + topic + " है।",
      "ध्यानपूर्वक समझना और निरीक्षण करना आवश्यक है।",
      "उदाहरण सीखने को दैनिक जीवन से जोड़ते हैं।",
      "नियमित अभ्यास से समझ बेहतर होती है।"
    ];

    challengeQuestions = [
      "Can you explain this topic to a younger student?",
      "Find a new example that was not discussed in the lesson.",
      "What question would you ask your teacher about this topic?"
    ];

    challengeQuestionsHindi = [
      "क्या आप इस विषय को किसी छोटे विद्यार्थी को समझा सकते हैं?",
      "पाठ में दिए गए उदाहरणों से अलग एक नया उदाहरण खोजिए।",
      "इस विषय पर आप अपने शिक्षक से कौन-सा प्रश्न पूछेंगे?"
    ];

    homework = [
      "Read the chapter again and underline important ideas.",
      "Write five things you learned from this lesson.",
      "Create one original question related to the topic."
    ];

    homeworkHindi = [
      "अध्याय को दोबारा पढ़कर महत्वपूर्ण विचार रेखांकित करें।",
      "इस पाठ से सीखी गई पाँच बातें लिखें।",
      "इस विषय से जुड़ा एक नया प्रश्न बनाएं।"
    ];

    return {
      number: chapterNumber,
      title: title,
      topic: topic,

      introduction: escapeText(introduction),
      introductionHindi: escapeText(introductionHindi),

      story: escapeText(story),
      storyHindi: escapeText(storyHindi),

      explanationEnglish: escapeText(explanationEnglish),
      explanationHindi: escapeText(explanationHindi),

      examples: examples,
      examplesHindi: examplesHindi,

      activities: activities,
      activitiesHindi: activitiesHindi,

      practiceQuestions: practiceQuestions,
      practiceQuestionsHindi: practiceQuestionsHindi,

      answers: answers,
      answersHindi: answersHindi,

      revisionNotes: revisionNotes,
      revisionNotesHindi: revisionNotesHindi,

      learningObjectives: learningObjectives,
      learningObjectivesHindi: learningObjectivesHindi,

      keyPoints: keyPoints,
      keyPointsHindi: keyPointsHindi,

      challengeQuestions: challengeQuestions,
      challengeQuestionsHindi: challengeQuestionsHindi,

      homework: homework,
      homeworkHindi: homeworkHindi
    };
  }

  const CURRICULUM = {};

  BOOKS.forEach(function (book) {
    const topicList = TOPICS[book.subject];

    const chapters = [];

    for (let i = 0; i < book.count; i++) {
      const topic = topicList[i % topicList.length];

      chapters.push(
        makeLesson(book.class, book.subject, topic, i)
      );
    }

    CURRICULUM[book.code] = chapters;
  });

  // Expose the curriculum for study-material.html.
  window.CURRICULUM_BOOKS = BOOKS;
  window.CURRICULUM = CURRICULUM;

  // Additional lookup helpers for future pages.
  window.MRINALVERSE_CURRICULUM = {
    books: BOOKS,
    chapters: CURRICULUM,

    getBook: function (classNumber, subject) {
      return BOOKS.find(function (book) {
        return Number(book.class) === Number(classNumber) &&
          book.subject.toLowerCase() === String(subject).toLowerCase();
      }) || null;
    },

    getChapters: function (classNumber, subject) {
      const book = this.getBook(classNumber, subject);
      return book ? (CURRICULUM[book.code] || []) : [];
    },

    getChapter: function (classNumber, subject, chapterNumber) {
      const chapters = this.getChapters(classNumber, subject);
      return chapters.find(function (chapter) {
        return Number(chapter.number) === Number(chapterNumber);
      }) || null;
    }
  };

  console.log(
    "MrinalVerse curriculum loaded:",
    BOOKS.length,
    "books;",
    BOOKS.reduce(function (total, book) {
      return total + book.count;
    }, 0),
    "chapter entries."
  );

})();
