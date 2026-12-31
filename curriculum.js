// MrinalVerse
// NCERT / CBSE textbook chapter structure
// Academic session: 2025–26

// Each chapter keeps the format:
// [Chapter title, Explanation, Learning activity]

function makeChapters(titles, subject, book) {
    return titles.map(function(title) {
        return [
            title,
            "Study the concepts and learning objectives covered in this chapter of " +
                book + " (" + subject + ").",
            "Read the chapter carefully, note important ideas, discuss examples, " +
                "and complete the activities and exercises from your textbook."
        ];
    });
}

window.CURRICULUM = {

    // ==========================================
    // CLASS 1
    // ==========================================

    "1": {

        "English": makeChapters([
            "Two Little Hands",
            "Greetings",
            "Picture Time",
            "The Cap-seller and the Monkeys",
            "A Farm",
            "Fun with Pictures",
            "The Food We Eat",
            "The Four Seasons",
            "Anandi's Rainbow"
        ], "English", "Mridang"),

        "Hindi": makeChapters([
            "मीना का परिवार | चंदा मामा दूर के",
            "दादा-दादी",
            "रीना का दिन",
            "रानी भी | मुर्गा बोला कुकड़ू-कू",
            "मिठाई",
            "तीन साथी",
            "वाह, मेरे घोड़े!",
            "खतरे में साँप | कबरी झबरी बकरी",
            "आलू की सड़क",
            "झूलम-झूली",
            "भुट्टे",
            "फूली रोटी",
            "मेला",
            "बरखा और मेघा",
            "होली",
            "जन्मदिवस पर पेड़ लगाओ",
            "हवा",
            "कितनी प्यारी है दुनिया",
            "चाँद का बच्चा"
        ], "Hindi", "सारंगी"),

        "Mathematics": makeChapters([
            "Finding the Furry Cat!",
            "What is Long?",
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
        ], "Mathematics", "Joyful Mathematics")
    },


    // ==========================================
    // CLASS 2
    // ==========================================

    "2": {

        "English": makeChapters([
            "My Bicycle",
            "Picture Reading",
            "It is Fun",
            "Seeing without Seeing",
            "Come Back Soon",
            "Between Home and School",
            "This is My Town",
            "A Show of Clouds",
            "My Name",
            "The Crow",
            "The Smart Monkey",
            "Little Drops of Water",
            "We are all Indians"
        ], "English", "Mridang"),

        "Hindi": makeChapters([
            "नीमा की दादी",
            "घर",
            "माला की चाँदी की पायल",
            "माँ",
            "थाथू और मैं",
            "चींटा",
            "टिल्लू जी | नटखट दिवाकर",
            "तीन दोस्त",
            "दुनिया रंग-बिरंगी",
            "कौन",
            "बैंगनी जोजो",
            "तोसिया का सपना",
            "तालाब",
            "बीज",
            "किसान",
            "मूली",
            "बरसात और मेंढक | उठो उठो",
            "शेर और चूहे की दोस्ती",
            "आउट | खेल संध्या",
            "छुपन-छुपाई",
            "हाथी साइकिल चला रहा था | डरो मत!",
            "चार दिशाएँ",
            "चंदा मामा",
            "गिरे ताल में चंदा मामा",
            "सबसे बड़ा छाता",
            "बादल | फिर फुर्र!"
        ], "Hindi", "सारंगी"),

        "Mathematics": makeChapters([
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
        ], "Mathematics", "Joyful Mathematics")
    },


    // ==========================================
    // CLASS 3
    // ==========================================

    "3": {

        "English": makeChapters([
            "Colours",
            "Badal and Moti",
            "Best Friends",
            "Out in the Garden",
            "Talking Toys",
            "Paper Boats",
            "The Big Laddoo",
            "Thank God",
            "Madhu's Wish",
            "Night",
            "Chanda Mama Counts the Stars",
            "Chandrayaan"
        ], "English", "Santoor"),

        "Hindi": makeChapters([
            "सीखो",
            "चींटी",
            "कितने पैर?",
            "बया हमारी चिड़िया रानी!",
            "आम का पेड़",
            "बीरबल की खिचड़ी",
            "मित्र को पत्र",
            "चतुर गीदड़",
            "प्रकृति पर्व - फूलदेई",
            "रस्साकशी",
            "एक जादुई पिटारा",
            "अपना-अपना काम",
            "पेड़ों की अम्मा ‘थिमक्का’",
            "किसान की होशियारी",
            "भारत",
            "चंद्रयान (संवाद)",
            "बोलने वाली माँद",
            "हम अनेक किंतु एक"
        ], "Hindi", "वीणा"),

        "Mathematics": makeChapters([
            "What's in a Name?",
            "Toy Joy",
            "Double Century",
            "Vacation with My Nani Maa",
            "Fun with Shapes",
            "House of Hundreds - I",
            "Raksha Bandhan",
            "Fair Share",
            "House of Hundreds - II",
            "Fun at Class Party!",
            "Filling and Lifting",
            "Give and Take",
            "Time Goes On",
            "The Surajkund Fair"
        ], "Mathematics", "Maths Mela"),

        "The World Around Us": makeChapters([
            "Family and Friends",
            "Going to the Mela",
            "Celebrating Festivals",
            "Getting to Know Plants",
            "Plants and Animals Live Together",
            "Living in Harmony",
            "Water - A Precious Gift",
            "Food We Eat",
            "Staying Healthy and Happy",
            "This World of Things",
            "Making Things",
            "Taking Charge of Waste"
        ], "The World Around Us", "Our Wondrous World")
    },


    // ==========================================
    // CLASS 4
    // ==========================================

    "4": {

        "English": makeChapters([
            "Together We Can",
            "The Tinkling Bells",
            "Be Smart, Be Safe",
            "One Thing at a Time",
            "The Old Stag",
            "Braille",
            "Fit Body, Fit Mind, Fit Nation",
            "The Lagori Champions",
            "Hekko",
            "The Swing",
            "A Journey to the Magical Mountains",
            "Maheshwar"
        ], "English", "Santoor"),

        "Hindi": makeChapters([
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
        ], "Hindi", "वीणा"),

        "Mathematics": makeChapters([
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
        ], "Mathematics", "Maths Mela"),

        "The World Around Us": makeChapters([
            "Living Together",
            "Exploring Our Neighbourhood",
            "Nature Trail",
            "Growing up with Nature",
            "Food for Health",
            "Happy and Healthy Living",
            "How Things Work",
            "How Things are Made",
            "Different Lands, Different Lives",
            "Our Sky"
        ], "The World Around Us", "Our Wondrous World")
    },


    // ==========================================
    // CLASS 5
    // ==========================================

    "5": {

        "English": makeChapters([
            "Papa's Spectacles",
            "Gone with the Scooter",
            "The Rainbow",
            "The Wise Parrot",
            "The Frog",
            "What a Tank!",
            "Gilli Danda",
            "The Decision of the Panchayat",
            "Vocation",
            "Glass Bangles"
        ], "English", "Santoor"),

        "Hindi": makeChapters([
            "किरन",
            "न्याय की कुर्सी",
            "चाँद का कुरता",
            "साङ्केन",
            "सुंदरिया",
            "चतुर चित्रकार",
            "मेरा बचपन",
            "काजीरंगा राष्ट्रीय उद्यान की यात्रा",
            "न्याय",
            "तीन मछलियाँ",
            "हमारे ये कलामंदिर",
            "गंगा की कहानी"
        ], "Hindi", "वीणा"),

        "Mathematics": makeChapters([
            "We the Travellers - I",
            "Fractions",
            "Angles as Turns",
            "We the Travellers - II",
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
        ], "Mathematics", "Maths Mela"),

        "The World Around Us": makeChapters([
            "Water - The Essence of Life",
            "Journey of a River",
            "The Mystery of Food",
            "Our School - A Happy Place",
            "Our Vibrant Country",
            "Some Unique Places",
            "Energy - How Things Work",
            "Clothes - How Things are Made",
            "Rhythms of Nature",
            "Earth - Our Shared Home"
        ], "The World Around Us", "Our Wondrous World")
    }

};


// ==========================================
// CURRICULUM INFORMATION
// ==========================================

window.CURRICULUM_NOTICE =
    "MrinalVerse uses NCERT textbook chapter titles for the 2025–26 " +
    "academic session. Chapter explanations and learning activities " +
    "are original study guidance written for this website. " +
    "Schools may have additional subjects or different term-wise " +
    "teaching schedules. Check your school's prescribed syllabus.";

window.CURRICULUM_SESSION = "2025-26";
