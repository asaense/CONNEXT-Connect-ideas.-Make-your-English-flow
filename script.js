"use strict";

(function () {
  const STORAGE_KEY = "connext_learning_progress_v1";

  const LESSON_IDS = [
    "lesson-introduction",
    "lesson-categories",
    "lesson-usage",
    "lesson-grammar",
    "lesson-academic-writing",
    "lesson-mistakes"
  ];

  const GAME_KEYS = [
    "word-matcher",
    "fill-gap",
    "sentence-builder",
    "grammar-detective",
    "connector-challenge"
  ];

  const GAME_NAMES = {
    "word-matcher": "Word Matcher",
    "fill-gap": "Fill the Gap",
    "sentence-builder": "Sentence Builder",
    "grammar-detective": "Grammar Detective",
    "connector-challenge": "Connector Challenge"
  };

  // Curriculum-aligned data for all five mini-games (3 levels each)
  const WORD_MATCHER_LEVELS = {
    1: [
      { id: "however", word: "However", key: "contrast", label: "Contrast" },
      { id: "therefore", word: "Therefore", key: "cause-effect", label: "Cause and Effect" },
      { id: "moreover", word: "Moreover", key: "addition", label: "Addition" },
      { id: "first", word: "First", key: "sequence", label: "Sequence and Order" }
    ],
    2: [
      { id: "nevertheless", word: "Nevertheless", key: "contrast", label: "Contrast" },
      { id: "consequently", word: "Consequently", key: "cause-effect", label: "Cause and Effect" },
      { id: "similarly", word: "Similarly", key: "comparison", label: "Comparison and Similarity" },
      { id: "for-instance", word: "For instance", key: "example", label: "Example and Illustration" },
      { id: "indeed", word: "Indeed", key: "emphasis", label: "Emphasis" }
    ],
    3: [
      { id: "whereas", word: "Whereas", key: "contrast", label: "Contrast" },
      { id: "in-order-to", word: "In order to", key: "purpose", label: "Purpose" },
      { id: "despite", word: "Despite", key: "concession", label: "Concession" },
      { id: "subsequently", word: "Subsequently", key: "sequence", label: "Sequence and Order" },
      { id: "to-sum-up", word: "To sum up", key: "conclusion", label: "Conclusion and Summary" },
      { id: "furthermore", word: "Furthermore", key: "addition", label: "Addition" }
    ]
  };

  const FILL_GAP_LEVELS = {
    1: [
      {
        before: "The campus library extended its hours; ",
        after: ", more students studied there at night.",
        choices: ["consequently", "although", "despite", "whereas"],
        answer: 0,
        explanation: "Use 'consequently' after a semicolon to show the effect of extending library hours."
      },
      {
        before: "The textbook explains the theory clearly. ",
        after: ", it includes real research cases.",
        choices: ["However", "Furthermore", "Therefore", "Finally"],
        answer: 1,
        explanation: "'Furthermore' adds a supporting detail that strengthens the first statement."
      },
      {
        before: "We wanted to walk across campus. ",
        after: ", a sudden storm forced us to take the shuttle.",
        choices: ["Similarly", "In addition", "However", "In fact"],
        answer: 2,
        explanation: "'However' signals an unexpected contrast between the plan and the outcome."
      },
      {
        before: "",
        after: ", define your research question before searching the database.",
        choices: ["First", "Thus", "Likewise", "Besides"],
        answer: 0,
        explanation: "'First' marks the opening step in a sequence of instructions."
      },
      {
        before: "Active recall improves memory. ",
        after: ", testing yourself after class boosts exam retention.",
        choices: ["On the other hand", "For example", "Nevertheless", "Because"],
        answer: 1,
        explanation: "'For example' introduces a concrete case illustrating active recall."
      }
    ],
    2: [
      {
        before: "",
        after: " the sample size was small, the researchers observed a clear trend.",
        choices: ["Despite", "However", "Although", "Therefore"],
        answer: 2,
        explanation: "'Although' introduces a full subject-and-verb concession clause."
      },
      {
        before: "Morning seminars encourage lively debate, ",
        after: " evening lectures often feel quieter.",
        choices: ["whereas", "consequently", "moreover", "in order to"],
        answer: 0,
        explanation: "'Whereas' contrasts two subjects directly within one complex sentence."
      },
      {
        before: "The instructor posted weekly checklists ",
        after: " students could pace their essay revisions.",
        choices: ["in order to", "so that", "such as", "for instance"],
        answer: 1,
        explanation: "'So that' expresses purpose before a full subject-and-verb clause."
      },
      {
        before: "",
        after: " tight budgets, the student journal published four print issues.",
        choices: ["Even though", "Because", "Despite", "Nevertheless"],
        answer: 2,
        explanation: "'Despite' is a preposition and takes the noun phrase 'tight budgets'."
      },
      {
        before: "Several tools, ",
        after: " citation managers and outline templates, reduce formatting errors.",
        choices: ["for example", "such as", "therefore", "likewise"],
        answer: 1,
        explanation: "'Such as' embeds examples directly inside a noun phrase without starting a new clause."
      }
    ],
    3: [
      {
        before: "Reading journals builds vocabulary; ",
        after: ", writing short summaries sharpens synthesis.",
        choices: ["likewise", "because", "although", "despite"],
        answer: 0,
        explanation: "'Likewise' connects two parallel habits that produce comparable academic benefits."
      },
      {
        before: "Early drafts rarely feel polished; ",
        after: ", experienced writers revise paragraphs several times.",
        choices: ["in order to", "in fact", "whereas", "so that"],
        answer: 1,
        explanation: "'In fact' emphasizes and clarifies the reality of academic drafting."
      },
      {
        before: "The pilot survey ran in April; ",
        after: ", the revised questionnaire opened to all departments in June.",
        choices: ["subsequently", "overall", "particularly", "for the purpose of"],
        answer: 0,
        explanation: "'Subsequently' indicates an event happening later in a formal sequence."
      },
      {
        before: "Participants slept fewer than five hours; ",
        after: ", accuracy on the reading task fell sharply.",
        choices: ["nevertheless", "thus", "besides", "even though"],
        answer: 1,
        explanation: "'Thus' states the direct result after a semicolon."
      },
      {
        before: "",
        after: ", consistent outlining saves hours during final proofreading.",
        choices: ["Overall", "Because", "Such as", "Whereas"],
        answer: 0,
        explanation: "'Overall' synthesizes the main takeaway in a concluding sentence."
      }
    ]
  };

  const SENTENCE_BUILDER_LEVELS = {
    1: [
      {
        fragments: ["Although", "the deadline was tight,", "every group submitted", "a complete report."],
        target: "Although the deadline was tight, every group submitted a complete report.",
        hint: "Start with the subordinator 'Although', keep the comma after the dependent clause, then finish with the main clause."
      },
      {
        fragments: ["The lab closed early;", "therefore,", "we continued testing", "the next morning."],
        target: "The lab closed early; therefore, we continued testing the next morning.",
        hint: "Put the semicolon clause first, followed by 'therefore,' and the resulting action."
      },
      {
        fragments: ["First,", "review the prompt,", "and then", "outline your main claim."],
        target: "First, review the prompt, and then outline your main claim.",
        hint: "Begin with the sequence marker 'First,' and link the second instruction with 'and then'."
      },
      {
        fragments: ["The study was brief;", "however,", "its findings sparked", "a lively seminar."],
        target: "The study was brief; however, its findings sparked a lively seminar.",
        hint: "Join the two independent clauses with '; however,' in the middle."
      }
    ],
    2: [
      {
        fragments: ["Despite", "limited funding,", "the team launched", "three community workshops."],
        target: "Despite limited funding, the team launched three community workshops.",
        hint: "'Despite' attaches directly to the noun phrase 'limited funding,' before the main clause."
      },
      {
        fragments: ["Students attended orientation", "so that", "they could locate", "academic advisors easily."],
        target: "Students attended orientation so that they could locate academic advisors easily.",
        hint: "Place the action first, then connect purpose with 'so that' and its full clause."
      },
      {
        fragments: ["Campus housing costs rose;", "consequently,", "more undergraduates", "shared apartments nearby."],
        target: "Campus housing costs rose; consequently, more undergraduates shared apartments nearby.",
        hint: "State the cause before the semicolon, then introduce the outcome with 'consequently,'."
      },
      {
        fragments: ["Printed guides help", "first-year students;", "similarly,", "video walkthroughs support", "transfer applicants."],
        target: "Printed guides help first-year students; similarly, video walkthroughs support transfer applicants.",
        hint: "Build the first group comparison, then connect the parallel group with '; similarly,'."
      }
    ],
    3: [
      {
        fragments: ["The initial hypothesis", "failed;", "nevertheless,", "the negative result", "guided a stronger design."],
        target: "The initial hypothesis failed; nevertheless, the negative result guided a stronger design.",
        hint: "Form the first independent clause ending in a semicolon, then contrast with 'nevertheless,'."
      },
      {
        fragments: ["We anonymized responses", "in order to", "protect participant privacy", "throughout the study."],
        target: "We anonymized responses in order to protect participant privacy throughout the study.",
        hint: "Follow 'in order to' with the base verb phrase 'protect participant privacy'."
      },
      {
        fragments: ["Qualitative interviews", "reveal personal context,", "whereas", "large surveys highlight", "broad statistical trends."],
        target: "Qualitative interviews reveal personal context, whereas large surveys highlight broad statistical trends.",
        hint: "Place a comma before 'whereas' to contrast interviews with large surveys."
      },
      {
        fragments: ["The methodology,", "moreover,", "earned praise from", "both external reviewers."],
        target: "The methodology, moreover, earned praise from both external reviewers.",
        hint: "Surround the mid-sentence transition 'moreover' with commas after the subject."
      }
    ]
  };

  const GRAMMAR_DETECTIVE_LEVELS = {
    1: [
      {
        sentence: "Because the readings were long, therefore few students finished early.",
        options: [
          "Because the readings were long, few students finished early.",
          "Because the readings were long; however, few students finished early.",
          "The readings were long, therefore, few students finished early."
        ],
        answer: 0,
        explanation: "Never use both 'because' and 'therefore' for one cause-effect link; one connector handles the relationship."
      },
      {
        sentence: "The textbook was clear, however, the exercises felt too brief.",
        options: [
          "The textbook was clear, however the exercises felt too brief.",
          "The textbook was clear; however, the exercises felt too brief.",
          "The textbook was clear; however the exercises felt too brief."
        ],
        answer: 1,
        explanation: "'However' is a transition adverb, so two full clauses require a semicolon (or period) before it and a comma after it."
      },
      {
        sentence: "Although the lab closed at five, however, the team finished testing.",
        options: [
          "Although the lab closed at five, but the team finished testing.",
          "Although the lab closed at five; therefore, the team finished testing.",
          "Although the lab closed at five, the team finished testing."
        ],
        answer: 2,
        explanation: "'Although' already signals concession; adding 'however' or 'but' creates a redundant double connector."
      },
      {
        sentence: "Furthermore the survey included open-ended feedback questions.",
        options: [
          "Furthermore, the survey included open-ended feedback questions.",
          "Furthermore; the survey included open-ended feedback questions.",
          "Furthermore: the survey included open-ended feedback questions."
        ],
        answer: 0,
        explanation: "Place a comma after an introductory transition adverb such as 'Furthermore,'."
      }
    ],
    2: [
      {
        sentence: "Despite of the survey was optional, 80 students responded.",
        options: [
          "Despite the survey was optional, 80 students responded.",
          "Despite the optional survey, 80 students responded.",
          "Although the optional survey, 80 students responded."
        ],
        answer: 1,
        explanation: "Never write 'despite of', and pair 'despite' with a noun phrase rather than a full clause."
      },
      {
        sentence: "The team moreover published the raw dataset online.",
        options: [
          "The team moreover, published the raw dataset online.",
          "The team, moreover published the raw dataset online.",
          "The team, moreover, published the raw dataset online."
        ],
        answer: 2,
        explanation: "A mid-sentence transition adverb needs commas both before and after it."
      },
      {
        sentence: "She revised the bibliography in order to the citations matched APA style.",
        options: [
          "She revised the bibliography so that the citations matched APA style.",
          "She revised the bibliography despite the citations matched APA style.",
          "She revised the bibliography in order to matched APA style."
        ],
        answer: 0,
        explanation: "Use 'so that' before a full subject-and-verb clause; 'in order to' takes only a base verb."
      },
      {
        sentence: "Many students attended the workshop, therefore, the slides were uploaded early.",
        options: [
          "Many students attended the workshop; however, the slides were uploaded early.",
          "The slides were uploaded early; therefore, many students prepared before the workshop.",
          "Because many students attended the workshop, therefore the slides were uploaded early."
        ],
        answer: 1,
        explanation: "This corrects both the comma splice (using '; therefore,') and the cause-effect timeline."
      }
    ],
    3: [
      {
        sentence: "Online labs reduce travel time, whereas, campus labs allow hands-on equipment access.",
        options: [
          "Online labs reduce travel time, whereas campus labs allow hands-on equipment access.",
          "Online labs reduce travel time; whereas, campus labs allow hands-on equipment access.",
          "Online labs reduce travel time whereas, campus labs allow hands-on equipment access."
        ],
        answer: 0,
        explanation: "'Whereas' is a subordinating conjunction: place a comma before it, not after it."
      },
      {
        sentence: "The committee reviewed three proposals, nevertheless, none met the deadline.",
        options: [
          "The committee reviewed three proposals; nevertheless none met the deadline.",
          "The committee reviewed three proposals; nevertheless, none met the deadline.",
          "Although the committee reviewed three proposals; nevertheless, none met the deadline."
        ],
        answer: 1,
        explanation: "'Nevertheless' joins two independent clauses only with a semicolon or period before it and a comma after it."
      },
      {
        sentence: "First, sleep affects focus. Moreover, tired students read slowly. Therefore, errors rise. Additionally, mood drops.",
        options: [
          "First, sleep affects focus. Furthermore, tired students read slowly. Thus, errors rise. Besides, mood drops.",
          "Sleep affects focus; however, tired students read slowly; therefore, errors rise.",
          "Sleep affects focus. Tired students often read slowly; consequently, errors rise and mood drops."
        ],
        answer: 2,
        explanation: "Good academic cohesion avoids stacking transition adverbs on every consecutive sentence."
      },
      {
        sentence: "Even though the loud noise outside, the seminar speaker stayed focused.",
        options: [
          "Despite the loud noise outside, the seminar speaker stayed focused.",
          "Although the loud noise outside, the seminar speaker stayed focused.",
          "Even though of the loud noise outside, the seminar speaker stayed focused."
        ],
        answer: 0,
        explanation: "'The loud noise outside' is a noun phrase, so use 'Despite' instead of 'Even though' or 'Although'."
      }
    ]
  };

  const CONNECTOR_CHALLENGE_LEVELS = {
    1: {
      seconds: 30,
      questions: [
        {
          before: "Digital flashcards help learners review terms on short commutes. ",
          after: ", spaced practice works better when paired with full-sentence writing exercises.",
          options: ["However", "For instance", "Therefore", "Finally"],
          answer: 0,
          explanation: "'However' shifts from a benefit of flashcards to a key limitation."
        },
        {
          before: "Solar panels lower daytime electricity costs for campus buildings. ",
          after: ", they reduce reliance on fossil fuels during peak hours.",
          options: ["Nevertheless", "Moreover", "Whereas", "Despite"],
          answer: 1,
          explanation: "'Moreover' adds a second environmental advantage."
        },
        {
          before: "Three laptops lost network connectivity during the exam; ",
          after: ", the proctor granted extra submission minutes.",
          options: ["similarly", "although", "therefore", "for example"],
          answer: 2,
          explanation: "'Therefore' links the connectivity failure to the proctor's decision."
        },
        {
          before: "Peer review improves clarity across academic genres. ",
          after: ", partners often spot missing transitions that the author overlooked.",
          options: ["In conclusion", "For example", "Even though", "Consequently"],
          answer: 1,
          explanation: "'For example' offers a specific illustration of peer review."
        },
        {
          before: "",
          after: ", check your thesis statement before revising individual topic sentences.",
          options: ["First", "Likewise", "Because", "Thus"],
          answer: 0,
          explanation: "'First' gives the initial step in a revision sequence."
        }
      ]
    },
    2: {
      seconds: 25,
      questions: [
        {
          before: "Quantitative graphs summarize broad trends rapidly; ",
          after: ", qualitative interviews explain why participants behaved that way.",
          options: ["consequently", "on the other hand", "in order to", "to sum up"],
          answer: 1,
          explanation: "'On the other hand' balances two complementary but contrasting methods."
        },
        {
          before: "Music students practice short scales daily; ",
          after: ", language learners strengthen fluency by writing brief paragraphs consistently.",
          options: ["similarly", "despite", "although", "whereas"],
          answer: 0,
          explanation: "'Similarly' highlights parallel habits across two fields."
        },
        {
          before: "The archive lost several fragile pages in 1998; ",
          after: ", historians reconstructed the timeline from surviving letters.",
          options: ["in addition", "nevertheless", "for instance", "so that"],
          answer: 1,
          explanation: "'Nevertheless' shows success despite an obstacle."
        },
        {
          before: "Researchers standardized room lighting ",
          after: " screen glare would not distort reading speed.",
          options: ["in order to", "so that", "such as", "besides"],
          answer: 1,
          explanation: "'So that' introduces a full purpose clause explaining why lighting was controlled."
        },
        {
          before: "Clear headings guide readers quickly, ",
          after: " in long literature reviews with multiple subtopics.",
          options: ["particularly", "therefore", "although", "finally"],
          answer: 0,
          explanation: "'Particularly' emphasizes the setting where headings matter most."
        }
      ]
    },
    3: {
      seconds: 20,
      questions: [
        {
          before: "Drafting quickly is helpful for exploring ideas; ",
          after: ", unedited drafts rarely persuade critical readers without careful pruning.",
          options: ["indeed", "however", "likewise", "subsequently"],
          answer: 1,
          explanation: "'However' introduces the crucial caveat about unedited drafts."
        },
        {
          before: "The committee gathered faculty surveys in March; ",
          after: ", it published revised curriculum guidelines in August.",
          options: ["subsequently", "despite", "whereas", "for instance"],
          answer: 0,
          explanation: "'Subsequently' establishes chronological progression between March and August."
        },
        {
          before: "Attendance alone does not guarantee deep comprehension; ",
          after: ", active note-taking doubles recall scores on delayed tests.",
          options: ["even though", "in fact", "in order to", "unless"],
          answer: 1,
          explanation: "'In fact' reinforces the contrast with stronger supporting evidence."
        },
        {
          before: "",
          after: " strict anonymity rules, two interviewees volunteered to be quoted by name.",
          options: ["Although", "Whereas", "Despite", "Because"],
          answer: 2,
          explanation: "'Despite' introduces a noun phrase showing an unexpected exception."
        },
        {
          before: "",
          after: ", cohesive essays rely on accurate logical bridges rather than decorative adverbs.",
          options: ["To sum up", "Because", "For instance", "Whereas"],
          answer: 0,
          explanation: "'To sum up' closes the discussion with a synthesis of the argument."
        }
      ]
    }
  };

  // 20-question Final Mastery Quiz spanning all 6 curriculum lessons
  const QUIZ_QUESTIONS = [
    {
      question: "1. What is the primary role of linking words in academic writing?",
      options: [
        "To lengthen paragraphs with formal vocabulary",
        "To show clear logical relationships between ideas",
        "To replace all coordinating conjunctions",
        "To remove the need for topic sentences"
      ],
      answer: 1,
      explanation: "Linking words act as logical signposts showing addition, contrast, cause, sequence, and other relationships."
    },
    {
      question: "2. Which transition word best signals a contrast between two sentences?",
      options: ["Moreover", "Consequently", "However", "Likewise"],
      answer: 2,
      explanation: "'However' introduces a contrast or opposing point."
    },
    {
      question: "3. Choose the correct option to complete: 'The power went out; ____, the seminar moved to a sunlit hall.'",
      options: ["consequently", "although", "despite", "such as"],
      answer: 0,
      explanation: "'Consequently' states a logical effect after a semicolon."
    },
    {
      question: "4. Which group contains only Addition linking words?",
      options: [
        "Furthermore, Moreover, In addition",
        "However, Whereas, Nevertheless",
        "Therefore, Thus, Consequently",
        "Although, Even though, Despite"
      ],
      answer: 0,
      explanation: "'Furthermore', 'Moreover', and 'In addition' all add supporting ideas."
    },
    {
      question: "5. Which sentence is punctuated correctly?",
      options: [
        "The experiment failed, however, we learned from the error.",
        "The experiment failed; however, we learned from the error.",
        "The experiment failed; however we learned from the error.",
        "The experiment failed however, we learned from the error."
      ],
      answer: 1,
      explanation: "Joining two independent clauses with 'however' requires a semicolon (or period) before it and a comma after it."
    },
    {
      question: "6. Identify the correct sentence using 'despite'.",
      options: [
        "Despite of the snow, classes opened on time.",
        "Despite it snowed heavily, classes opened on time.",
        "Despite the heavy snow, classes opened on time.",
        "Despite although it snowed, classes opened on time."
      ],
      answer: 2,
      explanation: "'Despite' is followed by a noun phrase ('the heavy snow'), never 'of' or a full clause."
    },
    {
      question: "7. Which linking expression embeds examples directly inside a noun phrase?",
      options: ["For example,", "For instance,", "Such as", "In fact,"],
      answer: 2,
      explanation: "'Such as' introduces examples directly inside a noun phrase (e.g., 'journals such as Nature')."
    },
    {
      question: "8. Which sentence avoids the double-connector mistake?",
      options: [
        "Although the exam was tough, however, most students passed.",
        "Because the bus broke down, therefore I arrived late.",
        "Although the exam was tough, most students passed.",
        "Even though it rained, but we walked home."
      ],
      answer: 2,
      explanation: "Use one connector ('Although') rather than pairing it with 'however' or 'but'."
    },
    {
      question: "9. Select the best option: 'We backed up the data ____ prevent accidental loss.'",
      options: ["so that", "in order to", "consequently", "whereas"],
      answer: 1,
      explanation: "'In order to' is followed by a base verb ('prevent')."
    },
    {
      question: "10. Select the best option: 'The lab printed clear instructions ____ new students could work safely.'",
      options: ["in order to", "for the purpose of", "so that", "despite"],
      answer: 2,
      explanation: "'So that' introduces a full subject-and-verb clause ('new students could work safely')."
    },
    {
      question: "11. Which transition shows Comparison and Similarity?",
      options: ["Subsequently", "Likewise", "Nevertheless", "Overall"],
      answer: 1,
      explanation: "'Likewise' signals that a second statement shares a similar pattern with the first."
    },
    {
      question: "12. How do 'cohesion' and 'coherence' differ in academic writing?",
      options: [
        "Cohesion uses surface links between sentences; coherence means the overall logic makes sense.",
        "Coherence means comma rules; cohesion means paragraph length.",
        "They are identical terms for transition adverbs.",
        "Cohesion applies only to introductions; coherence applies only to conclusions."
      ],
      answer: 0,
      explanation: "Cohesion covers visible sentence-to-sentence ties, while coherence describes the logical unity of the whole text."
    },
    {
      question: "13. Which option shows correct punctuation for mid-sentence 'therefore'?",
      options: [
        "The budget therefore, needed revision.",
        "The budget, therefore needed revision.",
        "The budget, therefore, needed revision.",
        "The budget; therefore; needed revision."
      ],
      answer: 2,
      explanation: "Surround an interrupting transition adverb with commas on both sides."
    },
    {
      question: "14. Choose the best transition for Emphasis: 'Peer feedback takes effort; ____, it often prevents major thesis flaws.'",
      options: ["indeed", "whereas", "finally", "because"],
      answer: 0,
      explanation: "'Indeed' strengthens and confirms the opening claim."
    },
    {
      question: "15. Which sentence demonstrates proper Sequence and Order in a methods paragraph?",
      options: [
        "The pilot ran in May; subsequently, the full study began in September.",
        "The pilot ran in May; however, the full study began in September.",
        "The pilot ran in May; for instance, the full study began in September.",
        "The pilot ran in May; despite, the full study began in September."
      ],
      answer: 0,
      explanation: "'Subsequently' indicates the later step in a formal timeline."
    },
    {
      question: "16. What grammatical role does 'but' play compared to 'however'?",
      options: [
        "Both are transition adverbs requiring semicolons.",
        "'But' is a coordinating conjunction; 'however' is a transition adverb.",
        "'However' is a coordinating conjunction; 'but' is a preposition.",
        "Both must appear only at the beginning of paragraphs."
      ],
      answer: 1,
      explanation: "'But' can join two independent clauses after a comma, whereas 'however' requires a semicolon or period between two full clauses."
    },
    {
      question: "17. Choose the sentence that uses 'whereas' accurately.",
      options: [
        "Whereas the snowstorm, traffic stayed light.",
        "Cohort A used printed modules, whereas Cohort B used audio summaries.",
        "Cohort A used printed modules. Whereas, Cohort B used audio summaries.",
        "Whereas, Cohort A used printed modules; Cohort B used audio."
      ],
      answer: 1,
      explanation: "'Whereas' is a subordinating conjunction joining two contrasting clauses inside one sentence."
    },
    {
      question: "18. What problem occurs when a writer starts nearly every sentence with transitions like 'Moreover,', 'Additionally,', and 'Therefore,'?",
      options: [
        "Under-punctuation of dependent clauses",
        "Overusing linking words, making prose feel mechanical",
        "Missing subject-verb agreement",
        "Lack of any cohesive markers"
      ],
      answer: 1,
      explanation: "Overusing sentence-initial transitions clutters prose; balance connectors with clear pronouns and repeated key terms."
    },
    {
      question: "19. Which closing phrase fits the Conclusion and Summary category?",
      options: ["In fact", "In order to", "To sum up", "For instance"],
      answer: 2,
      explanation: "'To sum up' signals a concise summary of preceding points."
    },
    {
      question: "20. Choose the best academic revision of: 'The sample was small, therefore the results need caution.'",
      options: [
        "Because the sample was small, therefore the results need caution.",
        "The sample was small; therefore, the results should be interpreted cautiously.",
        "Although the sample was small; therefore, the results need caution.",
        "Despite the sample was small, the results need caution."
      ],
      answer: 1,
      explanation: "Replacing the comma with a semicolon and adding a comma after 'therefore' fixes the comma splice cleanly."
    }
  ];

  // Application state
  let progressState = createDefaultProgress();
  let storageError = false;

  const gameSessions = {
    "word-matcher": { level: 1, score: 0, matchedCount: 0, totalPairs: 0, selectedCard: null },
    "fill-gap": { level: 1, index: 0, score: 0, answered: false },
    "sentence-builder": { level: 1, index: 0, score: 0, hintUsed: false, answered: false, draggedEl: null },
    "grammar-detective": { level: 1, index: 0, score: 0, answered: false },
    "connector-challenge": { level: 1, index: 0, score: 0, answered: false, remainingSeconds: 30, timerId: null }
  };

  const quizSession = {
    index: 0,
    score: 0,
    answered: false,
    elapsedSeconds: 0,
    timerId: null,
    history: []
  };

  function createDefaultProgress() {
    const games = {};
    GAME_KEYS.forEach((key) => {
      games[key] = { bestScore: 0, completedLevels: [] };
    });
    return {
      completedLessons: [],
      activeLesson: "lesson-introduction",
      games,
      quiz: { latestScore: null, totalQuestions: QUIZ_QUESTIONS.length, percentage: null }
    };
  }

  function loadProgress() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return;
      }
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") {
        throw new Error("Invalid saved format");
      }
      const defaults = createDefaultProgress();
      if (Array.isArray(parsed.completedLessons)) {
        defaults.completedLessons = parsed.completedLessons.filter((id) => LESSON_IDS.includes(id));
      }
      if (typeof parsed.activeLesson === "string" && LESSON_IDS.includes(parsed.activeLesson)) {
        defaults.activeLesson = parsed.activeLesson;
      }
      if (parsed.games && typeof parsed.games === "object") {
        GAME_KEYS.forEach((key) => {
          const entry = parsed.games[key];
          if (entry && typeof entry === "object") {
            const levels = Array.isArray(entry.completedLevels)
              ? entry.completedLevels.filter((lv) => [1, 2, 3].includes(Number(lv))).map(Number)
              : [];
            defaults.games[key] = {
              bestScore: Number.isFinite(Number(entry.bestScore)) ? Number(entry.bestScore) : 0,
              completedLevels: Array.from(new Set(levels)).sort((a, b) => a - b)
            };
          }
        });
      }
      if (parsed.quiz && typeof parsed.quiz === "object" && parsed.quiz.latestScore !== null) {
        const s = Number(parsed.quiz.latestScore);
        const total = Number(parsed.quiz.totalQuestions) || QUIZ_QUESTIONS.length;
        if (Number.isFinite(s)) {
          defaults.quiz = {
            latestScore: s,
            totalQuestions: total,
            percentage: Math.round((s / total) * 100)
          };
        }
      }
      progressState = defaults;
    } catch (_err) {
      storageError = true;
      progressState = createDefaultProgress();
    }
  }

  function saveProgress() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progressState));
      storageError = false;
    } catch (_err) {
      storageError = true;
    }
    renderProgressDisplays();
  }

  function shuffleArray(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function formatTime(totalSeconds) {
    const safe = Math.max(0, Math.floor(totalSeconds));
    const mins = String(Math.floor(safe / 60)).padStart(2, "0");
    const secs = String(safe % 60).padStart(2, "0");
    return mins + ":" + secs;
  }

  function setHidden(el, shouldHide) {
    if (el) {
      el.hidden = Boolean(shouldHide);
    }
  }

  function setFeedback(el, message, tone) {
    if (!el) {
      return;
    }
    el.textContent = message;
    el.classList.remove("feedback-success", "feedback-error");
    if (tone === "success") {
      el.classList.add("feedback-success");
    } else if (tone === "error") {
      el.classList.add("feedback-error");
    }
  }

  // Navigation & mobile drawer
  function toggleMobileMenu(forceState) {
    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const navMenu = document.getElementById("nav-menu");
    if (!toggleBtn || !navMenu) {
      return;
    }
    const nextOpen = typeof forceState === "boolean" ? forceState : !navMenu.classList.contains("is-open");
    navMenu.classList.toggle("is-open", nextOpen);
    toggleBtn.setAttribute("aria-expanded", nextOpen ? "true" : "false");
  }

  function switchSection(sectionId, options) {
    const opts = options || {};
    const validIds = ["home", "learn", "games"];
    const targetId = validIds.includes(sectionId) ? sectionId : "home";

    document.querySelectorAll(".page-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === targetId);
    });

    document.querySelectorAll("#nav-menu .nav-link").forEach((link) => {
      const isMatch = link.dataset.nav === targetId;
      link.classList.toggle("active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    toggleMobileMenu(false);

    if (targetId === "games" && !opts.keepActiveGame) {
      exitToGamesHub();
    } else if (targetId !== "games") {
      stopAllTimers();
    }

    if (!opts.skipScroll) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  // Progress rendering across Home, Learn, and Games
  function renderProgressDisplays() {
    const completedLessonsCount = progressState.completedLessons.length;
    const totalLevelsDone = GAME_KEYS.reduce(
      (sum, key) => sum + progressState.games[key].completedLevels.length,
      0
    );
    const completedGamesCount = GAME_KEYS.filter(
      (key) => progressState.games[key].completedLevels.length >= 3
    ).length;
    const hasQuiz = progressState.quiz.latestScore !== null;
    const totalMilestones = 6 + 15 + 1;
    const achievedMilestones = completedLessonsCount + totalLevelsDone + (hasQuiz ? 1 : 0);
    const overallPct = Math.round((achievedMilestones / totalMilestones) * 100);

    const overallEl = document.getElementById("overall-progress");
    const overallBarEl = document.getElementById("overall-progress-bar");
    const lessonsEl = document.getElementById("completed-lessons");
    const gamesEl = document.getElementById("completed-games");
    const quizEl = document.getElementById("latest-quiz-score");
    const homeStatusEl = document.getElementById("home-progress-status");
    const homeErrorEl = document.getElementById("home-progress-error");

    if (overallEl) {
      overallEl.textContent = overallPct + "%";
    }
    if (overallBarEl) {
      overallBarEl.value = overallPct;
      overallBarEl.textContent = overallPct + "%";
    }
    if (lessonsEl) {
      lessonsEl.textContent = completedLessonsCount + " / 6";
    }
    if (gamesEl) {
      gamesEl.textContent = completedGamesCount + " / 5";
    }
    if (quizEl) {
      quizEl.textContent = hasQuiz
        ? progressState.quiz.latestScore + " / " + progressState.quiz.totalQuestions + " (" + progressState.quiz.percentage + "%)"
        : "Not attempted";
    }

    if (homeErrorEl) {
      setHidden(homeErrorEl, !storageError);
    }

    if (homeStatusEl) {
      if (achievedMilestones === 0) {
        homeStatusEl.textContent = "No study activity recorded yet. Start Lesson 1 or open a mini-game to record your progress.";
      } else if (overallPct === 100) {
        homeStatusEl.textContent = "All lessons, mini-game levels, and the final quiz are completed.";
      } else {
        homeStatusEl.textContent = "Progress saved locally (" + achievedMilestones + " of " + totalMilestones + " milestones completed).";
      }
    }

    const learnCountEl = document.getElementById("learn-completed-count");
    if (learnCountEl) {
      learnCountEl.textContent = String(completedLessonsCount);
    }

    const hubGamesCountEl = document.getElementById("games-hub-completed-count");
    const levelsEl = document.getElementById("completed-levels");
    const gamesStatusEl = document.getElementById("games-progress-status");
    const gamesErrorEl = document.getElementById("games-progress-error");

    if (hubGamesCountEl) {
      hubGamesCountEl.textContent = completedGamesCount + " / 5";
    }
    if (levelsEl) {
      levelsEl.textContent = totalLevelsDone + " / 15";
    }
    if (gamesErrorEl) {
      setHidden(gamesErrorEl, !storageError);
    }
    if (gamesStatusEl) {
      const anyScore = GAME_KEYS.some((key) => progressState.games[key].bestScore > 0) || totalLevelsDone > 0 || hasQuiz;
      gamesStatusEl.textContent = anyScore
        ? "Completed " + totalLevelsDone + " of 15 mini-game levels. Select any card below to play or improve your score."
        : "No game scores saved yet. Select any game below to begin Level 1.";
    }

    GAME_KEYS.forEach((key) => {
      const data = progressState.games[key];
      const cardScore = document.getElementById("card-score-" + key);
      const cardProgress = document.getElementById("card-progress-" + key);
      const summaryScore = document.getElementById("summary-" + key + "-score");
      const levelCount = data.completedLevels.length;

      if (cardScore) {
        cardScore.textContent = String(data.bestScore);
      }
      if (cardProgress) {
        cardProgress.textContent = levelCount + " / 3";
      }
      if (summaryScore) {
        summaryScore.textContent =
          data.bestScore > 0 || levelCount > 0
            ? "Best: " + data.bestScore + " (" + levelCount + "/3 levels)"
            : "Not played (0/3 levels)";
      }

      document.querySelectorAll('.level-btn[data-game="' + key + '"]').forEach((btn) => {
        const lv = Number(btn.dataset.level);
        btn.classList.toggle("is-level-completed", data.completedLevels.includes(lv));
      });
    });

    const cardQuizScore = document.getElementById("card-score-final-quiz");
    const summaryQuizScore = document.getElementById("summary-quiz-score");
    const quizLabel = hasQuiz
      ? progressState.quiz.latestScore + " / " + progressState.quiz.totalQuestions + " (" + progressState.quiz.percentage + "%)"
      : "Not attempted";
    if (cardQuizScore) {
      cardQuizScore.textContent = quizLabel;
    }
    if (summaryQuizScore) {
      summaryQuizScore.textContent = hasQuiz ? quizLabel : "Not attempted (0 / 20)";
    }

    renderLessonsState();
  }

  // Learn section switching & completion
  function renderLessonsState() {
    const activeLesson = progressState.activeLesson;

    document.querySelectorAll(".lesson-nav-btn").forEach((btn) => {
      const lessonId = btn.dataset.lesson;
      const isActive = lessonId === activeLesson;
      const isDone = progressState.completedLessons.includes(lessonId);

      btn.classList.toggle("active", isActive);
      btn.classList.toggle("is-completed", isDone);
      if (isActive) {
        btn.setAttribute("aria-current", "step");
      } else {
        btn.removeAttribute("aria-current");
      }

      const statusSpan = btn.querySelector("[data-lesson-status]");
      if (statusSpan) {
        statusSpan.textContent = isDone ? "Completed" : "Not completed";
      }
    });

    document.querySelectorAll(".lesson-panel").forEach((panel) => {
      const lessonId = panel.dataset.lessonPanel;
      const isActive = lessonId === activeLesson;
      const isDone = progressState.completedLessons.includes(lessonId);

      panel.classList.toggle("active", isActive);

      const badge = panel.querySelector("[data-lesson-badge]");
      if (badge) {
        badge.classList.toggle("is-completed", isDone);
        if (isDone) {
          badge.textContent = "Completed";
        } else if (isActive) {
          badge.textContent = "In progress";
        } else {
          badge.textContent = "Not started";
        }
      }

      const completeBtn = panel.querySelector("[data-complete-lesson]");
      if (completeBtn) {
        completeBtn.setAttribute("aria-pressed", isDone ? "true" : "false");
        completeBtn.textContent = isDone ? "Completed (Undo)" : "Mark Lesson Complete";
      }
    });
  }

  function selectLesson(lessonId, shouldScroll) {
    if (!LESSON_IDS.includes(lessonId)) {
      return;
    }
    progressState.activeLesson = lessonId;
    saveProgress();

    if (shouldScroll) {
      const panel = document.getElementById(lessonId);
      if (panel) {
        panel.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  function toggleLessonCompletion(lessonId) {
    if (!LESSON_IDS.includes(lessonId)) {
      return;
    }
    const idx = progressState.completedLessons.indexOf(lessonId);
    if (idx === -1) {
      progressState.completedLessons.push(lessonId);
    } else {
      progressState.completedLessons.splice(idx, 1);
    }
    saveProgress();
  }

  // Shared game helpers
  function stopAllTimers() {
    if (gameSessions["connector-challenge"].timerId !== null) {
      window.clearInterval(gameSessions["connector-challenge"].timerId);
      gameSessions["connector-challenge"].timerId = null;
    }
    if (quizSession.timerId !== null) {
      window.clearInterval(quizSession.timerId);
      quizSession.timerId = null;
    }
  }

  function recordLevelCompletion(gameKey, level, score) {
    const entry = progressState.games[gameKey];
    if (!entry) {
      return;
    }
    if (!entry.completedLevels.includes(level)) {
      entry.completedLevels.push(level);
      entry.completedLevels.sort((a, b) => a - b);
    }
    if (score > entry.bestScore) {
      entry.bestScore = score;
    }
    saveProgress();
  }

  function updateLevelButtons(gameKey, activeLevel) {
    document.querySelectorAll('.level-btn[data-game="' + gameKey + '"]').forEach((btn) => {
      const lv = Number(btn.dataset.level);
      const isMatch = lv === activeLevel;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });
  }

  function exitToGamesHub() {
    stopAllTimers();
    const hub = document.getElementById("games-hub");
    document.querySelectorAll(".game-interface").forEach((panel) => {
      panel.classList.add("is-hidden");
      panel.hidden = true;
    });
    if (hub) {
      hub.hidden = false;
    }
  }

  const GAME_INITIALIZERS = {
    "word-matcher": initWordMatcher,
    "fill-gap": initFillGap,
    "sentence-builder": initSentenceBuilder,
    "grammar-detective": initGrammarDetective,
    "connector-challenge": initConnectorChallenge
  };

  function startGameAtLevel(gameKey, level, resetScore) {
    const initFn = GAME_INITIALIZERS[gameKey];
    if (initFn) {
      initFn(level, resetScore);
    }
  }

  function openGamePanel(panelId) {
    stopAllTimers();
    const hub = document.getElementById("games-hub");
    if (hub) {
      hub.hidden = true;
    }
    document.querySelectorAll(".game-interface").forEach((panel) => {
      const show = panel.id === panelId;
      panel.classList.toggle("is-hidden", !show);
      panel.hidden = !show;
    });

    if (panelId === "quiz-interface") {
      initQuiz();
      return;
    }
    const gameKey = panelId.replace(/^game-/, "");
    startGameAtLevel(gameKey, 1, true);
  }

  // Game 1: Word Matcher (drag-and-drop + keyboard/click matching)
  function initWordMatcher(level, resetScore = true) {
    const state = gameSessions["word-matcher"];
    state.level = level;
    if (resetScore) {
      state.score = 0;
    }
    state.matchedCount = 0;
    state.selectedCard = null;

    const pairs = WORD_MATCHER_LEVELS[level] || WORD_MATCHER_LEVELS[1];
    state.totalPairs = pairs.length;
    updateLevelButtons("word-matcher", level);

    const scoreEl = document.getElementById("word-matcher-score");
    const progEl = document.getElementById("word-matcher-progress");
    const wordsEl = document.getElementById("word-matcher-words");
    const funcsEl = document.getElementById("word-matcher-functions");
    const feedbackEl = document.getElementById("word-matcher-feedback");
    const nextBtn = document.getElementById("word-matcher-next-level");

    if (scoreEl) {
      scoreEl.textContent = String(state.score);
    }
    if (progEl) {
      progEl.textContent = "0 / " + pairs.length;
    }
    setHidden(nextBtn, true);
    setFeedback(feedbackEl, "Level " + level + ": select or drag a linking word card onto its matching function.", "");

    if (!wordsEl || !funcsEl) {
      return;
    }
    wordsEl.innerHTML = "";
    funcsEl.innerHTML = "";

    const shuffledWords = shuffleArray(pairs);
    const shuffledFuncs = shuffleArray(pairs);

    shuffledWords.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "match-card word-card";
      btn.draggable = true;
      btn.dataset.wordId = item.id;
      btn.dataset.matchKey = item.key;
      btn.dataset.role = "word";
      btn.setAttribute("aria-pressed", "false");
      btn.textContent = item.word;

      btn.addEventListener("click", () => handleWordMatcherSelect(btn));
      btn.addEventListener("dragstart", (ev) => {
        if (btn.disabled) {
          ev.preventDefault();
          return;
        }
        state.selectedCard = btn;
        updateWordMatcherSelectionUI();
        if (ev.dataTransfer) {
          ev.dataTransfer.setData("text/plain", item.id);
          ev.dataTransfer.effectAllowed = "move";
        }
      });
      btn.addEventListener("dragend", () => {
        if (state.selectedCard === btn && !btn.disabled) {
          state.selectedCard = null;
          updateWordMatcherSelectionUI();
        }
      });
      wordsEl.appendChild(btn);
    });

    shuffledFuncs.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "match-card function-card";
      btn.dataset.dropZone = "true";
      btn.dataset.functionId = item.id;
      btn.dataset.matchKey = item.key;
      btn.dataset.role = "function";
      btn.setAttribute("aria-pressed", "false");
      btn.textContent = item.label;

      btn.addEventListener("click", () => handleWordMatcherSelect(btn));
      btn.addEventListener("dragover", (ev) => {
        if (!btn.disabled) {
          ev.preventDefault();
          btn.classList.add("is-drag-over");
        }
      });
      btn.addEventListener("dragleave", () => {
        btn.classList.remove("is-drag-over");
      });
      btn.addEventListener("drop", (ev) => {
        ev.preventDefault();
        btn.classList.remove("is-drag-over");
        if (btn.disabled) {
          return;
        }
        if (state.selectedCard && state.selectedCard.dataset.role === "word") {
          attemptWordMatch(state.selectedCard, btn);
        }
      });
      funcsEl.appendChild(btn);
    });
  }

  function updateWordMatcherSelectionUI() {
    const selected = gameSessions["word-matcher"].selectedCard;
    document.querySelectorAll("#word-matcher-board .match-card").forEach((card) => {
      const active = card === selected;
      card.classList.toggle("is-selected", active);
      if (!card.disabled) {
        card.setAttribute("aria-pressed", active ? "true" : "false");
      }
    });
  }

  function handleWordMatcherSelect(card) {
    if (card.disabled) {
      return;
    }
    const state = gameSessions["word-matcher"];
    if (!state.selectedCard) {
      state.selectedCard = card;
      updateWordMatcherSelectionUI();
      return;
    }
    if (state.selectedCard === card) {
      state.selectedCard = null;
      updateWordMatcherSelectionUI();
      return;
    }
    if (state.selectedCard.dataset.role === card.dataset.role) {
      state.selectedCard = card;
      updateWordMatcherSelectionUI();
      return;
    }

    const wordCard = state.selectedCard.dataset.role === "word" ? state.selectedCard : card;
    const funcCard = state.selectedCard.dataset.role === "function" ? state.selectedCard : card;
    attemptWordMatch(wordCard, funcCard);
  }

  function attemptWordMatch(wordCard, funcCard) {
    const state = gameSessions["word-matcher"];
    const feedbackEl = document.getElementById("word-matcher-feedback");
    const scoreEl = document.getElementById("word-matcher-score");
    const progEl = document.getElementById("word-matcher-progress");
    const nextBtn = document.getElementById("word-matcher-next-level");

    if (wordCard.dataset.matchKey === funcCard.dataset.matchKey) {
      wordCard.disabled = true;
      funcCard.disabled = true;
      wordCard.draggable = false;
      wordCard.classList.remove("is-selected");
      funcCard.classList.remove("is-selected");
      wordCard.classList.add("is-matched");
      funcCard.classList.add("is-matched");
      wordCard.textContent = wordCard.textContent + " (Matched)";

      state.matchedCount += 1;
      state.score += 10;
      state.selectedCard = null;

      if (scoreEl) {
        scoreEl.textContent = String(state.score);
      }
      if (progEl) {
        progEl.textContent = state.matchedCount + " / " + state.totalPairs;
      }

      if (state.matchedCount >= state.totalPairs) {
        recordLevelCompletion("word-matcher", state.level, state.score);
        if (state.level < 3) {
          setFeedback(feedbackEl, "Level " + state.level + " complete. Select Next Level to continue.", "success");
          setHidden(nextBtn, false);
        } else {
          setFeedback(feedbackEl, "All 3 Word Matcher levels completed. Final score: " + state.score + ".", "success");
          setHidden(nextBtn, true);
        }
      } else {
        setFeedback(feedbackEl, "Correct match: " + funcCard.textContent + ".", "success");
      }
    } else {
      state.score = Math.max(0, state.score - 2);
      if (scoreEl) {
        scoreEl.textContent = String(state.score);
      }
      state.selectedCard = null;
      updateWordMatcherSelectionUI();
      setFeedback(
        feedbackEl,
        "Mismatch: '" + wordCard.textContent + "' does not express " + funcCard.textContent + ". Try again.",
        "error"
      );
    }
  }

  // Game 2: Fill the Gap
  function initFillGap(level, resetScore = true) {
    const state = gameSessions["fill-gap"];
    state.level = level;
    state.index = 0;
    if (resetScore) {
      state.score = 0;
    }
    state.answered = false;
    updateLevelButtons("fill-gap", level);
    renderFillGapQuestion();
  }

  function renderFillGapQuestion() {
    const state = gameSessions["fill-gap"];
    const questions = FILL_GAP_LEVELS[state.level] || FILL_GAP_LEVELS[1];
    const q = questions[state.index];
    state.answered = false;

    const scoreEl = document.getElementById("fill-gap-score");
    const progEl = document.getElementById("fill-gap-progress");
    const sentenceEl = document.getElementById("fill-gap-sentence");
    const choicesEl = document.getElementById("fill-gap-choices");
    const feedbackEl = document.getElementById("fill-gap-feedback");
    const nextQBtn = document.getElementById("fill-gap-next-question");
    const nextLvBtn = document.getElementById("fill-gap-next-level");

    if (scoreEl) {
      scoreEl.textContent = String(state.score);
    }
    if (progEl) {
      progEl.textContent = state.index + 1 + " / " + questions.length;
    }
    setHidden(nextQBtn, true);
    setHidden(nextLvBtn, true);
    setFeedback(feedbackEl, "Choose the linking word that completes the sentence.", "");

    if (sentenceEl) {
      sentenceEl.textContent = "";
      sentenceEl.appendChild(document.createTextNode(q.before));
      const blank = document.createElement("span");
      blank.id = "fill-gap-blank";
      blank.className = "gap-slot";
      blank.setAttribute("aria-label", "blank");
      blank.textContent = "[ ____ ]";
      sentenceEl.appendChild(blank);
      sentenceEl.appendChild(document.createTextNode(q.after));
    }

    if (choicesEl) {
      choicesEl.innerHTML = "";
      q.choices.forEach((choiceText, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        btn.dataset.game = "fill-gap";
        btn.dataset.choiceIndex = String(idx);
        btn.textContent = choiceText;
        btn.addEventListener("click", () => handleFillGapAnswer(idx));
        choicesEl.appendChild(btn);
      });
    }
  }

  function handleFillGapAnswer(selectedIndex) {
    const state = gameSessions["fill-gap"];
    if (state.answered) {
      return;
    }
    state.answered = true;

    const questions = FILL_GAP_LEVELS[state.level] || FILL_GAP_LEVELS[1];
    const q = questions[state.index];
    const isCorrect = selectedIndex === q.answer;

    if (isCorrect) {
      state.score += 10;
    }

    const scoreEl = document.getElementById("fill-gap-score");
    const blankEl = document.getElementById("fill-gap-blank");
    const feedbackEl = document.getElementById("fill-gap-feedback");
    const nextQBtn = document.getElementById("fill-gap-next-question");
    const nextLvBtn = document.getElementById("fill-gap-next-level");

    if (scoreEl) {
      scoreEl.textContent = String(state.score);
    }
    if (blankEl) {
      blankEl.textContent = q.choices[q.answer];
      blankEl.classList.add("is-filled");
    }

    document.querySelectorAll("#fill-gap-choices .choice-btn").forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.answer) {
        btn.classList.add("is-correct");
        btn.textContent = btn.textContent + " (Correct)";
      } else if (idx === selectedIndex && !isCorrect) {
        btn.classList.add("is-incorrect");
        btn.textContent = btn.textContent + " (Selected)";
      }
    });

    const prefix = isCorrect ? "Correct. " : "Incorrect. ";
    setFeedback(feedbackEl, prefix + q.explanation, isCorrect ? "success" : "error");

    if (state.index < questions.length - 1) {
      setHidden(nextQBtn, false);
    } else {
      recordLevelCompletion("fill-gap", state.level, state.score);
      if (state.level < 3) {
        setHidden(nextLvBtn, false);
      } else {
        setFeedback(
          feedbackEl,
          prefix + q.explanation + " All 3 Fill the Gap levels completed! Score: " + state.score + ".",
          isCorrect ? "success" : "error"
        );
      }
    }
  }

  // Game 3: Sentence Builder (click-to-arrange + drag-and-drop)
  function initSentenceBuilder(level, resetScore = true) {
    const state = gameSessions["sentence-builder"];
    state.level = level;
    state.index = 0;
    if (resetScore) {
      state.score = 0;
    }
    updateLevelButtons("sentence-builder", level);
    setupSentenceBuilderDropZones();
    renderSentenceBuilderRound();
  }

  function setupSentenceBuilderDropZones() {
    const answerZone = document.getElementById("sentence-builder-answer-zone");
    const poolZone = document.getElementById("sentence-builder-fragments");
    if (!answerZone || !poolZone || answerZone.dataset.bound === "true") {
      return;
    }

    [answerZone, poolZone].forEach((zone) => {
      zone.addEventListener("dragover", (ev) => {
        if (!gameSessions["sentence-builder"].answered) {
          ev.preventDefault();
          zone.classList.add("is-drag-over");
        }
      });
      zone.addEventListener("dragleave", () => {
        zone.classList.remove("is-drag-over");
      });
      zone.addEventListener("drop", (ev) => {
        ev.preventDefault();
        zone.classList.remove("is-drag-over");
        const state = gameSessions["sentence-builder"];
        if (state.answered || !state.draggedEl) {
          return;
        }
        zone.appendChild(state.draggedEl);
        state.draggedEl = null;
        syncSentenceBuilderEmptyState();
      });
    });

    answerZone.dataset.bound = "true";
  }

  function syncSentenceBuilderEmptyState() {
    const answerZone = document.getElementById("sentence-builder-answer-zone");
    const emptyMsg = document.getElementById("sentence-builder-empty-state");
    if (!answerZone || !emptyMsg) {
      return;
    }
    const chipsInAnswer = answerZone.querySelectorAll(".fragment-chip").length;
    setHidden(emptyMsg, chipsInAnswer > 0);
  }

  function renderSentenceBuilderRound() {
    const state = gameSessions["sentence-builder"];
    const rounds = SENTENCE_BUILDER_LEVELS[state.level] || SENTENCE_BUILDER_LEVELS[1];
    const item = rounds[state.index];
    state.hintUsed = false;
    state.answered = false;
    state.draggedEl = null;

    const scoreEl = document.getElementById("sentence-builder-score");
    const progEl = document.getElementById("sentence-builder-progress");
    const answerZone = document.getElementById("sentence-builder-answer-zone");
    const emptyMsg = document.getElementById("sentence-builder-empty-state");
    const poolZone = document.getElementById("sentence-builder-fragments");
    const hintTextEl = document.getElementById("sentence-builder-hint-text");
    const checkBtn = document.getElementById("sentence-builder-check");
    const hintBtn = document.getElementById("sentence-builder-hint");
    const feedbackEl = document.getElementById("sentence-builder-feedback");
    const nextQBtn = document.getElementById("sentence-builder-next-question");
    const nextLvBtn = document.getElementById("sentence-builder-next-level");

    if (scoreEl) {
      scoreEl.textContent = String(state.score);
    }
    if (progEl) {
      progEl.textContent = state.index + 1 + " / " + rounds.length;
    }
    setHidden(hintTextEl, true);
    if (hintTextEl) {
      hintTextEl.textContent = "";
    }
    setHidden(nextQBtn, true);
    setHidden(nextLvBtn, true);
    if (checkBtn) {
      checkBtn.disabled = false;
    }
    if (hintBtn) {
      hintBtn.disabled = false;
    }
    setFeedback(feedbackEl, "Arrange all fragments in order and select Check Answer.", "");

    if (!answerZone || !poolZone) {
      return;
    }

    answerZone.querySelectorAll(".fragment-chip").forEach((chip) => chip.remove());
    if (emptyMsg) {
      setHidden(emptyMsg, false);
    }
    poolZone.innerHTML = "";

    let shuffled = shuffleArray(item.fragments);
    if (shuffled.join(" ") === item.target && shuffled.length > 1) {
      shuffled = shuffled.slice(1).concat(shuffled[0]);
    }

    shuffled.forEach((fragText, idx) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "fragment-chip";
      chip.draggable = true;
      chip.dataset.fragmentId = "frag-" + idx;
      chip.textContent = fragText;

      chip.addEventListener("click", () => {
        if (state.answered) {
          return;
        }
        if (chip.parentElement === poolZone) {
          answerZone.appendChild(chip);
        } else {
          poolZone.appendChild(chip);
        }
        syncSentenceBuilderEmptyState();
      });

      chip.addEventListener("dragstart", () => {
        if (!state.answered) {
          state.draggedEl = chip;
        }
      });
      chip.addEventListener("dragend", () => {
        state.draggedEl = null;
      });

      poolZone.appendChild(chip);
    });
  }

  function handleSentenceBuilderHint() {
    const state = gameSessions["sentence-builder"];
    const rounds = SENTENCE_BUILDER_LEVELS[state.level] || SENTENCE_BUILDER_LEVELS[1];
    const item = rounds[state.index];
    const hintTextEl = document.getElementById("sentence-builder-hint-text");
    state.hintUsed = true;
    if (hintTextEl) {
      hintTextEl.textContent = "Hint: " + item.hint;
      setHidden(hintTextEl, false);
    }
  }

  function handleSentenceBuilderCheck() {
    const state = gameSessions["sentence-builder"];
    if (state.answered) {
      return;
    }
    const rounds = SENTENCE_BUILDER_LEVELS[state.level] || SENTENCE_BUILDER_LEVELS[1];
    const item = rounds[state.index];
    const answerZone = document.getElementById("sentence-builder-answer-zone");
    const feedbackEl = document.getElementById("sentence-builder-feedback");
    const scoreEl = document.getElementById("sentence-builder-score");
    const checkBtn = document.getElementById("sentence-builder-check");
    const hintBtn = document.getElementById("sentence-builder-hint");
    const nextQBtn = document.getElementById("sentence-builder-next-question");
    const nextLvBtn = document.getElementById("sentence-builder-next-level");

    if (!answerZone) {
      return;
    }
    const arrangedChips = Array.from(answerZone.querySelectorAll(".fragment-chip"));
    if (arrangedChips.length < item.fragments.length) {
      setFeedback(feedbackEl, "Place every fragment into Your Sentence before checking.", "error");
      return;
    }

    const builtSentence = arrangedChips.map((chip) => chip.textContent.trim()).join(" ");
    const isCorrect = builtSentence === item.target;

    if (!isCorrect) {
      setFeedback(feedbackEl, "Not quite right yet. Click any fragment in Your Sentence to adjust the order.", "error");
      return;
    }

    state.answered = true;
    const points = state.hintUsed ? 15 : 20;
    state.score += points;
    if (scoreEl) {
      scoreEl.textContent = String(state.score);
    }
    if (checkBtn) {
      checkBtn.disabled = true;
    }
    if (hintBtn) {
      hintBtn.disabled = true;
    }
    arrangedChips.forEach((chip) => {
      chip.disabled = true;
    });

    if (state.index < rounds.length - 1) {
      setFeedback(feedbackEl, "Correct sentence (+" + points + " points).", "success");
      setHidden(nextQBtn, false);
    } else {
      recordLevelCompletion("sentence-builder", state.level, state.score);
      if (state.level < 3) {
        setFeedback(feedbackEl, "Correct! Level " + state.level + " complete (+" + points + " points).", "success");
        setHidden(nextLvBtn, false);
      } else {
        setFeedback(feedbackEl, "All 3 Sentence Builder levels completed! Final score: " + state.score + ".", "success");
      }
    }
  }

  // Game 4: Grammar Detective
  function initGrammarDetective(level, resetScore = true) {
    const state = gameSessions["grammar-detective"];
    state.level = level;
    state.index = 0;
    if (resetScore) {
      state.score = 0;
    }
    updateLevelButtons("grammar-detective", level);
    renderGrammarDetectiveCase();
  }

  function renderGrammarDetectiveCase() {
    const state = gameSessions["grammar-detective"];
    const cases = GRAMMAR_DETECTIVE_LEVELS[state.level] || GRAMMAR_DETECTIVE_LEVELS[1];
    const item = cases[state.index];
    state.answered = false;

    const scoreEl = document.getElementById("grammar-detective-score");
    const progEl = document.getElementById("grammar-detective-progress");
    const sentenceEl = document.getElementById("grammar-detective-sentence");
    const optionsEl = document.getElementById("grammar-detective-options");
    const feedbackEl = document.getElementById("grammar-detective-feedback");
    const explBox = document.getElementById("grammar-detective-explanation");
    const explText = document.getElementById("grammar-detective-explanation-text");
    const nextQBtn = document.getElementById("grammar-detective-next-question");
    const nextLvBtn = document.getElementById("grammar-detective-next-level");

    if (scoreEl) {
      scoreEl.textContent = String(state.score);
    }
    if (progEl) {
      progEl.textContent = state.index + 1 + " / " + cases.length;
    }
    if (sentenceEl) {
      sentenceEl.textContent = item.sentence;
    }
    setHidden(explBox, true);
    if (explText) {
      explText.textContent = "";
    }
    setHidden(nextQBtn, true);
    setHidden(nextLvBtn, true);
    setFeedback(feedbackEl, "Select the grammatically correct revision.", "");

    if (optionsEl) {
      optionsEl.innerHTML = "";
      item.options.forEach((optText, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        btn.dataset.game = "grammar-detective";
        btn.dataset.optionIndex = String(idx);
        btn.textContent = optText;
        btn.addEventListener("click", () => handleGrammarDetectiveAnswer(idx));
        optionsEl.appendChild(btn);
      });
    }
  }

  function handleGrammarDetectiveAnswer(selectedIdx) {
    const state = gameSessions["grammar-detective"];
    if (state.answered) {
      return;
    }
    state.answered = true;

    const cases = GRAMMAR_DETECTIVE_LEVELS[state.level] || GRAMMAR_DETECTIVE_LEVELS[1];
    const item = cases[state.index];
    const isCorrect = selectedIdx === item.answer;
    if (isCorrect) {
      state.score += 15;
    }

    const scoreEl = document.getElementById("grammar-detective-score");
    const feedbackEl = document.getElementById("grammar-detective-feedback");
    const explBox = document.getElementById("grammar-detective-explanation");
    const explText = document.getElementById("grammar-detective-explanation-text");
    const nextQBtn = document.getElementById("grammar-detective-next-question");
    const nextLvBtn = document.getElementById("grammar-detective-next-level");

    if (scoreEl) {
      scoreEl.textContent = String(state.score);
    }
    document.querySelectorAll("#grammar-detective-options .choice-btn").forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === item.answer) {
        btn.classList.add("is-correct");
        btn.textContent = btn.textContent + " (Correct)";
      } else if (idx === selectedIdx && !isCorrect) {
        btn.classList.add("is-incorrect");
        btn.textContent = btn.textContent + " (Selected)";
      }
    });

    if (explText) {
      explText.textContent = item.explanation;
    }
    setHidden(explBox, false);

    if (state.index < cases.length - 1) {
      setFeedback(
        feedbackEl,
        isCorrect ? "Case solved (+15 points)." : "Incorrect revision. Read the grammar note below.",
        isCorrect ? "success" : "error"
      );
      setHidden(nextQBtn, false);
    } else {
      recordLevelCompletion("grammar-detective", state.level, state.score);
      if (state.level < 3) {
        setFeedback(
          feedbackEl,
          (isCorrect ? "Case solved! " : "Reviewed. ") + "Level " + state.level + " complete.",
          isCorrect ? "success" : "error"
        );
        setHidden(nextLvBtn, false);
      } else {
        setFeedback(
          feedbackEl,
          "All 3 Grammar Detective levels completed! Final score: " + state.score + ".",
          "success"
        );
      }
    }
  }

  // Game 5: Connector Challenge (timed rounds)
  function initConnectorChallenge(level, resetScore = true) {
    const state = gameSessions["connector-challenge"];
    state.level = level;
    state.index = 0;
    if (resetScore) {
      state.score = 0;
    }
    updateLevelButtons("connector-challenge", level);
    renderConnectorChallengeRound();
  }

  function renderConnectorChallengeRound() {
    const state = gameSessions["connector-challenge"];
    if (state.timerId !== null) {
      window.clearInterval(state.timerId);
      state.timerId = null;
    }

    const levelPack = CONNECTOR_CHALLENGE_LEVELS[state.level] || CONNECTOR_CHALLENGE_LEVELS[1];
    const q = levelPack.questions[state.index];
    state.answered = false;
    state.remainingSeconds = levelPack.seconds;

    const timerEl = document.getElementById("connector-challenge-timer");
    const scoreEl = document.getElementById("connector-challenge-score");
    const progEl = document.getElementById("connector-challenge-progress");
    const textEl = document.getElementById("connector-challenge-text");
    const optionsEl = document.getElementById("connector-challenge-options");
    const feedbackEl = document.getElementById("connector-challenge-feedback");
    const nextQBtn = document.getElementById("connector-challenge-next-question");
    const nextLvBtn = document.getElementById("connector-challenge-next-level");

    if (scoreEl) {
      scoreEl.textContent = String(state.score);
    }
    if (progEl) {
      progEl.textContent = state.index + 1 + " / " + levelPack.questions.length;
    }
    if (timerEl) {
      timerEl.textContent = formatTime(state.remainingSeconds);
      timerEl.classList.remove("timer-warning");
    }
    setHidden(nextQBtn, true);
    setHidden(nextLvBtn, true);
    setFeedback(feedbackEl, "Pick the strongest transition before the timer reaches zero.", "");

    if (textEl) {
      textEl.textContent = "";
      textEl.appendChild(document.createTextNode(q.before));
      const blank = document.createElement("span");
      blank.id = "connector-challenge-blank";
      blank.className = "gap-slot";
      blank.setAttribute("aria-label", "blank");
      blank.textContent = "[ ____ ]";
      textEl.appendChild(blank);
      textEl.appendChild(document.createTextNode(q.after));
    }

    if (optionsEl) {
      optionsEl.innerHTML = "";
      q.options.forEach((optText, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        btn.dataset.game = "connector-challenge";
        btn.dataset.optionIndex = String(idx);
        btn.textContent = optText;
        btn.addEventListener("click", () => handleConnectorChallengeAnswer(idx, false));
        optionsEl.appendChild(btn);
      });
    }

    state.timerId = window.setInterval(() => {
      state.remainingSeconds -= 1;
      if (timerEl) {
        timerEl.textContent = formatTime(state.remainingSeconds);
        timerEl.classList.toggle("timer-warning", state.remainingSeconds <= 5);
      }
      if (state.remainingSeconds <= 0) {
        window.clearInterval(state.timerId);
        state.timerId = null;
        handleConnectorChallengeAnswer(-1, true);
      }
    }, 1000);
  }

  function handleConnectorChallengeAnswer(selectedIdx, timedOut) {
    const state = gameSessions["connector-challenge"];
    if (state.answered) {
      return;
    }
    state.answered = true;
    if (state.timerId !== null) {
      window.clearInterval(state.timerId);
      state.timerId = null;
    }

    const levelPack = CONNECTOR_CHALLENGE_LEVELS[state.level] || CONNECTOR_CHALLENGE_LEVELS[1];
    const q = levelPack.questions[state.index];
    const isCorrect = !timedOut && selectedIdx === q.answer;
    const bonus = isCorrect ? Math.max(0, Math.ceil(state.remainingSeconds / 5)) : 0;

    if (isCorrect) {
      state.score += 10 + bonus;
    }

    const scoreEl = document.getElementById("connector-challenge-score");
    const blankEl = document.getElementById("connector-challenge-blank");
    const feedbackEl = document.getElementById("connector-challenge-feedback");
    const nextQBtn = document.getElementById("connector-challenge-next-question");
    const nextLvBtn = document.getElementById("connector-challenge-next-level");

    if (scoreEl) {
      scoreEl.textContent = String(state.score);
    }
    if (blankEl) {
      blankEl.textContent = q.options[q.answer];
      blankEl.classList.add("is-filled");
    }

    document.querySelectorAll("#connector-challenge-options .choice-btn").forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.answer) {
        btn.classList.add("is-correct");
        btn.textContent = btn.textContent + " (Correct)";
      } else if (idx === selectedIdx && !isCorrect) {
        btn.classList.add("is-incorrect");
        btn.textContent = btn.textContent + " (Selected)";
      }
    });

    const lead = timedOut
      ? "Time expired. "
      : isCorrect
      ? "Correct (+" + (10 + bonus) + " points). "
      : "Incorrect. ";

    if (state.index < levelPack.questions.length - 1) {
      setFeedback(feedbackEl, lead + q.explanation, isCorrect ? "success" : "error");
      setHidden(nextQBtn, false);
    } else {
      recordLevelCompletion("connector-challenge", state.level, state.score);
      if (state.level < 3) {
        setFeedback(
          feedbackEl,
          lead + q.explanation + " Level " + state.level + " complete.",
          isCorrect ? "success" : "error"
        );
        setHidden(nextLvBtn, false);
      } else {
        setFeedback(
          feedbackEl,
          lead + q.explanation + " All 3 Connector Challenge levels completed! Final score: " + state.score + ".",
          isCorrect ? "success" : "error"
        );
      }
    }
  }

  // Final Mastery Quiz (20 questions)
  function initQuiz() {
    if (quizSession.timerId !== null) {
      window.clearInterval(quizSession.timerId);
      quizSession.timerId = null;
    }
    quizSession.index = 0;
    quizSession.score = 0;
    quizSession.answered = false;
    quizSession.elapsedSeconds = 0;
    quizSession.history = [];

    const activeContainer = document.getElementById("quiz-active-container");
    const resultContainer = document.getElementById("quiz-result-container");
    const totalEl = document.getElementById("quiz-total-questions");
    const timerEl = document.getElementById("quiz-timer");

    setHidden(activeContainer, false);
    setHidden(resultContainer, true);
    if (totalEl) {
      totalEl.textContent = String(QUIZ_QUESTIONS.length);
    }
    if (timerEl) {
      timerEl.textContent = "00:00";
    }

    quizSession.timerId = window.setInterval(() => {
      quizSession.elapsedSeconds += 1;
      if (timerEl) {
        timerEl.textContent = formatTime(quizSession.elapsedSeconds);
      }
    }, 1000);

    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const q = QUIZ_QUESTIONS[quizSession.index];
    quizSession.answered = false;

    const numEl = document.getElementById("quiz-question-number");
    const scoreEl = document.getElementById("quiz-score");
    const textEl = document.getElementById("quiz-question-text");
    const submitBtn = document.getElementById("quiz-submit-answer");
    const nextBtn = document.getElementById("quiz-next-question");
    const feedbackEl = document.getElementById("quiz-feedback");

    if (numEl) {
      numEl.textContent = String(quizSession.index + 1);
    }
    if (scoreEl) {
      scoreEl.textContent = String(quizSession.score);
    }
    if (textEl) {
      textEl.textContent = q.question;
    }
    setHidden(submitBtn, false);
    if (submitBtn) {
      submitBtn.disabled = false;
    }
    setHidden(nextBtn, true);
    if (nextBtn) {
      nextBtn.textContent = quizSession.index === QUIZ_QUESTIONS.length - 1 ? "View Results" : "Next Question";
    }
    setFeedback(feedbackEl, "Select an answer and choose Submit Answer.", "");

    q.options.forEach((optText, idx) => {
      const radio = document.getElementById("quiz-option-" + idx);
      const label = document.querySelector('[data-option-label="' + idx + '"]');
      if (radio) {
        radio.checked = false;
        radio.disabled = false;
      }
      if (label) {
        label.textContent = optText;
      }
    });
  }

  function handleQuizSubmit(ev) {
    ev.preventDefault();
    if (quizSession.answered) {
      return;
    }

    const selected = document.querySelector('input[name="quiz-answer"]:checked');
    const feedbackEl = document.getElementById("quiz-feedback");
    if (!selected) {
      setFeedback(feedbackEl, "Please select an option before submitting.", "error");
      return;
    }

    quizSession.answered = true;
    const selectedIdx = Number(selected.value);
    const q = QUIZ_QUESTIONS[quizSession.index];
    const isCorrect = selectedIdx === q.answer;
    if (isCorrect) {
      quizSession.score += 1;
    }

    quizSession.history.push({
      question: q.question,
      selectedText: q.options[selectedIdx],
      correctText: q.options[q.answer],
      isCorrect,
      explanation: q.explanation
    });

    const scoreEl = document.getElementById("quiz-score");
    const submitBtn = document.getElementById("quiz-submit-answer");
    const nextBtn = document.getElementById("quiz-next-question");

    if (scoreEl) {
      scoreEl.textContent = String(quizSession.score);
    }
    document.querySelectorAll('input[name="quiz-answer"]').forEach((radio) => {
      radio.disabled = true;
    });
    setHidden(submitBtn, true);
    setHidden(nextBtn, false);

    const statusLead = isCorrect
      ? "Correct. "
      : "Incorrect (Correct answer: " + q.options[q.answer] + "). ";
    setFeedback(feedbackEl, statusLead + q.explanation, isCorrect ? "success" : "error");
  }

  function advanceQuiz() {
    if (quizSession.index < QUIZ_QUESTIONS.length - 1) {
      quizSession.index += 1;
      renderQuizQuestion();
    } else {
      finishQuiz();
    }
  }

  function finishQuiz() {
    if (quizSession.timerId !== null) {
      window.clearInterval(quizSession.timerId);
      quizSession.timerId = null;
    }

    const total = QUIZ_QUESTIONS.length;
    const pct = Math.round((quizSession.score / total) * 100);
    progressState.quiz = {
      latestScore: quizSession.score,
      totalQuestions: total,
      percentage: pct
    };
    saveProgress();

    const activeContainer = document.getElementById("quiz-active-container");
    const resultContainer = document.getElementById("quiz-result-container");
    const finalScoreEl = document.getElementById("quiz-final-score");
    const finalPctEl = document.getElementById("quiz-final-percentage");
    const resultMsgEl = document.getElementById("quiz-result-message");
    const reviewEmptyEl = document.getElementById("quiz-review-empty");
    const reviewListEl = document.getElementById("quiz-review-list");

    setHidden(activeContainer, true);
    setHidden(resultContainer, false);

    if (finalScoreEl) {
      finalScoreEl.textContent = quizSession.score + " / " + total;
    }
    if (finalPctEl) {
      finalPctEl.textContent = pct + "%";
    }
    if (resultMsgEl) {
      if (pct >= 85) {
        resultMsgEl.textContent =
          "Strong mastery (" + formatTime(quizSession.elapsedSeconds) + "). Your use of transitions and punctuation is consistent.";
      } else if (pct >= 65) {
        resultMsgEl.textContent =
          "Solid foundation (" + formatTime(quizSession.elapsedSeconds) + "). Review any missed items below and revisit Lesson 4 or Lesson 6.";
      } else {
        resultMsgEl.textContent =
          "Completed in " + formatTime(quizSession.elapsedSeconds) + ". Review the breakdown below and practice Lesson 2 and Lesson 6 before retrying.";
      }
    }

    setHidden(reviewEmptyEl, true);
    if (reviewListEl) {
      reviewListEl.innerHTML = "";
      quizSession.history.forEach((entry) => {
        const li = document.createElement("li");
        li.className = "quiz-review-item " + (entry.isCorrect ? "is-correct" : "is-incorrect");

        const qTitle = document.createElement("p");
        const strongQ = document.createElement("strong");
        strongQ.textContent = entry.question + " [" + (entry.isCorrect ? "Correct" : "Incorrect") + "]";
        qTitle.appendChild(strongQ);

        const ansLine = document.createElement("p");
        ansLine.textContent = "Your answer: " + entry.selectedText + " | Correct answer: " + entry.correctText;

        const explLine = document.createElement("p");
        explLine.textContent = entry.explanation;

        li.appendChild(qTitle);
        li.appendChild(ansLine);
        li.appendChild(explLine);
        reviewListEl.appendChild(li);
      });
    }
  }

  // Event wiring
  function bindEvents() {
    const mobileToggle = document.getElementById("mobile-menu-toggle");
    if (mobileToggle) {
      mobileToggle.addEventListener("click", () => toggleMobileMenu());
    }

    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") {
        toggleMobileMenu(false);
      }
    });

    document.addEventListener("click", (ev) => {
      const target = ev.target;
      if (!(target instanceof Element)) {
        return;
      }

      const primaryNav = document.getElementById("primary-nav");
      const navMenu = document.getElementById("nav-menu");
      if (navMenu && navMenu.classList.contains("is-open") && primaryNav && !primaryNav.contains(target)) {
        toggleMobileMenu(false);
      }

      const navTrigger = target.closest("[data-nav]");
      if (navTrigger) {
        const tag = navTrigger.tagName.toLowerCase();
        if (tag === "a") {
          ev.preventDefault();
        }
        const destination = navTrigger.getAttribute("data-nav");
        const launchGame = navTrigger.getAttribute("data-launch-game");
        switchSection(destination, { keepActiveGame: Boolean(launchGame) });
        if (launchGame) {
          openGamePanel(launchGame);
        }
        return;
      }

      const lessonTrigger = target.closest("[data-lesson]");
      if (lessonTrigger) {
        selectLesson(lessonTrigger.getAttribute("data-lesson"), true);
        return;
      }

      const prevTrigger = target.closest("[data-prev-lesson]");
      if (prevTrigger) {
        selectLesson(prevTrigger.getAttribute("data-prev-lesson"), true);
        return;
      }

      const nextTrigger = target.closest("[data-next-lesson]");
      if (nextTrigger) {
        selectLesson(nextTrigger.getAttribute("data-next-lesson"), true);
        return;
      }

      const completeTrigger = target.closest("[data-complete-lesson]");
      if (completeTrigger) {
        toggleLessonCompletion(completeTrigger.getAttribute("data-complete-lesson"));
        return;
      }

      const launchGameBtn = target.closest("[data-launch-game]");
      if (launchGameBtn) {
        openGamePanel(launchGameBtn.getAttribute("data-launch-game"));
        return;
      }

      const launchQuizBtn = target.closest("[data-launch-quiz]");
      if (launchQuizBtn) {
        openGamePanel(launchQuizBtn.getAttribute("data-launch-quiz"));
        return;
      }

      const levelBtn = target.closest(".level-btn[data-game][data-level]");
      if (levelBtn) {
        const game = levelBtn.getAttribute("data-game");
        const lv = Number(levelBtn.getAttribute("data-level"));
        startGameAtLevel(game, lv, true);
        return;
      }

      const gameActionBtn = target.closest("[data-game-action]");
      if (gameActionBtn) {
        const game = gameActionBtn.getAttribute("data-game");
        const action = gameActionBtn.getAttribute("data-game-action");
        handleGameAction(game, action);
        return;
      }

      const quizActionBtn = target.closest("[data-quiz-action]");
      if (quizActionBtn) {
        const action = quizActionBtn.getAttribute("data-quiz-action");
        if (action === "next") {
          advanceQuiz();
        } else if (action === "restart") {
          initQuiz();
        } else if (action === "exit") {
          exitToGamesHub();
        }
      }
    });

    const quizForm = document.getElementById("quiz-question-form");
    if (quizForm) {
      quizForm.addEventListener("submit", handleQuizSubmit);
    }

    // Allow clicking anywhere on a quiz option container to select its radio
    document.querySelectorAll(".quiz-option-item").forEach((item) => {
      item.addEventListener("click", (ev) => {
        const radio = item.querySelector('input[type="radio"]');
        if (radio && !radio.disabled && ev.target !== radio && ev.target.tagName.toLowerCase() !== "label") {
          radio.checked = true;
        }
      });
    });
  }

  function handleGameAction(game, action) {
    if (action === "exit") {
      exitToGamesHub();
      return;
    }

    const state = gameSessions[game];
    if (!state) {
      return;
    }

    if (action === "restart") {
      startGameAtLevel(game, state.level, true);
      return;
    }

    if (action === "next-level") {
      const nextLv = Math.min(3, state.level + 1);
      startGameAtLevel(game, nextLv, false);
      return;
    }

    if (action === "next-question") {
      state.index += 1;
      if (game === "fill-gap") {
        renderFillGapQuestion();
      } else if (game === "sentence-builder") {
        renderSentenceBuilderRound();
      } else if (game === "grammar-detective") {
        renderGrammarDetectiveCase();
      } else if (game === "connector-challenge") {
        renderConnectorChallengeRound();
      }
      return;
    }

    if (game === "sentence-builder" && action === "hint") {
      handleSentenceBuilderHint();
    } else if (game === "sentence-builder" && action === "check") {
      handleSentenceBuilderCheck();
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    loadProgress();
    bindEvents();
    renderProgressDisplays();
  });
})();
