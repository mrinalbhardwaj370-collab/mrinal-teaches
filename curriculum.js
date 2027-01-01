/* =========================================================
   MRINALVERSE
   Classes 1–5 | Academic Year 2025–26
   NCERT book-based learning structure

   Original lesson content will be added separately.
   This file does not reproduce NCERT textbook content.
========================================================= */

window.CURRICULUM_DETAILS = {
  academicYear: "2025-26",
  board: "NCERT / CBSE aligned",
  languages: ["English", "Hindi"]
};

const books = {
  "1": [
    {
      subject: "English",
      book: "Mridang",
      code: "aemr1",
      chapterCount: 9
    },
    {
      subject: "Mathematics",
      book: "Joyful Mathematics",
      code: "aejm1",
      chapterCount: 13
    },
    {
      subject: "Hindi",
      book: "Sarangi",
      code: "ahsr1",
      chapterCount: 19
    }
  ],

  "2": [
    {
      subject: "Mathematics",
      book: "Joyful Mathematics",
      code: "bejm1",
      chapterCount: 11
    },
    {
      subject: "Hindi",
      book: "Sarangi",
      code: "bhsr1",
      chapterCount: 26
    },
    {
      subject: "English",
      book: "Mridang",
      code: "bemr1",
      chapterCount: 13
    }
  ],

  "3": [
    {
      subject: "Mathematics",
      book: "Maths Mela",
      code: "cemm1",
      chapterCount: 14
    },
    {
      subject: "English",
      book: "Santoor",
      code: "cesa1",
      chapterCount: 12
    },
    {
      subject: "Hindi",
      book: "Veena",
      code: "chve1",
      chapterCount: 18
    },
    {
      subject: "Environmental Studies",
      book: "Our Wondrous World",
      code: "ceev1",
      chapterCount: 12
    }
  ],

  "4": [
    {
      subject: "Mathematics",
      book: "Maths Mela",
      code: "demm1",
      chapterCount: 14
    },
    {
      subject: "Hindi",
      book: "Veena",
      code: "dhve1",
      chapterCount: 13
    },
    {
      subject: "English",
      book: "Santoor",
      code: "desa1",
      chapterCount: 12
    },
    {
      subject: "Environmental Studies",
      book: "Our Wondrous World",
      code: "deev1",
      chapterCount: 10
    }
  ],

  "5": [
    {
      subject: "Mathematics",
      book: "Maths Mela",
      code: "eemm1",
      chapterCount: 15
    },
    {
      subject: "Hindi",
      book: "Veena",
      code: "ehve1",
      chapterCount: 12
    },
    {
      subject: "English",
      book: "Santoor",
      code: "eesa1",
      chapterCount: 10
    },
    {
      subject: "Environmental Studies",
      book: "Our Wondrous World",
      code: "eeev1",
      chapterCount: 10
    }
  ]
};

/*
  Generate numbered chapter entries.
  Exact chapter titles and original lessons can be
  added to these entries later.
*/

window.CURRICULUM = {};

window.CURRICULUM_BOOKS = books;

Object.keys(books).forEach(classNumber => {
  window.CURRICULUM[classNumber] = {};

  books[classNumber].forEach(book => {
    const chapters = [];

    for (let i = 1; i <= book.chapterCount; i++) {
      chapters.push({
        number: i,
        title: `Chapter ${i}`,
        introduction: "",
        story: "",
        explanationEnglish: "",
        explanationHindi: "",
        examples: [],
        activities: [],
        practiceQuestions: [],
        revisionNotes: []
      });
    }

    window.CURRICULUM[classNumber][book.subject] =
      chapters.map(chapter => [
        chapter.title,
        chapter.introduction,
        chapter
      ]);
  });
});

/* Website information */

window.MRINALVERSE_LEARNING = {
  classes: ["1", "2", "3", "4", "5"],

  lessonSections: [
    "Introduction",
    "Story",
    "Explanation",
    "Examples",
    "Activities",
    "Practice Questions",
    "Revision Notes"
  ],

  languages: {
    English: "English",
    Hindi: "हिन्दी"
  },

  notice:
    "This is an original learning structure based on the supplied NCERT book list. Chapter titles and lesson content must be checked and added separately. It is not an official reproduction of the NCERT syllabus."
};
