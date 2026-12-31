/* =========================================================
   MRINALVERSE
   NCERT + CBSE ALIGNED CURRICULUM
   Classes 1 to 5 | Academic Year 2025-26

   Original learning units and bilingual descriptions.
   Not a reproduction of NCERT textbook chapters.
========================================================= */

window.CURRICULUM = {};

window.CURRICULUM_DETAILS = {
  academicYear: "2025-26",
  board: "NCERT + CBSE aligned",
  languages: ["English", "Hindi"],

  classes: {
    "1": {
      name: "Class 1",
      level: "Foundational Stage",
      subjects: ["English", "Hindi", "Mathematics", "Environmental Learning", "Art", "Physical Education"]
    },
    "2": {
      name: "Class 2",
      level: "Foundational Stage",
      subjects: ["English", "Hindi", "Mathematics", "Environmental Learning", "Art", "Physical Education"]
    },
    "3": {
      name: "Class 3",
      level: "Preparatory Stage",
      subjects: ["English", "Hindi", "Mathematics", "The World Around Us", "Art", "Physical Education"]
    },
    "4": {
      name: "Class 4",
      level: "Preparatory Stage",
      subjects: ["English", "Hindi", "Mathematics", "The World Around Us", "Art", "Physical Education"]
    },
    "5": {
      name: "Class 5",
      level: "Preparatory Stage",
      subjects: ["English", "Hindi", "Mathematics", "The World Around Us", "Art", "Physical Education"]
    }
  }
};

const curriculumData = {
  "1": {
    "English": [
      ["Letters and Sounds", "Recognise letters, their sounds and simple words.", "Identify objects beginning with different letters."],
      ["My First Words", "Read and understand familiar everyday words.", "Make a picture dictionary."],
      ["Listening and Speaking", "Listen carefully and communicate using simple sentences.", "Describe a picture in your own words."],
      ["Reading Little Stories", "Understand short stories and identify characters and events.", "Retell a short story using pictures."],
      ["Writing Simple Sentences", "Write simple words and meaningful sentences.", "Write sentences about your family."]
    ],
    "Hindi": [
      ["वर्णों की पहचान", "स्वर और व्यंजनों की पहचान करना।", "चित्र देखकर सही वर्ण पहचानें।"],
      ["मात्राओं का परिचय", "सरल शब्दों में मात्राओं को पहचानना और पढ़ना।", "मात्राओं वाले शब्दों के चित्र बनाएं।"],
      ["शब्द और वाक्य", "सरल शब्द पढ़ना और छोटे वाक्य बनाना।", "पाँच सरल वाक्य लिखें।"],
      ["कविता और कहानी", "छोटी कविताएँ और कहानियाँ समझना।", "कहानी को अपने शब्दों में सुनाएं।"],
      ["लेखन अभ्यास", "साफ अक्षर और सरल वाक्य लिखना।", "अपने परिवार के बारे में लिखें।"]
    ],
    "Mathematics": [
      ["Numbers Around Us", "Recognise, read and write numbers.", "Count objects around you."],
      ["Counting and Comparing", "Count collections and compare quantities.", "Arrange objects from fewer to more."],
      ["Addition", "Understand addition using objects and pictures.", "Add two groups of everyday objects."],
      ["Subtraction", "Understand taking away and finding the difference.", "Solve simple picture subtraction problems."],
      ["Shapes and Patterns", "Identify basic shapes and repeating patterns.", "Create a pattern using coloured shapes."],
      ["Measurement and Time", "Explore length, weight, capacity and daily routines.", "Compare the lengths of classroom objects."]
    ],
    "Environmental Learning": [
      ["My Body", "Recognise body parts and their basic functions.", "Label a simple body picture."],
      ["My Family", "Understand family relationships and caring.", "Draw a family tree."],
      ["Food and Water", "Recognise everyday food and the importance of water.", "Make a food picture chart."],
      ["Plants and Animals", "Observe common plants and animals.", "Draw a plant and label its parts."],
      ["My Home and School", "Identify familiar places and their uses.", "Draw your school."],
      ["Cleanliness and Safety", "Understand everyday hygiene and safety habits.", "Make a cleanliness reminder poster."]
    ],
    "Art": [
      ["Lines and Colours", "Explore lines, shapes and colours.", "Create a colourful drawing."],
      ["Drawing Around Me", "Express ideas through pictures.", "Draw your favourite place."]
    ],
    "Physical Education": [
      ["Movement and Balance", "Explore safe basic body movements.", "Practise simple balance activities."],
      ["Games and Cooperation", "Learn to follow rules and cooperate.", "Take part in a simple group game."]
    ]
  },

  "2": {
    "English": [
      ["Reading with Understanding", "Read short passages and understand their meaning.", "Answer questions about a short story."],
      ["Vocabulary Building", "Learn new words and use them in context.", "Create a word collection."],
      ["Grammar Basics", "Recognise naming words, action words and describing words.", "Find these words in simple sentences."],
      ["Speaking and Listening", "Express thoughts clearly and listen to others.", "Speak about your favourite activity."],
      ["Creative Writing", "Write short descriptions and simple stories.", "Write a story using picture prompts."]
    ],
    "Hindi": [
      ["वर्ण और मात्राएँ", "वर्णों और मात्राओं का सही प्रयोग करना।", "मात्राओं वाले शब्द लिखें।"],
      ["शब्द भंडार", "नए शब्द सीखना और उनका अर्थ समझना।", "शब्दों के जोड़े बनाएं।"],
      ["वाक्य रचना", "सही क्रम में सरल वाक्य बनाना।", "चित्र देखकर वाक्य लिखें।"],
      ["कहानी और कविता", "कविताओं और कहानियों का भाव समझना।", "कहानी का अपना अंत लिखें।"],
      ["रचनात्मक लेखन", "छोटे अनुच्छेद और विवरण लिखना।", "अपने विद्यालय का वर्णन करें।"]
    ],
    "Mathematics": [
      ["Numbers and Place Value", "Understand numbers and place value.", "Represent numbers using objects."],
      ["Addition and Subtraction", "Solve everyday addition and subtraction problems.", "Create your own number stories."],
      ["Multiplication Introduction", "Understand equal groups and repeated addition.", "Make equal groups of objects."],
      ["Shapes and Space", "Identify shapes and describe positions.", "Find shapes around your home."],
      ["Measurement", "Compare length, weight and capacity.", "Measure objects using simple units."],
      ["Patterns and Data", "Recognise patterns and organise simple information.", "Make a picture graph."]
    ],
    "Environmental Learning": [
      ["Living and Non-living Things", "Identify differences between living and non-living things.", "Sort objects into two groups."],
      ["Plants Around Us", "Understand basic plant needs and uses.", "Observe a plant and record changes."],
      ["Animals Around Us", "Explore animals, their homes and food.", "Create an animal information card."],
      ["Food and Health", "Understand food choices and healthy habits.", "Draw a balanced meal."],
      ["Water and Weather", "Observe water use and weather changes.", "Record the weather for a week."],
      ["Community Helpers", "Understand how people contribute to communities.", "Make a community helper picture chart."]
    ],
    "Art": [
      ["Creative Drawing", "Explore drawing and visual expression.", "Create an original picture."],
      ["Craft and Design", "Explore simple craft materials and designs.", "Make a paper pattern."]
    ],
    "Physical Education": [
      ["Coordination and Movement", "Develop coordination through safe movement.", "Practise movement games."],
      ["Teamwork", "Understand cooperation and fair play.", "Participate in a group activity."]
    ]
  },

  "3": {
    "English": [
      ["Reading Stories", "Read stories and understand their sequence.", "Arrange story events in order."],
      ["Poetry and Expression", "Understand poems and express ideas.", "Create a short poem."],
      ["Vocabulary and Grammar", "Develop vocabulary and use basic grammar.", "Write sentences using new words."],
      ["Comprehension", "Identify details and main ideas in a passage.", "Answer comprehension questions."],
      ["Creative Writing", "Write descriptions, messages and short stories.", "Write a story from a picture."]
    ],
    "Hindi": [
      ["पठन कौशल", "कहानियों और अनुच्छेदों को समझकर पढ़ना।", "पढ़े हुए पाठ का सार बताएं।"],
      ["कविता और भाव", "कविताओं का भाव और भाषा समझना।", "कविता पर चित्र बनाएं।"],
      ["व्याकरण परिचय", "संज्ञा, सर्वनाम और क्रिया का प्रारंभिक परिचय।", "वाक्यों में शब्द पहचानें।"],
      ["शब्द और अभिव्यक्ति", "नए शब्दों से अपने विचार व्यक्त करना।", "नए शब्दों से वाक्य बनाएं।"],
      ["रचनात्मक लेखन", "अनुच्छेद और छोटी कहानियाँ लिखना।", "अपने अनुभव पर अनुच्छेद लिखें।"]
    ],
    "Mathematics": [
      ["Numbers and Place Value", "Understand larger numbers and place value.", "Build numbers using place-value cards."],
      ["Addition and Subtraction", "Use different strategies for calculations.", "Solve everyday word problems."],
      ["Multiplication and Division", "Understand equal groups and sharing.", "Solve equal-group problems."],
      ["Fractions", "Explore equal parts of a whole.", "Divide paper shapes into equal parts."],
      ["Shapes and Measurement", "Explore geometric shapes and measurements.", "Identify shapes in your surroundings."],
      ["Time, Money and Data", "Understand practical uses of time, money and data.", "Create a simple class survey chart."]
    ],
    "The World Around Us": [
      ["Family and Community", "Explore relationships and community life.", "Create a community map."],
      ["Plants and Their Needs", "Understand plant growth and basic needs.", "Observe and record plant growth."],
      ["Animals and Habitats", "Explore animal characteristics and habitats.", "Make a habitat poster."],
      ["Food and Nutrition", "Understand food sources and nutrition.", "Sort foods by their sources."],
      ["Water and Environment", "Understand water use and conservation.", "Design a water-saving poster."],
      ["Travel and Communication", "Explore ways people travel and communicate.", "Compare different transport methods."]
    ],
    "Art": [
      ["Visual Expression", "Use art to communicate ideas.", "Create a themed illustration."],
      ["Craft and Observation", "Explore materials and visual patterns.", "Create a simple craft design."]
    ],
    "Physical Education": [
      ["Movement Skills", "Develop coordination and movement skills.", "Practise age-appropriate movement activities."],
      ["Health and Team Games", "Understand teamwork and healthy activity.", "Play a cooperative game."]
    ]
  },

  "4": {
    "English": [
      ["Reading Comprehension", "Understand stories, passages and important details.", "Summarise a reading passage."],
      ["Vocabulary Development", "Use context to understand unfamiliar words.", "Prepare a vocabulary notebook."],
      ["Grammar and Sentences", "Use parts of speech and sentence structures.", "Edit simple sentences."],
      ["Poetry and Literature", "Explore imagery, meaning and expression.", "Write a response to a poem."],
      ["Writing Skills", "Write organised descriptions and short compositions.", "Write a descriptive paragraph."]
    ],
    "Hindi": [
      ["कहानी और गद्य", "कहानियों और गद्यांशों को समझना।", "कहानी का सार लिखें।"],
      ["कविता अध्ययन", "कविता के भाव और कल्पना को समझना।", "कविता से जुड़े विचार लिखें।"],
      ["व्याकरण", "संज्ञा, सर्वनाम, विशेषण और क्रिया का प्रयोग।", "वाक्यों में व्याकरण पहचानें।"],
      ["पठन और शब्दावली", "पठन कौशल और शब्द भंडार विकसित करना।", "नए शब्दों की सूची बनाएं।"],
      ["लेखन कौशल", "अनुच्छेद, पत्र और रचनात्मक लेखन का अभ्यास।", "एक छोटा पत्र लिखें।"]
    ],
    "Mathematics": [
      ["Large Numbers", "Understand numbers and place value.", "Compare and arrange numbers."],
      ["Operations", "Use addition, subtraction, multiplication and division.", "Solve multi-step word problems."],
      ["Factors and Multiples", "Explore factors and multiples.", "Find factors of selected numbers."],
      ["Fractions", "Understand and compare simple fractions.", "Represent fractions with diagrams."],
      ["Geometry", "Explore lines, angles and shapes.", "Identify geometric features around you."],
      ["Measurement and Data", "Solve practical measurement and data problems.", "Collect and display simple data."]
    ],
    "The World Around Us": [
      ["Our Environment", "Understand natural and human-made surroundings.", "Classify environmental features."],
      ["Plants and Animals", "Explore diversity and interdependence in nature.", "Create an observation journal."],
      ["Food and Farming", "Understand food production and sources.", "Trace a food item from farm to home."],
      ["Water and Resources", "Explore natural resources and conservation.", "Prepare a conservation plan."],
      ["Transport and Communication", "Understand changes in travel and communication.", "Compare old and new methods."],
      ["Community and Culture", "Explore cultural diversity and community roles.", "Create a local culture presentation."]
    ],
    "Art": [
      ["Drawing and Composition", "Explore composition and visual communication.", "Create an original themed artwork."],
      ["Craft and Design", "Use different materials creatively.", "Design a useful craft item."]
    ],
    "Physical Education": [
      ["Fitness and Coordination", "Understand fitness and movement skills.", "Participate in safe fitness activities."],
      ["Games and Fair Play", "Practise teamwork and fair play.", "Reflect on cooperation in games."]
    ]
  },

  "5": {
    "English": [
      ["Literature and Stories", "Understand characters, events and themes.", "Describe a character using evidence from a story."],
      ["Reading Comprehension", "Identify main ideas and supporting details.", "Answer questions about an unfamiliar passage."],
      ["Vocabulary and Grammar", "Use vocabulary and grammar accurately.", "Improve a paragraph by editing it."],
      ["Poetry Appreciation", "Explore poetic language and meaning.", "Write a short poem response."],
      ["Writing and Communication", "Write organised paragraphs, letters and stories.", "Write a letter on a familiar topic."]
    ],
    "Hindi": [
      ["गद्य और कहानी", "गद्यांशों और कहानियों का विश्लेषण करना।", "कहानी के मुख्य विचार लिखें।"],
      ["कविता और साहित्य", "कविता के भाव, भाषा और संदेश को समझना।", "कविता पर अपनी प्रतिक्रिया लिखें।"],
      ["व्याकरण और भाषा", "व्याकरण के नियमों का सही प्रयोग करना।", "अनुच्छेद में व्याकरण पहचानें।"],
      ["पठन कौशल", "विभिन्न प्रकार के पाठों को समझकर पढ़ना।", "पाठ का सार तैयार करें।"],
      ["रचनात्मक लेखन", "पत्र, अनुच्छेद और कहानी लिखना।", "किसी अनुभव पर कहानी लिखें।"]
    ],
    "Mathematics": [
      ["Numbers and Operations", "Use number concepts and operations to solve problems.", "Create and solve number puzzles."],
      ["Factors and Multiples", "Explore divisibility, factors and multiples.", "Identify common factors."],
      ["Fractions and Decimals", "Understand fractions and introductory decimals.", "Represent fractions in different ways."],
      ["Measurement", "Solve practical measurement problems.", "Estimate and compare measurements."],
      ["Geometry", "Explore shapes, angles and spatial relationships.", "Draw and classify shapes."],
      ["Data Handling", "Collect, organise and interpret data.", "Prepare a bar graph from survey data."],
      ["Mathematical Reasoning", "Apply mathematical thinking to everyday problems.", "Explain how you solved a problem."]
    ],
    "The World Around Us": [
      ["Living World", "Explore living organisms and their relationships.", "Create a food relationship diagram."],
      ["Human Body and Health", "Understand basic body systems and healthy habits.", "Create a health information poster."],
      ["Food and Agriculture", "Explore agriculture, food sources and processes.", "Prepare a food journey chart."],
      ["Water and Natural Resources", "Understand resource use and conservation.", "Plan a water conservation activity."],
      ["Environment and Sustainability", "Understand environmental challenges and responsible action.", "Suggest solutions to a local environmental issue."],
      ["Science in Everyday Life", "Observe and explain everyday phenomena.", "Record observations from a simple investigation."],
      ["Society and Community", "Explore community life and social responsibilities.", "Prepare a community study."]
    ],
    "Art": [
      ["Creative Expression", "Use art to express observations and imagination.", "Create an original artwork."],
      ["Design and Craft", "Explore design, materials and craft techniques.", "Develop a useful design."]
    ],
    "Physical Education": [
      ["Physical Fitness", "Understand the importance of regular physical activity.", "Participate in safe fitness activities."],
      ["Sportsmanship and Wellbeing", "Practise teamwork, respect and fair play.", "Reflect on positive sporting behaviour."]
    ]
  }
};

/* Convert each learning unit into the format
   already used by the subject page. */

Object.keys(curriculumData).forEach(classNumber => {
  window.CURRICULUM[classNumber] = {};

  Object.keys(curriculumData[classNumber]).forEach(subject => {
    window.CURRICULUM[classNumber][subject] =
      curriculumData[classNumber][subject].map(
        ([title, description, activity]) => [
          title,
          description,
          activity
        ]
      );
  });
});

window.CURRICULUM_NOTICE =
  "Original learning units aligned broadly with NCERT and CBSE learning areas for Classes 1–5. These are not official NCERT textbook chapter titles or a complete official CBSE syllabus. Prescribed books and chapter sequences should be verified against the relevant academic-year sources.";
