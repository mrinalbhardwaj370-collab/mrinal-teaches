```javascript
/*
  MRINALVERSE - NCERT CURRICULUM
  Classes 1 to 5
  18 textbooks | 243 chapters

  Exact chapter titles supplied by the user.
*/

(function () {
  "use strict";

  // --------------------------------------------------
  // 1. OFFICIAL CHAPTER DATA
  // --------------------------------------------------

  const DATA = [

    // CLASS 1

    {
      class: 1,
      subject: "English",
      title: "Mridang",
      code: "aemr1",
      units: [
        { name: "My Family and Me", chapters: ["Two Little Hands", "Greetings"] },
        { name: "Life Around Us", chapters: ["Picture Time", "The Cap-seller and the Monkeys", "A Farm"] },
        { name: "Food", chapters: ["Fun with Pictures", "The Food We Eat"] },
        { name: "Seasons", chapters: ["The Four Seasons", "Anandi's Rainbow"] }
      ]
    },

    {
      class: 1,
      subject: "Hindi",
      title: "Sarangi",
      code: "ahsr1",
      units: [
        { name: "परिवार", chapters: ["मीना का परिवार", "दादा-दादी", "रीना का दिन", "रानी भी"] },
        { name: "जीव-जगत", chapters: ["मिठाई", "तीन साथी", "वाह, मेरे घोड़े!", "खतरे में साँप"] },
        { name: "हमारा खान-पान", chapters: ["आलू की सड़क", "झूलम-झूली", "भुट्टे", "फूली रोटी"] },
        { name: "त्योहार और मेले", chapters: ["मेला", "बरखा और मेघा", "होली"] },
        { name: "हरी-भरी दुनिया", chapters: ["जन्मदिवस पर पेड़ लगाओ", "हवा", "कितनी प्यारी है ये दुनिया", "चाँद का बच्चा"] }
      ]
    },

    {
      class: 1,
      subject: "Mathematics",
      title: "Joyful Mathematics",
      code: "aejm1",
      chapters: [
        "Finding the Furry Cat!",
        "What is Long? What is Round?",
        "Mango Treat",
        "Making 10",
        "How Many?",
        "Vegetable Farm",
        "Lina's Family",
        "Fun with Numbers",
        "Utsav",
        "How do I Spend my Day?",
        "How Many Times?",
        "How Much Can We Spend?",
        "So Many Toys"
      ]
    },

    // CLASS 2

    {
      class: 2,
      subject: "English",
      title: "Mridang",
      code: "bemr1",
      units: [
        { name: "Fun with Friends", chapters: ["My Bicycle", "Picture Reading"] },
        { name: "Welcome to My World", chapters: ["It is Fun", "Seeing without Seeing"] },
        { name: "Going Places", chapters: ["Come Back Soon", "Between Home and School", "This is My Town"] },
        { name: "Life Around Us", chapters: ["A Show of Clouds", "My Name", "The Crow", "The Smart Monkey"] },
        { name: "Harmony", chapters: ["Little Drops of Water", "We are all Indians"] }
      ]
    },

    {
      class: 2,
      subject: "Hindi",
      title: "Sarangi",
      code: "bhsr1",
      units: [
        { name: "परिवार", chapters: ["नीमा की दादी", "घर", "माला की चाँदी की पायल", "माँ", "थाथू और मैं", "चींटा", "टिल्लू जी"] },
        { name: "रंग ही रंग", chapters: ["तीन दोस्त", "दुनिया रंग-बिरंगी", "कौन", "बैंगनी जोजो", "तोसिया का सपना"] },
        { name: "हरी-भरी धरती", chapters: ["तालाब", "बीज", "किसान", "मूली", "बरसात और मेंढक"] },
        { name: "मित्रता", chapters: ["शेर और चूहे की दोस्ती", "आउट", "छुपन-छुपाई", "हाथी साइकिल चला रहा था", "चार दिशाएँ"] },
        { name: "आकाश", chapters: ["चंदा मामा", "गिरे ताल में चंदा मामा", "सबसे बड़ा छाता", "बादल"] }
      ]
    },

    {
      class: 2,
      subject: "Mathematics",
      title: "Joyful Mathematics",
      code: "bejm1",
      chapters: [
        "A Day at the Beach",
        "Shapes Around Us",
        "Fun with Numbers",
        "Shadow Story (Togalu)",
        "Playing with Lines",
        "Decoration for Festival",
        "Rani's Gift",
        "Grouping and Sharing",
        "Which Season is it?",
        "Fun at the Fair",
        "Data Handling"
      ]
    },

    // CLASS 3

    {
      class: 3,
      subject: "English",
      title: "Santoor",
      code: "cesa1",
      units: [
        { name: "Fun with Friends", chapters: ["Colours", "Badal and Moti", "Best Friends"] },
        { name: "Toys and Games", chapters: ["Out in the Garden", "Talking Toys", "Paper Boats"] },
        { name: "Good Food", chapters: ["The Big Laddoo", "Thank God", "Madhu's Wish"] },
        { name: "The Sky", chapters: ["Night", "Chanda Mama Counts the Stars", "Chandrayaan"] }
      ]
    },

    {
      class: 3,
      subject: "Hindi",
      title: "Veena",
      code: "chve1",
      chapters: [
        "सीखो",
        "चींटी",
        "कितने पैर?",
        "बया हमारी चिड़िया रानी!",
        "आम का पेड़",
        "बीरबल की खिचड़ी",
        "मित्र को पत्र",
        "चतुर गीदड़",
        "प्रकृति पर्व – फूलदेई",
        "रस्साकशी",
        "एक जादुई पिटारा",
        "अपना-अपना काम",
        "पेड़ों की अम्मा 'थिम्मक्का'",
        "किसान की होशियारी",
        "भारत",
        "चंद्रयान",
        "बोलने वाली माँद",
        "हम अनेक किंतु एक"
      ]
    },

    {
      class: 3,
      subject: "Mathematics",
      title: "Maths Mela",
      code: "cemm1",
      chapters: [
        "What's in a Name?",
        "Toy Joy",
        "Double Century",
        "Vacation with My Nani Maa",
        "Fun with Shapes",
        "House of Hundreds – I",
        "Raksha Bandhan",
        "Fair Share",
        "House of Hundreds – II",
        "Fun at Class Party!",
        "Filling and Lifting",
        "Give and Take",
        "Time Goes On",
        "The Surajkund Fair"
      ]
    },

    {
      class: 3,
      subject: "TWAU",
      title: "Our Wondrous World",
      code: "ceev1",
      units: [
        { name: "Our Families and Communities", chapters: ["Family and Friends", "Going to the Mela", "Celebrating Festivals"] },
        { name: "Life Around Us", chapters: ["Getting to Know Plants", "Plants and Animals Live Together", "Living in Harmony"] },
        { name: "Gifts of Nature", chapters: ["Water— A Precious Gift", "Food We Eat", "Staying Healthy and Happy"] },
        { name: "Things Around Us", chapters: ["This World of Things", "Making Things", "Taking Charge of Waste"] }
      ]
    },

    // CLASS 4

    {
      class: 4,
      subject: "English",
      title: "Santoor",
      code: "desa1",
      units: [
        { name: "My Land", chapters: ["Together We Can", "The Tinkling Bells", "Be Smart, Be Safe"] },
        { name: "My Beautiful World", chapters: ["One Thing at a Time", "The Old Stag", "Braille"] },
        { name: "Fun with Games", chapters: ["Fit Body, Fit Mind, Fit Nation", "The Lagori Champions", "Hekko"] },
        { name: "Up High", chapters: ["The Swing", "A Journey to the Magical Mountains", "Maheshwar"] }
      ]
    },

    {
      class: 4,
      subject: "Hindi",
      title: "Veena",
      code: "dhve1",
      chapters: [
        "चिड़िया का गीत",
        "बगीचे का घोंघा",
        "नीम",
        "हमारा आहार",
        "आसमान गिरा",
        "जयपुर से पत्र",
        "नकली हीरे",
        "ओणम के रंग",
        "मिठाइयों का सम्मेलन",
        "कैमरा",
        "कविता का कमाल",
        "शतरंज में मात",
        "हमारा आदित्य"
      ]
    },

    {
      class: 4,
      subject: "Mathematics",
      title: "Maths Mela",
      code: "demm1",
      chapters: [
        "Shapes Around Us",
        "Hide and Seek",
        "Pattern Around Us",
        "Thousands Around Us",
        "Sharing and Measuring",
        "Measuring Length",
        "The Cleanest Village",
        "Weigh it, Pour it",
        "Equal Groups",
        "Elephants, Tigers, and Leopards",
        "Fun with Symmetry",
        "Ticking Clocks and Turning Calendar",
        "The Transport Museum",
        "Data Handling"
      ]
    },

    {
      class: 4,
      subject: "TWAU",
      title: "Our Wondrous World",
      code: "deev1",
      units: [
        { name: "Our Community", chapters: ["Living Together", "Exploring Our Neighbourhood"] },
        { name: "Life Around Us", chapters: ["Nature Trail", "Growing up with Nature"] },
        { name: "Health and Well-being", chapters: ["Food for Health", "Happy and Healthy Living"] },
        { name: "Things Around Us", chapters: ["How Things Work", "How Things are Made"] },
        { name: "Our Environment", chapters: ["Different Lands, Different Lives", "Our Sky"] }
      ]
    },

    // CLASS 5

    {
      class: 5,
      subject: "English",
      title: "Santoor",
      code: "eesa1",
      units: [
        { name: "Let's Have Fun", chapters: ["Papa's Spectacles", "Gone with the Scooter"] },
        { name: "My Colourful World", chapters: ["The Rainbow", "The Wise Parrot"] },
        { name: "Water", chapters: ["The Frog", "What a Tank!"] },
        { name: "Ups and Downs", chapters: ["Gilli Danda", "The Decision of the Panchayat"] },
        { name: "Work is Worship", chapters: ["Vocation", "Glass Bangles"] }
      ]
    },

    {
      class: 5,
      subject: "Hindi",
      title: "Veena",
      code: "ehve1",
      chapters: [
        "किरन",
        "न्याय की कुर्सी",
        "चाँद का कुरता",
        "साङकेन",
        "सुंदरिया",
        "चतुर चित्रकार",
        "मेरा बचपन",
        "काजीरंगा राष्ट्रीय उद्यान की यात्रा",
        "न्याय",
        "तीन मछलियाँ",
        "हमारे ये कलामंदिर",
        "गंगा की कहानी"
      ]
    },

    {
      class: 5,
      subject: "Mathematics",
      title: "Maths Mela",
      code: "eemm1",
      chapters: [
        "We the Travellers – I",
        "Fractions",
        "Angles as Turns",
        "We the Travellers – II",
        "Far and Near",
        "The Dairy Farm",
        "Shapes and Patterns",
        "Weight and Capacity",
        "Coconut Farm",
        "Symmetrical Designs",
        "Grandmother's Quilt",
        "Racing Seconds",
        "Animal Jumps",
        "Maps and Locations",
        "Data Through Pictures"
      ]
    },

    {
      class: 5,
      subject: "TWAU",
      title: "Our Wondrous World",
      code: "eeev1",
      units: [
        { name: "Life Around Us", chapters: ["Water — The Essence of Life", "Journey of a River"] },
        { name: "Health and Well-being", chapters: ["The Mystery of Food", "Our School — A Happy Place"] },
        { name: "Incredible India", chapters: ["Our Vibrant Country", "Some Unique Places"] },
        { name: "Things Around Us", chapters: ["Energy — How Things Work", "Clothes — How Things are Made"] },
        { name: "Our Amazing Planet", chapters: ["Rhythms of Nature", "Earth — Our Shared Home"] }
      ]
    }

  ];

  // --------------------------------------------------
  // 2. NORMALISE TEXTBOOKS AND CHAPTERS
  // --------------------------------------------------

  const BOOKS = [];
  const CURRICULUM = {};

  DATA.forEach(function (item) {

    let chapterRecords = [];

    if (item.units) {
      item.units.forEach(function (unit) {
        unit.chapters.forEach(function (chapter) {
          chapterRecords.push({
            title: chapter,
            unit: unit.name
          });
        });
      });
    } else {
      item.chapters.forEach(function (chapter) {
        chapterRecords.push({
          title: chapter,
          unit: ""
        });
      });
    }

    const book = {
      class: item.class,
      subject: item.subject,
      title: item.title,
      code: item.code,
      count: chapterRecords.length,
      units: item.units ? item.units.length : 0
    };

    BOOKS.push(book);

    CURRICULUM[item.code] = chapterRecords.map(function (chapter, index) {
      return makeLesson(
        item.class,
        item.subject,
        chapter.title,
        index + 1,
        chapter.unit
      );
    });

  });

  // --------------------------------------------------
  // 3. LESSON CONTENT
  // --------------------------------------------------

  function makeLesson(classNumber, subject, chapterTitle, number, unit) {

    const hindi = subject === "Hindi";
    const math = subject === "Mathematics";
    const twau = subject === "TWAU";

    let introduction;
    let introductionHindi;
    let explanationEnglish;
    let explanationHindi;

    if (hindi) {

      introduction =
        "इस पाठ '" + chapterTitle + "' में हम हिंदी भाषा, शब्दों, " +
        "विचारों और अभिव्यक्ति को समझेंगे। पाठ को ध्यान से पढ़ें और " +
        "उसके मुख्य विचार को अपने शब्दों में समझने का प्रयास करें।";

      introductionHindi = introduction;

      explanationEnglish =
        "This Hindi chapter develops reading, comprehension, vocabulary " +
        "and expression. Read the actual chapter carefully, understand " +
        "the events and ideas, and practise explaining them in your own words.";

      explanationHindi =
        "पाठ को ध्यानपूर्वक पढ़ें। कठिन शब्दों के अर्थ समझें। " +
        "पाठ में दिए गए पात्रों, घटनाओं और विचारों पर ध्यान दें। " +
        "मुख्य बातों को अपने शब्दों में लिखने और बोलने का अभ्यास करें।";

    } else if (math) {

      introduction =
        "Welcome to '" + chapterTitle + "'. In this Class " +
        classNumber + " mathematics chapter, we explore mathematical " +
        "ideas through examples, observation and problem-solving.";

      introductionHindi =
        "इस अध्याय '" + chapterTitle + "' में हम गणितीय विचारों " +
        "को उदाहरणों, अभ्यास और समस्या समाधान के माध्यम से समझेंगे।";

      explanationEnglish =
        "Explore the mathematical ideas connected with this chapter. " +
        "Read each question carefully, identify the information given, " +
        "choose a suitable method and show your working clearly. " +
        "Use drawings or objects when they help explain your answer.";

      explanationHindi =
        "प्रश्न को ध्यान से पढ़ें। दी गई जानकारी पहचानें और " +
        "उपयुक्त गणितीय तरीका अपनाएँ। जरूरत पड़ने पर चित्र या " +
        "वस्तुओं की सहायता लें। अपने उत्तर की जाँच अवश्य करें।";

    } else if (twau) {

      introduction =
        "Welcome to '" + chapterTitle + "' from Our Wondrous World. " +
        "This Class " + classNumber + " chapter encourages observation, " +
        "questions and understanding of people, nature and our surroundings.";

      introductionHindi =
        "इस अध्याय '" + chapterTitle + "' में हम अपने आसपास की " +
        "दुनिया, प्रकृति, लोगों और पर्यावरण से जुड़े विषयों को समझेंगे।";

      explanationEnglish =
        "Explore the topic by observing examples in your surroundings. " +
        "Think about how people, living things, places and natural " +
        "resources are connected. Discuss your observations and consider " +
        "ways to act responsibly in everyday life.";

      explanationHindi =
        "अपने आसपास के उदाहरणों का निरीक्षण करें। लोगों, जीव-जंतुओं, " +
        "स्थानों और प्रकृति के बीच संबंधों को समझें। अपने अनुभवों पर " +
        "चर्चा करें और पर्यावरण के प्रति जिम्मेदारी से काम करना सीखें।";

    } else {

      introduction =
        "Welcome to '" + chapterTitle + "' from the English textbook. " +
        "In this Class " + classNumber + " chapter, you can develop " +
        "reading, vocabulary, listening, speaking and writing skills.";

      introductionHindi =
        "इस अध्याय '" + chapterTitle + "' में हम अंग्रेज़ी भाषा " +
        "के शब्दों, पढ़ने, समझने और अपने विचार व्यक्त करने का अभ्यास करेंगे।";

      explanationEnglish =
        "Read the chapter carefully. Notice the characters, events, " +
        "important words and ideas. Think about the meaning of the " +
        "chapter and practise explaining it in your own words. " +
        "Use new words in original sentences.";

      explanationHindi =
        "पाठ को ध्यान से पढ़ें। उसमें दिए गए पात्रों, घटनाओं और " +
        "महत्वपूर्ण शब्दों को समझें। नए शब्दों से वाक्य बनाएँ और " +
        "पाठ का मुख्य विचार अपने शब्दों में बताने का अभ्यास करें।";

    }

    const examples = [
      "Identify the main idea of '" + chapterTitle + "'.",
      "Give an example connected with this chapter.",
      "Explain one important thing you learned.",
      "Connect the chapter with an everyday experience."
    ];

    const examplesHindi = [
      "इस अध्याय का मुख्य विचार पहचानिए।",
      "अध्याय से जुड़ा एक उदाहरण दीजिए।",
      "इस पाठ से सीखी गई एक महत्वपूर्ण बात बताइए।",
      "इस अध्याय को दैनिक जीवन के अनुभव से जोड़िए।"
    ];

    const activities = [
      "Read the chapter and note its important ideas.",
      "Create a drawing or mind map about the chapter.",
      "Discuss the topic with a family member or classmate.",
      "Write five sentences about what you learned."
    ];

    const activitiesHindi = [
      "पाठ पढ़कर उसके महत्वपूर्ण विचार लिखिए।",
      "अध्याय से संबंधित चित्र या माइंड मैप बनाइए।",
      "इस विषय पर परिवार के सदस्य या सहपाठी से चर्चा कीजिए।",
      "सीखी गई बातों पर पाँच वाक्य लिखिए।"
    ];

    const practiceQuestions = [
      "What is the main idea of '" + chapterTitle + "'?",
      "Write two important things you learned from this chapter.",
      "Explain one example connected with the chapter.",
      "Which part of the chapter did you find interesting? Why?",
      "Write a short summary of the chapter."
    ];

    const practiceQuestionsHindi = [
      "इस अध्याय का मुख्य विचार क्या है?",
      "इस पाठ से सीखी गई दो महत्वपूर्ण बातें लिखिए।",
      "अध्याय से जुड़ा एक उदाहरण समझाइए।",
      "आपको अध्याय का कौन-सा भाग रोचक लगा और क्यों?",
      "अध्याय का संक्षिप्त सार लिखिए।"
    ];

    const answers = [
      "The answer should be based on the ideas and information in the textbook chapter.",
      "Students should identify two relevant points from the chapter.",
      "Answers will vary according to the examples selected.",
      "Students can explain their own reasons using details from the chapter.",
      "A summary should include the chapter's main ideas in a clear order."
    ];

    const answersHindi = [
      "उत्तर पाठ में दिए गए विचारों और जानकारी पर आधारित होना चाहिए।",
      "अध्याय से दो महत्वपूर्ण बातें चुननी चाहिए।",
      "उत्तर चुने गए उदाहरणों के अनुसार अलग-अलग हो सकते हैं।",
      "विद्यार्थी पाठ के आधार पर अपने विचार समझा सकते हैं।",
      "सार में अध्याय के मुख्य विचार क्रम से लिखने चाहिए।"
    ];

    const revisionNotes = [
      "Remember the chapter title: " + chapterTitle + ".",
      "Understand the main ideas instead of memorising blindly.",
      "Review important words and concepts.",
      "Practise explaining the chapter in your own words."
    ];

    const revisionNotesHindi = [
      "अध्याय का नाम याद रखें: " + chapterTitle,
      "मुख्य विचारों को समझें।",
      "महत्वपूर्ण शब्दों और अवधारणाओं को दोहराएँ।",
      "पाठ को अपने शब्दों में समझाने का अभ्यास करें।"
    ];

    const learningObjectives = [
      "Understand the chapter '" + chapterTitle + "'.",
      "Identify its important ideas and concepts.",
      "Connect learning with suitable examples.",
      "Complete the practice activities."
    ];

    const learningObjectivesHindi = [
      "अध्याय '" + chapterTitle + "' को समझना।",
      "इसके महत्वपूर्ण विचारों और अवधारणाओं को पहचानना।",
      "सीखने को उपयुक्त उदाहरणों से जोड़ना।",
      "अभ्यास गतिविधियों को पूरा करना।"
    ];

    const keyPoints = [
      "Textbook: " + subject,
      "Chapter " + number + ": " + chapterTitle,
      unit ? "Unit: " + unit : "Chapter-based textbook",
      "Read, understand, practise and revise."
    ];

    const keyPointsHindi = [
      "विषय: " + subject,
      "अध्याय " + number + ": " + chapterTitle,
      unit ? "इकाई: " + unit : "पाठ्यपुस्तक का अध्याय",
      "पढ़ें, समझें, अभ्यास करें और दोहराएँ।"
    ];

    const challengeQuestions = [
      "Can you explain this chapter to another student?",
      "Find an example related to the chapter in everyday life.",
      "Write one thoughtful question about this chapter."
    ];

    const challengeQuestionsHindi = [
      "क्या आप इस अध्याय को किसी दूसरे विद्यार्थी को समझा सकते हैं?",
      "दैनिक जीवन में इस अध्याय से जुड़ा उदाहरण खोजिए।",
      "इस अध्याय पर एक विचारपूर्ण प्रश्न लिखिए।"
    ];

    const homework = [
      "Read the chapter again.",
      "Write five important points from the chapter.",
      "Complete the practice questions.",
      "Revise the important words and ideas."
    ];

    const homeworkHindi = [
      "अध्याय को दोबारा पढ़िए।",
      "अध्याय के पाँच महत्वपूर्ण बिंदु लिखिए।",
      "अभ्यास प्रश्न पूरे कीजिए।",
      "महत्वपूर्ण शब्दों और विचारों को दोहराइए।"
    ];

    return {
      number: number,
      title: chapterTitle,
      topic: chapterTitle,
      unit: unit || "",

      introduction: introduction,
      introductionHindi: introductionHindi,

      story: "",
      storyHindi: "",

      explanationEnglish: explanationEnglish,
      explanationHindi: explanationHindi,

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

  // --------------------------------------------------
  // 4. SUBJECT NAME COMPATIBILITY
  // --------------------------------------------------

  function normaliseSubject(subject) {
    const value = String(subject || "").trim().toLowerCase();

    if (
      value === "environmental studies" ||
      value === "evs" ||
      value === "the world around us" ||
      value === "twau"
    ) {
      return "TWAU";
    }

    if (value === "maths" || value === "mathematics") {
      return "Mathematics";
    }

    if (value === "english") return "English";
    if (value === "hindi") return "Hindi";

    return String(subject || "").trim();
  }

  // --------------------------------------------------
  // 5. PUBLIC CURRICULUM API
  // --------------------------------------------------

  window.CURRICULUM_BOOKS = BOOKS;
  window.CURRICULUM = CURRICULUM;

  window.MRINALVERSE_CURRICULUM = {

    books: BOOKS,
    chapters: CURRICULUM,

    getBook: function (classNumber, subject) {
      const wantedSubject = normaliseSubject(subject);

      return BOOKS.find(function (book) {
        return Number(book.class) === Number(classNumber) &&
          book.subject === wantedSubject;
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

  // --------------------------------------------------
  // 6. VERIFY CURRICULUM
  // --------------------------------------------------

  const totalChapters = BOOKS.reduce(function (total, book) {
    return total + book.count;
  }, 0);

  console.log(
    "MrinalVerse curriculum loaded:",
    BOOKS.length,
    "books;",
    totalChapters,
    "chapters."
  );

})();
```
