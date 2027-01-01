
/* =========================================================
   MRINALVERSE — CURRICULUM ENGINE
   Class 1 English — Original Learning Content
   English + Hindi | 2025–26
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
   ORIGINAL CLASS 1 ENGLISH LESSONS
--------------------------------------------------------- */

const CLASS_1_ENGLISH = [
  {
    title: "Lesson 1: Little Hands, Big Helpers",
    introduction: "Our hands help us do many useful things. We use them to write, draw, clap, hold objects and help others.",
    introductionHindi: "हमारे हाथ अनेक उपयोगी काम करने में हमारी सहायता करते हैं। हम उनसे लिखते, चित्र बनाते, ताली बजाते और दूसरों की मदद करते हैं।",
    story: "A little girl named Tara liked helping at home. She arranged her books, watered a small plant and shared her crayons with her brother. Everyone appreciated her helpful hands.",
    storyHindi: "तारा नाम की एक बच्ची को घर में मदद करना पसंद था। वह अपनी किताबें ठीक से रखती, पौधे को पानी देती और अपने भाई के साथ रंग बाँटती थी। सभी ने उसके मददगार हाथों की प्रशंसा की।",
    explanationEnglish: "Hands are important parts of our body. We use our fingers to hold a pencil, turn pages and pick up things. We should keep our hands clean and use them carefully.",
    explanationHindi: "हाथ हमारे शरीर के महत्वपूर्ण अंग हैं। हम उँगलियों से पेंसिल पकड़ते, पन्ने पलटते और वस्तुएँ उठाते हैं। हमें हाथ साफ रखने चाहिए और उनका सावधानी से उपयोग करना चाहिए।",
    examples: ["I write with my hands.", "I clap with my hands.", "I help my family.", "I wash my hands before eating."],
    examplesHindi: ["मैं अपने हाथों से लिखता/लिखती हूँ।", "मैं अपने हाथों से ताली बजाता/बजाती हूँ।", "मैं अपने परिवार की मदद करता/करती हूँ।", "मैं खाना खाने से पहले हाथ धोता/धोती हूँ।"],
    activities: ["Draw two hands.", "Name three things you do with your hands.", "Show how you wash your hands properly."],
    activitiesHindi: ["दो हाथों का चित्र बनाइए।", "हाथों से किए जाने वाले तीन काम बताइए।", "हाथ धोने का सही तरीका करके दिखाइए।"],
    practiceQuestions: ["Name two things you do with your hands.", "Why should we wash our hands?", "How can you help someone using your hands?"],
    practiceQuestionsHindi: ["हाथों से किए जाने वाले दो काम बताइए।", "हमें हाथ क्यों धोने चाहिए?", "आप अपने हाथों से किसी की मदद कैसे कर सकते हैं?"],
    answers: ["We write and draw with our hands.", "We wash our hands to keep them clean.", "We can help by arranging things or sharing objects."],
    answersHindi: ["हम हाथों से लिखते और चित्र बनाते हैं।", "हाथ साफ रखने के लिए उन्हें धोते हैं।", "हम चीज़ें व्यवस्थित करके या वस्तुएँ बाँटकर मदद कर सकते हैं।"],
    revisionNotes: ["Hands help us perform many activities.", "We should keep our hands clean.", "Helping others is a good habit."],
    revisionNotesHindi: ["हाथ अनेक काम करने में सहायता करते हैं।", "हमें अपने हाथ साफ रखने चाहिए।", "दूसरों की मदद करना अच्छी आदत है।"]
  },

  {
    title: "Lesson 2: Friendly Greetings",
    introduction: "Greetings are polite words we use when meeting or speaking to people.",
    introductionHindi: "अभिवादन के शब्दों का उपयोग हम लोगों से मिलते समय या बात करते समय करते हैं।",
    story: "Aarav entered his classroom and greeted his teacher with a cheerful 'Good morning'. He smiled at his friends and said hello. His classroom felt welcoming.",
    storyHindi: "आरव अपनी कक्षा में आया और उसने प्रसन्न होकर शिक्षक को 'सुप्रभात' कहा। उसने अपने मित्रों को देखकर नमस्ते कहा। कक्षा का वातावरण अच्छा हो गया।",
    explanationEnglish: "We can say 'Hello', 'Good morning', 'Good afternoon' and 'Good evening'. We say 'Thank you' when someone helps us and 'Sorry' when we make a mistake.",
    explanationHindi: "हम 'Hello', 'Good morning', 'Good afternoon' और 'Good evening' कह सकते हैं। कोई हमारी मदद करे तो हम 'Thank you' कहते हैं और गलती होने पर 'Sorry' कहते हैं।",
    examples: ["Good morning, teacher.", "Hello, Riya!", "Thank you for helping me.", "Sorry, I made a mistake."],
    examplesHindi: ["सुप्रभात, शिक्षक जी।", "नमस्ते, रिया!", "मेरी मदद करने के लिए धन्यवाद।", "क्षमा कीजिए, मुझसे गलती हुई।"],
    activities: ["Greet three people politely.", "Practise saying thank you.", "Act out a short greeting conversation."],
    activitiesHindi: ["तीन लोगों का विनम्रता से अभिवादन कीजिए।", "धन्यवाद कहना सीखिए।", "अभिवादन का छोटा संवाद प्रस्तुत कीजिए।"],
    practiceQuestions: ["What do we say in the morning?", "When do we say thank you?", "Write one polite greeting."],
    practiceQuestionsHindi: ["सुबह हम क्या कहते हैं?", "हम धन्यवाद कब कहते हैं?", "अभिवादन का एक विनम्र वाक्य लिखिए।"],
    answers: ["Good morning.", "We say thank you when someone helps us.", "Hello!"],
    answersHindi: ["सुप्रभात।", "जब कोई हमारी मदद करता है तब हम धन्यवाद कहते हैं।", "नमस्ते!"],
    revisionNotes: ["Greetings show politeness.", "Use kind words when speaking.", "Say thank you when someone helps you."],
    revisionNotesHindi: ["अभिवादन विनम्रता दर्शाते हैं।", "बात करते समय अच्छे शब्दों का प्रयोग करें।", "मदद मिलने पर धन्यवाद कहें।"]
  },

  {
    title: "Lesson 3: Looking at Pictures",
    introduction: "Pictures tell us about people, places, animals and activities. We can observe a picture and describe what we see.",
    introductionHindi: "चित्र हमें लोगों, स्थानों, जानवरों और गतिविधियों के बारे में बताते हैं। हम चित्र देखकर उसमें दिखाई देने वाली चीज़ों का वर्णन कर सकते हैं।",
    story: "Mina saw a picture of a garden. She noticed colourful flowers, a butterfly and two children playing. She told her friend what she could see.",
    storyHindi: "मीना ने एक बगीचे का चित्र देखा। उसने रंग-बिरंगे फूल, एक तितली और खेलते हुए दो बच्चों को देखा। उसने अपने मित्र को चित्र के बारे में बताया।",
    explanationEnglish: "When we look at a picture, we can name objects, describe colours and talk about actions. We can make simple sentences using words such as 'is', 'are' and 'has'.",
    explanationHindi: "चित्र देखते समय हम वस्तुओं के नाम बता सकते हैं, रंगों का वर्णन कर सकते हैं और गतिविधियों के बारे में बोल सकते हैं। हम 'is', 'are' और 'has' जैसे शब्दों से सरल वाक्य बना सकते हैं।",
    examples: ["The sun is bright.", "The girl has a red ball.", "Two birds are flying.", "The flowers are colourful."],
    examplesHindi: ["सूरज चमक रहा है।", "लड़की के पास लाल गेंद है।", "दो पक्षी उड़ रहे हैं।", "फूल रंग-बिरंगे हैं।"],
    activities: ["Draw a garden and describe it.", "Find five objects in a picture.", "Tell a friend what is happening in a picture."],
    activitiesHindi: ["बगीचे का चित्र बनाकर उसका वर्णन कीजिए।", "किसी चित्र में पाँच वस्तुएँ पहचानिए।", "मित्र को बताइए कि चित्र में क्या हो रहा है।"],
    practiceQuestions: ["What can a picture show us?", "Make a sentence about a bird.", "Name two colours you can see around you."],
    practiceQuestionsHindi: ["चित्र हमें क्या दिखा सकता है?", "पक्षी के बारे में एक वाक्य बनाइए।", "अपने आसपास दिखाई देने वाले दो रंगों के नाम बताइए।"],
    answers: ["A picture can show people, places and activities.", "The bird is flying.", "Answers may vary."],
    answersHindi: ["चित्र लोगों, स्थानों और गतिविधियों को दिखा सकता है।", "पक्षी उड़ रहा है।", "उत्तर अलग-अलग हो सकते हैं।"],
    revisionNotes: ["Observe pictures carefully.", "Name objects and colours.", "Use simple sentences to describe a picture."],
    revisionNotesHindi: ["चित्रों को ध्यान से देखिए।", "वस्तुओं और रंगों के नाम बताइए।", "चित्र का वर्णन सरल वाक्यों में कीजिए।"]
  },

  {
    title: "Lesson 4: The Clever Shopkeeper",
    introduction: "Stories help us imagine situations, understand characters and learn new words.",
    introductionHindi: "कहानियाँ हमें परिस्थितियों की कल्पना करने, पात्रों को समझने और नए शब्द सीखने में मदद करती हैं।",
    story: "A shopkeeper had a small shop. One day, a child came looking for a notebook. The shopkeeper listened carefully, found the right notebook and wished the child a happy day.",
    storyHindi: "एक दुकानदार की छोटी-सी दुकान थी। एक दिन एक बच्चा कॉपी लेने आया। दुकानदार ने उसकी बात ध्यान से सुनी, सही कॉपी दी और उसे अच्छे दिन की शुभकामना दी।",
    explanationEnglish: "A story has characters and events. Characters are the people or animals in a story. Events tell us what happens. We can describe a character using words such as kind, helpful and clever.",
    explanationHindi: "कहानी में पात्र और घटनाएँ होती हैं। पात्र वे लोग या जानवर होते हैं जिनके बारे में कहानी बताती है। घटनाएँ बताती हैं कि क्या हुआ। हम दयालु, मददगार और समझदार जैसे शब्दों से पात्रों का वर्णन कर सकते हैं।",
    examples: ["The shopkeeper was helpful.", "The child bought a notebook.", "The shop was small.", "The shopkeeper listened carefully."],
    examplesHindi: ["दुकानदार मददगार था।", "बच्चे ने कॉपी खरीदी।", "दुकान छोटी थी।", "दुकानदार ने ध्यान से सुना।"],
    activities: ["Draw a small shop.", "Act as a shopkeeper and customer.", "Name two helpful actions."],
    activitiesHindi: ["एक छोटी दुकान का चित्र बनाइए।", "दुकानदार और ग्राहक का अभिनय कीजिए।", "मदद करने वाले दो काम बताइए।"],
    practiceQuestions: ["Who are characters in a story?", "Where did the child go?", "What made the shopkeeper helpful?"],
    practiceQuestionsHindi: ["कहानी के पात्र कौन होते हैं?", "बच्चा कहाँ गया?", "दुकानदार मददगार कैसे था?"],
    answers: ["Characters are the people or animals in a story.", "The child went to a shop.", "The shopkeeper listened and helped the child."],
    answersHindi: ["कहानी में पात्र लोग या जानवर होते हैं।", "बच्चा दुकान पर गया।", "दुकानदार ने बच्चे की बात सुनकर उसकी मदद की।"],
    revisionNotes: ["Stories have characters and events.", "We can describe characters.", "Listening carefully is helpful."],
    revisionNotesHindi: ["कहानियों में पात्र और घटनाएँ होती हैं।", "हम पात्रों का वर्णन कर सकते हैं।", "ध्यान से सुनना उपयोगी है।"]
  },

  {
    title: "Lesson 5: A Day on the Farm",
    introduction: "A farm is a place where crops may be grown and animals may be cared for.",
    introductionHindi: "खेत या फार्म वह स्थान है जहाँ फसलें उगाई जाती हैं और जानवरों की देखभाल की जा सकती है।",
    story: "Neha visited her uncle's farm. She saw a cow, a goat and some hens. She also saw green plants growing in the field. Her uncle explained how farmers care for crops.",
    storyHindi: "नेहा अपने चाचा के फार्म पर गई। उसने गाय, बकरी और कुछ मुर्गियाँ देखीं। उसने खेत में हरे पौधे भी देखे। उसके चाचा ने बताया कि किसान फसलों की देखभाल कैसे करते हैं।",
    explanationEnglish: "A farm may have animals, plants and fields. Farmers grow crops and look after them. Animals on farms need food, water and care.",
    explanationHindi: "फार्म पर जानवर, पौधे और खेत हो सकते हैं। किसान फसलें उगाते और उनकी देखभाल करते हैं। फार्म के जानवरों को भोजन, पानी और देखभाल की आवश्यकता होती है।",
    examples: ["A cow gives milk.", "A hen lays eggs.", "Farmers grow crops.", "Plants need water and sunlight."],
    examplesHindi: ["गाय दूध देती है।", "मुर्गी अंडे देती है।", "किसान फसलें उगाते हैं।", "पौधों को पानी और धूप चाहिए।"],
    activities: ["Draw a farm.", "Name three farm animals.", "Talk about a crop you know."],
    activitiesHindi: ["एक फार्म का चित्र बनाइए।", "तीन पालतू फार्म जानवरों के नाम बताइए।", "अपनी जानकारी की किसी एक फसल के बारे में बताइए।"],
    practiceQuestions: ["Name two animals found on a farm.", "Who grows crops?", "What do plants need to grow?"],
    practiceQuestionsHindi: ["फार्म पर पाए जाने वाले दो जानवरों के नाम बताइए।", "फसलें कौन उगाता है?", "पौधों को बढ़ने के लिए क्या चाहिए?"],
    answers: ["A cow and a hen.", "Farmers grow crops.", "Plants need water, air and sunlight."],
    answersHindi: ["गाय और मुर्गी।", "किसान फसलें उगाते हैं।", "पौधों को पानी, हवा और धूप चाहिए।"],
    revisionNotes: ["Farms may have plants and animals.", "Farmers grow crops.", "Animals need proper care."],
    revisionNotesHindi: ["फार्म पर पौधे और जानवर हो सकते हैं।", "किसान फसलें उगाते हैं।", "जानवरों की उचित देखभाल करनी चाहिए।"]
  },

  {
    title: "Lesson 6: Words Around Us",
    introduction: "We see and use many objects every day. Learning their names helps us speak and write clearly.",
    introductionHindi: "हम रोज़ अनेक वस्तुएँ देखते और उपयोग करते हैं। उनके नाम सीखने से हमें स्पष्ट बोलने और लिखने में मदद मिलती है।",
    story: "Rohan started a word hunt in his room. He found a table, a chair, a book and a pencil. He wrote their names in his notebook.",
    storyHindi: "रोहन ने अपने कमरे में शब्द खोजने का खेल शुरू किया। उसे मेज़, कुर्सी, किताब और पेंसिल मिली। उसने उनके नाम अपनी कॉपी में लिखे।",
    explanationEnglish: "Naming words tell us the names of people, places, animals and things. Examples include teacher, school, rabbit and pencil.",
    explanationHindi: "नाम बताने वाले शब्द लोगों, स्थानों, जानवरों और वस्तुओं के नाम बताते हैं। जैसे शिक्षक, विद्यालय, खरगोश और पेंसिल।",
    examples: ["Teacher", "School", "Rabbit", "Pencil"],
    examplesHindi: ["शिक्षक", "विद्यालय", "खरगोश", "पेंसिल"],
    activities: ["Find five naming words at home.", "Draw an object and write its name.", "Sort words into people, places and things."],
    activitiesHindi: ["घर में पाँच नाम बताने वाले शब्द खोजिए।", "किसी वस्तु का चित्र बनाकर उसका नाम लिखिए।", "शब्दों को व्यक्ति, स्थान और वस्तु के समूहों में बाँटिए।"],
    practiceQuestions: ["What is a naming word?", "Write two names of things.", "Is 'school' a person, place or thing?"],
    practiceQuestionsHindi: ["नाम बताने वाला शब्द क्या होता है?", "दो वस्तुओं के नाम लिखिए।", "क्या 'school' व्यक्ति, स्थान या वस्तु है?"],
    answers: ["A naming word tells us the name of a person, place, animal or thing.", "Book and pencil.", "School is a place."],
    answersHindi: ["नाम बताने वाला शब्द व्यक्ति, स्थान, जानवर या वस्तु का नाम बताता है।", "किताब और पेंसिल।", "विद्यालय एक स्थान है।"],
    revisionNotes: ["Naming words tell us names.", "People, places, animals and things have names.", "Observe objects around you to learn new words."],
    revisionNotesHindi: ["नाम बताने वाले शब्द नाम बताते हैं।", "लोगों, स्थानों, जानवरों और वस्तुओं के नाम होते हैं।", "नए शब्द सीखने के लिए आसपास की वस्तुओं को देखें।"]
  },

  {
    title: "Lesson 7: Food We Enjoy",
    introduction: "Food gives us energy and helps us grow. Different people enjoy different kinds of food.",
    introductionHindi: "भोजन हमें ऊर्जा देता है और बढ़ने में मदद करता है। अलग-अलग लोग अलग-अलग प्रकार का भोजन पसंद करते हैं।",
    story: "A family prepared lunch together. Mother washed vegetables, father made chapatis and the children arranged the plates. Everyone enjoyed eating together.",
    storyHindi: "एक परिवार ने मिलकर दोपहर का भोजन तैयार किया। माँ ने सब्ज़ियाँ धोईं, पिता ने रोटियाँ बनाईं और बच्चों ने प्लेटें सजाईं। सभी ने साथ बैठकर भोजन किया।",
    explanationEnglish: "Food can include fruits, vegetables, grains, pulses and other items. We should eat a variety of foods, drink clean water and wash our hands before meals.",
    explanationHindi: "भोजन में फल, सब्ज़ियाँ, अनाज, दालें और अन्य चीज़ें शामिल हो सकती हैं। हमें अलग-अलग प्रकार का भोजन खाना चाहिए, साफ पानी पीना चाहिए और भोजन से पहले हाथ धोने चाहिए।",
    examples: ["Apples are fruits.", "Carrots are vegetables.", "Rice is a grain.", "Dal is made from pulses."],
    examplesHindi: ["सेब फल हैं।", "गाजर सब्ज़ी है।", "चावल एक अनाज है।", "दाल दलहनों से बनती है।"],
    activities: ["Draw your favourite meal.", "Name three fruits.", "Make a list of foods eaten at home."],
    activitiesHindi: ["अपने पसंदीदा भोजन का चित्र बनाइए।", "तीन फलों के नाम बताइए।", "घर में खाए जाने वाले खाद्य पदार्थों की सूची बनाइए।"],
    practiceQuestions: ["Why do we need food?", "Name two fruits.", "What should we do before eating?"],
    practiceQuestionsHindi: ["हमें भोजन की आवश्यकता क्यों होती है?", "दो फलों के नाम बताइए।", "खाने से पहले हमें क्या करना चाहिए?"],
    answers: ["Food gives us energy and helps us grow.", "Apple and banana.", "We should wash our hands."],
    answersHindi: ["भोजन हमें ऊर्जा देता है और बढ़ने में मदद करता है।", "सेब और केला।", "हमें अपने हाथ धोने चाहिए।"],
    revisionNotes: ["Food gives us energy.", "Different foods provide different nutrients.", "Clean hands and clean water are important."],
    revisionNotesHindi: ["भोजन हमें ऊर्जा देता है।", "अलग-अलग खाद्य पदार्थ अलग-अलग पोषक तत्व देते हैं।", "साफ हाथ और साफ पानी महत्वपूर्ण हैं।"]
  },

  {
    title: "Lesson 8: The Four Seasons",
    introduction: "Weather changes during the year. We experience different seasons and notice changes around us.",
    introductionHindi: "वर्ष भर मौसम बदलता रहता है। हम अलग-अलग ऋतुओं का अनुभव करते हैं और अपने आसपास बदलाव देखते हैं।",
    story: "During summer, Anaya enjoyed the bright sunshine. When the rainy season arrived, she watched raindrops from her window. In winter, she wore warm clothes.",
    storyHindi: "गर्मी के दिनों में अनाया तेज़ धूप का आनंद लेती थी। वर्षा ऋतु आने पर वह खिड़की से बारिश की बूँदें देखती थी। सर्दियों में वह गर्म कपड़े पहनती थी।",
    explanationEnglish: "Different seasons bring different kinds of weather. Summer is often hot, the rainy season brings rain, and winter is often cool or cold. Clothes and daily activities may change with the weather.",
    explanationHindi: "अलग-अलग ऋतुओं में अलग प्रकार का मौसम होता है। गर्मी अक्सर गर्म होती है, वर्षा ऋतु में बारिश होती है और सर्दी में मौसम ठंडा होता है। मौसम के अनुसार कपड़े और दैनिक गतिविधियाँ बदल सकती हैं।",
    examples: ["We may use an umbrella in the rain.", "We wear warm clothes in winter.", "We drink water during hot weather.", "Plants receive rainwater."],
    examplesHindi: ["बारिश में हम छाते का उपयोग कर सकते हैं।", "सर्दियों में हम गर्म कपड़े पहनते हैं।", "गर्म मौसम में हम पानी पीते हैं।", "पौधों को वर्षा का पानी मिलता है।"],
    activities: ["Draw a sunny day and a rainy day.", "Name clothes worn in winter.", "Observe today's weather."],
    activitiesHindi: ["धूप वाले दिन और बरसात वाले दिन का चित्र बनाइए।", "सर्दियों में पहने जाने वाले कपड़ों के नाम बताइए।", "आज के मौसम का अवलोकन कीजिए।"],
    practiceQuestions: ["Which season is often hot?", "What can we use when it rains?", "What kind of clothes do we wear in winter?"],
    practiceQuestionsHindi: ["कौन-सी ऋतु अक्सर गर्म होती है?", "बारिश होने पर हम किसका उपयोग कर सकते हैं?", "सर्दियों में हम किस प्रकार के कपड़े पहनते हैं?"],
    answers: ["Summer.", "An umbrella or raincoat.", "Warm clothes."],
    answersHindi: ["गर्मी।", "छाता या रेनकोट।", "गर्म कपड़े।"],
    revisionNotes: ["Weather changes during the year.", "Seasons have different weather.", "We can choose suitable clothes for the weather."],
    revisionNotesHindi: ["वर्ष भर मौसम बदलता रहता है।", "अलग-अलग ऋतुओं में अलग मौसम होता है।", "हम मौसम के अनुसार कपड़े चुन सकते हैं।"]
  },

  {
    title: "Lesson 9: Colours in the Sky",
    introduction: "The world around us has many colours. We can observe colours in nature, objects and pictures.",
    introductionHindi: "हमारी दुनिया में अनेक रंग हैं। हम प्रकृति, वस्तुओं और चित्रों में रंगों को देख सकते हैं।",
    story: "After a rainy day, Isha noticed a rainbow in the sky. She saw different colours and tried to name them. She painted a rainbow in her drawing book.",
    storyHindi: "बारिश के बाद ईशा ने आकाश में इंद्रधनुष देखा। उसने उसमें अलग-अलग रंग देखे और उनके नाम बताने की कोशिश की। उसने अपनी चित्र-पुस्तिका में इंद्रधनुष बनाया।",
    explanationEnglish: "Colours help us describe things. Common colour names include red, blue, yellow, green, orange and violet. We can use colour words to make our descriptions more interesting.",
    explanationHindi: "रंग हमें वस्तुओं का वर्णन करने में मदद करते हैं। लाल, नीला, पीला, हरा, नारंगी और बैंगनी सामान्य रंगों के नाम हैं। रंगों के शब्दों से हमारा वर्णन अधिक रोचक बनता है।",
    examples: ["The sky looks blue.", "A leaf is green.", "A banana is yellow.", "An orange is orange."],
    examplesHindi: ["आकाश नीला दिखाई देता है।", "पत्ता हरा होता है।", "केला पीला होता है।", "संतरा नारंगी होता है।"],
    activities: ["Draw a rainbow.", "Find five colours around you.", "Colour a picture and name its colours."],
    activitiesHindi: ["इंद्रधनुष का चित्र बनाइए।", "अपने आसपास पाँच रंग खोजिए।", "चित्र में रंग भरकर उनके नाम लिखिए।"],
    practiceQuestions: ["Name three colours.", "What colour is a leaf?", "Where can we see a rainbow?"],
    practiceQuestionsHindi: ["तीन रंगों के नाम बताइए।", "पत्ता किस रंग का होता है?", "हम इंद्रधनुष कहाँ देख सकते हैं?"],
    answers: ["Red, blue and yellow.", "Green.", "We can see a rainbow in the sky."],
    answersHindi: ["लाल, नीला और पीला।", "हरा।", "हम आकाश में इंद्रधनुष देख सकते हैं।"],
    revisionNotes: ["Colours help describe objects.", "Learn the names of common colours.", "Observe colours in nature."],
    revisionNotesHindi: ["रंग वस्तुओं का वर्णन करने में मदद करते हैं।", "सामान्य रंगों के नाम सीखें।", "प्रकृति में रंगों का अवलोकन करें।"]
  }
];

/* ---------------------------------------------------------
   GENERAL LESSONS FOR OTHER SUBJECTS AND CLASSES
   These are temporary introductory lessons, not unique
   chapter-by-chapter content yet.
--------------------------------------------------------- */

const GENERAL_LESSONS = {
  English: {
    introduction: "Language helps us share our thoughts, feelings and ideas.",
    introductionHindi: "भाषा हमें अपने विचारों और भावनाओं को व्यक्त करने में मदद करती है।",
    story: "A child discovers new words by reading, listening and speaking every day.",
    storyHindi: "एक बच्चा रोज़ पढ़कर, सुनकर और बोलकर नए शब्द सीखता है।",
    explanationEnglish: "Words combine to form sentences. Reading and writing help us communicate.",
    explanationHindi: "शब्द मिलकर वाक्य बनाते हैं। पढ़ना और लिखना हमें संवाद करने में मदद करते हैं।",
    examples: ["I like reading.", "The bird can fly."],
    examplesHindi: ["मुझे पढ़ना पसंद है।", "पक्षी उड़ सकता है।"],
    activities: ["Write five new words.", "Read a short story."],
    activitiesHindi: ["पाँच नए शब्द लिखिए।", "एक छोटी कहानी पढ़िए।"],
    practiceQuestions: ["Why do we use language?", "Write a sentence about your school."],
    practiceQuestionsHindi: ["हम भाषा का उपयोग क्यों करते हैं?", "अपने विद्यालय के बारे में एक वाक्य लिखिए।"],
    answers: ["To communicate our thoughts and ideas.", "Answers may vary."],
    answersHindi: ["अपने विचार और बातें व्यक्त करने के लिए।", "उत्तर अलग-अलग हो सकते हैं।"],
    revisionNotes: ["Words form sentences.", "Reading and writing are useful language skills."],
    revisionNotesHindi: ["शब्दों से वाक्य बनते हैं।", "पढ़ना और लिखना उपयोगी भाषा कौशल हैं।"]
  },
  Hindi: {
    introduction: "Hindi helps us express our thoughts and experiences.",
    introductionHindi: "हिंदी हमें अपने विचार और अनुभव व्यक्त करने में मदद करती है।",
    story: "A child learns new Hindi words and uses them in simple sentences.",
    storyHindi: "एक बच्चा नए हिंदी शब्द सीखता है और उनसे सरल वाक्य बनाता है।",
    explanationEnglish: "Hindi is written in the Devanagari script. Letters form words and words form sentences.",
    explanationHindi: "हिंदी देवनागरी लिपि में लिखी जाती है। वर्णों से शब्द और शब्दों से वाक्य बनते हैं।",
    examples: ["कमल", "मेरा घर सुंदर है।"],
    examplesHindi: ["कमल", "मेरा घर सुंदर है।"],
    activities: ["Write five Hindi words.", "Make a sentence using पुस्तक."],
    activitiesHindi: ["पाँच हिंदी शब्द लिखिए।", "पुस्तक शब्द से वाक्य बनाइए।"],
    practiceQuestions: ["Which script is used for Hindi?", "Write three Hindi words."],
    practiceQuestionsHindi: ["हिंदी किस लिपि में लिखी जाती है?", "तीन हिंदी शब्द लिखिए।"],
    answers: ["Devanagari.", "Answers may vary."],
    answersHindi: ["देवनागरी लिपि।", "उत्तर अलग-अलग हो सकते हैं।"],
    revisionNotes: ["Hindi uses Devanagari.", "Letters form words."],
    revisionNotesHindi: ["हिंदी में देवनागरी लिपि का उपयोग होता है।", "वर्णों से शब्द बनते हैं।"]
  },
  Mathematics: {
    introduction: "Mathematics helps us understand numbers, shapes, patterns and measurements.",
    introductionHindi: "गणित हमें संख्याओं, आकृतियों, पैटर्न और माप को समझने में मदद करता है।",
    story: "A child counts objects, makes groups and discovers mathematics in everyday life.",
    storyHindi: "एक बच्चा वस्तुएँ गिनता है, समूह बनाता है और रोज़मर्रा के जीवन में गणित सीखता है।",
    explanationEnglish: "Numbers represent quantities. Addition combines quantities and subtraction finds differences.",
    explanationHindi: "संख्याएँ मात्रा दर्शाती हैं। जोड़ से मात्राएँ मिलती हैं और घटाव से अंतर पता चलता है।",
    examples: ["6 + 4 = 10", "12 - 5 = 7"],
    examplesHindi: ["6 + 4 = 10", "12 - 5 = 7"],
    activities: ["Count objects around you.", "Draw four shapes."],
    activitiesHindi: ["अपने आसपास वस्तुएँ गिनिए।", "चार आकृतियाँ बनाइए।"],
    practiceQuestions: ["What is 8 + 7?", "What is 15 - 6?"],
    practiceQuestionsHindi: ["8 + 7 कितना है?", "15 - 6 कितना है?"],
    answers: ["15", "9"],
    answersHindi: ["15", "9"],
    revisionNotes: ["Numbers represent quantities.", "Addition combines quantities."],
    revisionNotesHindi: ["संख्याएँ मात्रा दर्शाती हैं।", "जोड़ से मात्राएँ मिलती हैं।"]
  },
  "Environmental Studies": {
    introduction: "Our world includes people, plants, animals and places.",
    introductionHindi: "हमारी दुनिया में लोग, पौधे, जानवर और अनेक स्थान शामिल हैं।",
    story: "A child observes trees, birds and water while walking with family.",
    storyHindi: "एक बच्चा परिवार के साथ घूमते हुए पेड़ों, पक्षियों और पानी का अवलोकन करता है।",
    explanationEnglish: "Living things need suitable conditions to survive. Natural resources should be used carefully.",
    explanationHindi: "जीवों को जीवित रहने के लिए अनुकूल परिस्थितियों की आवश्यकता होती है। प्राकृतिक संसाधनों का सावधानी से उपयोग करना चाहिए।",
    examples: ["Plants need water.", "Birds build nests."],
    examplesHindi: ["पौधों को पानी चाहिए।", "पक्षी घोंसले बनाते हैं।"],
    activities: ["Observe a plant.", "Name five living things."],
    activitiesHindi: ["किसी पौधे का अवलोकन कीजिए।", "पाँच सजीव चीज़ों के नाम बताइए।"],
    practiceQuestions: ["Name three living things.", "Why do plants need water?"],
    practiceQuestionsHindi: ["तीन सजीव चीज़ों के नाम बताइए।", "पौधों को पानी क्यों चाहिए?"],
    answers: ["People, animals and plants.", "Water helps plants grow."],
    answersHindi: ["मनुष्य, जानवर और पौधे।", "पानी पौधों को बढ़ने में मदद करता है।"],
    revisionNotes: ["Living things need suitable conditions.", "Protect natural resources."],
    revisionNotesHindi: ["जीवों को अनुकूल परिस्थितियों की आवश्यकता होती है।", "प्राकृतिक संसाधनों की रक्षा करें।"]
  }
};

/* ---------------------------------------------------------
   BUILD CURRICULUM IN THE FORMAT USED BY study-material.html
--------------------------------------------------------- */

window.CURRICULUM = {};

Object.keys(BOOKS).forEach(classNumber => {
  window.CURRICULUM[classNumber] = {};

  BOOKS[classNumber].forEach(book => {
    const isClassOneEnglish =
      classNumber === "1" && book.subject === "English";

    const baseLesson =
      GENERAL_LESSONS[book.subject];

    window.CURRICULUM[classNumber][book.subject] = [];

    for (let i = 1; i <= book.count; i++) {
      const lesson = isClassOneEnglish
        ? CLASS_1_ENGLISH[i - 1]
        : baseLesson;

      const chapter = {
        number: i,
        title: isClassOneEnglish
          ? lesson.title
          : "Chapter " + i,

        introduction: lesson.introduction,
        introductionHindi: lesson.introductionHindi,

        story: lesson.story,
        storyHindi: lesson.storyHindi,

        explanationEnglish: lesson.explanationEnglish,
        explanationHindi: lesson.explanationHindi,

        examples: lesson.examples,
        examplesHindi: lesson.examplesHindi,

        activities: lesson.activities,
        activitiesHindi: lesson.activitiesHindi,

        practiceQuestions: lesson.practiceQuestions,
        practiceQuestionsHindi: lesson.practiceQuestionsHindi,

        answers: lesson.answers,
        answersHindi: lesson.answersHindi,

        revisionNotes: lesson.revisionNotes,
        revisionNotesHindi: lesson.revisionNotesHindi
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
    "Answers",
    "Revision Notes"
  ]
};
