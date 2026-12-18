const QUESTIONS = [
  {
    "domain": "format_overview",
    "question": "How many questions does the IELTS Listening test contain?",
    "options": {
      "A": "Fifty questions across four recordings",
      "B": "Forty questions across three recordings",
      "C": "Thirty questions across three recordings",
      "D": "Forty questions across four recordings"
    },
    "answer": "D",
    "explanation": "Listening has four recordings with ten questions each, giving forty. The other options change the number of recordings or questions.",
    "id": 1
  },
  {
    "domain": "format_overview",
    "question": "How long is the IELTS Reading test, and how many questions does it contain?",
    "options": {
      "A": "Sixty minutes and forty questions",
      "B": "Sixty minutes and fifty questions",
      "C": "Ninety minutes and forty questions",
      "D": "Forty minutes and sixty questions"
    },
    "answer": "A",
    "explanation": "Reading lasts sixty minutes and has forty questions in three sections, with no extra transfer time.",
    "id": 2
  },
  {
    "domain": "format_overview",
    "question": "A candidate asks how many tasks are in the IELTS Writing test and how long it lasts. What is correct?",
    "options": {
      "A": "Two tasks in sixty minutes",
      "B": "Three tasks in ninety minutes",
      "C": "Two tasks in seventy five minutes",
      "D": "Two tasks in forty minutes"
    },
    "answer": "A",
    "explanation": "Writing has two tasks to complete within sixty minutes. Task 2 carries more weight than Task 1.",
    "id": 3
  },
  {
    "domain": "format_overview",
    "question": "How long does the IELTS Speaking test normally take?",
    "options": {
      "A": "Between five and eight minutes",
      "B": "Between twenty and thirty minutes",
      "C": "Between fifteen and twenty minutes in total",
      "D": "Between eleven and fourteen minutes"
    },
    "answer": "D",
    "explanation": "Speaking is a short face to face interview of roughly eleven to fourteen minutes in three parts.",
    "id": 4
  },
  {
    "domain": "format_overview",
    "question": "What is the total test time for Listening, Reading, Writing and Speaking taken together?",
    "options": {
      "A": "About three hours and thirty minutes",
      "B": "About two hours and forty five minutes",
      "C": "About one hour and thirty minutes",
      "D": "About four hours and fifteen minutes in total"
    },
    "answer": "B",
    "explanation": "Listening about thirty minutes, Reading sixty, Writing sixty and Speaking up to fourteen add up to roughly two hours forty five.",
    "id": 5
  },
  {
    "domain": "format_overview",
    "question": "On what scale is each IELTS skill scored?",
    "options": {
      "A": "Levels from A1 to C2",
      "B": "Bands from 0 to 9",
      "C": "Marks from 0 to 100",
      "D": "Percentages from 0 to 100"
    },
    "answer": "B",
    "explanation": "Each skill gets a band between 0 and 9. CEFR levels can be compared with bands but are not the scoring scale.",
    "id": 6
  },
  {
    "domain": "format_overview",
    "question": "Which two parts of IELTS are identical for Academic and General Training candidates?",
    "options": {
      "A": "Listening and Reading",
      "B": "Listening and Speaking",
      "C": "Writing and Speaking",
      "D": "Reading and Writing"
    },
    "answer": "B",
    "explanation": "Listening and Speaking are the same for both. Reading texts and Writing Task 1 differ.",
    "id": 7
  },
  {
    "domain": "format_overview",
    "question": "Which Writing Task 1 does a General Training candidate complete?",
    "options": {
      "A": "An essay giving an opinion",
      "B": "A summary of a lecture",
      "C": "A written description of a chart or graph",
      "D": "A letter responding to a situation"
    },
    "answer": "D",
    "explanation": "General Training Task 1 is a letter. Describing visual data is the Academic Task 1.",
    "id": 8
  },
  {
    "domain": "format_overview",
    "question": "Which Writing Task 1 does an Academic candidate complete?",
    "options": {
      "A": "A formal or informal letter",
      "B": "A report on a personal experience at work or school",
      "C": "A short story from a prompt",
      "D": "A description of a graph, table, chart, map or process"
    },
    "answer": "D",
    "explanation": "Academic Task 1 asks you to describe visual information, in at least 150 words.",
    "id": 9
  },
  {
    "domain": "format_overview",
    "question": "What is the minimum word count for Writing Task 2?",
    "options": {
      "A": "250 words",
      "B": "300 words",
      "C": "150 words",
      "D": "200 words"
    },
    "answer": "A",
    "explanation": "Task 2 requires at least 250 words, while Task 1 requires at least 150.",
    "id": 10
  },
  {
    "domain": "format_overview",
    "question": "What is the minimum word count for Writing Task 1?",
    "options": {
      "A": "100 words",
      "B": "200 words",
      "C": "250 words",
      "D": "150 words"
    },
    "answer": "D",
    "explanation": "Task 1 needs at least 150 words and Task 2 at least 250.",
    "id": 11
  },
  {
    "domain": "format_overview",
    "question": "A candidate has 60 minutes for Writing. How does the official advice usually split the time between the two tasks?",
    "options": {
      "A": "About 10 minutes on planning and 50 on Task 2",
      "B": "An equal 30 minutes on each task",
      "C": "About 40 minutes on Task 1 and 20 on Task 2",
      "D": "About 20 minutes on Task 1 and 40 on Task 2"
    },
    "answer": "D",
    "explanation": "Task 2 earns more of the Writing score, so it receives about forty minutes and Task 1 about twenty.",
    "id": 12
  },
  {
    "domain": "format_overview",
    "question": "How much more does Writing Task 2 count than Task 1 towards the Writing band?",
    "options": {
      "A": "It counts one and a half times as much",
      "B": "It counts three times as much",
      "C": "It counts twice as much",
      "D": "It counts the same"
    },
    "answer": "C",
    "explanation": "Task 2 carries two thirds of the Writing score and Task 1 one third.",
    "id": 13
  },
  {
    "domain": "format_overview",
    "question": "How many parts does the IELTS Speaking test have?",
    "options": {
      "A": "Two",
      "B": "Three",
      "C": "Four",
      "D": "Five"
    },
    "answer": "B",
    "explanation": "Speaking has an introduction and interview, a long turn on a cue card, and a discussion.",
    "id": 14
  },
  {
    "domain": "format_overview",
    "question": "In which Speaking part does the candidate speak alone for one to two minutes?",
    "options": {
      "A": "Part 1, the introduction",
      "B": "Part 3, the discussion",
      "C": "The warm up before Part 1",
      "D": "Part 2, the long turn"
    },
    "answer": "D",
    "explanation": "Part 2 gives a cue card, one minute of preparation and a monologue of one to two minutes.",
    "id": 15
  },
  {
    "domain": "format_overview",
    "question": "How many recordings does the Listening test have, and how many times is each played?",
    "options": {
      "A": "Five recordings, each played once",
      "B": "Three recordings, each played twice",
      "C": "Four recordings, each played once",
      "D": "Four recordings, each played twice"
    },
    "answer": "C",
    "explanation": "Each of the four recordings is heard only one time, so concentration during the audio is essential.",
    "id": 16
  },
  {
    "domain": "format_overview",
    "question": "Which IELTS Listening section is a monologue on an academic subject?",
    "options": {
      "A": "Section 1",
      "B": "Section 3",
      "C": "Section 4",
      "D": "Section 2"
    },
    "answer": "C",
    "explanation": "Section 4 is a lecture style talk. Section 1 is a social conversation, Section 2 a social monologue and Section 3 a discussion in an educational context.",
    "id": 17
  },
  {
    "domain": "format_overview",
    "question": "What is the setting of Listening Section 1?",
    "options": {
      "A": "A lecture on an academic subject",
      "B": "A discussion between students and a tutor",
      "C": "A conversation between two people in an everyday social context",
      "D": "A monologue about local facilities"
    },
    "answer": "C",
    "explanation": "Section 1 is a conversation, often involving booking or enquiring, in a social setting. Lectures come in Section 4.",
    "id": 18
  },
  {
    "domain": "format_overview",
    "question": "How many sections does the Reading test have in total?",
    "options": {
      "A": "Three, with texts of increasing difficulty",
      "B": "Three, with questions of equal length and difficulty",
      "C": "Two, with equal length texts",
      "D": "Four, each with ten questions"
    },
    "answer": "A",
    "explanation": "Reading has three sections with forty questions in total, and the final text is usually the hardest.",
    "id": 19
  },
  {
    "domain": "format_overview",
    "question": "Which module is usually required for undergraduate or postgraduate study at a university?",
    "options": {
      "A": "Academic",
      "B": "Either, as the choice has no effect",
      "C": "Life Skills",
      "D": "General Training"
    },
    "answer": "A",
    "explanation": "Universities normally ask for IELTS Academic, although each institution sets its own requirement and should be checked.",
    "id": 20
  },
  {
    "domain": "format_overview",
    "question": "Lena wants to apply for a master's programme taught in English at a German university. Which module should she check first?",
    "options": {
      "A": "IELTS Academic",
      "B": "IELTS General Training",
      "C": "IELTS Life Skills",
      "D": "IELTS Speaking Part 2"
    },
    "answer": "A",
    "explanation": "Degree applications generally ask for Academic. She should confirm the exact requirement on the programme page.",
    "id": 21
  },
  {
    "domain": "format_overview",
    "question": "Which candidate is most likely to take IELTS General Training?",
    "options": {
      "A": "A person sitting a medical licensing exam",
      "B": "A person applying for work experience or migration to an English speaking country",
      "C": "A person applying for a bachelor's degree",
      "D": "A person applying for a doctorate at a research university"
    },
    "answer": "B",
    "explanation": "General Training suits work, training below degree level and many migration routes. Degree study usually requires Academic.",
    "id": 22
  },
  {
    "domain": "format_overview",
    "question": "Compared with Academic Reading, how do General Training Reading texts differ?",
    "options": {
      "A": "They are shorter, with twenty questions in total",
      "B": "They are drawn from everyday sources such as notices, ads and work documents",
      "C": "They come from specialised journals and books",
      "D": "They are identical to the Academic texts"
    },
    "answer": "B",
    "explanation": "General Training texts reflect daily life and the workplace, while Academic texts are taken from journals, magazines and books.",
    "id": 23
  },
  {
    "domain": "format_overview",
    "question": "How many bands does the overall IELTS score combine?",
    "options": {
      "A": "The average of Reading and Writing bands",
      "B": "The best result of the four skills",
      "C": "The total of the four skill bands",
      "D": "The average of the four skill bands"
    },
    "answer": "D",
    "explanation": "The overall band is the average of Listening, Reading, Writing and Speaking, rounded to a whole or half band.",
    "id": 24
  },
  {
    "domain": "format_overview",
    "question": "A candidate scores Listening 7, Reading 6.5, Writing 6 and Speaking 7. What overall band is reported?",
    "options": {
      "A": "6.75",
      "B": "6.5",
      "C": "6.0",
      "D": "7.0"
    },
    "answer": "B",
    "explanation": "The total is 26.5, so the average is 6.625. That rounds to 6.5, since averages between .25 and .75 become .5.",
    "id": 25
  },
  {
    "domain": "format_overview",
    "question": "A candidate scores 7, 7, 6.5 and 6.5 in the four skills. What is the overall band?",
    "options": {
      "A": "7.5",
      "B": "7.0",
      "C": "6.5",
      "D": "6.75"
    },
    "answer": "B",
    "explanation": "The average is 6.75, which rounds up to the next whole band, 7.0.",
    "id": 26
  },
  {
    "domain": "format_overview",
    "question": "A candidate scores 6, 6, 6 and 6.5. What overall band is reported?",
    "options": {
      "A": "6.0",
      "B": "6.5",
      "C": "5.5",
      "D": "6.25"
    },
    "answer": "A",
    "explanation": "The average is 6.125, which is below .25 and therefore rounds down to 6.0.",
    "id": 27
  },
  {
    "domain": "format_overview",
    "question": "Which results does IELTS report for each test?",
    "options": {
      "A": "A single pass or fail result",
      "B": "Four separate skill bands, with no overall band shown",
      "C": "Four skill bands and an overall band, in whole or half bands",
      "D": "A percentage mark for each skill"
    },
    "answer": "C",
    "explanation": "Candidates receive four skill scores and an overall band. IELTS has no pass or fail result.",
    "id": 28
  },
  {
    "domain": "format_overview",
    "question": "Does IELTS have a pass mark?",
    "options": {
      "A": "No, institutions decide which band they require",
      "B": "No, but band 9 is needed to be accepted by universities",
      "C": "Yes, band 6.5 for all candidates",
      "D": "Yes, band 5 is the pass mark"
    },
    "answer": "A",
    "explanation": "IELTS is scored on a scale and each university, employer or authority sets its own required band.",
    "id": 29
  },
  {
    "domain": "format_overview",
    "question": "When are Listening, Reading and Writing taken?",
    "options": {
      "A": "On three separate days",
      "B": "On the same day, with a lunch break before Writing",
      "C": "In the morning, with a long break after Reading",
      "D": "On the same day, one after another without a break"
    },
    "answer": "D",
    "explanation": "The three written parts are completed in one sitting without breaks, so stamina matters.",
    "id": 30
  },
  {
    "domain": "format_overview",
    "question": "When can the Speaking test be scheduled for the paper-based test?",
    "options": {
      "A": "On the same day or within about a week before or after the written tests",
      "B": "After the written parts on the same afternoon",
      "C": "On the day before the written parts",
      "D": "At some point within two months of the written tests"
    },
    "answer": "A",
    "explanation": "Speaking may be held the same day or up to about seven days before or after, depending on the test centre.",
    "id": 31
  },
  {
    "domain": "format_overview",
    "question": "What does the Speaking test involve?",
    "options": {
      "A": "A written interview typed on a computer",
      "B": "A recorded talk assessed by software without an examiner",
      "C": "A face to face conversation with a certified examiner",
      "D": "A group discussion with other candidates"
    },
    "answer": "C",
    "explanation": "Speaking is a one to one conversation with an examiner and is recorded for marking.",
    "id": 32
  },
  {
    "domain": "format_overview",
    "question": "How is the Speaking test usually recorded?",
    "options": {
      "A": "It is not recorded, and the examiner scores in real time",
      "B": "It is audio recorded for marking and quality checks",
      "C": "It is recorded on video for later marking by the candidate's school",
      "D": "The long turn is recorded, but not the rest"
    },
    "answer": "B",
    "explanation": "Tests are recorded so that scores can be reviewed if a candidate asks for an enquiry on results.",
    "id": 33
  },
  {
    "domain": "format_overview",
    "question": "Which part of the Speaking test asks general questions about home, work or study?",
    "options": {
      "A": "Part 2",
      "B": "Part 3",
      "C": "Part 1",
      "D": "Part 4"
    },
    "answer": "C",
    "explanation": "Part 1 is the introduction and interview on familiar topics. Part 3 discusses more abstract ideas.",
    "id": 34
  },
  {
    "domain": "format_overview",
    "question": "In Speaking Part 2, how much preparation time does the candidate receive?",
    "options": {
      "A": "Two minutes",
      "B": "Three minutes",
      "C": "One minute",
      "D": "Thirty seconds"
    },
    "answer": "C",
    "explanation": "Candidates receive a cue card, a pencil and paper, and one minute to prepare before speaking for one to two minutes.",
    "id": 35
  },
  {
    "domain": "format_overview",
    "question": "A candidate mentions that Reading is the section where answers have to be copied after the time ends. What is the correct response?",
    "options": {
      "A": "Reading answers are copied by the invigilator",
      "B": "Reading includes ten minutes for transferring answers",
      "C": "There is no extra copying time in Reading, so answers go directly on the sheet",
      "D": "Reading allows five extra minutes at the end"
    },
    "answer": "C",
    "explanation": "Only Listening has transfer time in the paper test. In Reading, answers must be written on the answer sheet within sixty minutes.",
    "id": 36
  },
  {
    "domain": "format_overview",
    "question": "What does the Listening transfer time in the paper test allow?",
    "options": {
      "A": "Copying answers from the question paper to the answer sheet",
      "B": "Hearing the recordings a second time",
      "C": "Writing a short summary of everything heard in the recordings",
      "D": "Checking the answers with the invigilator"
    },
    "answer": "A",
    "explanation": "Ten minutes are given to transfer answers because candidates write on the question paper while listening.",
    "id": 37
  },
  {
    "domain": "format_overview",
    "question": "Which of the following is also called IELTS for UKVI?",
    "options": {
      "A": "A shorter version with just the Listening and Speaking papers",
      "B": "A version scored on a different scale from the standard test",
      "C": "A version used for some UK visa applications, with the same format and content",
      "D": "A test for people under sixteen"
    },
    "answer": "C",
    "explanation": "UKVI versions follow the same format as the standard tests, but are taken at approved centres for visa purposes.",
    "id": 38
  },
  {
    "domain": "format_overview",
    "question": "Which IELTS version assesses only Speaking and Listening, at levels A1 to B1?",
    "options": {
      "A": "IELTS Life Skills",
      "B": "IELTS Online Writing",
      "C": "IELTS General Training",
      "D": "IELTS Academic"
    },
    "answer": "A",
    "explanation": "Life Skills is a test of speaking and listening aligned to CEFR levels A1 to B1 and is used for certain UK visa routes.",
    "id": 39
  },
  {
    "domain": "format_overview",
    "question": "Does a candidate choose between Academic and General Training for Listening?",
    "options": {
      "A": "Yes, General Training Listening is shorter",
      "B": "No, the Listening test is the same for both",
      "C": "No, but the scoring differs for each module",
      "D": "Yes, Academic Listening is harder"
    },
    "answer": "B",
    "explanation": "Both module candidates sit the same Listening test, which is why the choice only affects Reading and Writing.",
    "id": 40
  },
  {
    "domain": "format_overview",
    "question": "A student asks which parts of the test have different material for Academic and General Training. What is the correct answer?",
    "options": {
      "A": "Listening and Writing",
      "B": "Reading and Writing",
      "C": "Speaking and Reading",
      "D": "Listening and Speaking"
    },
    "answer": "B",
    "explanation": "Academic and General Training differ in Reading texts and Writing Task 1. Listening and Speaking are shared.",
    "id": 41
  },
  {
    "domain": "format_overview",
    "question": "How many marks does each correct answer receive in Listening and Reading?",
    "options": {
      "A": "One mark, minus a mark for a wrong answer",
      "B": "One mark each, converted to a band",
      "C": "Half a mark each, converted to a percentage",
      "D": "Two marks for harder questions and one for easier ones"
    },
    "answer": "B",
    "explanation": "Each correct answer earns one mark, and the raw score out of forty is converted to a band. There are no deductions.",
    "id": 42
  },
  {
    "domain": "format_overview",
    "question": "What happens when a Listening or Reading answer is left blank?",
    "options": {
      "A": "It loses half a mark from the section",
      "B": "It is replaced by the examiner's best guess",
      "C": "It loses one mark from the total",
      "D": "It receives no mark, but no marks are lost"
    },
    "answer": "D",
    "explanation": "IELTS has no negative marking, so it is always sensible to enter an answer.",
    "id": 43
  },
  {
    "domain": "format_overview",
    "question": "What is a reasonable amount of time to spend on each Reading section?",
    "options": {
      "A": "About twenty minutes",
      "B": "About forty minutes",
      "C": "About ten minutes",
      "D": "About thirty minutes"
    },
    "answer": "A",
    "explanation": "Sixty minutes divided across three sections gives about twenty minutes each, with no extra transfer time.",
    "id": 44
  },
  {
    "domain": "format_overview",
    "question": "IELTS can be taken on paper or on a computer. Which statement about the two is correct?",
    "options": {
      "A": "Computer tests use different questions and a different band scale from paper tests",
      "B": "Paper tests give higher scores in Writing",
      "C": "The computer test has no Speaking test",
      "D": "The content and scoring are the same, though the way answers are entered differs"
    },
    "answer": "D",
    "explanation": "Both formats test the same skills and use the same band scale. Computer-delivered answers are typed rather than written.",
    "id": 45
  },
  {
    "domain": "format_overview",
    "question": "A candidate asks whether IELTS tests grammar as a separate paper. What is the best answer?",
    "options": {
      "A": "No, grammar is assessed within Writing and Speaking",
      "B": "No, grammar is not assessed at all",
      "C": "Yes, grammar is tested in the Listening section",
      "D": "Yes, there is a separate grammar paper after Reading"
    },
    "answer": "A",
    "explanation": "Grammatical range and accuracy is one of the four Writing and Speaking criteria. IELTS has no separate grammar paper.",
    "id": 46
  },
  {
    "domain": "format_overview",
    "question": "Which statement about Listening Section 3 is correct?",
    "options": {
      "A": "It is a lecture on a scientific topic given to a large audience",
      "B": "It is a telephone call about booking a service or a hotel room",
      "C": "It involves a conversation between up to four speakers in an educational setting",
      "D": "It is a monologue about local events"
    },
    "answer": "C",
    "explanation": "Section 3 usually features students and a tutor discussing coursework. Section 4 is the lecture.",
    "id": 47
  },
  {
    "domain": "format_overview",
    "question": "Which of the following describes a Listening section designed to be the easiest?",
    "options": {
      "A": "Section 2, a lecture given to first year students at a university",
      "B": "Section 4, an academic lecture",
      "C": "Section 3, a seminar discussion",
      "D": "Section 1, a social conversation about everyday matters"
    },
    "answer": "D",
    "explanation": "Section 1 deals with familiar everyday topics and clear details, so difficulty rises through the test.",
    "id": 48
  },
  {
    "domain": "format_overview",
    "question": "Which of the following is true of the last Reading section?",
    "options": {
      "A": "It is the same in both modules",
      "B": "It contains the fewest questions",
      "C": "It usually contains the most demanding text",
      "D": "It consists of notices and advertisements for workers"
    },
    "answer": "C",
    "explanation": "Texts become harder through the test. The third section is typically the most complex.",
    "id": 49
  },
  {
    "domain": "format_overview",
    "question": "How many speakers or voices might be heard in a typical Listening Section 2?",
    "options": {
      "A": "Four speakers in a debate",
      "B": "One speaker giving a talk on a social topic",
      "C": "A lecturer and a student",
      "D": "Two speakers booking a holiday through a travel agent"
    },
    "answer": "B",
    "explanation": "Section 2 is a monologue about an everyday topic such as a local service, so only one person speaks.",
    "id": 50
  },
  {
    "domain": "booking_germany",
    "question": "Anna's passport reads Anna Maria Becker, but she booked her IELTS test as Anna Becker. What risk does she face on test day?",
    "options": {
      "A": "Her results will list the passport name and nothing else will change.",
      "B": "The centre may refuse her entry because the booking name differs from her ID.",
      "C": "Her booking will be cancelled and the fee refunded at once.",
      "D": "The examiner will correct the name on her answer sheet."
    },
    "answer": "B",
    "explanation": "Centres check that the name on the booking matches the identification document. A mismatch can lead to refused entry, and it is not fixed by the examiner on the day.",
    "id": 51
  },
  {
    "domain": "booking_germany",
    "question": "Which two organisations offer IELTS test booking in Germany?",
    "options": {
      "A": "IDP and the British Council",
      "B": "Cambridge Assessment English and ETS",
      "C": "The Goethe-Institut and telc",
      "D": "The DAAD and the Federal Ministry of Education"
    },
    "answer": "A",
    "explanation": "IELTS is delivered in Germany through IDP and British Council centres. The Goethe-Institut and telc run other language exams, and ETS runs TOEFL.",
    "id": 52
  },
  {
    "domain": "booking_germany",
    "question": "Which group jointly owns the IELTS test?",
    "options": {
      "A": "IDP, the DAAD and Pearson Language Assessments together",
      "B": "Cambridge, TOEFL Services and the British Council jointly",
      "C": "The British Council, the Goethe-Institut and the ETS organisation group",
      "D": "The British Council, IDP and Cambridge University Press & Assessment"
    },
    "answer": "D",
    "explanation": "IELTS is co-owned by the British Council, IDP IELTS and Cambridge University Press & Assessment. ETS, Pearson, the Goethe-Institut and the DAAD are not among its owners.",
    "id": 53
  },
  {
    "domain": "booking_germany",
    "question": "Lena is applying for a master's degree at a German university that accepts IELTS. Which step is the most sensible before she books?",
    "options": {
      "A": "Ask the examiner on test day which module the university counts.",
      "B": "Book General Training because its reading texts are shorter and simpler.",
      "C": "Check the university's admissions page for the module it accepts.",
      "D": "Book whichever module has the earliest available test date."
    },
    "answer": "C",
    "explanation": "Universities set their own requirements, and degree-level study usually points to the Academic module. Checking the admissions page first avoids paying for the wrong test.",
    "id": 54
  },
  {
    "domain": "booking_germany",
    "question": "Which purpose is IELTS General Training designed for?",
    "options": {
      "A": "Registration as a doctor in Germany",
      "B": "Work experience, training programmes or migration",
      "C": "Exemption from a German citizenship exam",
      "D": "Entry to postgraduate research degrees"
    },
    "answer": "B",
    "explanation": "General Training suits work, training and migration purposes, while Academic suits higher education. Neither module is designed to replace a citizenship exam or a medical licence.",
    "id": 55
  },
  {
    "domain": "booking_germany",
    "question": "Karim wants to sit Academic Listening and General Training Reading on the same day because he has not decided which module to follow. Is this possible?",
    "options": {
      "A": "No, Listening cannot be sat together with any Reading paper.",
      "B": "No, each booking covers one module and all of its parts.",
      "C": "Yes, if the centre agrees on the morning of the test day.",
      "D": "Yes, if both modules are paid for in advance by the candidate."
    },
    "answer": "B",
    "explanation": "Each booking is for a single module, either Academic or General Training. Listening and Speaking are the same in both, but Reading and Writing differ.",
    "id": 56
  },
  {
    "domain": "booking_germany",
    "question": "Which parts of the paper-based IELTS test are taken on the same day without a break?",
    "options": {
      "A": "Listening and Speaking",
      "B": "Reading, Writing and Speaking",
      "C": "Listening, Reading and Writing",
      "D": "Writing and Speaking"
    },
    "answer": "C",
    "explanation": "The three written parts follow one another on one day with no break. Speaking may be on the same day or on a different day, so it is not part of that block.",
    "id": 57
  },
  {
    "domain": "booking_germany",
    "question": "When can the Speaking test be scheduled in the paper-based format?",
    "options": {
      "A": "On the same day, directly before the Listening test begins",
      "B": "On the same day or within about a week before or after the written parts",
      "C": "Two weeks after the written parts, at the centre's choice",
      "D": "On the day after Writing, at a fixed appointment time"
    },
    "answer": "B",
    "explanation": "Speaking is a face-to-face interview that may be on the same day or up to roughly a week either side. The written parts are fixed on one day.",
    "id": 58
  },
  {
    "domain": "booking_germany",
    "question": "Which identification should a candidate bring on test day?",
    "options": {
      "A": "The same valid document that was used for the booking",
      "B": "Any card that carries a photo",
      "C": "A utility bill showing the home address",
      "D": "A photocopy of the passport page"
    },
    "answer": "A",
    "explanation": "The document must be the original one named in the booking and must still be valid. Photocopies, loose photo cards and bills do not prove identity.",
    "id": 59
  },
  {
    "domain": "booking_germany",
    "question": "Mark's passport expires the week before his test date. What should he do?",
    "options": {
      "A": "Bring a photo of the new passport application on his phone.",
      "B": "Bring the expired passport together with a valid student card.",
      "C": "Renew it and update the booking details before test day.",
      "D": "Take the test and renew the passport shortly afterwards."
    },
    "answer": "C",
    "explanation": "An expired document is not accepted as identification. Renewing in time and updating the booking keeps the name and number consistent.",
    "id": 60
  },
  {
    "domain": "booking_germany",
    "question": "For how long are IELTS results generally treated as valid?",
    "options": {
      "A": "Five years from the test date",
      "B": "Six months from the test date",
      "C": "One year from the test date",
      "D": "Two years from the test date"
    },
    "answer": "D",
    "explanation": "Two years is the standard validity period quoted for IELTS results. Individual institutions may set their own rules, but this is the usual rule of thumb.",
    "id": 61
  },
  {
    "domain": "booking_germany",
    "question": "A candidate who is unhappy with a score asks about retaking IELTS. What is the rule about attempts?",
    "options": {
      "A": "There is no set limit on the number of retakes.",
      "B": "A candidate needs a course certificate for a second attempt.",
      "C": "A candidate may retake the test once per calendar year.",
      "D": "A candidate needs to wait three months between attempts."
    },
    "answer": "A",
    "explanation": "IELTS does not restrict the number of attempts, and the practical limit is the availability of test dates. Waiting periods and course certificates are not part of the rule.",
    "id": 62
  },
  {
    "domain": "booking_germany",
    "question": "After paying online for an IELTS test, what should a candidate expect and check?",
    "options": {
      "A": "A confirmation with date, time and venue, to check for errors",
      "B": "A free practice test marked by an examiner after payment",
      "C": "An instant estimate of the final band score for each skill before the test",
      "D": "A list of the Reading passages planned for the test day"
    },
    "answer": "A",
    "explanation": "The confirmation records the booking details, so mistakes can be fixed early. Scores, marked practice tests and test content are never provided in advance.",
    "id": 63
  },
  {
    "domain": "booking_germany",
    "question": "Karina lives in Leipzig and wants to know which test dates and venues are available. Where should she look?",
    "options": {
      "A": "On a forum post listing the centres used last year",
      "B": "On a site that resells test seats at a lower price",
      "C": "On the providers' official websites",
      "D": "On the notice board of a local language school"
    },
    "answer": "C",
    "explanation": "Official provider pages show current dates, venues and delivery formats. Forum posts and resellers may be outdated or not connected to the provider.",
    "id": 64
  },
  {
    "domain": "booking_germany",
    "question": "A website unconnected to IDP or the British Council promises a band 7 for a fee. What is the sensible response?",
    "options": {
      "A": "Treat it as unreliable, since bookings go through official providers.",
      "B": "Share the link with classmates to compare the prices offered by the site.",
      "C": "Ask for a discount and pay by bank transfer to secure it.",
      "D": "Book it, since a promised score saves months of study time."
    },
    "answer": "A",
    "explanation": "No outside seller can promise a band, because results come from marking of the candidate's own performance. Registration is done through the official providers.",
    "id": 65
  },
  {
    "domain": "booking_germany",
    "question": "A candidate with a hearing impairment needs adjustments in the test room. When should the candidate contact the centre?",
    "options": {
      "A": "At the start of the Listening test, by telling the invigilator",
      "B": "Early, before or when booking, so arrangements can be made",
      "C": "After the test, by requesting a re-mark of the sections",
      "D": "On test day, by showing a doctor's note at the door"
    },
    "answer": "B",
    "explanation": "Special arrangements need advance notice, because the centre must prepare equipment or timing. Raising the issue on test day may be too late.",
    "id": 66
  },
  {
    "domain": "booking_germany",
    "question": "Which test variant is branded for UK Visas and Immigration purposes?",
    "options": {
      "A": "IELTS for UKVI",
      "B": "IELTS Academic Plus",
      "C": "IELTS Immigration Express",
      "D": "IELTS Visa Plus"
    },
    "answer": "A",
    "explanation": "IELTS for UKVI is the variant provided for UK visa applications. The other names are not real IELTS products.",
    "id": 67
  },
  {
    "domain": "booking_germany",
    "question": "Does IELTS for UKVI use a different band scale from the standard test?",
    "options": {
      "A": "Yes, it uses a pass or fail result.",
      "B": "No, it uses the same 0 to 9 band scale.",
      "C": "Yes, it uses a scale of 0 to 100.",
      "D": "Yes, it uses letter grades from A to E."
    },
    "answer": "B",
    "explanation": "IELTS for UKVI differs in how it is delivered and recorded, but the band scale from 0 to 9 stays the same.",
    "id": 68
  },
  {
    "domain": "booking_germany",
    "question": "Which choices does a candidate make when booking IELTS in Germany?",
    "options": {
      "A": "The topics of the Writing tasks",
      "B": "The examiner who will conduct the Speaking test for them",
      "C": "The Reading texts for the day",
      "D": "The module, the delivery format where offered, the date and the venue"
    },
    "answer": "D",
    "explanation": "Booking covers practical details such as module, format, date and venue. Examiners, tasks and texts are assigned by the test system.",
    "id": 69
  },
  {
    "domain": "booking_germany",
    "question": "A candidate wants to find the current fee for the test. What is the most reliable approach?",
    "options": {
      "A": "Use a price quoted by someone in an online forum thread",
      "B": "Check the provider's official booking page for Germany.",
      "C": "Assume it matches the price charged in the United Kingdom",
      "D": "Ask the examiner on test day when the papers are collected"
    },
    "answer": "B",
    "explanation": "Fees vary by provider, country and variant, so only the provider's own page is current. Forum figures and other countries' prices may differ.",
    "id": 70
  },
  {
    "domain": "booking_germany",
    "question": "Dina notices that her surname is misspelled in her booking two weeks before the test. What is the best action?",
    "options": {
      "A": "Wait until the Speaking test and tell the examiner.",
      "B": "Ignore it and correct it on the answer sheet.",
      "C": "Rebook with a different email address.",
      "D": "Contact the provider promptly to correct it."
    },
    "answer": "D",
    "explanation": "The booking must match the ID, so the provider should fix it before test day. Answer sheets and examiners cannot change booking records.",
    "id": 71
  },
  {
    "domain": "booking_germany",
    "question": "How do candidates normally receive their IELTS results?",
    "options": {
      "A": "On the test day, spoken by the invigilator",
      "B": "Through the receiving university, which collects results directly from the examiner",
      "C": "By a phone call from the examiner",
      "D": "Through the provider's online results service, with a Test Report Form"
    },
    "answer": "D",
    "explanation": "Results are issued by the provider, usually online, and a Test Report Form records the bands. Examiners and invigilators do not announce results.",
    "id": 72
  },
  {
    "domain": "booking_germany",
    "question": "What is an Enquiry on Results?",
    "options": {
      "A": "A request to switch from Academic to General Training",
      "B": "A request to move the test to a later date",
      "C": "A request to have the marking of a test reviewed",
      "D": "A request for a certified translation of the report"
    },
    "answer": "C",
    "explanation": "An enquiry on results asks for a review of marking when a candidate disagrees with a band. It does not change dates, modules or languages.",
    "id": 73
  },
  {
    "domain": "booking_germany",
    "question": "At what time should a candidate arrive at the venue?",
    "options": {
      "A": "Whenever the previous candidates have left the room",
      "B": "By the reporting time on the booking confirmation",
      "C": "At the exact start time of the Listening test paper",
      "D": "Ten minutes after the start time, once others are seated"
    },
    "answer": "B",
    "explanation": "The confirmation gives a reporting time that allows for ID checks and seating. Arriving at or after the start time risks being turned away.",
    "id": 74
  },
  {
    "domain": "booking_germany",
    "question": "A candidate arrives well after the reporting time on test day. What is the likely outcome?",
    "options": {
      "A": "The candidate is moved to the next test for free.",
      "B": "The candidate sits the test and is marked down slightly.",
      "C": "The candidate joins late with extra time added.",
      "D": "The centre may refuse entry, and the fee may be lost."
    },
    "answer": "D",
    "explanation": "Centres run tests to a fixed schedule and may refuse late arrivals. Extra time and free transfers are not standard.",
    "id": 75
  },
  {
    "domain": "booking_germany",
    "question": "Which statement about test dates in Germany is the most reasonable?",
    "options": {
      "A": "Dates are identical at every centre across the country",
      "B": "Computer-delivered tests run on the same dates as paper tests in each city",
      "C": "Computer-delivered tests usually run on more dates, so check both.",
      "D": "Paper tests are offered on every day of the week in Germany"
    },
    "answer": "C",
    "explanation": "Computer-delivered IELTS generally has more frequent sessions than the paper version, but availability varies by centre. Checking both formats helps a candidate find a suitable date.",
    "id": 76
  },
  {
    "domain": "booking_germany",
    "question": "A candidate wants to take IELTS next week. What is the sensible approach?",
    "options": {
      "A": "Email the examiner to reserve a seat for the following week",
      "B": "Book through a friend who works at the local test centre",
      "C": "Check availability on the official site, as seats vary by centre.",
      "D": "Arrive with an ID on the day, as walk-in candidates are accepted at the venue"
    },
    "answer": "C",
    "explanation": "Seats must be reserved in advance and deadlines differ. Walk-in testing and informal reservations are not how IELTS bookings work.",
    "id": 77
  },
  {
    "domain": "booking_germany",
    "question": "A candidate cannot attend on the booked date. What is the right step?",
    "options": {
      "A": "Ask a friend to sit the test in their place on the day",
      "B": "Ask the provider before the date about transfer or refund rules.",
      "C": "Do nothing, since the fee is simply held for the next available test date",
      "D": "Ask the university to cancel the booking on her behalf"
    },
    "answer": "B",
    "explanation": "Rules for transfers and refunds are set by the provider, and they depend on timing. Another person cannot sit in a candidate's place.",
    "id": 78
  },
  {
    "domain": "booking_germany",
    "question": "Why can nobody else sit IELTS in a candidate's place?",
    "options": {
      "A": "Examiners know every candidate in their room by name already",
      "B": "Answer sheets are signed by the candidate several days beforehand",
      "C": "The booking is locked to one email address for the whole test",
      "D": "Identity is checked against the ID, and a photo is taken."
    },
    "answer": "D",
    "explanation": "Identity checks link the person in the room to the booking and the results. Examiners do not rely on remembering faces or email addresses.",
    "id": 79
  },
  {
    "domain": "booking_germany",
    "question": "Why should a candidate give a working email address when booking?",
    "options": {
      "A": "Confirmations and notices about the test are sent there.",
      "B": "The address is printed as the candidate's name on the report",
      "C": "The examiner sends practice tasks to that address before the test",
      "D": "The address replaces the identification check at the entrance"
    },
    "answer": "A",
    "explanation": "Confirmations and updates reach the candidate by email. It does not replace ID, and examiners do not send practice tasks.",
    "id": 80
  },
  {
    "domain": "booking_germany",
    "question": "Who decides which band and which IELTS module a German university or an employer will accept?",
    "options": {
      "A": "The examiner who marks the test",
      "B": "The receiving institution or authority",
      "C": "The federal government",
      "D": "The IELTS provider"
    },
    "answer": "B",
    "explanation": "Each institution sets its own required score and module. Providers report results but do not decide what a university or employer accepts.",
    "id": 81
  },
  {
    "domain": "booking_germany",
    "question": "A candidate's Test Report Form is 26 months old. What should she do before using it in an application?",
    "options": {
      "A": "Ask the provider to change the test date on the report",
      "B": "Assume the report remains valid for five years in all cases",
      "C": "Check whether the institution accepts results of that age.",
      "D": "Submit it and hope the institution ignores the test date"
    },
    "answer": "C",
    "explanation": "Two years is the usual validity period, so a 26-month-old report may be refused. The institution's own policy decides.",
    "id": 82
  },
  {
    "domain": "booking_germany",
    "question": "A passport shows two given names. How should the candidate enter them when booking?",
    "options": {
      "A": "Using the commonly used nickname",
      "B": "Using just the first name",
      "C": "Exactly as written in the passport",
      "D": "Using the order that sounds most natural"
    },
    "answer": "C",
    "explanation": "The booking name should match the ID. Short forms and a different order can cause a mismatch at check-in.",
    "id": 83
  },
  {
    "domain": "booking_germany",
    "question": "A forum post gives an old address for a test venue. How should a candidate confirm where to go?",
    "options": {
      "A": "Search a map for the nearest school.",
      "B": "Ask a classmate who took the test last year.",
      "C": "Use the forum address because it is more detailed.",
      "D": "Use the venue details in the booking confirmation."
    },
    "answer": "D",
    "explanation": "The confirmation shows the correct venue for that session. Venues can change between sessions.",
    "id": 84
  },
  {
    "domain": "booking_germany",
    "question": "Where can a candidate find free official practice material?",
    "options": {
      "A": "From the examiner on the test day",
      "B": "At the local city registry office",
      "C": "In social media posts claiming to show real exam tasks",
      "D": "On the official IELTS and provider websites"
    },
    "answer": "D",
    "explanation": "Official sites publish sample tasks and practice material. Posts claiming real exam content may be inaccurate or unauthorised.",
    "id": 85
  },
  {
    "domain": "booking_germany",
    "question": "A candidate booked IELTS with IDP. Can she sit it at a British Council venue using the same booking?",
    "options": {
      "A": "No, unless she pays a small supplement at the venue that day",
      "B": "Yes, if she asks politely at the registration desk on the day",
      "C": "No, a booking is tied to one provider and centre.",
      "D": "Yes, the two providers share all of their bookings with each other"
    },
    "answer": "C",
    "explanation": "Each provider handles its own bookings, so a booking cannot be moved to another provider's venue without a new booking. Registration desks cannot merge them.",
    "id": 86
  },
  {
    "domain": "booking_germany",
    "question": "What does the Test Report Form show?",
    "options": {
      "A": "The band for each skill and the overall band",
      "B": "The candidate's answer sheets",
      "C": "The candidate's ranking among test takers in Germany",
      "D": "The examiner's comments on each mistake"
    },
    "answer": "A",
    "explanation": "The report states the four skill bands and the overall band. It does not include marking commentary, scripts or rankings.",
    "id": 87
  },
  {
    "domain": "booking_germany",
    "question": "Is IELTS for UKVI available for both the Academic and General Training modules?",
    "options": {
      "A": "No, it is available for Academic alone",
      "B": "No, it is available for the Speaking test alone",
      "C": "Yes, depending on the visa requirement",
      "D": "Yes, but at British Council centres"
    },
    "answer": "C",
    "explanation": "IELTS for UKVI exists in both modules, and the visa route decides which one is needed. It is not limited to Speaking.",
    "id": 88
  },
  {
    "domain": "booking_germany",
    "question": "Which format generally gives results sooner?",
    "options": {
      "A": "Both give results at the same time",
      "B": "Computer-delivered",
      "C": "Neither, as results arrive after a month",
      "D": "Paper-based"
    },
    "answer": "B",
    "explanation": "Computer-delivered tests are generally marked and reported faster than paper-based tests. The exact timing varies by provider.",
    "id": 89
  },
  {
    "domain": "booking_germany",
    "question": "A candidate is unsure whether to choose Academic or General Training. What is the best first step?",
    "options": {
      "A": "Choose Academic because it seems more prestigious to employers.",
      "B": "Choose General Training because it looks easier to prepare for.",
      "C": "Choose whichever the friend took.",
      "D": "Ask the receiving institution or authority which module it accepts."
    },
    "answer": "D",
    "explanation": "Acceptance depends on the receiving body, so asking it first prevents paying for a result that is rejected. Prestige and perceived difficulty are not the criteria.",
    "id": 90
  },
  {
    "domain": "booking_germany",
    "question": "A candidate booked General Training, but her university requires Academic. What is the best step?",
    "options": {
      "A": "Sit General Training, since universities treat both modules alike",
      "B": "Contact the provider about changing the module before test day.",
      "C": "Ask the examiner to switch the module at the desk on the day",
      "D": "Sit the test and ask for a conversion of the result afterwards"
    },
    "answer": "B",
    "explanation": "Changing a module needs the provider, and rules vary, so action should come before test day. Results cannot be converted afterwards.",
    "id": 91
  },
  {
    "domain": "booking_germany",
    "question": "A candidate loses the booking confirmation email. What is the best action?",
    "options": {
      "A": "Skip the confirmation, since the venue already holds the details",
      "B": "Ask a friend for the date and time and rely on memory",
      "C": "Make a new booking to receive another confirmation email",
      "D": "Log in to the booking account or contact the provider."
    },
    "answer": "D",
    "explanation": "The booking account or the provider can provide the details again. A second booking would cost another fee.",
    "id": 92
  },
  {
    "domain": "booking_germany",
    "question": "The Speaking test is booked for a different day from the written parts. What does the candidate need on that day?",
    "options": {
      "A": "The confirmation email printed on paper without a photo ID",
      "B": "A letter from the centre where the written parts were taken",
      "C": "The same ID that was checked for the written parts",
      "D": "A different identification document from the written parts"
    },
    "answer": "C",
    "explanation": "Identity is checked at every part of the test. The same document that matches the booking is needed again.",
    "id": 93
  },
  {
    "domain": "booking_germany",
    "question": "Three days after paying, a candidate has no confirmation email. What should she do first?",
    "options": {
      "A": "Check the spam folder, then contact the provider",
      "B": "Wait until test day and ask for a printed copy at the desk",
      "C": "Pay again for a new booking to get a fresh email",
      "D": "Email the examiner"
    },
    "answer": "A",
    "explanation": "The email may have been filtered, and the provider can resend it. Paying again risks a duplicate booking.",
    "id": 94
  },
  {
    "domain": "booking_germany",
    "question": "A language school offers an IELTS preparation course. Does enrolling in it register the student for the test?",
    "options": {
      "A": "No, the course and the test registration are separate.",
      "B": "No, but the school sets the test date for students.",
      "C": "Yes, the school registers every student on enrolment in the course.",
      "D": "Yes, the course fee includes the test fee."
    },
    "answer": "A",
    "explanation": "Preparation courses teach skills and do not book the exam unless it is stated. Registration is made with the test provider.",
    "id": 95
  },
  {
    "domain": "booking_germany",
    "question": "A candidate asks whether the test is easier with one provider than the other. What is correct?",
    "options": {
      "A": "No, the test and marking standards are the same.",
      "B": "Yes, the British Council version is considered easier by candidates",
      "C": "No, but IDP scores are rounded upward before they are issued",
      "D": "Yes, IDP uses shorter reading passages in its test papers"
    },
    "answer": "A",
    "explanation": "IELTS is one test, so providers cannot make it easier. Standards for marking are the same everywhere.",
    "id": 96
  },
  {
    "domain": "booking_germany",
    "question": "Do institutions treat results from IDP and the British Council differently?",
    "options": {
      "A": "No, results from either provider are equally valid.",
      "B": "Yes, results from IDP are accepted for universities and the others for work.",
      "C": "Yes, one provider's results carry more weight.",
      "D": "No, but results need a stamp from the university."
    },
    "answer": "A",
    "explanation": "Both providers deliver the same test, so the results carry the same standing. Institutions set requirements for scores, not for providers.",
    "id": 97
  },
  {
    "domain": "booking_germany",
    "question": "Can people of any nationality book IELTS in Germany?",
    "options": {
      "A": "No, a German residence permit is required for booking.",
      "B": "Yes, provided their identification matches the booking.",
      "C": "No, German citizens receive priority.",
      "D": "Yes, if a university sponsors the booking."
    },
    "answer": "B",
    "explanation": "Booking depends on matching identification and not on nationality or residence in general. Priority and sponsorship are not part of the rule.",
    "id": 98
  },
  {
    "domain": "booking_germany",
    "question": "Why should candidates book in their own name and account?",
    "options": {
      "A": "Booking details, ID and results need to match the test taker.",
      "B": "Friends receive faster results when a group booking is placed together",
      "C": "Examiners can then give feedback to the account holder by email",
      "D": "Each account has a lower fee when the holder books for friends"
    },
    "answer": "A",
    "explanation": "The system links the booking, identity and result to one person. Group discounts and feedback by email do not exist in the booking system.",
    "id": 99
  },
  {
    "domain": "booking_germany",
    "question": "When should a candidate review the booking confirmation?",
    "options": {
      "A": "After the Speaking test, once all four parts are complete",
      "B": "On the morning of the test, just before leaving for the venue",
      "C": "Once the results arrive, when the bands are known to the candidate",
      "D": "Right after it arrives, to check name, module, date and venue"
    },
    "answer": "D",
    "explanation": "Early review leaves time to fix errors before test day. Waiting until test day or later removes that option.",
    "id": 100
  },
  {
    "domain": "delivery_modes",
    "question": "Which of these describes the Reading answer sheet in the paper-based test?",
    "options": {
      "A": "A scanned sheet completed in pencil",
      "B": "A form completed in blue or black pen at the end",
      "C": "A blank page for free writing",
      "D": "A sheet checked by hand by an invigilator"
    },
    "answer": "A",
    "explanation": "Answer sheets are marked using a scanner, which is why pencil is used.",
    "id": 101
  },
  {
    "domain": "delivery_modes",
    "question": "How many parts does the Speaking test have, and what is its approximate length?",
    "options": {
      "A": "Two parts, around 5 minutes",
      "B": "Four parts, around 30 minutes",
      "C": "Three parts, around 25 to 30 minutes",
      "D": "Three parts, around 11 to 14 minutes"
    },
    "answer": "D",
    "explanation": "The Speaking test has an introduction, a long turn and a discussion, lasting 11 to 14 minutes.",
    "id": 102
  },
  {
    "domain": "delivery_modes",
    "question": "In the paper-based Reading test, where must candidates write their answers?",
    "options": {
      "A": "Directly on the answer sheet within the 60 minutes",
      "B": "On the question paper, then copy them over after the test",
      "C": "On the answer sheet in a separate ten minute period",
      "D": "On scrap paper handed in with the booklet"
    },
    "answer": "A",
    "explanation": "Reading has no extra transfer time on paper. Candidates must record answers on the answer sheet during the 60 minutes.",
    "id": 103
  },
  {
    "domain": "delivery_modes",
    "question": "What does a candidate usually receive during Speaking Part 2 to prepare their talk?",
    "options": {
      "A": "A recording of an example",
      "B": "A printed list of model answers",
      "C": "A task card, a pencil and paper",
      "D": "A pocket dictionary for spelling"
    },
    "answer": "C",
    "explanation": "Candidates get a cue card and may write short notes during the minute of preparation.",
    "id": 104
  },
  {
    "domain": "delivery_modes",
    "question": "A candidate takes the paper-based test. The Listening recording is played once. What does this mean for her strategy?",
    "options": {
      "A": "She can replay the recording during the transfer time",
      "B": "She may request a second playing from the invigilator",
      "C": "She will hear each section twice in the paper test format",
      "D": "She must answer as the audio plays and cannot replay it"
    },
    "answer": "D",
    "explanation": "Listening audio is played once in both modes, so candidates need to answer while listening.",
    "id": 105
  },
  {
    "domain": "delivery_modes",
    "question": "Which of these items is a candidate allowed to bring to a paper-based test at the desk?",
    "options": {
      "A": "Pencils, an eraser and a pen",
      "B": "A mobile phone kept on silent mode",
      "C": "A wristwatch with a built-in alarm",
      "D": "A pocket dictionary for spelling"
    },
    "answer": "A",
    "explanation": "Basic stationery is allowed. Phones, watches and dictionaries must be left away from the desk.",
    "id": 106
  },
  {
    "domain": "delivery_modes",
    "question": "A candidate is applying for a student visa that requires a Secure English Language Test. Which variant should she look for?",
    "options": {
      "A": "IELTS Life Skills just",
      "B": "IELTS for UKVI",
      "C": "A standard IELTS result with a visa stamp added",
      "D": "General Training with a pass certificate"
    },
    "answer": "B",
    "explanation": "UKVI versions of IELTS are the ones accepted for certain UK visa applications.",
    "id": 107
  },
  {
    "domain": "delivery_modes",
    "question": "Paper-based Writing: if a candidate needs more space, what may he do?",
    "options": {
      "A": "Write extra lines on the back of the question paper",
      "B": "Ask the invigilator for an additional answer sheet",
      "C": "Use his own notebook paper from his bag",
      "D": "Stop writing since the sheet limits length"
    },
    "answer": "B",
    "explanation": "Extra answer paper can be requested from the invigilator, but a candidate cannot bring personal paper.",
    "id": 108
  },
  {
    "domain": "delivery_modes",
    "question": "Which of these is a real advantage of computer-delivered IELTS for candidates who type quickly?",
    "options": {
      "A": "They receive extra minutes for Writing",
      "B": "They avoid taking the Speaking test",
      "C": "They can skip the Listening recordings if short of time",
      "D": "They can edit text on screen when writing"
    },
    "answer": "D",
    "explanation": "Typing lets candidates edit and reorganise their answers more easily, but timing and tasks stay the same.",
    "id": 109
  },
  {
    "domain": "delivery_modes",
    "question": "Which candidate will most likely benefit from choosing paper-based over computer-delivered IELTS?",
    "options": {
      "A": "One who cannot use a keyboard but wants typed output",
      "B": "One who wants the Speaking test on screen",
      "C": "One who plans Writing notes by hand and prefers pen on paper",
      "D": "One who wants a shorter Reading test than usual"
    },
    "answer": "C",
    "explanation": "Candidates who work better with handwriting and annotation on paper may prefer the paper-based test.",
    "id": 110
  },
  {
    "domain": "delivery_modes",
    "question": "Which of the following is the same for Academic and General Training test takers?",
    "options": {
      "A": "The Reading texts",
      "B": "Writing Task 1",
      "C": "The overall band scale just for Academic",
      "D": "The Listening and Speaking tests"
    },
    "answer": "D",
    "explanation": "Listening and Speaking are the same in both modules, while Reading and Writing Task 1 differ.",
    "id": 111
  },
  {
    "domain": "delivery_modes",
    "question": "A candidate takes computer-delivered IELTS. What happens to the Speaking test?",
    "options": {
      "A": "It is delivered through an automated interview programme",
      "B": "It is removed and replaced by a typed task",
      "C": "It is held with a live examiner, often on the same day",
      "D": "It is held largely online with no examiner"
    },
    "answer": "C",
    "explanation": "Speaking always involves a live examiner in the standard test, in either delivery mode.",
    "id": 112
  },
  {
    "domain": "delivery_modes",
    "question": "A UKVI candidate asks whether the test content differs from standard IELTS. Which answer is correct?",
    "options": {
      "A": "The test has a shorter Writing section than standard",
      "B": "The scoring scale is 0 to 10 instead of 0 to 9",
      "C": "The Speaking section is replaced by a typed task",
      "D": "The content is the same, but with extra security"
    },
    "answer": "D",
    "explanation": "IELTS for UKVI uses the same format and scoring, delivered under additional security conditions.",
    "id": 113
  },
  {
    "domain": "delivery_modes",
    "question": "Which statement about the Speaking test timing is correct for paper-based candidates?",
    "options": {
      "A": "It needs to usually be held on the same day",
      "B": "It is usually held the day after the written papers",
      "C": "It takes place within a month on a date chosen by the candidate",
      "D": "It may be held on the same day or up to a week before or after"
    },
    "answer": "D",
    "explanation": "Paper-based Speaking can be arranged on the day or within about seven days either side of the other papers.",
    "id": 114
  },
  {
    "domain": "delivery_modes",
    "question": "Jonas takes IELTS on paper. After the Listening recordings finish, how long does he have to copy his answers onto the answer sheet?",
    "options": {
      "A": "Ten minutes to transfer his answers",
      "B": "Two minutes to check his answers",
      "C": "Thirty minutes to transfer his answers",
      "D": "Five minutes to transfer his answers"
    },
    "answer": "A",
    "explanation": "On paper, candidates write answers on the question paper while listening and then receive ten minutes to transfer them to the answer sheet. The recordings last about 30 minutes.",
    "id": 115
  },
  {
    "domain": "delivery_modes",
    "question": "How long does the Reading test last in both delivery modes?",
    "options": {
      "A": "30 minutes",
      "B": "60 minutes",
      "C": "45 minutes",
      "D": "75 minutes"
    },
    "answer": "B",
    "explanation": "Reading is 60 minutes for 40 questions in paper-based and computer-delivered formats.",
    "id": 116
  },
  {
    "domain": "delivery_modes",
    "question": "How long does the Writing test last in both delivery modes?",
    "options": {
      "A": "40 minutes in total",
      "B": "60 minutes for each task",
      "C": "90 minutes in total for both tasks",
      "D": "60 minutes in total"
    },
    "answer": "D",
    "explanation": "Writing has two tasks completed within 60 minutes, and Task 2 is worth more than Task 1.",
    "id": 117
  },
  {
    "domain": "delivery_modes",
    "question": "Which is NOT a difference between paper-based and computer-delivered IELTS?",
    "options": {
      "A": "The number of Reading questions",
      "B": "How Writing answers are produced",
      "C": "Whether a transfer period is needed after Listening",
      "D": "How answers are entered in Reading"
    },
    "answer": "A",
    "explanation": "Both formats have 40 Reading questions. The differences lie in handwriting, transfer and the interface.",
    "id": 118
  },
  {
    "domain": "delivery_modes",
    "question": "A candidate arrives at a computer-delivered session and is told to adjust the audio volume. When may she do this?",
    "options": {
      "A": "Just before the test starts, not afterwards",
      "B": "No, because the volume is fixed by the centre",
      "C": "Only by asking the examiner mid-test",
      "D": "During Listening, using the headphones' controls"
    },
    "answer": "D",
    "explanation": "Computer-delivered Listening uses headphones, and candidates can adjust the volume to a comfortable level.",
    "id": 119
  },
  {
    "domain": "delivery_modes",
    "question": "A paper-based candidate finishes Listening and Reading in the usual time. Approximately how much time have these two sections taken, including transfer time?",
    "options": {
      "A": "About 100 minutes",
      "B": "About 60 minutes",
      "C": "About 130 minutes in total",
      "D": "About 70 minutes"
    },
    "answer": "A",
    "explanation": "Listening takes about 30 minutes plus 10 for transfer, then Reading takes 60, which makes about 100 minutes.",
    "id": 120
  },
  {
    "domain": "delivery_modes",
    "question": "In which order does the written part of the paper-based test run?",
    "options": {
      "A": "Writing, then Reading, then Listening",
      "B": "Reading, then Listening, then Writing",
      "C": "Listening, then Reading, then Writing",
      "D": "Listening, then Writing, then Reading"
    },
    "answer": "C",
    "explanation": "The standard order is Listening, Reading and Writing, with Speaking arranged separately.",
    "id": 121
  },
  {
    "domain": "delivery_modes",
    "question": "Tom wonders if the content of Listening differs between paper and computer tests. What is true?",
    "options": {
      "A": "Content and question numbers are the same in both modes",
      "B": "The computer version contains fewer questions than paper",
      "C": "The paper version has four extra Listening questions",
      "D": "The computer version uses different recordings"
    },
    "answer": "A",
    "explanation": "Both modes have four recordings and 40 questions. Only the way the test is delivered changes.",
    "id": 122
  },
  {
    "domain": "delivery_modes",
    "question": "Writing Task 1 and Task 2 share the same 60 minute window. How should a candidate in either mode divide the time, according to the weighting?",
    "options": {
      "A": "30 minutes for each task",
      "B": "40 minutes for Task 1 and 20 minutes for Task 2",
      "C": "20 minutes for Task 1 and 40 for Task 2",
      "D": "10 minutes for Task 1 and 50 minutes for Task 2"
    },
    "answer": "C",
    "explanation": "Task 2 carries twice the weight of Task 1, so spending about 40 minutes on it and 20 on Task 1 is the standard advice.",
    "id": 123
  },
  {
    "domain": "delivery_modes",
    "question": "Which statement about the IELTS format is true for both paper-based and computer-delivered tests?",
    "options": {
      "A": "Only the paper test reports half bands",
      "B": "Scores for each skill range from 0 to 9",
      "C": "Only the computer test gives an overall score",
      "D": "Scores run from 0 to 100"
    },
    "answer": "B",
    "explanation": "Both modes use the same band scale, in whole and half bands.",
    "id": 124
  },
  {
    "domain": "delivery_modes",
    "question": "A candidate asks whether the Speaking test is conducted differently on a computer-delivered day. Which answer is correct?",
    "options": {
      "A": "It is still a face-to-face interview with an examiner",
      "B": "It is answered into a microphone with no examiner present",
      "C": "It is done by video call with a recorded interviewer",
      "D": "It is replaced by a typed chat with an examiner"
    },
    "answer": "A",
    "explanation": "In both paper-based and computer-delivered IELTS, Speaking is a face-to-face conversation with a trained examiner.",
    "id": 125
  },
  {
    "domain": "delivery_modes",
    "question": "Leila prefers typing to handwriting and has weak handwriting. Which delivery mode lets her type the Writing tasks?",
    "options": {
      "A": "Paper-based IELTS",
      "B": "Computer-delivered IELTS",
      "C": "Both modes allow typing on request",
      "D": "Neither, because Writing is usually handwritten"
    },
    "answer": "B",
    "explanation": "Computer-delivered IELTS lets candidates type the Writing tasks, while the paper-based test requires handwriting.",
    "id": 126
  },
  {
    "domain": "delivery_modes",
    "question": "A candidate asks whether she can leave the room during the Listening recording on paper. What is correct?",
    "options": {
      "A": "Yes, between questions with permission just",
      "B": "Yes, for as long as she wants",
      "C": "No, candidates stay seated",
      "D": "Yes, if she takes her answer sheet along"
    },
    "answer": "C",
    "explanation": "Candidates must stay seated during each section, and leaving is not allowed except in emergencies.",
    "id": 127
  },
  {
    "domain": "delivery_modes",
    "question": "How many recordings are heard in the Listening test, in either delivery mode?",
    "options": {
      "A": "Four",
      "B": "Two",
      "C": "Three",
      "D": "Six"
    },
    "answer": "A",
    "explanation": "Listening has four recordings with ten questions each, 40 questions in all.",
    "id": 128
  },
  {
    "domain": "delivery_modes",
    "question": "The Speaking test is recorded. What is the main purpose?",
    "options": {
      "A": "To send the candidate a copy as a practice file for later",
      "B": "To broadcast the test to other candidates",
      "C": "To replace the examiner's face-to-face role",
      "D": "To allow marking and performance to be checked"
    },
    "answer": "D",
    "explanation": "Recordings support quality control and can be reviewed during an enquiry on results.",
    "id": 129
  },
  {
    "domain": "delivery_modes",
    "question": "Which sections are taken together without a break on the same day in the paper-based test?",
    "options": {
      "A": "Reading, Writing and Speaking",
      "B": "Listening and Speaking just",
      "C": "All four sections, one after the other",
      "D": "Listening, Reading and Writing"
    },
    "answer": "D",
    "explanation": "Listening, Reading and Writing follow each other without a break, while Speaking is handled separately.",
    "id": 130
  },
  {
    "domain": "delivery_modes",
    "question": "A candidate asks the invigilator how long the whole test lasts in the paper format. What is the best answer?",
    "options": {
      "A": "About 5 hours including breaks",
      "B": "About 90 minutes in total",
      "C": "About 2 hours 45 minutes in total",
      "D": "About 4 hours without Speaking"
    },
    "answer": "C",
    "explanation": "The four parts together take about two hours and 45 minutes in total.",
    "id": 131
  },
  {
    "domain": "delivery_modes",
    "question": "Mara wants to see a live word count while writing her essay. Which version of the test offers this feature?",
    "options": {
      "A": "Paper-based IELTS, where the examiner counts words aloud for you",
      "B": "Computer-delivered IELTS, with a word counter on screen",
      "C": "Both versions, using a printed word counter",
      "D": "Neither version, since word counts are rarely displayed"
    },
    "answer": "B",
    "explanation": "The computer-delivered Writing screen shows a word counter, whereas paper candidates must estimate length themselves.",
    "id": 132
  },
  {
    "domain": "delivery_modes",
    "question": "Which writing instrument is expected for Listening and Reading answers in the paper-based test?",
    "options": {
      "A": "A blue ballpoint pen",
      "B": "A pencil and an eraser",
      "C": "A black marker",
      "D": "A gel pen or a felt-tip pen"
    },
    "answer": "B",
    "explanation": "Answer sheets for Listening and Reading are machine marked, so candidates use a pencil in paper-based testing.",
    "id": 133
  },
  {
    "domain": "delivery_modes",
    "question": "In computer-delivered Listening, can candidates review answers at the end of the recordings?",
    "options": {
      "A": "No, review is rarely available",
      "B": "Yes, but just before the recordings start",
      "C": "Yes, for a short period at the end of the test",
      "D": "Yes, for an extra ten minutes as in the paper test"
    },
    "answer": "C",
    "explanation": "Computer-delivered Listening offers a brief check at the end, instead of the ten minutes used for transfer on paper.",
    "id": 134
  },
  {
    "domain": "delivery_modes",
    "question": "Which statement about Speaking Part 2 is correct in both delivery modes?",
    "options": {
      "A": "The candidate speaks for five minutes with no preparation time",
      "B": "The candidate prepares for ten minutes",
      "C": "One minute of preparation, then a talk of one to two minutes",
      "D": "The candidate reads a text aloud"
    },
    "answer": "C",
    "explanation": "Part 2 gives a cue card, one minute of preparation and a talk of one to two minutes.",
    "id": 135
  },
  {
    "domain": "delivery_modes",
    "question": "Why does the paper-based Listening test need a ten minute transfer period but the computer-delivered one does not?",
    "options": {
      "A": "Computer answers are entered directly, so nothing is copied",
      "B": "Computer candidates hear the recordings twice through headphones",
      "C": "The paper test has more questions",
      "D": "Paper candidates have a longer Listening test"
    },
    "answer": "A",
    "explanation": "Paper answers are first written on the question booklet, so copying is needed. Computer answers are entered directly.",
    "id": 136
  },
  {
    "domain": "delivery_modes",
    "question": "Which tool can computer-delivered candidates usually use on the Reading passages?",
    "options": {
      "A": "A built-in dictionary",
      "B": "Highlighting text on screen",
      "C": "A translation function",
      "D": "A spell-check that corrects answers"
    },
    "answer": "B",
    "explanation": "The computer-delivered interface allows highlighting and note taking, but no dictionaries or translators.",
    "id": 137
  },
  {
    "domain": "delivery_modes",
    "question": "Which answer best describes how computer-delivered Reading questions are answered?",
    "options": {
      "A": "By filling in a paper sheet at the end",
      "B": "By dictating answers to the invigilator",
      "C": "By entering answers on screen during the test",
      "D": "By marking answers on the question paper just"
    },
    "answer": "C",
    "explanation": "On a computer, candidates answer directly on screen, so no transfer to an answer sheet is needed.",
    "id": 138
  },
  {
    "domain": "delivery_modes",
    "question": "A candidate is unsure whether to choose paper or computer. Which advice fits the official facts?",
    "options": {
      "A": "Computer scores usually come out one band higher",
      "B": "Both are scored the same, so choose what suits you",
      "C": "Paper tests are accepted by fewer institutions",
      "D": "The paper format has easier questions"
    },
    "answer": "B",
    "explanation": "The scoring scale and standard are the same, so the choice is about comfort and logistics.",
    "id": 139
  },
  {
    "domain": "delivery_modes",
    "question": "Which of the following sections does NOT require the candidate to give written answers?",
    "options": {
      "A": "Listening",
      "B": "Speaking",
      "C": "Reading",
      "D": "Writing"
    },
    "answer": "B",
    "explanation": "Speaking is spoken, while Listening, Reading and Writing require written or typed answers.",
    "id": 140
  },
  {
    "domain": "test_day_rules",
    "question": "A candidate booked the test under the name 'Maria Elena Vogt' but her passport reads 'Maria Vogt'. What is the safest step before test day?",
    "options": {
      "A": "Explain the difference to the invigilator at the desk on the day",
      "B": "Plan to write the passport name on the answer sheet instead",
      "C": "Contact the test provider or centre to resolve the mismatch",
      "D": "Bring a printed copy of the booking and rely on it at the desk"
    },
    "answer": "C",
    "explanation": "The name on the booking has to match the ID that is shown on test day. A mismatch should be raised with the provider or centre beforehand, since staff at the desk cannot adjust the booking.",
    "id": 141
  },
  {
    "domain": "test_day_rules",
    "question": "Which document is normally accepted as proof of identity at an IELTS test centre?",
    "options": {
      "A": "The original passport, or the ID type named in the booking",
      "B": "A student card with a photo but no expiry date shown",
      "C": "A photocopy of the passport certified at a town hall office",
      "D": "A photograph of the passport shown on a phone screen at the desk"
    },
    "answer": "A",
    "explanation": "Candidates show the original ID document that was named at booking, usually a passport. Copies and images on phones are not accepted.",
    "id": 142
  },
  {
    "domain": "test_day_rules",
    "question": "Anna's passport expired last month and she plans to show it at the centre. What is the likely outcome?",
    "options": {
      "A": "She is admitted but her result will carry a warning",
      "B": "She is admitted if she signs a declaration",
      "C": "She may be refused entry because the ID is not valid",
      "D": "She is admitted if the photograph still matches her face"
    },
    "answer": "C",
    "explanation": "Test centres require valid, unexpired ID. A candidate without acceptable ID can be turned away and the fee may not be returned.",
    "id": 143
  },
  {
    "domain": "test_day_rules",
    "question": "A candidate renewed her passport after booking the test. What should she do?",
    "options": {
      "A": "Bring the old passport as well and show both documents",
      "B": "Tell the provider so the booking details match the new document",
      "C": "Cancel the booking and start again once the new ID arrives",
      "D": "Show the new passport and say nothing to anyone at the desk"
    },
    "answer": "B",
    "explanation": "The ID on test day must match the booking. If the document has changed, the provider has to be told in advance so the record can be updated.",
    "id": 144
  },
  {
    "domain": "test_day_rules",
    "question": "What happens at registration on test day in addition to checking ID?",
    "options": {
      "A": "The candidate receives the results of an earlier test",
      "B": "The candidate is photographed and the identity is verified",
      "C": "The candidate chooses the seat and the order of the sections",
      "D": "The candidate hands in a reference letter"
    },
    "answer": "B",
    "explanation": "Centres verify identity and take a photograph of each candidate at registration, and the photograph appears on the Test Report Form.",
    "id": 145
  },
  {
    "domain": "test_day_rules",
    "question": "A candidate arrives with a mobile phone and a smartwatch. What is the correct handling?",
    "options": {
      "A": "Both are placed with other belongings away from the desk",
      "B": "Both are switched off and put on the desk beside the paper",
      "C": "The phone is silenced and kept in a jacket pocket",
      "D": "The smartwatch stays on the wrist if it just shows the time"
    },
    "answer": "A",
    "explanation": "Phones and watches may not be kept at the desk in the test room. They are stored with the other belongings before the test starts.",
    "id": 146
  },
  {
    "domain": "test_day_rules",
    "question": "Which of these items is usually permitted at the desk during a paper-based IELTS test?",
    "options": {
      "A": "A clear water bottle with the label removed",
      "B": "A bilingual dictionary",
      "C": "Rough notes made earlier",
      "D": "Personal earphones"
    },
    "answer": "A",
    "explanation": "Candidates may take only permitted items, such as ID, pencils, pens and an eraser, and many centres let them keep a clear bottle of water with the label removed.",
    "id": 147
  },
  {
    "domain": "test_day_rules",
    "question": "In a paper-based test, which writing tool is required for the Listening and Reading answer sheets?",
    "options": {
      "A": "A blue ballpoint pen",
      "B": "A pencil",
      "C": "A felt tip marker",
      "D": "A black gel pen"
    },
    "answer": "B",
    "explanation": "Listening and Reading answer sheets are read by a scanner and are completed in pencil, which also allows corrections.",
    "id": 148
  },
  {
    "domain": "test_day_rules",
    "question": "A candidate realises she wrote one Listening answer on the wrong line of the answer sheet. What should she do?",
    "options": {
      "A": "Erase it and write the answer on the correct line",
      "B": "Leave it and ask the examiner to move it to the right line",
      "C": "Ask a neighbour to compare answer lines before the transfer",
      "D": "Cross it out in ink and add a note beside the answer line"
    },
    "answer": "A",
    "explanation": "Answer sheets are completed in pencil so changes can be made. The candidate corrects the line before the transfer time ends.",
    "id": 149
  },
  {
    "domain": "test_day_rules",
    "question": "During Listening, a candidate misses an answer because of a cough in the room. What happens?",
    "options": {
      "A": "The question is removed from the marking",
      "B": "The invigilator reads the answer aloud",
      "C": "The recording is paused and that section is repeated",
      "D": "The recording continues and is played once"
    },
    "answer": "D",
    "explanation": "Each Listening recording is played once, and candidates cannot ask for it to be repeated.",
    "id": 150
  },
  {
    "domain": "test_day_rules",
    "question": "A paper-based candidate finishes Listening with answers still on the question paper. What happens next?",
    "options": {
      "A": "There is a period of about 10 minutes to copy answers to the answer sheet",
      "B": "There is no transfer time because marking starts as soon as the audio ends",
      "C": "The answers on the question paper are marked directly by examiners",
      "D": "The invigilator copies the answers onto the sheet for the candidate"
    },
    "answer": "A",
    "explanation": "In the paper-based test, 10 minutes are given at the end of Listening to transfer answers from the question paper to the answer sheet.",
    "id": 151
  },
  {
    "domain": "test_day_rules",
    "question": "How does Reading differ from Listening in the paper-based test regarding answer transfer time?",
    "options": {
      "A": "Reading answers are copied onto the sheet by the invigilator later",
      "B": "Reading has 10 extra minutes at the end, as Listening does",
      "C": "Reading has 5 extra minutes to check the answer sheet",
      "D": "No extra time, so answers go on the sheet within the 60 minutes"
    },
    "answer": "D",
    "explanation": "Candidates write Reading answers directly on the answer sheet, and the 60 minutes include the time needed to do so.",
    "id": 152
  },
  {
    "domain": "test_day_rules",
    "question": "A candidate puts her hand up because she needs a new pencil in the middle of Reading. What should the invigilator do?",
    "options": {
      "A": "Collect her paper and end her attempt for the test day",
      "B": "Provide help quietly without stopping the clock for the candidate",
      "C": "Ask her to continue in pen from now on for the rest of it",
      "D": "Stop the whole room until a pencil can be found for her"
    },
    "answer": "B",
    "explanation": "Candidates raise a hand to attract an invigilator, who can help quietly. The time continues, so she should not wait.",
    "id": 153
  },
  {
    "domain": "test_day_rules",
    "question": "Is it acceptable for candidates to talk quietly to each other while waiting for Writing papers to be handed out?",
    "options": {
      "A": "Yes, as long as the conversation is in German and quiet",
      "B": "No, communication between candidates is not allowed in the test room",
      "C": "Yes, if the talk concerns the instructions on the paper",
      "D": "Yes, when the invigilator has left the room for a moment"
    },
    "answer": "B",
    "explanation": "Candidates may not speak to one another once they are in the test room, because contact could count as malpractice.",
    "id": 154
  },
  {
    "domain": "test_day_rules",
    "question": "A candidate needs the toilet during the Reading test. What is the normal procedure?",
    "options": {
      "A": "Leave quietly and return to the seat when finished",
      "B": "Hand in the paper and leave the room for the day",
      "C": "Wait until the start of the Writing paper before asking",
      "D": "Ask the invigilator, who may escort the candidate and the time continues"
    },
    "answer": "D",
    "explanation": "Candidates may not leave the room without permission and an invigilator can arrange an escorted break. No extra time is added for the absence.",
    "id": 155
  },
  {
    "domain": "test_day_rules",
    "question": "A candidate keeps writing in Reading after the invigilator says 'stop'. What risk does she run?",
    "options": {
      "A": "Her answers are marked as normal with no further action",
      "B": "She receives an additional minute to finish the line",
      "C": "Her last answer is removed and the rest is marked",
      "D": "The behaviour can be treated as malpractice and affect her result"
    },
    "answer": "D",
    "explanation": "Continuing after the stop instruction breaks test conditions. Centres report such cases and the result may be affected.",
    "id": 156
  },
  {
    "domain": "test_day_rules",
    "question": "Can a candidate take the Writing question paper home after the test?",
    "options": {
      "A": "No, test materials stay in the room and are collected",
      "B": "Yes, when the invigilator has signed the paper first",
      "C": "Yes, once the Speaking test is complete and she is leaving",
      "D": "Yes, if she takes just the question page and leaves the rest"
    },
    "answer": "A",
    "explanation": "All question papers, answer sheets and notes belong to the test and remain in the room when the session ends.",
    "id": 157
  },
  {
    "domain": "test_day_rules",
    "question": "Which action counts as malpractice during an IELTS test?",
    "options": {
      "A": "Writing notes on the question paper",
      "B": "Copying another candidate's answers",
      "C": "Reading the instructions slowly",
      "D": "Asking an invigilator for a pencil"
    },
    "answer": "B",
    "explanation": "Copying, passing information, impersonation and using banned devices are malpractice, while asking for practical help from an invigilator is allowed.",
    "id": 158
  },
  {
    "domain": "test_day_rules",
    "question": "Someone else attends the test in place of the registered candidate. How is this treated?",
    "options": {
      "A": "As a valid substitution if the full fee has been paid",
      "B": "As a reason to postpone the test by one week at no cost",
      "C": "As impersonation, risking cancelled results and a ban",
      "D": "As a clerical error that is fixed at registration on the day"
    },
    "answer": "C",
    "explanation": "Taking a test for another person is a serious breach. The provider can cancel results, ban the people involved and inform institutions.",
    "id": 159
  },
  {
    "domain": "test_day_rules",
    "question": "A candidate is found with a phone in his pocket during Writing. What may happen?",
    "options": {
      "A": "He loses one band in Writing and the result is issued",
      "B": "The phone is returned and the test continues unchanged for him",
      "C": "He is given a warning and a few minutes of extra time",
      "D": "The candidate may be disqualified and the result cancelled"
    },
    "answer": "D",
    "explanation": "A device in the test room breaks the rules even when not used. Centres can disqualify the candidate and the result may be cancelled.",
    "id": 160
  },
  {
    "domain": "test_day_rules",
    "question": "What may happen to the results of a candidate whose conduct is judged to be malpractice?",
    "options": {
      "A": "They can be cancelled and reported to receiving institutions",
      "B": "They are delayed by two weeks while the case is reviewed",
      "C": "They are issued with a note and the candidate may retake free",
      "D": "They are lowered by one band and issued with a short remark"
    },
    "answer": "A",
    "explanation": "If malpractice is confirmed, the provider can cancel the results and has the right to report the case to institutions that receive them.",
    "id": 161
  },
  {
    "domain": "test_day_rules",
    "question": "Which part of the test is taken on a different day for many paper-based candidates?",
    "options": {
      "A": "Writing",
      "B": "Listening",
      "C": "Reading",
      "D": "Speaking"
    },
    "answer": "D",
    "explanation": "Listening, Reading and Writing follow one another on the same day, while Speaking may be held on the same day or up to a week before or after.",
    "id": 162
  },
  {
    "domain": "test_day_rules",
    "question": "In what order are the paper-based written parts taken on test day?",
    "options": {
      "A": "Reading, Writing, then Listening, with a short break in between",
      "B": "Writing, Listening, then Reading, with no breaks between them",
      "C": "Listening, Reading, then Writing, without breaks between them",
      "D": "Listening, Writing, then Reading, with a long break midway"
    },
    "answer": "C",
    "explanation": "The three written parts are taken in the sequence Listening, Reading and Writing on one day without breaks.",
    "id": 163
  },
  {
    "domain": "test_day_rules",
    "question": "How long is the IELTS Speaking test?",
    "options": {
      "A": "About 25 to 30 minutes",
      "B": "About 11 to 14 minutes",
      "C": "About 5 to 7 minutes",
      "D": "About 45 to 60 minutes"
    },
    "answer": "B",
    "explanation": "The Speaking test is a face to face interview with an examiner and lasts about 11 to 14 minutes.",
    "id": 164
  },
  {
    "domain": "test_day_rules",
    "question": "How many minutes does the Writing test last for both tasks together?",
    "options": {
      "A": "45 minutes",
      "B": "75 minutes",
      "C": "60 minutes",
      "D": "90 minutes"
    },
    "answer": "C",
    "explanation": "Writing lasts 60 minutes with two tasks. It is recommended to give about 20 minutes to Task 1 and about 40 to Task 2.",
    "id": 165
  },
  {
    "domain": "test_day_rules",
    "question": "A candidate asks an invigilator to explain the meaning of a word in a Reading passage. What response is correct?",
    "options": {
      "A": "The invigilator gives a simple German translation of the word",
      "B": "The invigilator cannot explain content, so she continues alone",
      "C": "The invigilator reads the sentence aloud again to the candidate",
      "D": "The invigilator allows a dictionary to be used for that word"
    },
    "answer": "B",
    "explanation": "Invigilators can answer practical questions but may not help with the content of any question or text.",
    "id": 166
  },
  {
    "domain": "test_day_rules",
    "question": "A candidate cannot hear the recording clearly because of a faulty speaker. What should she do?",
    "options": {
      "A": "Ask the candidate next to her for the missed words",
      "B": "Raise a hand immediately so the invigilator can respond",
      "C": "Stand up and move closer to the speaker at the front",
      "D": "Wait until the end and then submit a written complaint"
    },
    "answer": "B",
    "explanation": "Problems that affect the test should be reported at the time, so an invigilator can respond before the recording continues.",
    "id": 167
  },
  {
    "domain": "test_day_rules",
    "question": "A candidate has a physical disability and needs a larger print paper. When should she tell the provider?",
    "options": {
      "A": "At the start of the Speaking test, to the examiner in person",
      "B": "On the morning of the test, at registration at the centre",
      "C": "After the test, together with an appeal against the result",
      "D": "At booking or well before the test, with evidence"
    },
    "answer": "D",
    "explanation": "Special arrangements need advance notice and usually evidence, so the centre can prepare materials before the day.",
    "id": 168
  },
  {
    "domain": "test_day_rules",
    "question": "A candidate has dyslexia and wants extra time. What is the correct route?",
    "options": {
      "A": "Request special arrangements with evidence before test day",
      "B": "Write the request in the margin of the answer sheet itself",
      "C": "Ask the invigilator on the day of the test to add some time",
      "D": "Choose the Speaking test and skip the written parts of it"
    },
    "answer": "A",
    "explanation": "Reasonable adjustments are agreed in advance with the provider after documentation has been reviewed, rather than on the day.",
    "id": 169
  },
  {
    "domain": "test_day_rules",
    "question": "A candidate falls ill with a fever the night before the test. What should she do first?",
    "options": {
      "A": "Wait for the results and apply for a refund after that",
      "B": "Send a friend to take the test in her place that day",
      "C": "Contact the provider as soon as possible about the options",
      "D": "Attend and tell the examiner about the illness afterwards"
    },
    "answer": "C",
    "explanation": "Candidates who cannot attend should tell the provider early. Policies on transfers and refunds vary and a medical certificate may be requested.",
    "id": 170
  },
  {
    "domain": "test_day_rules",
    "question": "A candidate arrives 40 minutes after the registration time. What is likely?",
    "options": {
      "A": "She is admitted and given the time that she missed in full",
      "B": "She is admitted for Writing but not the other parts",
      "C": "She may be refused entry as the procedures have started",
      "D": "She is placed in the next sitting at no extra cost"
    },
    "answer": "C",
    "explanation": "Candidates must be registered before the test begins. Late arrivals can be denied entry and may lose the fee.",
    "id": 171
  },
  {
    "domain": "test_day_rules",
    "question": "Which part of the Speaking test day procedure is the same as the written test day?",
    "options": {
      "A": "The candidate sits in a large room with other candidates",
      "B": "The candidate transfers answers to a sheet",
      "C": "ID is checked and a photograph is taken",
      "D": "The candidate uses a pencil"
    },
    "answer": "C",
    "explanation": "ID checking and photographs apply to every part of the IELTS test, including Speaking, which is carried out one to one.",
    "id": 172
  },
  {
    "domain": "test_day_rules",
    "question": "Who conducts the Speaking test?",
    "options": {
      "A": "The invigilator of the written test",
      "B": "A computer program that reads out prompts and records answers",
      "C": "A group of candidates in turn",
      "D": "A certified examiner in a one to one interview"
    },
    "answer": "D",
    "explanation": "Speaking is a face to face interview between the candidate and a certified examiner, and it is recorded.",
    "id": 173
  },
  {
    "domain": "test_day_rules",
    "question": "Can candidates ask to see their marked answer sheets after the results are issued?",
    "options": {
      "A": "Yes, at the centre within a week of the test date",
      "B": "No, but they may apply for an enquiry on results",
      "C": "Yes, a scanned copy is sent to her by email later",
      "D": "Yes, for the Listening and Reading answers of her test"
    },
    "answer": "B",
    "explanation": "Marked scripts are not returned. A candidate who doubts a result may ask the centre for an enquiry on results, which is a re-mark of the script.",
    "id": 174
  },
  {
    "domain": "test_day_rules",
    "question": "A candidate believes her Writing band is too low. Which option exists?",
    "options": {
      "A": "Send her own copy of the script to the university",
      "B": "Apply for an enquiry on results at the test centre",
      "C": "Retake just the Writing part on the next day",
      "D": "Ask the examiner of her Speaking test to re-mark it"
    },
    "answer": "B",
    "explanation": "An enquiry on results allows a candidate to ask for a re-mark of one or more skills within the period set by the provider.",
    "id": 175
  },
  {
    "domain": "test_day_rules",
    "question": "What document do candidates receive to show their IELTS results?",
    "options": {
      "A": "A certificate of enrolment",
      "B": "A provisional diploma",
      "C": "A pass letter",
      "D": "A Test Report Form"
    },
    "answer": "D",
    "explanation": "The Test Report Form lists each skill band and the overall band, and carries the candidate's photograph.",
    "id": 176
  },
  {
    "domain": "test_day_rules",
    "question": "Which details appear on a Test Report Form?",
    "options": {
      "A": "The overall band and the candidate's own signature",
      "B": "The marked answer sheets and the examiner's written remarks",
      "C": "Four skill bands, the overall band and the candidate's photograph",
      "D": "A pass or fail result with a percentage score shown"
    },
    "answer": "C",
    "explanation": "The Test Report Form gives bands for Listening, Reading, Writing and Speaking, the overall band, and a photograph for identification.",
    "id": 177
  },
  {
    "domain": "test_day_rules",
    "question": "A candidate wants to know how long results can be used. What is a good answer?",
    "options": {
      "A": "Results are valid for life once they have been issued",
      "B": "Results are valid for 30 days from the day of the test",
      "C": "IELTS advises not accepting results over two years old",
      "D": "Results are valid until the date of the next test sitting"
    },
    "answer": "C",
    "explanation": "Results are normally considered valid for two years from the test date, though each institution sets its own policy.",
    "id": 178
  },
  {
    "domain": "test_day_rules",
    "question": "A candidate forgot to bring a pencil to a paper-based Listening and Reading session. What is the likely outcome?",
    "options": {
      "A": "She writes with a pen and it is accepted by the scanner",
      "B": "The centre may provide one, but she should bring her own",
      "C": "The test is moved to another day at no extra charge",
      "D": "She uses a pencil borrowed quietly from a neighbour"
    },
    "answer": "B",
    "explanation": "Candidates are told to bring their own pencils and erasers. Centres can often supply a pencil but it is not a right.",
    "id": 179
  },
  {
    "domain": "test_day_rules",
    "question": "Which statement about breaks in the paper-based Listening, Reading and Writing session is correct?",
    "options": {
      "A": "There is a 30 minute lunch break after Reading",
      "B": "There is a 10 minute break after Listening",
      "C": "Each part is held on a separate day",
      "D": "There is no break between the three parts"
    },
    "answer": "D",
    "explanation": "Listening, Reading and Writing follow each other with no break, which makes the session about 2 hours 40 minutes in length.",
    "id": 180
  },
  {
    "domain": "test_day_rules",
    "question": "A candidate wants to use her own headphones in the computer-delivered Listening test. What is the position?",
    "options": {
      "A": "Personal headphones are accepted if wired",
      "B": "Any headphones are allowed after inspection",
      "C": "Headphones are optional and the speaker is used",
      "D": "The centre supplies the headphones"
    },
    "answer": "D",
    "explanation": "In the computer-delivered test the centre supplies the headphones, and personal electronics are not allowed at the desk.",
    "id": 181
  },
  {
    "domain": "test_day_rules",
    "question": "What should a candidate do if she notices another candidate cheating?",
    "options": {
      "A": "Tell the invigilator quietly by raising her hand",
      "B": "Wait until the test is over and speak to the examiner",
      "C": "Ignore it because it does not affect her score",
      "D": "Tell the other candidate to stop talking"
    },
    "answer": "A",
    "explanation": "Reporting concerns to an invigilator lets staff investigate without disturbing the others. Candidates do not deal with it on their own.",
    "id": 182
  },
  {
    "domain": "test_day_rules",
    "question": "A candidate leaves the room during the Writing test without permission. What can result?",
    "options": {
      "A": "The candidate resumes with a short time penalty added",
      "B": "The candidate is allowed to finish the task in the corridor",
      "C": "The candidate may not be allowed back and the case may be reported",
      "D": "The time is paused until the candidate returns to the room"
    },
    "answer": "C",
    "explanation": "Leaving the room without permission breaks test rules and can end the attempt. Centres report such cases to the provider.",
    "id": 183
  },
  {
    "domain": "test_day_rules",
    "question": "Which of these statements about IELTS UKVI test day is correct?",
    "options": {
      "A": "The Speaking test is replaced by a written task for visas",
      "B": "The test is shorter than the standard version by a section",
      "C": "Candidates may use a dictionary in the Reading section",
      "D": "The ID and conduct rules are the same, with extra checks"
    },
    "answer": "D",
    "explanation": "UKVI versions use the same format and test day rules, and providers add checks for visa purposes.",
    "id": 184
  },
  {
    "domain": "test_day_rules",
    "question": "A centre offers a test date by email and the candidate wants to confirm it. What does the confirmation usually give?",
    "options": {
      "A": "The names of the other candidates",
      "B": "The date, time, venue and what to bring",
      "C": "The exact result date for each skill",
      "D": "The questions to be used on that day"
    },
    "answer": "B",
    "explanation": "The confirmation message lists logistics such as the date, time, venue and ID requirements, not content of the test.",
    "id": 185
  },
  {
    "domain": "test_day_rules",
    "question": "What does an invigilator do when she collects the Writing scripts?",
    "options": {
      "A": "Counts them and checks each candidate handed one in",
      "B": "Allows candidates to keep the first task for revision",
      "C": "Marks the scripts on the spot and posts the bands later",
      "D": "Asks candidates to add a second draft to the scripts"
    },
    "answer": "A",
    "explanation": "The invigilator collects all materials, counts them and secures them for the test centre. No marking is done on site.",
    "id": 186
  },
  {
    "domain": "test_day_rules",
    "question": "In what form are candidates told their Speaking test time?",
    "options": {
      "A": "By the examiner, on the morning of the written test day",
      "B": "By posting the time on the door of the centre",
      "C": "By a message after the written test",
      "D": "By the centre, on a time set after booking"
    },
    "answer": "D",
    "explanation": "Centres give the candidate a time for Speaking, which can be on the same day or on a different day close to the written session.",
    "id": 187
  },
  {
    "domain": "test_day_rules",
    "question": "Why must candidates leave electronic devices outside the test room?",
    "options": {
      "A": "To keep the room quiet during the Speaking test as well",
      "B": "To save electricity in the test room throughout the day",
      "C": "To prevent copying of test content or receiving help",
      "D": "To make the test shorter for candidates in the afternoon"
    },
    "answer": "C",
    "explanation": "Electronic devices can capture or share test content, so they are not permitted in the room and must be stored in advance.",
    "id": 188
  },
  {
    "domain": "test_day_rules",
    "question": "A candidate writes her answers for Writing Task 2 on scrap paper handed out for notes. How will it be treated?",
    "options": {
      "A": "The scrap paper is added as a second draft",
      "B": "The scrap paper is marked if it is signed",
      "C": "The scrap paper is marked with the answer sheet",
      "D": "Scrap paper is ignored by the examiner"
    },
    "answer": "D",
    "explanation": "Examiners assess only the Writing answer sheet. Anything on rough paper is not marked and may be taken in with the scripts.",
    "id": 189
  },
  {
    "domain": "test_day_rules",
    "question": "Candidates may write on the question paper during Reading. How is that text treated?",
    "options": {
      "A": "It is not marked; the answer sheet counts",
      "B": "It is marked if it is underlined",
      "C": "It is marked if it is a complete word",
      "D": "It is read by the examiner if it is signed"
    },
    "answer": "A",
    "explanation": "Notes on the question paper help working, but only the answer sheet is scored.",
    "id": 190
  },
  {
    "domain": "test_day_rules",
    "question": "A candidate arrives with an ID that shows a different nationality than on her booking. What is the best advice?",
    "options": {
      "A": "Take the test and fix the record with the university later",
      "B": "Change the nationality on the answer sheet at registration",
      "C": "Check the ID details with the provider before test day",
      "D": "Show the booking email and expect to be admitted anyway"
    },
    "answer": "C",
    "explanation": "ID details should match the booking record. Different details can cause refusal, so the provider should be contacted before the day.",
    "id": 191
  },
  {
    "domain": "test_day_rules",
    "question": "Which statement about food and drink in the test room is the best summary?",
    "options": {
      "A": "Rules vary, so follow the booking confirmation",
      "B": "Hot drinks are provided by the centre in the break",
      "C": "Any drink is allowed if the cup has a lid on it",
      "D": "Food is allowed at the desk during the Reading section"
    },
    "answer": "A",
    "explanation": "Centres set their own detailed rules on food and drink, and candidates should follow the guidance supplied by their centre.",
    "id": 192
  },
  {
    "domain": "test_day_rules",
    "question": "A candidate suffers a sudden nosebleed during Listening. What is the right response?",
    "options": {
      "A": "Raise a hand so the invigilator can help and note the incident",
      "B": "Ask the next candidate for assistance with the bleeding",
      "C": "Leave the room and return to the desk at the end",
      "D": "Continue silently and report it to the examiner afterwards"
    },
    "answer": "A",
    "explanation": "Invigilators can deal with sudden problems and record the incident, which could support a later request for consideration.",
    "id": 193
  },
  {
    "domain": "test_day_rules",
    "question": "Where is the Test Report Form usually sent when a candidate asks for results to go to an institution?",
    "options": {
      "A": "By the receiving institution requesting it from IELTS in person",
      "B": "Through the candidate's own scan",
      "C": "Directly from the provider, in electronic or paper form",
      "D": "By the examiner at the test centre"
    },
    "answer": "C",
    "explanation": "Candidates can nominate institutions and the provider sends the results directly, which institutions can then verify.",
    "id": 194
  },
  {
    "domain": "test_day_rules",
    "question": "A candidate asks whether she can see her results by phone on the morning they come out. What is the usual rule?",
    "options": {
      "A": "Results are posted on a public board at the test centre",
      "B": "Providers use set channels such as online, not telephone",
      "C": "Results are given on the telephone after answering questions",
      "D": "Results are told to her by the examiner of the Speaking test"
    },
    "answer": "B",
    "explanation": "Providers publish results through secure channels rather than by phone, so that the identity of the receiver is protected.",
    "id": 195
  },
  {
    "domain": "test_day_rules",
    "question": "A candidate wants to take the same IELTS test again after a poor Writing score. What should she know?",
    "options": {
      "A": "She needs permission from the first examiner to sit again",
      "B": "She may rebook just the Writing part at no extra cost",
      "C": "She must book a new test and will get new results",
      "D": "She has to wait one year before she can retake the test"
    },
    "answer": "C",
    "explanation": "IELTS allows candidates to re-sit as often as they wish by booking again. A new sitting gives a new set of scores.",
    "id": 196
  },
  {
    "domain": "test_day_rules",
    "question": "A candidate leaves her candidate number off the Listening answer sheet. Why is that a problem?",
    "options": {
      "A": "Her Speaking band is lowered by half a band in the report",
      "B": "The scanner skips her Reading answers as well as Listening",
      "C": "Her ID document is cancelled on the spot by the invigilator",
      "D": "The sheet may not be matched to her, which can delay or risk her result"
    },
    "answer": "D",
    "explanation": "Answer sheets are linked to candidates by number and details. Missing details make matching difficult, so the result can be delayed or even lost.",
    "id": 197
  },
  {
    "domain": "test_day_rules",
    "question": "In which language does the invigilator give the instructions at an IELTS centre in Germany?",
    "options": {
      "A": "In English, with no translation for candidates",
      "B": "In German, because the test is held in Germany",
      "C": "In the candidate's native language when requested",
      "D": "In English and German, with a printed translation"
    },
    "answer": "A",
    "explanation": "IELTS is an English test and instructions are given in English throughout, whatever the country where the centre is located.",
    "id": 198
  },
  {
    "domain": "test_day_rules",
    "question": "The invigilator reads out instructions before the papers are opened. What should candidates do?",
    "options": {
      "A": "Listen closely, since rules and timing are explained",
      "B": "Fill in the answer sheet header after the test is over",
      "C": "Start reading the paper quietly to save some time later",
      "D": "Ask to skip them because she has taken IELTS before"
    },
    "answer": "A",
    "explanation": "Instructions cover rules, timing and how to complete the answer sheet. Starting early breaks test conditions and missing details can cost marks.",
    "id": 199
  },
  {
    "domain": "test_day_rules",
    "question": "A candidate needs to move her Speaking appointment the day before it takes place. What is the best step?",
    "options": {
      "A": "Skip the appointment and ask for a refund later",
      "B": "Contact the provider at once, as policy and fees vary",
      "C": "Send the examiner a message through social media",
      "D": "Arrive at the old time and ask the examiner to move it"
    },
    "answer": "B",
    "explanation": "Speaking times are managed by the centre and provider, and late changes are not guaranteed. Policies, deadlines and fees differ.",
    "id": 200
  },
  {
    "domain": "band_scoring",
    "question": "A candidate receives these skill bands: Listening 7, Reading 6.5, Writing 6 and Speaking 6.5. What overall band appears on the Test Report Form?",
    "options": {
      "A": "Overall band 7.5",
      "B": "Overall band 6.5",
      "C": "Overall band 6.0",
      "D": "Overall band 7.0"
    },
    "answer": "B",
    "explanation": "The four bands add up to 26, so the average is 6.5. IELTS rounds an average ending in .25 up to the next half band and one ending in .75 up to the next whole band, so the reported overall band is 6.5.",
    "id": 201
  },
  {
    "domain": "band_scoring",
    "question": "Test Report Form extract: L 6 | R 6 | W 6 | S 7. Which overall band should be printed beside these four results?",
    "options": {
      "A": "6.5, because 6.25 rounds up to the next half band",
      "B": "6.0, because the average is cut down to the half band below",
      "C": "7.5, because the lowest skill band sets the overall result",
      "D": "7.0, because any leftover decimal pushes it up a whole band"
    },
    "answer": "A",
    "explanation": "The four bands add up to 25, so the average is 6.25. IELTS rounds an average ending in .25 up to the next half band and one ending in .75 up to the next whole band, so the reported overall band is 6.5.",
    "id": 202
  },
  {
    "domain": "band_scoring",
    "question": "After a test in Germany, a candidate reads her skill results as Speaking 6.5, Writing 6.5, Reading 7 and Listening 7.5. Which overall band does the average produce?",
    "options": {
      "A": "Overall band 7.0",
      "B": "Overall band 6.5",
      "C": "Overall band 8.0",
      "D": "Overall band 6.0"
    },
    "answer": "A",
    "explanation": "The four bands add up to 27.5, so the average is 6.875. IELTS rounds an average ending in .25 up to the next half band and one ending in .75 up to the next whole band, so the reported overall band is 7.0.",
    "id": 203
  },
  {
    "domain": "band_scoring",
    "question": "Jonas wants to check his own result before the report arrives. His skills are Listening 5.5, Reading 6, Writing 5, Speaking 6.5. What overall band will IELTS report?",
    "options": {
      "A": "5.5, because the average is cut down to the half band below",
      "B": "7.0, because the two strongest skills are averaged",
      "C": "5.0, because the decimal part is simply dropped",
      "D": "6.0, because an average of 5.75 rounds up to the next whole band"
    },
    "answer": "D",
    "explanation": "The four bands add up to 23, so the average is 5.75. IELTS rounds an average ending in .25 up to the next half band and one ending in .75 up to the next whole band, so the reported overall band is 6.0.",
    "id": 204
  },
  {
    "domain": "band_scoring",
    "question": "A candidate receives these skill bands: Listening 8, Reading 7.5, Writing 7 and Speaking 7.5. What overall band appears on the Test Report Form?",
    "options": {
      "A": "Overall band 8.0",
      "B": "Overall band 8.5",
      "C": "Overall band 7.5",
      "D": "Overall band 7.0"
    },
    "answer": "C",
    "explanation": "The four bands add up to 30, so the average is 7.5. IELTS rounds an average ending in .25 up to the next half band and one ending in .75 up to the next whole band, so the reported overall band is 7.5.",
    "id": 205
  },
  {
    "domain": "band_scoring",
    "question": "Test Report Form extract: L 6.5 | R 6.5 | W 6 | S 6. Which overall band should be printed beside these four results?",
    "options": {
      "A": "6.0, because the decimal part is simply dropped",
      "B": "7.5, because the lowest skill band sets the overall result",
      "C": "7.0, because any leftover decimal pushes it up a whole band",
      "D": "6.5, because 6.25 rounds up to the next half band"
    },
    "answer": "D",
    "explanation": "The four bands add up to 25, so the average is 6.25. IELTS rounds an average ending in .25 up to the next half band and one ending in .75 up to the next whole band, so the reported overall band is 6.5.",
    "id": 206
  },
  {
    "domain": "band_scoring",
    "question": "After a test in Germany, a candidate reads her skill results as Speaking 7.5, Writing 6.5, Reading 7 and Listening 7. Which overall band does the average produce?",
    "options": {
      "A": "Overall band 7.0",
      "B": "Overall band 7.5",
      "C": "Overall band 6.5",
      "D": "Overall band 8.0"
    },
    "answer": "A",
    "explanation": "The four bands add up to 28, so the average is 7.0. IELTS rounds an average ending in .25 up to the next half band and one ending in .75 up to the next whole band, so the reported overall band is 7.0.",
    "id": 207
  },
  {
    "domain": "band_scoring",
    "question": "Jonas wants to check his own result before the report arrives. His skills are Listening 5, Reading 5.5, Writing 5.5, Speaking 6. What overall band will IELTS report?",
    "options": {
      "A": "5.5, because an average of 5.5 needs no rounding",
      "B": "6.5, because the highest skill band sets the overall result",
      "C": "5.0, because the decimal part is simply dropped",
      "D": "6.0, because the average goes to the nearest whole number"
    },
    "answer": "A",
    "explanation": "The four bands add up to 22, so the average is 5.5. IELTS rounds an average ending in .25 up to the next half band and one ending in .75 up to the next whole band, so the reported overall band is 5.5.",
    "id": 208
  },
  {
    "domain": "band_scoring",
    "question": "A candidate receives these skill bands: Listening 8.5, Reading 8, Writing 7.5 and Speaking 8. What overall band appears on the Test Report Form?",
    "options": {
      "A": "Overall band 7.5",
      "B": "Overall band 8.5",
      "C": "Overall band 8.0",
      "D": "Overall band 9.0"
    },
    "answer": "C",
    "explanation": "The four bands add up to 32, so the average is 8.0. IELTS rounds an average ending in .25 up to the next half band and one ending in .75 up to the next whole band, so the reported overall band is 8.0.",
    "id": 209
  },
  {
    "domain": "band_scoring",
    "question": "Test Report Form extract: L 6 | R 6.5 | W 5.5 | S 6.5. Which overall band should be printed beside these four results?",
    "options": {
      "A": "7.0, because any leftover decimal pushes it up a whole band",
      "B": "6.5, because the average is lifted to the next half band above",
      "C": "6.0, because 6.125 rounds down to the whole band",
      "D": "5.5, because the two strongest skills are averaged"
    },
    "answer": "C",
    "explanation": "The four bands add up to 24.5, so the average is 6.125. IELTS rounds an average ending in .25 up to the next half band and one ending in .75 up to the next whole band, so the reported overall band is 6.0.",
    "id": 210
  },
  {
    "domain": "band_scoring",
    "question": "After a test in Germany, a candidate reads her skill results as Speaking 7, Writing 7, Reading 8 and Listening 7.5. Which overall band does the average produce?",
    "options": {
      "A": "Overall band 8.0",
      "B": "Overall band 7.0",
      "C": "Overall band 8.5",
      "D": "Overall band 7.5"
    },
    "answer": "D",
    "explanation": "The four bands add up to 29.5, so the average is 7.375. IELTS rounds an average ending in .25 up to the next half band and one ending in .75 up to the next whole band, so the reported overall band is 7.5.",
    "id": 211
  },
  {
    "domain": "band_scoring",
    "question": "Jonas wants to check his own result before the report arrives. His skills are Listening 6, Reading 5.5, Writing 6, Speaking 5.5. What overall band will IELTS report?",
    "options": {
      "A": "6.0, because an average of 5.75 rounds up to the next whole band",
      "B": "5.5, because the average is cut down to the half band below",
      "C": "7.0, because the overall band follows the Writing band",
      "D": "5.0, since the fraction is just removed"
    },
    "answer": "A",
    "explanation": "The four bands add up to 23, so the average is 5.75. IELTS rounds an average ending in .25 up to the next half band and one ending in .75 up to the next whole band, so the reported overall band is 6.0.",
    "id": 212
  },
  {
    "domain": "band_scoring",
    "question": "A candidate receives these skill bands: Listening 6.5, Reading 7, Writing 7 and Speaking 7.5. What overall band appears on the Test Report Form?",
    "options": {
      "A": "Overall band 8.0",
      "B": "Overall band 7.0",
      "C": "Overall band 6.5",
      "D": "Overall band 7.5"
    },
    "answer": "B",
    "explanation": "The four bands add up to 28, so the average is 7.0. IELTS rounds an average ending in .25 up to the next half band and one ending in .75 up to the next whole band, so the reported overall band is 7.0.",
    "id": 213
  },
  {
    "domain": "band_scoring",
    "question": "Test Report Form extract: L 4.5 | R 5 | W 5.5 | S 5. Which overall band should be printed beside these four results?",
    "options": {
      "A": "6.0, because the two strongest skills are averaged",
      "B": "5.5, because the overall band follows the Writing band",
      "C": "5.0, because 5.0 needs no rounding",
      "D": "4.5, since only the best two skills count"
    },
    "answer": "C",
    "explanation": "The four bands add up to 20, so the average is 5.0. IELTS rounds an average ending in .25 up to the next half band and one ending in .75 up to the next whole band, so the reported overall band is 5.0.",
    "id": 214
  },
  {
    "domain": "band_scoring",
    "question": "After a test in Germany, a candidate reads her skill results as Speaking 6.5, Writing 6.5, Reading 6 and Listening 7. Which overall band does the average produce?",
    "options": {
      "A": "Overall band 6.0",
      "B": "Overall band 7.0",
      "C": "Overall band 6.5",
      "D": "Overall band 7.5"
    },
    "answer": "C",
    "explanation": "The four bands add up to 26, so the average is 6.5. IELTS rounds an average ending in .25 up to the next half band and one ending in .75 up to the next whole band, so the reported overall band is 6.5.",
    "id": 215
  },
  {
    "domain": "band_scoring",
    "question": "Jonas wants to check his own result before the report arrives. His skills are Listening 8, Reading 8, Writing 7, Speaking 8. What overall band will IELTS report?",
    "options": {
      "A": "7.0, as the leftover decimal is ignored",
      "B": "8.0, because an average of 7.75 rounds up to the next whole band",
      "C": "9.0, as the top two bands set the result",
      "D": "7.5, since the result always goes down to the nearest half band"
    },
    "answer": "B",
    "explanation": "The four bands add up to 31, so the average is 7.75. IELTS rounds an average ending in .25 up to the next half band and one ending in .75 up to the next whole band, so the reported overall band is 8.0.",
    "id": 216
  },
  {
    "domain": "band_scoring",
    "question": "A candidate receives these skill bands: Listening 6.5, Reading 6, Writing 5.5 and Speaking 6. What overall band appears on the Test Report Form?",
    "options": {
      "A": "Overall band 5.5",
      "B": "Overall band 6.5",
      "C": "Overall band 7.0",
      "D": "Overall band 6.0"
    },
    "answer": "D",
    "explanation": "The four bands add up to 24, so the average is 6.0. IELTS rounds an average ending in .25 up to the next half band and one ending in .75 up to the next whole band, so the reported overall band is 6.0.",
    "id": 217
  },
  {
    "domain": "band_scoring",
    "question": "Test Report Form extract: L 7.5 | R 7.5 | W 6.5 | S 7. Which overall band should be printed beside these four results?",
    "options": {
      "A": "6.5, because the highest skill band sets the overall result",
      "B": "8.0, since every decimal raises the result to the next whole band",
      "C": "7.0, because 7.125 rounds down to the whole band",
      "D": "7.5, because the average is lifted to the next half band above"
    },
    "answer": "C",
    "explanation": "The four bands add up to 28.5, so the average is 7.125. IELTS rounds an average ending in .25 up to the next half band and one ending in .75 up to the next whole band, so the reported overall band is 7.0.",
    "id": 218
  },
  {
    "domain": "band_scoring",
    "question": "After a test in Germany, a candidate reads her skill results as Speaking 6.5, Writing 5.5, Reading 5.5 and Listening 5.5. Which overall band does the average produce?",
    "options": {
      "A": "Overall band 7.0",
      "B": "Overall band 6.0",
      "C": "Overall band 5.5",
      "D": "Overall band 5.0"
    },
    "answer": "B",
    "explanation": "The four bands add up to 23, so the average is 5.75. IELTS rounds an average ending in .25 up to the next half band and one ending in .75 up to the next whole band, so the reported overall band is 6.0.",
    "id": 219
  },
  {
    "domain": "band_scoring",
    "question": "Jonas wants to check his own result before the report arrives. His skills are Listening 6, Reading 7, Writing 6, Speaking 6.5. What overall band will IELTS report?",
    "options": {
      "A": "7.0, as a fraction always lifts the result by a full band",
      "B": "6.0, as the mean is lowered to the half band beneath",
      "C": "6.5, because an average of 6.375 rounds up to the half band",
      "D": "7.5, because the weakest two skills are left out"
    },
    "answer": "C",
    "explanation": "The four bands add up to 25.5, so the average is 6.375. IELTS rounds an average ending in .25 up to the next half band and one ending in .75 up to the next whole band, so the reported overall band is 6.5.",
    "id": 220
  },
  {
    "domain": "band_scoring",
    "question": "A university asks for an overall band of exactly 6.5 on the report. Which set of skill bands produces that overall result?",
    "options": {
      "A": "L 7.5, R 6, W 6.5, S 7.5",
      "B": "L 8, R 5.5, W 6.5, S 6",
      "C": "L 6.5, R 8, W 7, S 5.5",
      "D": "L 8, R 7, W 6, S 7"
    },
    "answer": "B",
    "explanation": "Only the set L 8, R 5.5, W 6.5, S 6 averages 6.5, which rounds to 6.5. The other sets average 6.75, 6.875, 7.0, and each of those rounds to a different overall band.",
    "id": 221
  },
  {
    "domain": "band_scoring",
    "question": "A university asks for an overall band of exactly 7.0 on the report. Which set of skill bands produces that overall result?",
    "options": {
      "A": "L 6.5, R 8, W 6.5, S 7.5",
      "B": "L 7.5, R 7, W 6, S 5.5",
      "C": "L 5, R 8, W 7.5, S 5.5",
      "D": "L 5, R 7.5, W 8, S 5.5"
    },
    "answer": "A",
    "explanation": "Only the set L 6.5, R 8, W 6.5, S 7.5 averages 7.125, which rounds to 7.0. The other sets average 6.5, 6.5, 6.5, and each of those rounds to a different overall band.",
    "id": 222
  },
  {
    "domain": "band_scoring",
    "question": "A university asks for an overall band of exactly 6.0 on the report. Which set of skill bands produces that overall result?",
    "options": {
      "A": "L 7.5, R 6, W 5, S 5",
      "B": "L 7, R 7, W 6.5, S 5",
      "C": "L 6.5, R 5.5, W 6, S 8",
      "D": "L 8, R 5, W 7, S 5.5"
    },
    "answer": "A",
    "explanation": "Only the set L 7.5, R 6, W 5, S 5 averages 5.875, which rounds to 6.0. The other sets average 6.5, 6.375, 6.375, and each of those rounds to a different overall band.",
    "id": 223
  },
  {
    "domain": "band_scoring",
    "question": "A university asks for an overall band of exactly 7.5 on the report. Which set of skill bands produces that overall result?",
    "options": {
      "A": "L 8, R 8, W 5, S 7.5",
      "B": "L 7, R 6, W 7.5, S 7.5",
      "C": "L 7, R 6, W 8, S 8",
      "D": "L 7.5, R 8, W 7.5, S 5"
    },
    "answer": "C",
    "explanation": "Only the set L 7, R 6, W 8, S 8 averages 7.25, which rounds to 7.5. The other sets average 7.125, 7.0, 7.0, and each of those rounds to a different overall band.",
    "id": 224
  },
  {
    "domain": "band_scoring",
    "question": "A university asks for an overall band of exactly 5.5 on the report. Which set of skill bands produces that overall result?",
    "options": {
      "A": "L 6, R 6.5, W 6, S 5",
      "B": "L 5.5, R 5, W 6.5, S 7",
      "C": "L 5, R 5, W 5.5, S 6",
      "D": "L 5, R 7, W 7, S 5"
    },
    "answer": "C",
    "explanation": "Only the set L 5, R 5, W 5.5, S 6 averages 5.375, which rounds to 5.5. The other sets average 5.875, 6.0, 6.0, and each of those rounds to a different overall band.",
    "id": 225
  },
  {
    "domain": "band_scoring",
    "question": "Four candidates compare results, and only one of them ends with an overall 6.5. Which set of skill bands is that candidate's?",
    "options": {
      "A": "L 8, R 6, W 6, S 7.5",
      "B": "L 7.5, R 7.5, W 6.5, S 5",
      "C": "L 5, R 6, W 8, S 8",
      "D": "L 5.5, R 7.5, W 7.5, S 7.5"
    },
    "answer": "B",
    "explanation": "Only the set L 7.5, R 7.5, W 6.5, S 5 averages 6.625, which rounds to 6.5. The other sets average 6.75, 6.875, 7.0, and each of those rounds to a different overall band.",
    "id": 226
  },
  {
    "domain": "band_scoring",
    "question": "The four skill bands add up to 23.0. What overall band does IELTS report for that total?",
    "options": {
      "A": "7.0, because the lowest skill band sets the overall result",
      "B": "5.5, since the result always goes down to the nearest half band",
      "C": "6.0, because an average of 5.75 rounds up to the next whole band",
      "D": "5.0, because nothing is added for the decimal"
    },
    "answer": "C",
    "explanation": "The total divided by four gives 5.75. Averages ending in .25 move up to the next half band and those ending in .75 move up to the next whole band, so the reported overall band is 6.0.",
    "id": 227
  },
  {
    "domain": "band_scoring",
    "question": "A candidate's skill bands sum to 27.0. After averaging and rounding, which overall band is reported?",
    "options": {
      "A": "6.5, as the mean is lowered to the half band beneath",
      "B": "8.0, because the overall band follows the Writing band",
      "C": "7.0, because an average of 6.75 rounds up to the next whole band",
      "D": "6.0, since the decimal is discarded before reporting"
    },
    "answer": "C",
    "explanation": "The total divided by four gives 6.75. Averages ending in .25 move up to the next half band and those ending in .75 move up to the next whole band, so the reported overall band is 7.0.",
    "id": 228
  },
  {
    "domain": "band_scoring",
    "question": "The four skill bands sum to 26.0. Which overall band follows from this total?",
    "options": {
      "A": "6.0, since the fraction is just removed",
      "B": "7.0, because the average goes to the nearest whole number",
      "C": "7.5, since only the best two skills count",
      "D": "6.5, because an average of 6.5 needs no rounding"
    },
    "answer": "D",
    "explanation": "The total divided by four gives 6.5. Averages ending in .25 move up to the next half band and those ending in .75 move up to the next whole band, so the reported overall band is 6.5.",
    "id": 229
  },
  {
    "domain": "band_scoring",
    "question": "A report lists four skill bands that total 25.0. What overall band will it show?",
    "options": {
      "A": "7.5, as the top two bands set the result",
      "B": "6.5, because an average of 6.25 rounds up to the next half band",
      "C": "6.0, as the leftover decimal is ignored",
      "D": "7.0, since every decimal raises the result to the next whole band"
    },
    "answer": "B",
    "explanation": "The total divided by four gives 6.25. Averages ending in .25 move up to the next half band and those ending in .75 move up to the next whole band, so the reported overall band is 6.5.",
    "id": 230
  },
  {
    "domain": "band_scoring",
    "question": "Four skill bands total 29.0 in a candidate's results. Which overall band is reported?",
    "options": {
      "A": "7.0, because nothing is added for the decimal",
      "B": "8.0, as a fraction always lifts the result by a full band",
      "C": "8.5, because the weakest two skills are left out",
      "D": "7.5, because an average of 7.25 rounds up to the next half band"
    },
    "answer": "D",
    "explanation": "The total divided by four gives 7.25. Averages ending in .25 move up to the next half band and those ending in .75 move up to the next whole band, so the reported overall band is 7.5.",
    "id": 231
  },
  {
    "domain": "band_scoring",
    "question": "Amara needs an overall band of 7.0. So far her results are Listening 7.5, Reading 7.0, Speaking 6.5. What is the lowest Writing band that still gives an overall 7.0?",
    "options": {
      "A": "Writing 5.0",
      "B": "Writing 6.0",
      "C": "Writing 6.5",
      "D": "Writing 5.5"
    },
    "answer": "B",
    "explanation": "For an overall 7.0 the four bands must total at least 27, because an average of 6.75 is the lowest that rounds up to 7.0. The known bands add to 21, so Writing must reach 6.0. One half band lower leaves the average under the rounding threshold.",
    "id": 232
  },
  {
    "domain": "band_scoring",
    "question": "To reach an overall 6.5, a candidate who already holds Listening 6.5, Reading 7.0, Writing 6.0 must still earn Speaking. What is the minimum Speaking band?",
    "options": {
      "A": "Speaking 5.5",
      "B": "Speaking 5.0",
      "C": "Speaking 6.0",
      "D": "Speaking 4.5"
    },
    "answer": "A",
    "explanation": "For an overall 6.5 the four bands must total at least 25, because an average of 6.25 is the lowest that rounds up to 6.5. The known bands add to 19.5, so Speaking must reach 5.5. One half band lower leaves the average under the rounding threshold.",
    "id": 233
  },
  {
    "domain": "band_scoring",
    "question": "An applicant targets overall 7.5. Three skills are known: Listening 8.0, Writing 7.5, Speaking 7.0. Which is the lowest Reading band that rounds up to the target?",
    "options": {
      "A": "Reading 5.5",
      "B": "Reading 6.5",
      "C": "Reading 7.0",
      "D": "Reading 6.0"
    },
    "answer": "B",
    "explanation": "For an overall 7.5 the four bands must total at least 29, because an average of 7.25 is the lowest that rounds up to 7.5. The known bands add to 22.5, so Reading must reach 6.5. One half band lower leaves the average under the rounding threshold.",
    "id": 234
  },
  {
    "domain": "band_scoring",
    "question": "Pedro needs an overall band of 8.0. So far his results are Reading 8.5, Writing 8.0, Speaking 8.0. What is the lowest Listening band that still gives an overall 8.0?",
    "options": {
      "A": "Listening 6.5",
      "B": "Listening 7.0",
      "C": "Listening 5.5",
      "D": "Listening 6.0"
    },
    "answer": "A",
    "explanation": "For an overall 8.0 the four bands must total at least 31, because an average of 7.75 is the lowest that rounds up to 8.0. The known bands add to 24.5, so Listening must reach 6.5. One half band lower leaves the average under the rounding threshold.",
    "id": 235
  },
  {
    "domain": "band_scoring",
    "question": "To reach an overall 6.0, a candidate who already holds Listening 6.5, Reading 5.5, Speaking 6.0 must still earn Writing. What is the minimum Writing band?",
    "options": {
      "A": "Writing 4.0",
      "B": "Writing 4.5",
      "C": "Writing 5.5",
      "D": "Writing 5.0"
    },
    "answer": "D",
    "explanation": "For an overall 6.0 the four bands must total at least 23, because an average of 5.75 is the lowest that rounds up to 6.0. The known bands add to 18, so Writing must reach 5.0. One half band lower leaves the average under the rounding threshold.",
    "id": 236
  },
  {
    "domain": "band_scoring",
    "question": "An applicant targets overall 7.0. Three skills are known: Listening 7.0, Reading 7.0, Writing 7.5. Which is the lowest Speaking band that rounds up to the target?",
    "options": {
      "A": "Speaking 4.5",
      "B": "Speaking 5.0",
      "C": "Speaking 6.0",
      "D": "Speaking 5.5"
    },
    "answer": "D",
    "explanation": "For an overall 7.0 the four bands must total at least 27, because an average of 6.75 is the lowest that rounds up to 7.0. The known bands add to 21.5, so Speaking must reach 5.5. One half band lower leaves the average under the rounding threshold.",
    "id": 237
  },
  {
    "domain": "band_scoring",
    "question": "Sofia needs an overall band of 6.5. So far her results are Listening 7.0, Writing 6.0, Speaking 6.0. What is the lowest Reading band that still gives an overall 6.5?",
    "options": {
      "A": "Reading 5.0",
      "B": "Reading 6.5",
      "C": "Reading 6.0",
      "D": "Reading 5.5"
    },
    "answer": "C",
    "explanation": "For an overall 6.5 the four bands must total at least 25, because an average of 6.25 is the lowest that rounds up to 6.5. The known bands add to 19, so Reading must reach 6.0. One half band lower leaves the average under the rounding threshold.",
    "id": 238
  },
  {
    "domain": "band_scoring",
    "question": "To reach an overall 7.5, a candidate who already holds Listening 7.5, Reading 8.0, Speaking 7.5 must still earn Writing. What is the minimum Writing band?",
    "options": {
      "A": "Writing 5.0",
      "B": "Writing 6.0",
      "C": "Writing 6.5",
      "D": "Writing 5.5"
    },
    "answer": "B",
    "explanation": "For an overall 7.5 the four bands must total at least 29, because an average of 7.25 is the lowest that rounds up to 7.5. The known bands add to 23, so Writing must reach 6.0. One half band lower leaves the average under the rounding threshold.",
    "id": 239
  },
  {
    "domain": "band_scoring",
    "question": "An applicant targets overall 5.5. Three skills are known: Reading 5.5, Writing 6.0, Speaking 5.5. Which is the lowest Listening band that rounds up to the target?",
    "options": {
      "A": "Listening 3.0",
      "B": "Listening 4.0",
      "C": "Listening 4.5",
      "D": "Listening 3.5"
    },
    "answer": "B",
    "explanation": "For an overall 5.5 the four bands must total at least 21, because an average of 5.25 is the lowest that rounds up to 5.5. The known bands add to 17, so Listening must reach 4.0. One half band lower leaves the average under the rounding threshold.",
    "id": 240
  },
  {
    "domain": "band_scoring",
    "question": "Dana needs an overall band of 7.0. So far her results are Listening 6.5, Writing 7.5, Speaking 7.0. What is the lowest Reading band that still gives an overall 7.0?",
    "options": {
      "A": "Reading 6.0",
      "B": "Reading 6.5",
      "C": "Reading 5.0",
      "D": "Reading 5.5"
    },
    "answer": "A",
    "explanation": "For an overall 7.0 the four bands must total at least 27, because an average of 6.75 is the lowest that rounds up to 7.0. The known bands add to 21, so Reading must reach 6.0. One half band lower leaves the average under the rounding threshold.",
    "id": 241
  },
  {
    "domain": "band_scoring",
    "question": "A course asks for overall 6.5 with no skill below 6.0. A candidate holds Listening 7.5, Reading 7.0, Writing 5.5 and Speaking 7.5. Does the candidate meet the rule?",
    "options": {
      "A": "Yes, because the two best skills average well above 6.0",
      "B": "Yes, because the overall band of 7.0 is above 6.5 and skill minimums are advisory",
      "C": "No, because the overall band comes to 6.5 after rounding",
      "D": "No, because Writing 5.5 is under the 6.0 minimum despite the overall band"
    },
    "answer": "D",
    "explanation": "The average of 6.875 gives an overall band of 7.0. Institutions that set a minimum per skill check each skill band as well as the overall band, so the lowest skill decides the outcome.",
    "id": 242
  },
  {
    "domain": "band_scoring",
    "question": "A program lists the entry rule overall 7.0 with no skill below 6.5. A candidate holds Listening 7.0, Reading 7.5, Writing 6.5 and Speaking 7.0. Does the candidate meet the rule?",
    "options": {
      "A": "No, because Writing 6.5 is under the overall target of 7.0 and has to match it",
      "B": "Yes, but after rounding Writing up to 7.0 for the report",
      "C": "Yes, because the overall band is 7.0 and the lowest skill is 6.5",
      "D": "No, because the overall average of 7.0 needs each skill at 7.0 or higher"
    },
    "answer": "C",
    "explanation": "The average of 7.0 gives an overall band of 7.0. Institutions that set a minimum per skill check each skill band as well as the overall band, so the lowest skill decides the outcome.",
    "id": 243
  },
  {
    "domain": "band_scoring",
    "question": "A university's rule is overall 6.0 with no skill below 5.5. A candidate holds Listening 6.5, Reading 6.0, Writing 5.5 and Speaking 6.5. Does the candidate meet the rule?",
    "options": {
      "A": "No, because Writing 5.5 is lower than the overall target of 6.0",
      "B": "Yes, because Writing is excluded when the other three skills reach 6.5",
      "C": "No, because a skill band at 5.5 cancels the overall result",
      "D": "Yes, because the overall band is 6.0 and no skill falls below 5.5"
    },
    "answer": "D",
    "explanation": "The average of 6.125 gives an overall band of 6.0. Institutions that set a minimum per skill check each skill band as well as the overall band, so the lowest skill decides the outcome.",
    "id": 244
  },
  {
    "domain": "band_scoring",
    "question": "An employer wants overall 7.5 with no skill below 7.0. A candidate holds Listening 8.0, Reading 7.5, Writing 6.5 and Speaking 7.5. Does the candidate meet the rule?",
    "options": {
      "A": "No, because the overall band is calculated as 7.0 here",
      "B": "Yes, because the overall band of 7.5 meets the target and the minimum is flexible",
      "C": "No, because Writing 6.5 is below the 7.0 minimum despite an overall band of 7.5",
      "D": "Yes, because three of the four skills are at 7.5 or above"
    },
    "answer": "C",
    "explanation": "The average of 7.375 gives an overall band of 7.5. Institutions that set a minimum per skill check each skill band as well as the overall band, so the lowest skill decides the outcome.",
    "id": 245
  },
  {
    "domain": "band_scoring",
    "question": "A course asks for overall 6.5 with no skill below 6.0. A candidate holds Listening 6.0, Reading 6.5, Writing 6.5 and Speaking 7.0. Does the candidate meet the rule?",
    "options": {
      "A": "Yes, as the overall band is 6.5 and no skill is under 6.0",
      "B": "No, because Listening 6.0 is below the overall 6.5 requirement",
      "C": "No, because Speaking 7.0 does not count toward the minimum",
      "D": "Yes, because the average rounds to 7.0 after the rounding step"
    },
    "answer": "A",
    "explanation": "The average of 6.5 gives an overall band of 6.5. Institutions that set a minimum per skill check each skill band as well as the overall band, so the lowest skill decides the outcome.",
    "id": 246
  },
  {
    "domain": "band_scoring",
    "question": "On which scale does IELTS report each of the four skills?",
    "options": {
      "A": "A percentage scale that is later turned into pass or fail",
      "B": "A 0 to 9 scale where Writing is given in whole bands",
      "C": "A 1 to 10 scale, using whole numbers",
      "D": "A 0 to 9 band scale, using whole and half bands"
    },
    "answer": "D",
    "explanation": "IELTS reports Listening, Reading, Writing and Speaking on a 0 to 9 band scale, and the result can be a whole or a half band. It does not report pass or fail.",
    "id": 247
  },
  {
    "domain": "band_scoring",
    "question": "A university letter calls an applicant a 'competent user' of English. Which band does that descriptor belong to?",
    "options": {
      "A": "Band 8",
      "B": "Band 5",
      "C": "Band 6",
      "D": "Band 7"
    },
    "answer": "C",
    "explanation": "Band 6 is described as a competent user. Band 5 is a modest user, band 7 a good user and band 8 a very good user.",
    "id": 248
  },
  {
    "domain": "band_scoring",
    "question": "A report describes a candidate as a 'good user' of English. Which band is that?",
    "options": {
      "A": "Band 8",
      "B": "Band 7",
      "C": "Band 6",
      "D": "Band 5"
    },
    "answer": "B",
    "explanation": "Band 7 carries the descriptor good user. Competent user is band 6 and very good user is band 8.",
    "id": 249
  },
  {
    "domain": "band_scoring",
    "question": "Which band descriptor is given to the top of the scale, band 9?",
    "options": {
      "A": "Expert user",
      "B": "Very good user",
      "C": "Proficient user",
      "D": "Good user"
    },
    "answer": "A",
    "explanation": "Band 9 is the expert user band. Very good user is band 8, and good user is band 7.",
    "id": 250
  },
  {
    "domain": "band_scoring",
    "question": "Which descriptor matches band 4 on the IELTS scale?",
    "options": {
      "A": "Limited user",
      "B": "Competent user",
      "C": "Modest user",
      "D": "Extremely limited user"
    },
    "answer": "A",
    "explanation": "Band 4 is a limited user. Band 5 is modest, band 6 competent and band 3 extremely limited.",
    "id": 251
  },
  {
    "domain": "band_scoring",
    "question": "A candidate attends the test but gives no assessable information at all. Which band is awarded?",
    "options": {
      "A": "Band 1, described as non user",
      "B": "Band 0, described as did not attempt the test",
      "C": "Band 2, described as intermittent user",
      "D": "No band is issued and the sitting is voided"
    },
    "answer": "B",
    "explanation": "Band 0 is for a candidate who did not attempt the test or gave nothing to assess. Band 1 is a non user who knows a few isolated words.",
    "id": 252
  },
  {
    "domain": "band_scoring",
    "question": "How do the two Writing tasks combine into one Writing band?",
    "options": {
      "A": "Both tasks carry equal weight and are averaged",
      "B": "The lower of the two task scores becomes the band",
      "C": "Task 1 carries twice the weight of Task 2",
      "D": "Task 2 carries about twice the weight of Task 1"
    },
    "answer": "D",
    "explanation": "Task 2 contributes more than Task 1 to the Writing band, which is why it is recommended to spend about 40 minutes on Task 2 and 20 on Task 1.",
    "id": 253
  },
  {
    "domain": "band_scoring",
    "question": "A candidate spends 40 minutes on Task 1 and 20 minutes on Task 2, and cannot finish the essay. Why was this a poor plan?",
    "options": {
      "A": "Both tasks are marked together, so timing does not matter",
      "B": "The essay is scored for length alone, so it needs less time",
      "C": "Task 2 counts for more of the Writing band and needs more time",
      "D": "Task 1 is marked more strictly, so it needs less time"
    },
    "answer": "C",
    "explanation": "Task 2 carries about twice the weight of Task 1 and has a 250 word minimum, so it deserves more of the 60 minutes.",
    "id": 254
  },
  {
    "domain": "band_scoring",
    "question": "How are the four Writing criteria weighted within one task?",
    "options": {
      "A": "They count equally, each for a quarter of the task score",
      "B": "Grammatical Range and Accuracy counts double",
      "C": "Lexical Resource decides the band and the rest adjust it",
      "D": "Task Achievement counts for half and the rest share the remainder"
    },
    "answer": "A",
    "explanation": "The four Writing criteria are weighted equally, so a weakness in one criterion pulls the task score down as much as a weakness in another.",
    "id": 255
  },
  {
    "domain": "band_scoring",
    "question": "How are the four Speaking criteria weighted when the examiner decides the Speaking band?",
    "options": {
      "A": "Lexical Resource is weighted twice as heavily",
      "B": "Fluency and Coherence counts for half",
      "C": "Equally, each making up a quarter of the result",
      "D": "Pronunciation is used as a tie breaker"
    },
    "answer": "C",
    "explanation": "Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy, and Pronunciation are weighted equally in the Speaking band.",
    "id": 256
  },
  {
    "domain": "band_scoring",
    "question": "A candidate is unsure of five Listening answers and considers leaving them blank. What is the best advice?",
    "options": {
      "A": "Write a guess for the last five questions of the test",
      "B": "Write a guess for two of them to limit any penalty",
      "C": "Leave them blank, because a wrong answer removes a mark",
      "D": "Write a guess in each, since wrong answers lose no marks"
    },
    "answer": "D",
    "explanation": "Listening and Reading give one mark per correct answer and there is no negative marking, so a guess can help and cannot hurt.",
    "id": 257
  },
  {
    "domain": "band_scoring",
    "question": "Two candidates both answer 34 Reading questions correctly, one in Academic and one in General Training. Why might their Reading bands differ?",
    "options": {
      "A": "General Training answers are given partial credit",
      "B": "Each module has its own conversion table",
      "C": "Academic texts are longer, so examiners add bonus marks",
      "D": "The Writing score is blended into the Reading band"
    },
    "answer": "B",
    "explanation": "The raw score to band table is different for Academic and General Training Reading, and General Training needs more correct answers for the same band because its texts are easier.",
    "id": 258
  },
  {
    "domain": "band_scoring",
    "question": "A candidate takes Listening in the Academic module and a friend takes it in General Training with the same raw score. What follows?",
    "options": {
      "A": "The friend scores higher because the context is everyday",
      "B": "The bands are set after a comparison with other candidates",
      "C": "The Academic candidate scores higher because the module is harder",
      "D": "They receive the same Listening band, since the Listening table is shared"
    },
    "answer": "D",
    "explanation": "Listening is identical for both modules and uses the same conversion table, unlike Reading, so equal raw scores give equal bands.",
    "id": 259
  },
  {
    "domain": "band_scoring",
    "question": "Which statement describes the overall band score correctly?",
    "options": {
      "A": "It is the Writing band adjusted by the Speaking result",
      "B": "It is the sum of the four skill bands divided by nine",
      "C": "It is the best skill band, shown beside the other three",
      "D": "The mean of four bands, rounded to a half or whole"
    },
    "answer": "D",
    "explanation": "IELTS adds the four skill bands, divides by four and rounds to a whole or half band according to its rounding rule.",
    "id": 260
  },
  {
    "domain": "band_scoring",
    "question": "Which two skills are scored from the number of correct answers and then converted into a band?",
    "options": {
      "A": "Listening and Reading",
      "B": "Listening and Speaking",
      "C": "Writing and Speaking",
      "D": "Reading and Writing"
    },
    "answer": "A",
    "explanation": "Listening and Reading answers are marked right or wrong and the raw score is converted to a band. Writing and Speaking are assessed against band descriptors.",
    "id": 261
  },
  {
    "domain": "band_scoring",
    "question": "Applicants need approximately CEFR level C1. Using the commonly published mapping, which overall bands fit?",
    "options": {
      "A": "About 4.0 to 5.0",
      "B": "About 7.0 to 8.0",
      "C": "About 5.5 to 6.5",
      "D": "About 8.5 to 9.0"
    },
    "answer": "B",
    "explanation": "Cambridge's published approximate mapping links bands 7.0 to 8.0 with C1, bands 5.5 to 6.5 with B2, 4.0 to 5.0 with B1 and 8.5 to 9.0 with C2.",
    "id": 262
  },
  {
    "domain": "band_scoring",
    "question": "A nursing college says it needs a B2 level of English. Which overall bands roughly match B2 on the published mapping?",
    "options": {
      "A": "About 3.0 to 4.0",
      "B": "About 8.5 to 9.0",
      "C": "About 7.0 to 8.0",
      "D": "About 5.5 to 6.5"
    },
    "answer": "D",
    "explanation": "On the commonly used approximate mapping, bands 5.5 to 6.5 correspond to CEFR B2. Higher bands move into C1 and C2.",
    "id": 263
  },
  {
    "domain": "band_scoring",
    "question": "A candidate scored overall 6.5. According to the approximate CEFR mapping, which level is closest?",
    "options": {
      "A": "B2",
      "B": "B1",
      "C": "C2",
      "D": "C1"
    },
    "answer": "A",
    "explanation": "Overall 6.5 sits at the top of the approximate B2 range, which runs from about 5.5 to 6.5.",
    "id": 264
  },
  {
    "domain": "band_scoring",
    "question": "For how long does IELTS recommend that a Test Report Form be treated as valid?",
    "options": {
      "A": "One year from the test date",
      "B": "Five years from the test date",
      "C": "Six months from the test date",
      "D": "Two years from the test date"
    },
    "answer": "D",
    "explanation": "IELTS advises that results older than two years should not normally be accepted unless the candidate can show that the English level has been kept up.",
    "id": 265
  },
  {
    "domain": "band_scoring",
    "question": "Which criterion is assessed in Speaking but has no match in the Writing criteria?",
    "options": {
      "A": "Coherence and Cohesion",
      "B": "Pronunciation",
      "C": "Lexical Resource",
      "D": "Grammatical Range and Accuracy"
    },
    "answer": "B",
    "explanation": "Speaking uses Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy and Pronunciation. Writing has no pronunciation criterion.",
    "id": 266
  },
  {
    "domain": "band_scoring",
    "question": "Which Writing criterion name is used for Task 1 in both the Academic and General Training modules?",
    "options": {
      "A": "Task Achievement",
      "B": "Task Completion",
      "C": "Task Response",
      "D": "Task Fluency"
    },
    "answer": "A",
    "explanation": "Task 1 is assessed on Task Achievement, while Task 2 is assessed on Task Response.",
    "id": 267
  },
  {
    "domain": "band_scoring",
    "question": "A candidate writes 'color' in a Listening answer where the answer key shows 'colour'. How is it marked?",
    "options": {
      "A": "Correct, as both spellings are accepted",
      "B": "Half a mark, because the form is non standard",
      "C": "Incorrect, because British spelling is required",
      "D": "Correct in General Training Listening but not in Academic"
    },
    "answer": "A",
    "explanation": "IELTS accepts both British and American spelling in Listening and Reading, provided the word is spelt correctly in one system and used consistently.",
    "id": 268
  },
  {
    "domain": "band_scoring",
    "question": "Why is the Speaking test audio-recorded?",
    "options": {
      "A": "So software can decide the pronunciation score",
      "B": "For monitoring quality and for review if a result is queried",
      "C": "So candidates can take a copy home for practice",
      "D": "So the recording can replace the examiner's marking"
    },
    "answer": "B",
    "explanation": "The recording supports examiner monitoring and can be listened to again if a candidate asks for an enquiry on results.",
    "id": 269
  },
  {
    "domain": "band_scoring",
    "question": "A candidate scores Listening 8.0 and Reading 8.0 but Writing 5.5. An institution requires Writing 6.5. What does a high overall band tell the institution?",
    "options": {
      "A": "That the candidate meets the requirement in each separate skill",
      "B": "Little about Writing, so it should check the Writing band itself",
      "C": "That Writing was graded again and raised to 6.5",
      "D": "That Writing counts for less than the other skills in the overall band"
    },
    "answer": "B",
    "explanation": "The overall band averages four skills, so strong results in Listening and Reading can hide a weak Writing band. Institutions with skill minimums check each band.",
    "id": 270
  },
  {
    "domain": "listening_strategy",
    "question": "Form completion. Transcript: \"The class begins on Tuesday evenings at six. Oh, actually, they have just moved it to Thursdays, same time.\" The form line reads: Day of class: ____ (ONE WORD).",
    "options": {
      "A": "Wednesday",
      "B": "Tuesday",
      "C": "Saturday",
      "D": "Thursday"
    },
    "answer": "D",
    "explanation": "The speaker corrects the first day with 'actually', so the final information is Thursday. The first day mentioned is the classic trap, and the other days never appear in the recording.",
    "id": 271
  },
  {
    "domain": "listening_strategy",
    "question": "Transcript: \"The membership costs forty pounds a month. No, wait, I am looking at last year's leaflet. It is forty-five now.\" Answer line: Monthly fee: £____",
    "options": {
      "A": "40",
      "B": "54",
      "C": "45",
      "D": "450"
    },
    "answer": "C",
    "explanation": "The correction 'No, wait' replaces the old leaflet price with the current one. Forty is the distractor, and 54 is a typical mix-up of the digit order, which the speaker never says.",
    "id": 272
  },
  {
    "domain": "listening_strategy",
    "question": "Transcript: \"Your booking reference is B as in boy, four, one, double seven, X.\" Which code should be written down?",
    "options": {
      "A": "B4177X",
      "B": "B4177K",
      "C": "B41717X",
      "D": "B4777X"
    },
    "answer": "A",
    "explanation": "'Double seven' means two sevens in a row, giving B4177X. Writing three or four characters for the repeated digit, or hearing the letter X as K, are common transcription errors.",
    "id": 273
  },
  {
    "domain": "listening_strategy",
    "question": "A multiple-choice item asks why the student missed the lecture. Transcript: \"I thought about going, but the bus was late, and then I realised I had left my notes at home. In the end, I stayed in the library because my friend told me the lecture was cancelled.\" What is the real reason?",
    "options": {
      "A": "The bus arrived later than planned.",
      "B": "She wanted to study in the library.",
      "C": "She believed the lecture had been cancelled.",
      "D": "She had forgotten her lecture notes."
    },
    "answer": "C",
    "explanation": "The reason is given last and is the one that actually caused her decision. The bus and the notes are mentioned but dismissed as steps that did not decide the outcome, which is how distractors usually work.",
    "id": 274
  },
  {
    "domain": "listening_strategy",
    "question": "Instruction: WRITE NO MORE THAN TWO WORDS AND/OR A NUMBER. The speaker says: \"You will need to bring your passport and two passport-sized photographs.\" Which answer to 'Bring: passport and ____' is acceptable?",
    "options": {
      "A": "2 passport photographs please",
      "B": "passport photographs for you",
      "C": "2 photographs",
      "D": "two recent photographs of you"
    },
    "answer": "C",
    "explanation": "'2 photographs' uses one number and one word, which fits the limit. The other answers add extra words, and going over the stated limit loses the mark even when the idea is right.",
    "id": 275
  },
  {
    "domain": "listening_strategy",
    "question": "In a Section 2 monologue about a museum, the guide says: \"The east wing used to be the main entrance, but since the renovation visitors enter through the glass atrium.\" A question asks: Where do visitors enter now?",
    "options": {
      "A": "Through the main entrance",
      "B": "Through the renovation office",
      "C": "Through the atrium",
      "D": "Through the east wing"
    },
    "answer": "C",
    "explanation": "'Used to be' signals an old situation and 'since the renovation' introduces the present one. The tense and the time phrase tell you which information answers a question about now.",
    "id": 276
  },
  {
    "domain": "listening_strategy",
    "question": "You have 30 seconds before Section 3 begins. What is the most useful way to use this time?",
    "options": {
      "A": "Read just the final question to guess the topic.",
      "B": "Read the questions and underline key words.",
      "C": "Close your eyes to prepare to listen carefully.",
      "D": "Write the answers from the previous section again in full."
    },
    "answer": "B",
    "explanation": "Previewing the questions lets you predict the kind of information and the likely paraphrases. Reading just one question or resting leaves you unprepared for the order of the answers.",
    "id": 277
  },
  {
    "domain": "listening_strategy",
    "question": "Transcript: \"We offer single rooms and double rooms. The singles are cheaper, at sixty euros, and the doubles are ninety. Most students choose a single.\" The question: How much does a double room cost?",
    "options": {
      "A": "30 euros",
      "B": "90 euros",
      "C": "150 euros",
      "D": "60 euros"
    },
    "answer": "B",
    "explanation": "The question asks about doubles, so the answer is 90. The number 60 belongs to singles, and 150 is the sum of the two prices, which no speaker states.",
    "id": 278
  },
  {
    "domain": "listening_strategy",
    "question": "Transcript: \"Please spell your surname.\" \"It is Kowalczyk, K-O-W-A-L-C-Z-Y-K.\" Which answer will earn the mark?",
    "options": {
      "A": "Kowalchik",
      "B": "Kowalczyk",
      "C": "Kowalcyzk",
      "D": "Kovalczyk"
    },
    "answer": "B",
    "explanation": "Spelled names must be copied exactly as the letters are given. A spelling that sounds right but differs by one letter is marked wrong.",
    "id": 279
  },
  {
    "domain": "listening_strategy",
    "question": "A speaker says: \"The library opens at half past eight on weekdays.\" Which time is correct?",
    "options": {
      "A": "8:45",
      "B": "7:30",
      "C": "8:30",
      "D": "8:15"
    },
    "answer": "C",
    "explanation": "'Half past eight' is 8:30. Quarter past would be 8:15, and quarter to nine would be 8:45, so mixing up the expressions leads to the wrong time.",
    "id": 280
  },
  {
    "domain": "listening_strategy",
    "question": "Which of these is a reliable sign that a speaker is about to correct what was just said?",
    "options": {
      "A": "A change to a lower voice.",
      "B": "A long pause after a number.",
      "C": "The word 'also' before a new noun.",
      "D": "A phrase such as 'sorry, I mean'."
    },
    "answer": "D",
    "explanation": "Self-correction is usually marked by a phrase that cancels the earlier information. Pauses, linking words like 'also' and voice quality do not reliably show a correction.",
    "id": 281
  },
  {
    "domain": "listening_strategy",
    "question": "Transcript: \"The trip leaves from platform nine at ten fifty. Don't go to platform six; that is for the airport train.\" Where should the traveller go?",
    "options": {
      "A": "Platform 10",
      "B": "Platform 9",
      "C": "Platform 6",
      "D": "Platform 5"
    },
    "answer": "B",
    "explanation": "The speaker names platform nine as the correct one and warns against six. Answering with the platform the speaker rejects is a typical trap.",
    "id": 282
  },
  {
    "domain": "listening_strategy",
    "question": "Instruction: Choose TWO letters. The speaker lists benefits of the gym: \"It has a pool and a sauna, though the sauna is closed for repairs until June. Classes are free for members, and there is also a café.\" Which two benefits are available now?",
    "options": {
      "A": "The sauna and the pool",
      "B": "Free classes and the sauna",
      "C": "The pool and free classes",
      "D": "The café and the sauna"
    },
    "answer": "C",
    "explanation": "The sauna is closed, so it cannot be a current benefit. The pool, the free classes and the café are available, so the correct pair is built only from those.",
    "id": 283
  },
  {
    "domain": "listening_strategy",
    "question": "Why are questions in the Listening test printed in the same order as the information in the recording?",
    "options": {
      "A": "Examiners want candidates to guess the topic first.",
      "B": "The recording is played twice in the same order.",
      "C": "The questions are arranged from easy to difficult ones.",
      "D": "The answers come in sequence, so you can follow along."
    },
    "answer": "D",
    "explanation": "In almost every task type the answers appear in the order of the questions, which helps you stay in place. The recording is played once, and the order is not about difficulty.",
    "id": 284
  },
  {
    "domain": "listening_strategy",
    "question": "The transcript says: \"Participants should arrive no later than 9:15, because the introduction starts at 9:30.\" The form asks: Arrival time (latest): ____",
    "options": {
      "A": "9:45",
      "B": "9:15",
      "C": "9:30",
      "D": "9:00"
    },
    "answer": "B",
    "explanation": "The latest arrival time is the deadline given first, which is 9:15. The time 9:30 is when the introduction begins and is the distractor.",
    "id": 285
  },
  {
    "domain": "listening_strategy",
    "question": "A question requires NO MORE THAN ONE WORD. The speaker says \"the lake in the north of the park\". The sentence on the paper reads: The picnic area is next to the ____.",
    "options": {
      "A": "northern lake",
      "B": "park",
      "C": "lake",
      "D": "north"
    },
    "answer": "C",
    "explanation": "The word that completes the sentence in meaning and grammar is 'lake'. 'Northern lake' breaks the one-word limit, and 'park' or 'north' do not fit what the picnic area is next to.",
    "id": 286
  },
  {
    "domain": "listening_strategy",
    "question": "Transcript: \"Tickets are twelve pounds for adults, but students pay half price if they show a valid card.\" A student with a card buys one ticket. How much is the ticket?",
    "options": {
      "A": "£6",
      "B": "£12",
      "C": "£24",
      "D": "£3"
    },
    "answer": "A",
    "explanation": "Half of twelve is six. The full price is the distractor for the adult ticket, and the other amounts come from doubling or halving the wrong number.",
    "id": 287
  },
  {
    "domain": "listening_strategy",
    "question": "In a Section 4 lecture, the speaker says: \"Many people assume bees are mainly attracted to colour, but research suggests scent matters far more.\" What is the speaker's own view?",
    "options": {
      "A": "Colour and scent matter equally.",
      "B": "Research on bees is unreliable.",
      "C": "Colour is the main attraction.",
      "D": "Scent is the more important factor."
    },
    "answer": "D",
    "explanation": "The phrase 'many people assume' introduces an opinion that the speaker then challenges with 'but'. The speaker's view follows the contrast word.",
    "id": 288
  },
  {
    "domain": "listening_strategy",
    "question": "A question asks for a number. The speaker says: \"There are fifteen new students and fifty on the waiting list.\" The question: How many students are on the waiting list?",
    "options": {
      "A": "50",
      "B": "65",
      "C": "5",
      "D": "15"
    },
    "answer": "A",
    "explanation": "Fifteen and fifty sound similar because of the stress pattern, so listen for stress on the first syllable of fifty. The waiting list is fifty, and 65 is only a sum.",
    "id": 289
  },
  {
    "domain": "listening_strategy",
    "question": "The recording says: \"You can pay by card or in cash, but there is a small fee for card payments.\" Which statement matches this?",
    "options": {
      "A": "Cash payments are not accepted.",
      "B": "Card payment is free of charge.",
      "C": "Fees apply to both payment methods.",
      "D": "Cash payment avoids an extra charge."
    },
    "answer": "D",
    "explanation": "The recording paraphrases 'no fee for cash' as a small fee for cards. Reading the correct option means turning the original sentence into different words.",
    "id": 290
  },
  {
    "domain": "listening_strategy",
    "question": "Which skill matters most when the Listening answer is a plural noun, such as 'documents'?",
    "options": {
      "A": "Writing the singular form because it is quicker.",
      "B": "Leaving off the ending if the word is long.",
      "C": "Adding -s to each noun to be safe.",
      "D": "Checking for the final -s that the speaker pronounces."
    },
    "answer": "D",
    "explanation": "A singular answer may be marked wrong if the speaker uses a plural and the gap needs it. Listening for the final sound and checking the grammar around the gap solves this.",
    "id": 291
  },
  {
    "domain": "listening_strategy",
    "question": "Transcript: \"The office is on the second floor, above the bookshop. The lift is out of order, so use the stairs beside the café.\" Which statement is true?",
    "options": {
      "A": "The office is on the third floor.",
      "B": "Stairs near the café lead to the office.",
      "C": "The lift near the café is working.",
      "D": "The office is in the bookshop."
    },
    "answer": "B",
    "explanation": "The stairs beside the café are the working route because the lift is out of order. The bookshop is below the office, not the office itself.",
    "id": 292
  },
  {
    "domain": "listening_strategy",
    "question": "A Section 1 speaker says: \"I would like to book the twenty-second, no, the twenty-third of November.\" Which date should you write?",
    "options": {
      "A": "23 November",
      "B": "13 November",
      "C": "22 November",
      "D": "2 November"
    },
    "answer": "A",
    "explanation": "The speaker corrects the date mid-sentence with 'no', so the final date is the twenty-third. Twenty-second is the abandoned first guess.",
    "id": 293
  },
  {
    "domain": "listening_strategy",
    "question": "Transcript: \"Our bus number is 32, which stops in front of the town hall, and the 23, which goes to the station.\" Which bus goes to the station?",
    "options": {
      "A": "32",
      "B": "3",
      "C": "2",
      "D": "23"
    },
    "answer": "D",
    "explanation": "Digit reversal is a typical trap. The speaker links 23 with the station and 32 with the town hall, so the pairing matters more than the numbers alone.",
    "id": 294
  },
  {
    "domain": "listening_strategy",
    "question": "You miss an answer in Section 2 because you were still thinking about the previous question. What is the best action?",
    "options": {
      "A": "Leave the gap and move on.",
      "B": "Stay on the missed question until you recall it.",
      "C": "Change your earlier answers to match the new part.",
      "D": "Stop writing and wait for the next section."
    },
    "answer": "A",
    "explanation": "The recording does not wait, so staying on a missed answer causes more losses. Moving on protects the next questions, and a guess can be added during the transfer or checking time.",
    "id": 295
  },
  {
    "domain": "listening_strategy",
    "question": "The speaker says: \"The deadline for applications is the end of the month, but if you cannot make it, send an email and we may give you a few more days.\" A question asks for the deadline. What is the answer?",
    "options": {
      "A": "End of the month",
      "B": "The day the email is sent",
      "C": "The start of next month",
      "D": "A few more days later"
    },
    "answer": "A",
    "explanation": "The deadline is stated first. The extension is conditional and uncertain, so it is a distractor and not the stated deadline.",
    "id": 296
  },
  {
    "domain": "listening_strategy",
    "question": "Transcript: \"The talk is free, but you need to register. Registration costs nothing online, though at the door it is five euros.\" What does registering on arrival cost?",
    "options": {
      "A": "10 euros",
      "B": "Free for everyone",
      "C": "5 euros",
      "D": "Nothing"
    },
    "answer": "C",
    "explanation": "The speaker separates online registration, which is free, from registration at the door, which costs five euros. The question asks about arrival, so the door fee is correct.",
    "id": 297
  },
  {
    "domain": "listening_strategy",
    "question": "A question asks: What is the main purpose of the call? The speaker says: \"I am ringing about the flat. I saw the advert last week, and I wondered whether it is still available, because I would like to view it on Saturday.\" What is the purpose?",
    "options": {
      "A": "To complain about an old advert",
      "B": "To ask whether a flat can be viewed",
      "C": "To advertise a flat for rent",
      "D": "To arrange a delivery on Saturday"
    },
    "answer": "B",
    "explanation": "The speaker rings to check availability and to arrange a viewing. Details such as the advert and Saturday are supporting information, not the purpose.",
    "id": 298
  },
  {
    "domain": "listening_strategy",
    "question": "Which task benefits most from reading the instructions about the word limit before the recording starts?",
    "options": {
      "A": "A sentence completion task with gaps",
      "B": "A map-labelling task with letters A to H",
      "C": "A multiple-choice task with three options",
      "D": "A matching task with letters A to F"
    },
    "answer": "A",
    "explanation": "Completion tasks require you to write words, so the limit decides how many you can write. Matching and multiple-choice tasks use letters, so no limit applies.",
    "id": 299
  },
  {
    "domain": "listening_strategy",
    "question": "The recording: \"For the third task, the group should compare the two reports and, once that is finished, write a summary.\" In a flow chart, the third step is ____. Which words complete it?",
    "options": {
      "A": "write a summary",
      "B": "read the groups",
      "C": "finish the task",
      "D": "compare reports"
    },
    "answer": "D",
    "explanation": "The flow chart follows the order of the recording, so the first action in the third task is comparing the reports. Writing the summary is the later step.",
    "id": 300
  },
  {
    "domain": "listening_strategy",
    "question": "Which word in this transcript tells you that the next information is a contrast with what the student expected? \"I assumed the exam would be oral, but in fact it is a written test.\"",
    "options": {
      "A": "but in fact",
      "B": "a written",
      "C": "the exam",
      "D": "assumed"
    },
    "answer": "A",
    "explanation": "'But in fact' marks the correction of a wrong assumption. The new fact follows it, which is a written test.",
    "id": 301
  },
  {
    "domain": "listening_strategy",
    "question": "Transcript: \"Our opening hours are Monday to Friday from nine until five and Saturdays from ten until two. We are closed on Sundays.\" A caller wants to visit on Saturday at three. What is the situation?",
    "options": {
      "A": "The office opens at three on Saturdays.",
      "B": "The office is open until five o'clock on Saturday.",
      "C": "The office closes an hour earlier than the visit time.",
      "D": "The office is closed on Saturdays."
    },
    "answer": "C",
    "explanation": "Saturday hours end at two, so three is an hour too late. The weekday closing time of five is a distractor.",
    "id": 302
  },
  {
    "domain": "listening_strategy",
    "question": "A question has three options. The speaker mentions all three, but only one remains true by the end of the passage. What should you do?",
    "options": {
      "A": "Choose the longest option on the page.",
      "B": "Wait until the speaker finishes the topic.",
      "C": "Choose the first option you hear.",
      "D": "Choose the option mentioned most often."
    },
    "answer": "B",
    "explanation": "In multiple choice, speakers often mention each option and change their mind, so the final position is the key. Choosing early or by frequency falls into the distractor trap.",
    "id": 303
  },
  {
    "domain": "listening_strategy",
    "question": "The woman says: \"Could you write down my address? It is 14 Hartley Road, that is H-A-R-T-L-E-Y.\" What should be written?",
    "options": {
      "A": "14 Hartley Road",
      "B": "14 Hartly Road",
      "C": "40 Hartley Road",
      "D": "14 Harley Road"
    },
    "answer": "A",
    "explanation": "The spelling is given letter by letter, so the answer must follow it. Fourteen and forty sound similar, which is why the stress on the syllable matters.",
    "id": 304
  },
  {
    "domain": "listening_strategy",
    "question": "Transcript: \"We were going to hold the meeting in the main hall, but it is booked, so we will use Room 204 instead.\" Where will the meeting be held?",
    "options": {
      "A": "Room 204",
      "B": "The library",
      "C": "The main hall",
      "D": "Room 402"
    },
    "answer": "A",
    "explanation": "'Instead' signals the replacement location. The main hall was the first plan and is not the answer.",
    "id": 305
  },
  {
    "domain": "listening_strategy",
    "question": "Why is it risky to write an answer that you have heard a long time before the question?",
    "options": {
      "A": "The recording does not repeat the information it gives.",
      "B": "Answers heard early are rarely used by the test.",
      "C": "The speaker may change it later.",
      "D": "The answer will be in a different task type."
    },
    "answer": "C",
    "explanation": "Test writers use early mentions as distractors, and later words may change them. Waiting for the whole sentence or the following one is safer.",
    "id": 306
  },
  {
    "domain": "listening_strategy",
    "question": "The speaker says: \"The tour lasts about two hours, including a short break for lunch.\" A note completion item says: Duration of tour: ____ hours. What is the best answer?",
    "options": {
      "A": "4",
      "B": "1",
      "C": "2 and a half",
      "D": "2"
    },
    "answer": "D",
    "explanation": "The duration given is two hours, and the lunch break is included. Changing it or adding to it does not match the recording.",
    "id": 307
  },
  {
    "domain": "listening_strategy",
    "question": "Which of the following is the most helpful habit when you hear a number that could be a date, a price or a phone number?",
    "options": {
      "A": "Choose the largest number the speaker mentions.",
      "B": "Ignore numbers unless they have a decimal point.",
      "C": "Check the number type next to the gap.",
      "D": "Write each number you hear in the margin."
    },
    "answer": "C",
    "explanation": "The format next to the gap, such as £ or a day, tells you what kind of number to listen for. Collecting every number wastes time and attention.",
    "id": 308
  },
  {
    "domain": "listening_strategy",
    "question": "A speaker says: \"Please note that the form must be signed by a parent or guardian and handed in before the end of term.\" The notes say: Form must be ____ by a parent. Which word fits?",
    "options": {
      "A": "handed",
      "B": "written",
      "C": "signed",
      "D": "approved"
    },
    "answer": "C",
    "explanation": "The grammar of the sentence requires a past participle, and the recording says 'signed by a parent or guardian'. 'Handed in' is a separate action done by the student.",
    "id": 309
  },
  {
    "domain": "listening_strategy",
    "question": "In a Section 3 discussion, a student says: \"My tutor suggested a survey, but I think interviews would give richer data.\" What does the student prefer?",
    "options": {
      "A": "Interviews",
      "B": "Observation of the tutor",
      "C": "A survey",
      "D": "A literature review"
    },
    "answer": "A",
    "explanation": "The word 'but' leads to the student's own opinion. The tutor's suggestion is the distractor.",
    "id": 310
  },
  {
    "domain": "listening_strategy",
    "question": "A map question says the library is 'opposite the bank, next to the post office'. The map shows buildings numbered 1 to 6. What is the best approach?",
    "options": {
      "A": "Start from a known landmark.",
      "B": "Wait for the speaker to say the number.",
      "C": "Count buildings from the left and skip the landmarks.",
      "D": "Choose the building nearest to the entrance."
    },
    "answer": "A",
    "explanation": "Directions are given from landmarks, so you start from a labelled building and follow the words such as opposite and next to. The numbers are rarely read out.",
    "id": 311
  },
  {
    "domain": "listening_strategy",
    "question": "The recording says: \"Turn left at the traffic lights and the museum is the second building on your right, just after the bakery.\" The map has a bakery on the right side of the road, followed by two buildings. Which building is the museum?",
    "options": {
      "A": "The building at the traffic lights",
      "B": "The building immediately after the bakery",
      "C": "The last building on the left",
      "D": "The building before the bakery"
    },
    "answer": "B",
    "explanation": "'Just after the bakery' gives the position directly. The museum is second on the right, which matches the bakery being first.",
    "id": 312
  },
  {
    "domain": "listening_strategy",
    "question": "What does the phrase 'the former' tell you in the sentence: 'We considered a bus tour and a boat trip, and we chose the former'?",
    "options": {
      "A": "Neither option was chosen.",
      "B": "Both options were chosen.",
      "C": "The bus tour was chosen.",
      "D": "The boat trip was chosen."
    },
    "answer": "C",
    "explanation": "'The former' refers to the first of two items mentioned, which is the bus tour. Listening tests often rely on such referring phrases.",
    "id": 313
  },
  {
    "domain": "listening_strategy",
    "question": "Transcript: \"The charge is three pounds fifty per hour, and the first half hour is free.\" Which amount matches 'cost per hour'?",
    "options": {
      "A": "£3.50",
      "B": "£0.50",
      "C": "£5.30",
      "D": "£3.15"
    },
    "answer": "A",
    "explanation": "Three pounds fifty is 3.50, not 3.15, which would be three pounds fifteen. Writing the price as digits with the decimal point is accepted.",
    "id": 314
  },
  {
    "domain": "listening_strategy",
    "question": "A speaker lists: \"On Monday we will look at methods, on Wednesday at results, and on Friday at implications.\" The question asks: What is covered on the third day?",
    "options": {
      "A": "methods",
      "B": "implications",
      "C": "limitations",
      "D": "results"
    },
    "answer": "B",
    "explanation": "Friday is the third day, so the topic is implications. Counting days or points in order is a skill the test regularly checks.",
    "id": 315
  },
  {
    "domain": "listening_strategy",
    "question": "In a lecture, the speaker says: \"Strictly speaking, the term applies only to species that live in water, though many writers use it more loosely.\" What is the speaker's attitude?",
    "options": {
      "A": "The speaker accepts the loose use as correct.",
      "B": "The speaker prefers the narrow use.",
      "C": "The speaker finds the term meaningless.",
      "D": "The speaker thinks most writers use it accurately."
    },
    "answer": "B",
    "explanation": "'Strictly speaking' introduces the precise meaning, and 'more loosely' describes less accurate use. The speaker's stance favours the precise one.",
    "id": 316
  },
  {
    "domain": "listening_strategy",
    "question": "The instruction on the paper says 'Write ONE WORD ONLY'. The speaker says 'the head-office'. What is the correct answer?",
    "options": {
      "A": "head, office",
      "B": "head office",
      "C": "headoffice",
      "D": "head-office"
    },
    "answer": "D",
    "explanation": "Hyphenated words are counted as one word, so 'head-office' fits only if it is spelled in that form. Two separate words break the limit.",
    "id": 317
  },
  {
    "domain": "listening_strategy",
    "question": "Which statement best describes a distractor in a Listening test?",
    "options": {
      "A": "A background noise that interrupts the speaker.",
      "B": "A wrong word printed on the question paper.",
      "C": "A question with no answer in the recording.",
      "D": "Information that sounds right but is changed later."
    },
    "answer": "D",
    "explanation": "Distractors are heard in the recording and are cancelled, corrected or attached to a different detail. They test whether you follow the whole meaning rather than catch single words.",
    "id": 318
  },
  {
    "domain": "listening_strategy",
    "question": "Transcript: \"There are about eighty students in the first year, a hundred and twenty in the second, and the rest are in the third.\" The total is 300. How many are in the third year?",
    "options": {
      "A": "120",
      "B": "100",
      "C": "220",
      "D": "80"
    },
    "answer": "B",
    "explanation": "Eighty plus one hundred twenty is two hundred, so the remaining hundred are in the third year. The recording gives the data and the question asks for a calculation.",
    "id": 319
  },
  {
    "domain": "listening_strategy",
    "question": "In a conversation, the student says: \"I suppose I could present on Tuesday, but I would rather wait until Friday.\" Which day does the student prefer?",
    "options": {
      "A": "Monday",
      "B": "Tuesday",
      "C": "Friday",
      "D": "Thursday"
    },
    "answer": "C",
    "explanation": "'Would rather' shows preference, so Friday is the choice. 'I suppose I could' signals a weaker option.",
    "id": 320
  },
  {
    "domain": "listening_strategy",
    "question": "A speaker says: \"We have just over five hundred members.\" Which number is the best match for the gap?",
    "options": {
      "A": "600",
      "B": "50",
      "C": "5,000",
      "D": "500"
    },
    "answer": "D",
    "explanation": "'Just over five hundred' means slightly above 500, so the answer written is 500 or a figure close to the stated number. Writing fifty or five thousand confuses the scale.",
    "id": 321
  },
  {
    "domain": "listening_strategy",
    "question": "Which strategy helps most with Section 4, which has no break between questions?",
    "options": {
      "A": "Reading ahead while the speaker finishes.",
      "B": "Waiting for the speaker to pause between the points.",
      "C": "Writing just the first letter of each answer.",
      "D": "Stopping to rewrite each answer in neat handwriting."
    },
    "answer": "A",
    "explanation": "Section 4 is a continuous monologue, so you must read ahead while listening. Rewriting or waiting costs the next answer.",
    "id": 322
  },
  {
    "domain": "listening_strategy",
    "question": "The speaker says: \"Applicants need to be at least eighteen years old.\" Which statement is true?",
    "options": {
      "A": "People over twenty are accepted.",
      "B": "An eighteen-year-old applicant is allowed.",
      "C": "Seventeen-year-olds can apply with a letter.",
      "D": "Applicants need to be older than eighteen."
    },
    "answer": "B",
    "explanation": "'At least eighteen' includes eighteen. A statement requiring 'older than eighteen' is a near-miss.",
    "id": 323
  },
  {
    "domain": "listening_strategy",
    "question": "A question asks you to complete: 'The study showed that sleep ____ affects memory.' The speaker says 'significantly' before 'affects'. What kind of word is needed?",
    "options": {
      "A": "A noun",
      "B": "An adverb",
      "C": "An adjective",
      "D": "A verb"
    },
    "answer": "B",
    "explanation": "The gap sits between a subject and a verb, so it takes an adverb. Checking the grammar around the gap narrows the options.",
    "id": 324
  },
  {
    "domain": "listening_strategy",
    "question": "Transcript: \"The seminar was meant to take place in March, but it was moved to April, and then to May, so we hope it will actually happen in May.\" When is the seminar now planned?",
    "options": {
      "A": "May",
      "B": "April",
      "C": "June",
      "D": "March"
    },
    "answer": "A",
    "explanation": "Each move cancels the earlier month, and the final plan is May. The other months are the earlier arrangements.",
    "id": 325
  },
  {
    "domain": "listening_strategy",
    "question": "Which sentence from a recording is most likely to contain the answer to 'What is the main disadvantage of the plan?'",
    "options": {
      "A": "Many people supported the plan.",
      "B": "The plan includes three stages.",
      "C": "The main drawback is the running cost.",
      "D": "It was first suggested in 2018."
    },
    "answer": "C",
    "explanation": "Words such as 'drawback' and 'disadvantage' are close in meaning, which makes it the matching sentence. The others describe history, support or structure.",
    "id": 326
  },
  {
    "domain": "listening_strategy",
    "question": "A monologue states: \"Please keep your receipt, as you will need it if you want a refund within 28 days.\" What should customers keep?",
    "options": {
      "A": "The packaging",
      "B": "The instruction booklet",
      "C": "The receipt",
      "D": "The card used to pay"
    },
    "answer": "C",
    "explanation": "The receipt is the item named as needed for a refund. The other items are plausible but are not mentioned.",
    "id": 327
  },
  {
    "domain": "listening_strategy",
    "question": "In Section 3, a tutor says: \"You will not be penalised for going over the word count by up to ten percent.\" The limit is 2,000 words. What is the highest count without a penalty?",
    "options": {
      "A": "2,010 words",
      "B": "2,100 words",
      "C": "2,200 words",
      "D": "2,500 words"
    },
    "answer": "C",
    "explanation": "Ten percent of 2,000 is 200, so 2,200 is the highest count. Calculating in the head is a skill needed for such questions.",
    "id": 328
  },
  {
    "domain": "listening_strategy",
    "question": "What is the safest way to write an answer that is a spoken date, such as 'the third of June'?",
    "options": {
      "A": "Leave out the month to save time.",
      "B": "Write the date in words.",
      "C": "Write 3 for the month number.",
      "D": "3 June or June 3, as the gap shows."
    },
    "answer": "D",
    "explanation": "Digits and a month name are accepted when they match the form, and the month must be included. Using a number for the month risks confusion with the day.",
    "id": 329
  },
  {
    "domain": "listening_strategy",
    "question": "The speaker says: \"There is a choice of two payment plans, either monthly or yearly, and the yearly plan is cheaper overall.\" Which plan saves money?",
    "options": {
      "A": "Weekly",
      "B": "Quarterly",
      "C": "Monthly",
      "D": "Yearly"
    },
    "answer": "D",
    "explanation": "The speaker states directly that the yearly plan is cheaper. Quarterly and weekly are not mentioned.",
    "id": 330
  },
  {
    "domain": "listening_strategy",
    "question": "Which of the following indicates the answer will be a reason?",
    "options": {
      "A": "A word such as 'however'",
      "B": "A word such as 'because'",
      "C": "A list of numbers",
      "D": "A change of speaker"
    },
    "answer": "B",
    "explanation": "Cause markers lead to explanations, and 'however' marks contrast. A list of numbers or a new speaker does not specify a reason.",
    "id": 331
  },
  {
    "domain": "listening_strategy",
    "question": "A speaker says: \"The booking can be changed free of charge up to 24 hours before departure.\" A traveller wants to change a booking 12 hours before departure. What will happen?",
    "options": {
      "A": "A charge will probably apply.",
      "B": "The booking will be cancelled by the agency.",
      "C": "The change will be free.",
      "D": "The traveller can change it for a discount."
    },
    "answer": "A",
    "explanation": "The free period ends 24 hours before departure, so twelve hours is too late. Inference of this type is common in Section 1.",
    "id": 332
  },
  {
    "domain": "listening_strategy",
    "question": "What is the best way to check an answer for grammar while listening?",
    "options": {
      "A": "Copy the whole sentence from the recording.",
      "B": "Read the sentence with your answer in the gap.",
      "C": "Write a longer phrase to make sure it fits.",
      "D": "Check that the word is spelled correctly."
    },
    "answer": "B",
    "explanation": "A gap must fit both meaning and grammar, so reading the sentence with the answer in place is useful. Spelling alone is not sufficient.",
    "id": 333
  },
  {
    "domain": "listening_strategy",
    "question": "Transcript: \"The theatre is next to the park, not the cinema as many people think. The cinema is two blocks further down.\" The question: What is next to the park?",
    "options": {
      "A": "The cinema",
      "B": "A bus stop",
      "C": "The theatre",
      "D": "The library"
    },
    "answer": "C",
    "explanation": "The speaker corrects a common belief, so the theatre is next to the park. The cinema is the distractor.",
    "id": 334
  },
  {
    "domain": "listening_strategy",
    "question": "A speaker gives the total cost of a trip as 'three hundred and fifteen euros including tax'. Which is correct?",
    "options": {
      "A": "3,015",
      "B": "315",
      "C": "305",
      "D": "350"
    },
    "answer": "B",
    "explanation": "'Three hundred and fifteen' is 315. Digits such as 350 or 305 are common errors made by writing too fast.",
    "id": 335
  },
  {
    "domain": "listening_strategy",
    "question": "When the recording says 'Option two sounds good, but I am not sure about the price', what is the speaker's position on Option two?",
    "options": {
      "A": "Strongly opposed to the option",
      "B": "Fully persuaded about the price",
      "C": "Unaware of the option",
      "D": "Interested but with a concern"
    },
    "answer": "D",
    "explanation": "The speaker likes the option but has a worry about the price. Mixed attitudes are often the key to multiple-choice questions.",
    "id": 336
  },
  {
    "domain": "listening_strategy",
    "question": "Which words in 'You can park in the staff car park, though it is usually full by nine' show the speaker's warning?",
    "options": {
      "A": "by nine",
      "B": "You can park",
      "C": "though it is usually full",
      "D": "in the staff car park"
    },
    "answer": "C",
    "explanation": "'Though' introduces a limitation, which is the warning. The first part gives permission and the last gives timing.",
    "id": 337
  },
  {
    "domain": "listening_strategy",
    "question": "The speaker says 'about 60 percent' and the answer gap is '____ per cent of students'. What should be written?",
    "options": {
      "A": "Sixteen",
      "B": "6",
      "C": "60",
      "D": "600"
    },
    "answer": "C",
    "explanation": "The number is 60, and writing digits is acceptable. Sixteen and sixty are distinguished by the stress on the last syllable in sixteen.",
    "id": 338
  },
  {
    "domain": "listening_strategy",
    "question": "A student says: \"I have read the first and third chapters, but the second was too difficult, so I skipped it.\" Which chapters has the student read?",
    "options": {
      "A": "The first and the third",
      "B": "Chapters one to three",
      "C": "The first and the second",
      "D": "The second alone"
    },
    "answer": "A",
    "explanation": "The student skipped chapter two, so the first and third were read. Keeping track of ordinal words is essential.",
    "id": 339
  },
  {
    "domain": "listening_strategy",
    "question": "What do the words 'in a nutshell' tell you in a lecture?",
    "options": {
      "A": "A short summary of the main idea is coming.",
      "B": "A long explanation follows.",
      "C": "The speaker is correcting a mistake.",
      "D": "The speaker will change the topic."
    },
    "answer": "A",
    "explanation": "The idiom signals a brief summary, which often contains the answer to a main idea question.",
    "id": 340
  },
  {
    "domain": "listening_strategy",
    "question": "The speaker says: \"The conference will take place in Vienna, which is a change from last year, when it was held in Prague.\" Where is the conference this year?",
    "options": {
      "A": "Prague",
      "B": "Vienna",
      "C": "Budapest",
      "D": "Berlin"
    },
    "answer": "B",
    "explanation": "'Last year' refers to Prague, so this year's location is Vienna. Time words separate the old and new information.",
    "id": 341
  },
  {
    "domain": "listening_strategy",
    "question": "Which of these answers to 'Cost of the course: ____' follows the instruction 'Write NO MORE THAN ONE WORD AND/OR A NUMBER'?",
    "options": {
      "A": "£450",
      "B": "four hundred fifty pounds",
      "C": "450 pounds in total",
      "D": "£450 per course"
    },
    "answer": "A",
    "explanation": "A currency symbol and number form one number, which fits the limit. The longer answers include extra words.",
    "id": 342
  },
  {
    "domain": "listening_strategy",
    "question": "In a conversation about a field trip, the tutor says: \"Bring waterproof clothing, as it rains a great deal in that area, but you do not need boots because the paths are paved.\" What should students bring?",
    "options": {
      "A": "A tent",
      "B": "Sturdy walking boots",
      "C": "Extra food",
      "D": "Waterproof clothing"
    },
    "answer": "D",
    "explanation": "The tutor recommends waterproof clothing and says boots are unnecessary. Boots are the distractor.",
    "id": 343
  },
  {
    "domain": "listening_strategy",
    "question": "Which tactic helps you distinguish 'fifteen' from 'fifty' in a number answer?",
    "options": {
      "A": "Choose the larger of the two numbers.",
      "B": "Write both numbers and choose later.",
      "C": "Wait for the speaker to say the number again.",
      "D": "Fifteen is stressed on the second syllable."
    },
    "answer": "D",
    "explanation": "The stress pattern is the main difference. The recording is played once, so repetition cannot be expected.",
    "id": 344
  },
  {
    "domain": "listening_strategy",
    "question": "A speaker says: \"The deadline was extended from the first of May to the fifteenth.\" What is the new deadline?",
    "options": {
      "A": "15 May",
      "B": "1 June",
      "C": "5 May",
      "D": "1 May"
    },
    "answer": "A",
    "explanation": "'Extended to' marks the new date. The first of May is the old deadline.",
    "id": 345
  },
  {
    "domain": "listening_strategy",
    "question": "The speaker says: \"Please do not use the main entrance after six, because the doors are locked; use the side door by the car park.\" Which door should be used after six?",
    "options": {
      "A": "The emergency exit",
      "B": "The side door",
      "C": "The back gate",
      "D": "The main entrance"
    },
    "answer": "B",
    "explanation": "After six, the main entrance is locked, so the side door is the one to use.",
    "id": 346
  },
  {
    "domain": "listening_strategy",
    "question": "In a monologue, the guide says: \"Contrary to popular belief, the castle was never a royal residence.\" What is true about the castle?",
    "options": {
      "A": "It has been rebuilt as a royal palace.",
      "B": "It was a royal residence until recently.",
      "C": "It was used by royalty for centuries.",
      "D": "It was not used by a king or queen as a home."
    },
    "answer": "D",
    "explanation": "'Contrary to popular belief' reverses the common idea, so the castle was not a royal residence.",
    "id": 347
  },
  {
    "domain": "listening_strategy",
    "question": "When labelling a plan, you hear: \"Go through the main doors, and the reception is straight ahead. The cloakroom is on your left, beside the stairs.\" You enter the building. Where is the cloakroom in relation to reception?",
    "options": {
      "A": "On the right side of the hall",
      "B": "Directly behind reception",
      "C": "Upstairs above reception",
      "D": "To the left, close to the stairs"
    },
    "answer": "D",
    "explanation": "The cloakroom is on the left of someone entering and next to the stairs. Orientation is based on the speaker's direction of travel.",
    "id": 348
  },
  {
    "domain": "listening_strategy",
    "question": "Which type of mistake is most likely if you start writing a long answer while the speaker moves on to the next point?",
    "options": {
      "A": "Writing too many words",
      "B": "Misspelling the heading",
      "C": "Reading the wrong section",
      "D": "Missing the next answer"
    },
    "answer": "D",
    "explanation": "Writing long answers takes attention, which means the next answer is easily lost. Brief notes with the key word are better.",
    "id": 349
  },
  {
    "domain": "listening_strategy",
    "question": "A student reports: \"I used to work in a café, but now I volunteer at a library.\" What does the student do now?",
    "options": {
      "A": "Works at a library for pay",
      "B": "Volunteers at a library",
      "C": "Works in a café",
      "D": "Studies in a library"
    },
    "answer": "B",
    "explanation": "'Used to' refers to the past, and 'now' introduces the current activity.",
    "id": 350
  },
  {
    "question": "A form says NO MORE THAN TWO WORDS AND/OR A NUMBER. The speaker says: 'Please bring a green folder for your documents.' Which entry fits the gap 'Bring: ____'?",
    "options": {
      "A": "a green folder",
      "B": "the green folder",
      "C": "green folder",
      "D": "green plastic folder"
    },
    "answer": "C",
    "explanation": "Green folder is two words and follows the limit. The other entries add an article or an extra word, which pushes the answer past two words.",
    "domain": "listening_tasks",
    "id": 351
  },
  {
    "question": "The instruction is NO MORE THAN ONE WORD. The speaker says: 'We offer a part-time course in the evenings.' The gap reads 'Course type: ____ course'. Which answer is safest?",
    "options": {
      "A": "part-time evening",
      "B": "part time",
      "C": "part-time",
      "D": "evening"
    },
    "answer": "C",
    "explanation": "A hyphenated word counts as one word, so part-time fits. Writing it as two words or adding evening breaks the one-word limit.",
    "domain": "listening_tasks",
    "id": 352
  },
  {
    "question": "A speaker says: 'My mobile number is oh-seven-seven double-four, three-one-two.' How should the gap 'Phone: ____' be completed on the answer sheet?",
    "options": {
      "A": "07744312",
      "B": "0744312",
      "C": "077431244",
      "D": "0774312"
    },
    "answer": "A",
    "explanation": "Double four means the digit 4 twice, giving 0 7 7 4 4 3 1 2. The other strings lose a digit or repeat one wrongly.",
    "domain": "listening_tasks",
    "id": 353
  },
  {
    "question": "The speaker spells a surname: 'That's P, H, I, double-L, I, P, S.' What should the answer sheet show?",
    "options": {
      "A": "Phillipps",
      "B": "Philips",
      "C": "Phillip",
      "D": "Phillips"
    },
    "answer": "D",
    "explanation": "Double L means two Ls, so the spelling is P-H-I-L-L-I-P-S. The other versions drop a letter or add an extra one.",
    "domain": "listening_tasks",
    "id": 354
  },
  {
    "question": "Transcript: 'Guests receive free towels and shampoo.' The note reads 'Free: ____ and shampoo.' Which answer will most likely score?",
    "options": {
      "A": "towels",
      "B": "towel",
      "C": "the towels",
      "D": "a towel"
    },
    "answer": "A",
    "explanation": "The speaker uses the plural towels, and the gap needs exactly what is heard. A singular form is a spelling and grammar error, and extra articles are not required.",
    "domain": "listening_tasks",
    "id": 355
  },
  {
    "question": "Transcript: 'The tour starts at quarter past ten, not ten as printed in the brochure.' Which note is correct for 'Tour starts: ____'?",
    "options": {
      "A": "9.15",
      "B": "10.15",
      "C": "10.45",
      "D": "10.00"
    },
    "answer": "B",
    "explanation": "Quarter past ten is 10.15. The brochure time of ten o'clock is the distractor that the speaker corrects.",
    "domain": "listening_tasks",
    "id": 356
  },
  {
    "question": "Transcript: 'The workshop costs forty pounds, or thirty-five if you book online.' A student booked online. What goes in 'Cost: ____'?",
    "options": {
      "A": "45",
      "B": "40",
      "C": "35",
      "D": "30"
    },
    "answer": "C",
    "explanation": "The online booking price is thirty-five, which is the discounted figure the student qualifies for. Forty is the standard price that the speaker mentions first.",
    "domain": "listening_tasks",
    "id": 357
  },
  {
    "question": "Transcript: 'The meeting was planned for Tuesday, but because of the holiday it will now be on Wednesday.' What goes in 'Meeting day: ____'?",
    "options": {
      "A": "Monday",
      "B": "Thursday",
      "C": "Wednesday",
      "D": "Tuesday"
    },
    "answer": "C",
    "explanation": "The speaker corrects the first day mentioned. The final information, Wednesday, is the answer, while Tuesday is the self-correction distractor.",
    "domain": "listening_tasks",
    "id": 358
  },
  {
    "question": "Transcript: 'Parking is available at the north entrance, though most visitors use the east car park because it is bigger.' The question asks where staff are advised to park. The speaker later says: 'Staff should avoid the east car park.' Where do staff park?",
    "options": {
      "A": "east car park",
      "B": "visitor centre",
      "C": "north entrance",
      "D": "main road"
    },
    "answer": "C",
    "explanation": "The east car park is excluded for staff, and the only other place named is the north entrance. The earlier remark about visitors is a distractor.",
    "domain": "listening_tasks",
    "id": 359
  },
  {
    "question": "A note-completion item reads 'Deadline: ____ March'. The speaker says: 'The final date is the twenty-second, no wait, the twenty-third.' What is the answer?",
    "options": {
      "A": "2nd",
      "B": "22nd",
      "C": "13th",
      "D": "23rd"
    },
    "answer": "D",
    "explanation": "The speaker corrects himself with no wait, so the final date is the twenty-third. Twenty-second is the first version, which is abandoned.",
    "domain": "listening_tasks",
    "id": 360
  },
  {
    "question": "The gap reads 'Fee: £____ per month'. Which type of answer does the grammar of the note suggest?",
    "options": {
      "A": "A number",
      "B": "A preposition",
      "C": "A verb",
      "D": "An adjective"
    },
    "answer": "A",
    "explanation": "A currency sign before the gap and the phrase per month show that an amount is needed. Other word types would not complete the note.",
    "domain": "listening_tasks",
    "id": 361
  },
  {
    "question": "A speaker says: 'Registration opens at eight thirty and closes at five.' The note says 'Registration closes: ____'. Which is an acceptable answer?",
    "options": {
      "A": "8.30",
      "B": "15.00 pm",
      "C": "5.30",
      "D": "5.00"
    },
    "answer": "D",
    "explanation": "Closing time is five o'clock. The opening time is a distractor, and the other forms alter the time given.",
    "domain": "listening_tasks",
    "id": 362
  },
  {
    "question": "A gap needs a word in 'NO MORE THAN TWO WORDS'. You hear 'a really comfortable leather chair'. Which answer for 'Furniture: ____' is acceptable?",
    "options": {
      "A": "leather chair",
      "B": "a leather chair",
      "C": "comfortable leather chair",
      "D": "really comfortable chair"
    },
    "answer": "A",
    "explanation": "Leather chair stays inside the limit and is correct in the audio. The other answers have three words, so they break the rule.",
    "domain": "listening_tasks",
    "id": 363
  },
  {
    "question": "You hear: 'The postcode is M-one-four, six-A-B.' Which answer is correct for 'Postcode: ____'?",
    "options": {
      "A": "N14 6AB",
      "B": "M41 6AB",
      "C": "M14 6AB",
      "D": "M14 6BA"
    },
    "answer": "C",
    "explanation": "The letters and digits are written in the order spoken. Swapped letters or digits form a different postcode.",
    "domain": "listening_tasks",
    "id": 364
  },
  {
    "question": "In a map task, the speaker says: 'Go through the main gate, and the cafe is on your left, just before the fountain.' Which description fits the cafe's position?",
    "options": {
      "A": "On the left beyond the fountain",
      "B": "On the left between the gate and the fountain",
      "C": "On the right beyond the fountain",
      "D": "On the right between the gate and the fountain"
    },
    "answer": "B",
    "explanation": "The cafe is on the left and comes before the fountain along the route. Both direction and order along the path matter.",
    "domain": "listening_tasks",
    "id": 365
  },
  {
    "question": "A map task says: 'The gift shop is opposite the cafe.' The cafe is on the west side of the path. Where is the gift shop?",
    "options": {
      "A": "On the east side of the path",
      "B": "Next to the cafe on the same side",
      "C": "On the west side of the path",
      "D": "Behind the cafe"
    },
    "answer": "A",
    "explanation": "Opposite means directly across the path, so the shop is on the east side. Next to and behind describe other positions.",
    "domain": "listening_tasks",
    "id": 366
  },
  {
    "question": "A speaker says: 'The library is between the sports hall and the science block.' Which map position matches?",
    "options": {
      "A": "Beyond both buildings",
      "B": "In the middle of the two buildings",
      "C": "Next to the science block's far side",
      "D": "Behind the sports hall"
    },
    "answer": "B",
    "explanation": "Between means located in the space separating the two named buildings. The other options place it outside that gap.",
    "domain": "listening_tasks",
    "id": 367
  },
  {
    "question": "On a plan, the speaker says: 'Turn right at the reception desk, walk past the lifts, and the meeting room is the last door on the left.' Which statement is right?",
    "options": {
      "A": "The room is before the lifts on the right",
      "B": "The room is at reception on the left",
      "C": "The room is past the lifts on the right",
      "D": "The room is past the lifts on the left"
    },
    "answer": "D",
    "explanation": "After turning right at reception, you pass the lifts, then the last door on the left is the room. Both order and side matter.",
    "domain": "listening_tasks",
    "id": 368
  },
  {
    "question": "A speaker says: 'The nursery is next to the playground, directly across from the pond.' You must label the playground on the plan. Which clue is the strongest?",
    "options": {
      "A": "It sits beside the nursery",
      "B": "It sits across from the nursery",
      "C": "It sits between the pond and the gate",
      "D": "It sits behind the pond"
    },
    "answer": "A",
    "explanation": "The speaker states the nursery is next to the playground, so they are side by side. The pond is across from the nursery.",
    "domain": "listening_tasks",
    "id": 369
  },
  {
    "question": "A speaker describes: 'Go north along the path and take the second turning on the right.' You pass a turning on the right after ten metres and another after forty metres. Which turning do you take?",
    "options": {
      "A": "Neither turning",
      "B": "The one after ten metres",
      "C": "Both turnings in order",
      "D": "The one after forty metres"
    },
    "answer": "D",
    "explanation": "The second turning on the right is the farther of the two. Counting turnings is a common map-task skill.",
    "domain": "listening_tasks",
    "id": 370
  },
  {
    "question": "A speaker says: 'The reception is at the front, and the lab is at the back of the same corridor, on the right side facing the exit.' Facing the exit means you stand at the back looking toward the front. The lab is on your...",
    "options": {
      "A": "left as you face the back wall",
      "B": "left as you face the exit",
      "C": "right as you face the back wall",
      "D": "right as you face the exit"
    },
    "answer": "D",
    "explanation": "The speaker specifies the viewpoint: facing the exit. Always apply the stated direction of travel or view before choosing left or right.",
    "domain": "listening_tasks",
    "id": 371
  },
  {
    "question": "In a map task, the question lists letters A to F on a plan. The speaker says: 'The pool is just beyond the car park, near the east gate.' What do you do first?",
    "options": {
      "A": "Wait for the speaker to give the letter",
      "B": "Find the car park and east gate on the plan",
      "C": "Guess the nearest letter to the pool",
      "D": "Mark the buildings near the east gate"
    },
    "answer": "B",
    "explanation": "Locate the landmarks mentioned in the speech, then choose the letter beside them. Guessing without landmarks leads to errors.",
    "domain": "listening_tasks",
    "id": 372
  },
  {
    "question": "When labelling a plan, the speaker mentions three rooms that sound similar: Lab 1, Lab 2 and Lab 3. What is the best habit?",
    "options": {
      "A": "Leave numbers off the plan",
      "B": "Wait until the end of the section",
      "C": "Label the first room mentioned",
      "D": "Mark each room when you hear its location"
    },
    "answer": "D",
    "explanation": "Labels are given in order and the recording does not repeat. Mark each room as soon as its position is clear.",
    "domain": "listening_tasks",
    "id": 373
  },
  {
    "question": "In a Listening section, the speaker says: 'The class is usually on Thursdays, but this term it takes place on Fridays.' The note says 'Class day this term: ____'. The correct answer is...",
    "options": {
      "A": "Thursdays",
      "B": "Fridays",
      "C": "Weekends",
      "D": "Mondays"
    },
    "answer": "B",
    "explanation": "The speaker contrasts usual and current schedules. The note asks for this term, which is Fridays.",
    "domain": "listening_tasks",
    "id": 374
  },
  {
    "question": "Transcript: 'You can pay by cash, card or cheque, but cheques take a week to process.' The note reads 'Fastest ways to pay: cash and ____'. Which word fits?",
    "options": {
      "A": "transfer",
      "B": "card",
      "C": "cheque",
      "D": "voucher"
    },
    "answer": "B",
    "explanation": "Cash and card are the two immediate methods, while cheques are slower. Transfer and voucher are not mentioned.",
    "domain": "listening_tasks",
    "id": 375
  },
  {
    "question": "Transcript: 'The talk is in Room 204.' Later: 'Sorry, they have changed it to Room 240.' What goes in 'Room: ____'?",
    "options": {
      "A": "240",
      "B": "204",
      "C": "24",
      "D": "2040"
    },
    "answer": "A",
    "explanation": "The correction gives the final room number. Writing the earlier room is a classic distractor error.",
    "domain": "listening_tasks",
    "id": 376
  },
  {
    "question": "The gap needs ONE WORD. You hear: 'The colour of the logo is a deep blue, nearly navy.' Which answer is best?",
    "options": {
      "A": "deep",
      "B": "colour",
      "C": "navy blue",
      "D": "blue"
    },
    "answer": "D",
    "explanation": "Blue is the colour named first, and it fits one word. Navy blue is two words, and deep is a modifier.",
    "domain": "listening_tasks",
    "id": 377
  },
  {
    "question": "A note reads 'Meet at the ____ at 9.00'. The speaker says: 'Let's meet outside the museum, by the statue, instead of the station.' Which answer is correct?",
    "options": {
      "A": "station",
      "B": "ticket office",
      "C": "museum shop",
      "D": "statue"
    },
    "answer": "D",
    "explanation": "The speaker replaces the station with the statue. The station is the rejected option.",
    "domain": "listening_tasks",
    "id": 378
  },
  {
    "question": "A speaker says: 'The course is free for students and costs twenty euros for staff.' A staff member asks the price. Which answer fits 'Staff fee: ____ euros'?",
    "options": {
      "A": "200",
      "B": "2",
      "C": "20",
      "D": "0"
    },
    "answer": "C",
    "explanation": "Staff pay twenty euros. Zero is the student price, which is the distractor.",
    "domain": "listening_tasks",
    "id": 379
  },
  {
    "question": "You hear: 'The deposit is a hundred and fifteen pounds.' Which number is on the answer sheet?",
    "options": {
      "A": "1,015",
      "B": "150",
      "C": "115",
      "D": "105"
    },
    "answer": "C",
    "explanation": "A hundred and fifteen is written 115. The others come from mishearing teens and tens.",
    "domain": "listening_tasks",
    "id": 380
  },
  {
    "question": "You hear: 'The seminar begins at thirteen-thirty.' The form asks for a 12-hour time with am or pm. What do you write?",
    "options": {
      "A": "3.30 pm",
      "B": "13.00 pm",
      "C": "1.30 pm",
      "D": "1.30 am"
    },
    "answer": "C",
    "explanation": "Thirteen-thirty is half past one in the afternoon. The pm notation matches the 12-hour form.",
    "domain": "listening_tasks",
    "id": 381
  },
  {
    "question": "A speaker says: 'We need a minimum of six people for the trip.' The gap reads 'Minimum group size: ____'. Which answer is correct?",
    "options": {
      "A": "60",
      "B": "16",
      "C": "4",
      "D": "6"
    },
    "answer": "D",
    "explanation": "Six is the number spoken. Sixteen and sixty are common confusions in numbers ending in teen or ty.",
    "domain": "listening_tasks",
    "id": 382
  },
  {
    "question": "A speaker says: 'My address is fourteen, Bridge Lane.' The gap reads 'Address: 14 ____'. What fits?",
    "options": {
      "A": "Bridge Lanes",
      "B": "Bridge Lane",
      "C": "Brigg Lane",
      "D": "Bridge Road"
    },
    "answer": "B",
    "explanation": "The street name is written as heard, with correct spelling. Other versions change the name.",
    "domain": "listening_tasks",
    "id": 383
  },
  {
    "question": "A speaker says: 'It takes forty minutes by bus, or about twenty by train.' The question asks about travel time by train. What is the answer?",
    "options": {
      "A": "60 minutes",
      "B": "2 hours",
      "C": "40 minutes",
      "D": "20 minutes"
    },
    "answer": "D",
    "explanation": "The train takes about twenty minutes. Forty minutes is for the bus.",
    "domain": "listening_tasks",
    "id": 384
  },
  {
    "question": "You hear: 'There are fifty rooms, but only thirty of them have a sea view.' What goes in 'Rooms with sea view: ____'?",
    "options": {
      "A": "20",
      "B": "13",
      "C": "50",
      "D": "30"
    },
    "answer": "D",
    "explanation": "Thirty is the number with a sea view. Fifty is the total, and thirteen comes from confusing -teen and -ty.",
    "domain": "listening_tasks",
    "id": 385
  },
  {
    "question": "Which is the best spelling strategy when you hear a name spelled out letter by letter?",
    "options": {
      "A": "Skip the name and return later",
      "B": "Wait and write the name afterwards",
      "C": "Guess the usual spelling of the name",
      "D": "Write each letter as you hear it"
    },
    "answer": "D",
    "explanation": "Spelled names are heard once. Writing letters immediately avoids losing them.",
    "domain": "listening_tasks",
    "id": 386
  },
  {
    "question": "A speaker says: 'It's T-W-O-H-E-Y.' How is the surname written?",
    "options": {
      "A": "Twohy",
      "B": "Toohey",
      "C": "Twohey",
      "D": "Tuohey"
    },
    "answer": "C",
    "explanation": "The spelling is written as spoken: T-W-O-H-E-Y. The alternatives are real surnames but not the one spelled.",
    "domain": "listening_tasks",
    "id": 387
  },
  {
    "question": "You see 'NO MORE THAN THREE WORDS AND/OR A NUMBER'. You hear 'the old town hall'. The gap reads 'Venue: ____'. Which is correct?",
    "options": {
      "A": "town hall",
      "B": "old town hall",
      "C": "the old town hall",
      "D": "old town hall square"
    },
    "answer": "B",
    "explanation": "Three words fit the limit. Four words with the article exceed it, and the other answers change the content.",
    "domain": "listening_tasks",
    "id": 388
  },
  {
    "question": "You hear: 'Visitors must report to the front desk and sign in, and they get a badge.' The note reads 'Sign in at the ____'. What fits?",
    "options": {
      "A": "visitor",
      "B": "badge",
      "C": "front desk",
      "D": "reception hall"
    },
    "answer": "C",
    "explanation": "The speaker says to report to the front desk. A badge is what visitors receive, not where they sign in.",
    "domain": "listening_tasks",
    "id": 389
  },
  {
    "question": "A speaker says: 'Our first-year course covers statistics, ethics and research methods.' The gap reads 'Course covers statistics, research methods and ____'. What goes in?",
    "options": {
      "A": "ethics",
      "B": "economics",
      "C": "history",
      "D": "management"
    },
    "answer": "A",
    "explanation": "Ethics is the third subject named. The other words sound plausible but are not mentioned.",
    "domain": "listening_tasks",
    "id": 390
  },
  {
    "question": "A note says 'Report due: ____ week'. The speaker says: 'It's the week after next, so week ten.' What do you write?",
    "options": {
      "A": "9",
      "B": "12",
      "C": "10",
      "D": "8"
    },
    "answer": "C",
    "explanation": "The speaker clarifies that the due week is ten. The vague phrase week after next is explained by the number.",
    "domain": "listening_tasks",
    "id": 391
  },
  {
    "question": "The gap needs a date: 'Course ends: ____'. The speaker says: 'It finishes at the end of June, on the thirtieth.' Which answer fits?",
    "options": {
      "A": "30 June",
      "B": "3 June",
      "C": "20 June",
      "D": "30 July"
    },
    "answer": "A",
    "explanation": "The month is June and the day is the thirtieth. Mixing months or digits gives different dates.",
    "domain": "listening_tasks",
    "id": 392
  },
  {
    "question": "A speaker says: 'You can reach us on 555 0192, extension two-one.' The gap reads 'Phone: 555 0192, ext. ____'. Which answer fits?",
    "options": {
      "A": "21",
      "B": "2",
      "C": "12",
      "D": "211"
    },
    "answer": "A",
    "explanation": "Two-one is written 21. Reversing digits or adding one changes the extension.",
    "domain": "listening_tasks",
    "id": 393
  },
  {
    "question": "Which of the following is a typical distractor in a Listening task?",
    "options": {
      "A": "A speaker repeats a number three times clearly",
      "B": "A question order that matches the recording",
      "C": "A speaker changes a detail after first stating it",
      "D": "A gap that asks for the speaker's name"
    },
    "answer": "C",
    "explanation": "Distractors appear when a detail is changed or corrected. A clear repeat is a help, not a trap.",
    "domain": "listening_tasks",
    "id": 394
  },
  {
    "question": "You hear the phrase 'I was going to say Tuesday, but actually Thursday works better.' Which day is correct?",
    "options": {
      "A": "Tuesday",
      "B": "Thursday",
      "C": "Wednesday",
      "D": "Friday"
    },
    "answer": "B",
    "explanation": "The final choice is Thursday. Tuesday was the initial idea.",
    "domain": "listening_tasks",
    "id": 395
  },
  {
    "question": "You are writing answers on the question paper while listening in the paper-based test. What is still required at the end?",
    "options": {
      "A": "Hand in the question paper",
      "B": "Add extra notes to the sheet",
      "C": "Transfer answers to the answer sheet in the time allowed",
      "D": "Copy answers after leaving the room"
    },
    "answer": "C",
    "explanation": "In the paper test, answers are written on the answer sheet during a transfer period. Notes on the question paper are not marked.",
    "domain": "listening_tasks",
    "id": 396
  },
  {
    "question": "A speaker says: 'It costs five pounds fifty.' How do you write the answer in 'Price: £____'?",
    "options": {
      "A": "5.05",
      "B": "5.50",
      "C": "550",
      "D": "55.0"
    },
    "answer": "B",
    "explanation": "Five pounds fifty is 5.50. The others change the place value.",
    "domain": "listening_tasks",
    "id": 397
  },
  {
    "question": "The gap reads 'Date of birth: ____'. You hear: 'The twelfth of November, nineteen ninety-one.' Which entry is correct?",
    "options": {
      "A": "12 November 1991",
      "B": "12 November 1911",
      "C": "21 November 1991",
      "D": "11 December 1991"
    },
    "answer": "A",
    "explanation": "The day is the twelfth and the year is 1991. Switching day and month or digits changes the date.",
    "domain": "listening_tasks",
    "id": 398
  },
  {
    "question": "A speaker says: 'The trip is for ages eight to twelve.' Which note is correct for 'Age range: ____'?",
    "options": {
      "A": "8 to 12",
      "B": "8 to 20",
      "C": "80 to 12",
      "D": "18 to 12"
    },
    "answer": "A",
    "explanation": "Eight to twelve is written 8-12. The other forms mishear teen or ty numbers.",
    "domain": "listening_tasks",
    "id": 399
  },
  {
    "question": "A speaker says: 'The shop sells bread, milk and cheese.' The gap reads 'Dairy products: milk and ____'. Which answer is correct?",
    "options": {
      "A": "cheese",
      "B": "bread",
      "C": "eggs",
      "D": "butter"
    },
    "answer": "A",
    "explanation": "Cheese is the other dairy product named. Bread is not dairy, and the rest are not mentioned.",
    "domain": "listening_tasks",
    "id": 400
  },
  {
    "question": "When two answers are possible in a gap, such as 'a student card' and 'student card', which is better under a two-word limit?",
    "options": {
      "A": "student ID card",
      "B": "student card",
      "C": "a card for students",
      "D": "a student card"
    },
    "answer": "B",
    "explanation": "Dropping the article keeps the answer short and inside the limit. Three-word forms break the rule.",
    "domain": "listening_tasks",
    "id": 401
  },
  {
    "question": "You hear: 'There will be a lecture on Monday on migration, followed by a discussion.' The note reads 'Monday lecture topic: ____'. Which fits?",
    "options": {
      "A": "migration",
      "B": "lectures",
      "C": "Monday",
      "D": "discussion"
    },
    "answer": "A",
    "explanation": "Migration is the topic of the lecture. Discussion follows it and does not name the subject.",
    "domain": "listening_tasks",
    "id": 402
  },
  {
    "question": "A speaker says: 'Please arrive ten minutes before the start, at ten to nine.' The note reads 'Arrive at: ____'. Which time?",
    "options": {
      "A": "9.00",
      "B": "9.10",
      "C": "8.50",
      "D": "8.10"
    },
    "answer": "C",
    "explanation": "Ten to nine is 8.50, ten minutes before nine o'clock. The other times come from adding or subtracting wrongly.",
    "domain": "listening_tasks",
    "id": 403
  },
  {
    "question": "A map shows a path forking. The speaker says: 'Bear left at the fork, and the sculpture garden is straight ahead.' What does bear left mean?",
    "options": {
      "A": "Turn back toward the entrance",
      "B": "Turn sharply right at the fork",
      "C": "Stop and wait at the fork",
      "D": "Take the left-hand branch gently"
    },
    "answer": "D",
    "explanation": "Bear left means take the left path at a gentle angle. It is not a sharp turn or a reversal.",
    "domain": "listening_tasks",
    "id": 404
  },
  {
    "question": "A speaker says: 'The cloakroom is at the foot of the stairs.' Where should it be marked on the plan?",
    "options": {
      "A": "Next to the lift",
      "B": "At the bottom of the stairs",
      "C": "Halfway along the corridor",
      "D": "At the top of the stairs"
    },
    "answer": "B",
    "explanation": "The foot of the stairs is the bottom. The top would be described as head or top.",
    "domain": "listening_tasks",
    "id": 405
  },
  {
    "question": "A speaker says: 'The workshop room overlooks the garden.' What does this tell you about the room?",
    "options": {
      "A": "It has a door to the street",
      "B": "Its windows face the garden",
      "C": "It is inside the garden shed",
      "D": "It is under the garden"
    },
    "answer": "B",
    "explanation": "Overlooks means has a view over. The room is in a building with windows facing the garden.",
    "domain": "listening_tasks",
    "id": 406
  },
  {
    "question": "A speaker says: 'You'll find the clinic opposite the post office, a few doors down from the bank.' Which clue fixes the clinic's position on a street map best?",
    "options": {
      "A": "It is behind the post office",
      "B": "It faces the post office",
      "C": "It is on the corner by the station",
      "D": "It is inside the bank"
    },
    "answer": "B",
    "explanation": "Opposite places the clinic directly across from the post office. The bank clue only adds distance.",
    "domain": "listening_tasks",
    "id": 407
  },
  {
    "question": "A speaker says: 'The path runs alongside the river, and the boathouse lies at the far end.' Which description fits?",
    "options": {
      "A": "The boathouse is across the river",
      "B": "The boathouse is at the start of the path",
      "C": "The boathouse is in the middle of the path",
      "D": "The boathouse is at the end of the river path"
    },
    "answer": "D",
    "explanation": "Far end means the farthest point along the path. The other options use opposite or different positions.",
    "domain": "listening_tasks",
    "id": 408
  },
  {
    "question": "A speaker says: 'Walk to the roundabout, take the second exit, and the museum is on the corner.' How do you count the exit?",
    "options": {
      "A": "Count the exits on the left",
      "B": "Skip the first exit",
      "C": "Count the exits from where you entered",
      "D": "Count the exit you came in by"
    },
    "answer": "C",
    "explanation": "Exits are counted in order from your entry point around the roundabout. The entry road is not counted.",
    "domain": "listening_tasks",
    "id": 409
  },
  {
    "question": "A speaker says: 'The supply cupboard is at the rear of the shop, to the left of the staff door.' Which position is correct?",
    "options": {
      "A": "Back wall, right of the staff door",
      "B": "Back wall, beside the staff door on its left",
      "C": "Front of the shop, left of the entrance",
      "D": "Side wall, near the window"
    },
    "answer": "B",
    "explanation": "Rear means back, and left of the staff door fixes the side. The other answers change place or side.",
    "domain": "listening_tasks",
    "id": 410
  },
  {
    "question": "In a plan task, the speaker says: 'Room C is directly north of Room B.' Room B is in the bottom row. Where is Room C?",
    "options": {
      "A": "In the same row as Room B",
      "B": "In the row below Room B",
      "C": "In the row above Room B",
      "D": "In the room beside Room B"
    },
    "answer": "C",
    "explanation": "North is up on a plan, so Room C sits above Room B. Same row or below would not be north.",
    "domain": "listening_tasks",
    "id": 411
  },
  {
    "question": "A speaker says: 'Before the bridge, you'll see the information office on your right.' You walk toward the bridge. Where is the office?",
    "options": {
      "A": "On the right before the bridge",
      "B": "On the left before the bridge",
      "C": "On the left after the bridge",
      "D": "On the right after the bridge"
    },
    "answer": "A",
    "explanation": "Before the bridge fixes the position along the route, and on your right fixes the side.",
    "domain": "listening_tasks",
    "id": 412
  },
  {
    "question": "A speaker says: 'Don't go to the old entrance; use the new entrance on the south side.' The question asks which entrance visitors use. The answer is...",
    "options": {
      "A": "The old entrance",
      "B": "The south entrance",
      "C": "The side gate",
      "D": "The north entrance"
    },
    "answer": "B",
    "explanation": "The speaker rejects the old entrance and names the new one on the south side.",
    "domain": "listening_tasks",
    "id": 413
  },
  {
    "question": "The speaker says: 'The skills centre is the building with the red roof, next to the bus stop.' The plan shows two buildings next to the bus stop, one with a red roof. Which one is it?",
    "options": {
      "A": "The one with the red roof",
      "B": "The one without a red roof",
      "C": "The one farthest from the bus stop",
      "D": "The one across the road"
    },
    "answer": "A",
    "explanation": "A distinguishing feature mentioned in the recording, the red roof, identifies the building.",
    "domain": "listening_tasks",
    "id": 414
  },
  {
    "question": "A note says 'Bring ____ shoes' and the speaker says: 'Bring comfortable walking shoes, not sandals.' Which word fits?",
    "options": {
      "A": "smart",
      "B": "walking",
      "C": "sandals",
      "D": "comfortable"
    },
    "answer": "B",
    "explanation": "The gap needs the type of shoe, which is walking. Comfortable is a modifier and sandals are rejected.",
    "domain": "listening_tasks",
    "id": 415
  },
  {
    "question": "A gap needs a name and the speaker says: 'The manager is Ms Ahmed, A-H-M-E-D.' How is the surname written?",
    "options": {
      "A": "Ahmet",
      "B": "Hamed",
      "C": "Ahmad",
      "D": "Ahmed"
    },
    "answer": "D",
    "explanation": "The spelled letters give Ahmed. Other versions are real names, but spelling matters.",
    "domain": "listening_tasks",
    "id": 416
  },
  {
    "question": "The speaker says: 'The three main benefits are lower cost, faster service and better hours.' The gap reads 'Benefits: lower cost, faster service and ____'. What fits?",
    "options": {
      "A": "longer queues",
      "B": "free parking",
      "C": "higher quality",
      "D": "better hours"
    },
    "answer": "D",
    "explanation": "The third benefit named is better hours. Other phrases are not in the recording.",
    "domain": "listening_tasks",
    "id": 417
  },
  {
    "question": "A table-completion gap reads 'Sea Dragon tour: duration ____'. You hear 'The Sea Dragon tour lasts about ninety minutes, but the Island tour is two hours.' What is the answer?",
    "options": {
      "A": "90 minutes",
      "B": "60 minutes",
      "C": "19 minutes",
      "D": "2 hours"
    },
    "answer": "A",
    "explanation": "The Sea Dragon tour is ninety minutes. Two hours belongs to the Island tour, a table distractor.",
    "domain": "listening_tasks",
    "id": 418
  },
  {
    "question": "Which habit helps most if you miss one answer in a Listening section?",
    "options": {
      "A": "Move on and focus on the next question",
      "B": "Replay the recording in your head",
      "C": "Change an earlier answer at random",
      "D": "Stop writing for the next minute"
    },
    "answer": "A",
    "explanation": "The recording plays once and keeps moving. Staying with the next question protects your later answers.",
    "domain": "listening_tasks",
    "id": 419
  },
  {
    "question": "A gap says 'Opening hours: ____ to 6 pm'. You hear: 'We open at nine on weekdays but at ten on Saturdays.' The question is about weekdays. Which answer fits?",
    "options": {
      "A": "6 am",
      "B": "9 am",
      "C": "10 am",
      "D": "8 am"
    },
    "answer": "B",
    "explanation": "Nine is the weekday opening time. Ten is for Saturdays.",
    "domain": "listening_tasks",
    "id": 420
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"Many parents assume that homework improves results. Evidence from several countries shows this is only true for older students, a finding I find convincing.\"\n\nStatement: \"The writer finds the evidence about homework persuasive.\"",
    "options": {
      "A": "Yes: the writer calls the finding convincing",
      "B": "No: the writer calls the evidence unreliable",
      "C": "Not Given: the writer does not comment on the evidence",
      "D": "No: the writer says homework helps most age groups"
    },
    "answer": "A",
    "explanation": "'A finding I find convincing' is a direct paraphrase of 'persuasive'.",
    "id": 421
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"The author Lena Voss wrote her first novel at the age of nineteen. She later worked as a journalist before returning to fiction.\"\n\nStatement: \"Lena Voss became a journalist because her novel was unsuccessful.\"",
    "options": {
      "A": "True: the order of events proves the novel failed",
      "B": "False: the passage says her novel was a bestseller, which contradicts the statement",
      "C": "Not Given: the passage gives no reason for her move into journalism",
      "D": "True: the passage says she disliked writing fiction"
    },
    "answer": "C",
    "explanation": "The passage gives the sequence of her career but no reason for the change, so the cause in the statement is Not Given.",
    "id": 422
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"Electric cars produce no exhaust fumes. Whether their batteries are truly greener than petrol engines, though, depends on how the electricity is generated.\"\n\nStatement: \"The writer says electric cars are always cleaner than petrol cars.\"",
    "options": {
      "A": "Yes: the writer says electric cars are cleaner in most cases",
      "B": "Not Given: the writer makes no comparison with petrol cars",
      "C": "Yes: the writer says batteries are greener because of zero fumes",
      "D": "No: the writer says it depends on how the electricity is generated"
    },
    "answer": "D",
    "explanation": "The writer makes the comparison conditional, so 'always' contradicts the view.",
    "id": 423
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"The Harbour Library opened in 1998 and now holds about 40,000 books. Most of its collection was donated by local families.\"\n\nStatement: \"The Harbour Library has more than 40,000 books.\"",
    "options": {
      "A": "Not Given: the passage says about 40,000 but gives no sign of a larger total",
      "B": "True: the passage confirms the collection is over that size",
      "C": "False: the passage gives a smaller number than the statement claims",
      "D": "True: the donated books clearly push the total above 40,000"
    },
    "answer": "A",
    "explanation": "The passage says 'about 40,000', which is an approximate figure and neither confirms nor denies 'more than'. Treating an approximation as a comparison is a classic Not Given trap.",
    "id": 424
  },
  {
    "domain": "reading_tfng",
    "question": "Passage: \"Sleep researchers recommend that teenagers get between eight and ten hours of sleep. Surveys show that most teenagers in the country sleep for only six or seven hours on school nights.\"\n\nWhich statement is False according to the passage?",
    "options": {
      "A": "The recommended range is eight to ten hours.",
      "B": "Teenagers often sleep less on school nights than advised.",
      "C": "Most teenagers in the country sleep as much as is recommended.",
      "D": "Surveys report six or seven hours of sleep."
    },
    "answer": "C",
    "explanation": "Most teenagers sleep six or seven hours, below the recommended range, so the statement is false.",
    "id": 425
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"I used to think that learning a language after childhood was almost impossible. Recent research has convinced me that adults can learn just as effectively with the right methods.\"\n\nStatement: \"The writer has changed his opinion about adult language learning.\"",
    "options": {
      "A": "Yes: he used to think it was almost impossible and now disagrees",
      "B": "No: he has usually believed adults can learn well",
      "C": "Not Given: he has rarely held an opinion on the subject",
      "D": "No: he believes recent research has made no difference to his view"
    },
    "answer": "A",
    "explanation": "'Used to think' and 'convinced me' show a change of opinion.",
    "id": 426
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"Architects have long debated the value of open-plan offices. I would argue that quiet rooms are essential for focused work, whatever the overall layout.\"\n\nStatement: \"The writer thinks every office needs some quiet spaces.\"",
    "options": {
      "A": "No: the writer wants open-plan layouts without any separate rooms",
      "B": "Not Given: the writer does not say what offices should contain",
      "C": "No: the writer says offices should avoid quiet rooms",
      "D": "Yes: the writer calls quiet rooms essential whatever the layout"
    },
    "answer": "D",
    "explanation": "'Essential... whatever the overall layout' matches 'every office needs some quiet spaces'.",
    "id": 427
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"In the northern region, wind farms now supply 40 percent of the electricity. Solar panels contribute a further 10 percent.\"\n\nStatement: \"Wind power supplies more electricity than solar power in the northern region.\"",
    "options": {
      "A": "False: the passage gives solar a larger share than wind",
      "B": "True: 40 percent from wind is more than 10 percent from solar",
      "C": "Not Given: the passage does not compare the two sources",
      "D": "False: the passage says both supply the same amount, which contradicts the statement"
    },
    "answer": "B",
    "explanation": "Wind supplies 40 percent and solar 10 percent, so wind supplies more.",
    "id": 428
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"Because of the wet weather, the building work finished two months late. The cost, however, remained within the original budget.\"\n\nStatement: \"The building work was completed on schedule.\"",
    "options": {
      "A": "True: the passage says the weather caused no delays",
      "B": "False: the passage says the work finished two months late",
      "C": "Not Given: the passage does not mention the schedule",
      "D": "True: the passage says the work was completed within the planned time frame"
    },
    "answer": "B",
    "explanation": "Two months late contradicts 'on schedule'. Keeping the budget is a separate point.",
    "id": 429
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"The ancient library of Alexandria is thought to have held several hundred thousand scrolls. Historians disagree about how it was destroyed, with some blaming a single fire and others a slow decline.\"\n\nStatement: \"Historians agree that one fire destroyed the library.\"",
    "options": {
      "A": "True: the passage says a single fire is accepted by most historians",
      "B": "Not Given: the passage does not say how the library ended",
      "C": "True: the passage says one fire ended the library's history",
      "D": "False: scholars disagree, and some blame a slow decline"
    },
    "answer": "D",
    "explanation": "Historians disagree about the destruction, so a claim of agreement contradicts the passage.",
    "id": 430
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"The experiment was repeated five times. On each occasion the plants exposed to blue light grew taller than those under red light.\"\n\nStatement: \"Plants under red light grew taller than those under blue light in every trial.\"",
    "options": {
      "A": "False: the blue light plants grew taller on each occasion",
      "B": "True: the passage confirms red light was better on most trials",
      "C": "Not Given: the passage does not say which light was better",
      "D": "True: the passage says red light plants outgrew blue light plants in most trials"
    },
    "answer": "A",
    "explanation": "Blue light produced taller plants in every trial, which reverses the statement.",
    "id": 431
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"Several museums now offer free entry on Sundays. It remains unclear whether this has raised overall visitor numbers.\"\n\nStatement: \"The writer says free entry has increased visitor numbers.\"",
    "options": {
      "A": "True: the writer reports a clear rise in visitors",
      "B": "False: the writer reports a fall in visitors",
      "C": "True: the writer says free Sundays attract more visitors than weekdays",
      "D": "Not Given: the writer calls the effect on numbers unclear"
    },
    "answer": "D",
    "explanation": "Because the effect is unclear, the writer does not claim an increase. The answer is Not Given.",
    "id": 432
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"Honey bees communicate the location of food through a waggle dance. The angle of the dance relative to vertical shows the direction of the food in relation to the sun.\"\n\nStatement: \"The angle of a bee's dance indicates where the food is relative to the sun.\"",
    "options": {
      "A": "False: the passage says the dance shows distance, not direction",
      "B": "True: the passage restates this idea with different words",
      "C": "Not Given: the passage rarely mentions how bees show direction",
      "D": "False: the passage says the dance ignores the position of the sun"
    },
    "answer": "B",
    "explanation": "The passage says the angle shows the direction of food in relation to the sun, which is a paraphrase of the statement, so it is True.",
    "id": 433
  },
  {
    "domain": "reading_tfng",
    "question": "Passage: \"Coral reefs cover less than one percent of the ocean floor but support about a quarter of all marine species. Rising sea temperatures cause corals to lose the algae that give them colour and food.\"\n\nWhich statement is Not Given in the passage?",
    "options": {
      "A": "Reefs support a large share of marine species.",
      "B": "Warmer water makes corals lose their algae.",
      "C": "Reefs occupy a small part of the sea floor.",
      "D": "Reefs are damaged more by fishing than by warming."
    },
    "answer": "D",
    "explanation": "The passage does not compare fishing with warming. Each other statement matches the text.",
    "id": 434
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"The city council wants to ban cars from the centre. I welcome the idea, though I worry that shops on the outskirts might lose customers.\"\n\nStatement: \"The writer is entirely positive about the proposed car ban.\"",
    "options": {
      "A": "No: the writer worries about shops on the outskirts",
      "B": "Yes: the writer sees no problems with the idea",
      "C": "Not Given: the writer does not give a reaction to the ban",
      "D": "Yes: the writer strongly supports the ban and expects most shops to profit"
    },
    "answer": "A",
    "explanation": "The writer welcomes the idea but voices a worry, so 'entirely positive' is wrong.",
    "id": 435
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"Housing costs in the capital have doubled in fifteen years. In the writer's judgement, only a major building programme can make rents affordable again.\"\n\nStatement: \"The writer considers new construction necessary to lower rents.\"",
    "options": {
      "A": "Yes: only a major building programme will help, in the writer's view",
      "B": "No: the writer thinks rent controls alone would work",
      "C": "Not Given: the writer gives no solution to high rents",
      "D": "No: the writer thinks rents will fall without new housing"
    },
    "answer": "A",
    "explanation": "'Only a major building programme' means new construction is necessary.",
    "id": 436
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"The company moved its headquarters from Leipzig to Hamburg in 2015. The decision was made after a survey of staff.\"\n\nStatement: \"The company asked its employees before moving to Hamburg.\"",
    "options": {
      "A": "False: the passage says the staff were not consulted",
      "B": "Not Given: the passage does not say how the decision was made",
      "C": "True: the move followed a survey of staff, which is asking employees",
      "D": "False: the passage says employees voted against Hamburg"
    },
    "answer": "C",
    "explanation": "A survey of staff is a way of asking employees, so the statement is True.",
    "id": 437
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"The report praises the school's results. Yet the writer wonders whether the figures hide the difficulties of weaker pupils, though he admits he has no evidence either way.\"\n\nStatement: \"The writer has proof that weaker pupils are being ignored.\"",
    "options": {
      "A": "No: he admits that he has no evidence either way",
      "B": "Yes: he presents clear proof from the school's records",
      "C": "Not Given: he does not say anything about weaker pupils",
      "D": "Yes: he claims the report has hidden test scores"
    },
    "answer": "A",
    "explanation": "The writer has only a doubt and no evidence, so the claim is contradicted.",
    "id": 438
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"Last year, the city recorded 1,200 cyclists' injuries, a rise of 15 percent on the year before. Officials blame poor lighting on cycle paths.\"\n\nStatement: \"Cyclist injuries increased last year.\"",
    "options": {
      "A": "False: the number of injuries stayed the same as the year before",
      "B": "Not Given: the passage does not say how injuries changed",
      "C": "True: a rise of 15 percent is an increase",
      "D": "False: the passage says injuries fell by 15 percent"
    },
    "answer": "C",
    "explanation": "A rise of 15 percent means injuries increased, so the statement is True.",
    "id": 439
  },
  {
    "domain": "reading_tfng",
    "question": "Passage: \"In the 1800s, many sailors believed that bananas on a ship brought bad luck. The superstition may have started because bananas often carried spiders and spoiled quickly.\"\n\nWhich statement is False according to the passage?",
    "options": {
      "A": "Some sailors thought bananas were unlucky.",
      "B": "The origin of the banana superstition is certain.",
      "C": "Spiders may have been a cause of the belief.",
      "D": "Bananas rotted quickly on board."
    },
    "answer": "B",
    "explanation": "The word 'may' shows that the origin is not certain, so the statement is false.",
    "id": 440
  },
  {
    "domain": "reading_tfng",
    "question": "Passage: \"The mountain railway opened in 1912 and carries around 400,000 passengers a year. A new carriage design introduced in 2020 reduced journey times by ten minutes.\"\n\nWhich statement is True according to the passage?",
    "options": {
      "A": "The railway carried 400,000 passengers on its opening day.",
      "B": "Newer carriages have made the trip shorter.",
      "C": "The railway has been closed since 2020.",
      "D": "The new carriages have made the trip longer."
    },
    "answer": "B",
    "explanation": "A ten minute reduction in journey time means the trip is shorter.",
    "id": 441
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"Many assume that older workers resist new technology. My own survey of 200 offices found no such pattern.\"\n\nStatement: \"The writer has tested the belief about older workers.\"",
    "options": {
      "A": "No: the writer relies just on common opinion",
      "B": "Not Given: the writer does not mention any research",
      "C": "No: the writer found strong resistance among older workers",
      "D": "Yes: the writer ran his own survey of 200 offices"
    },
    "answer": "D",
    "explanation": "A survey of 200 offices is a test of the belief, so the answer is Yes.",
    "id": 442
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"Some critics argue that remote work harms creativity. I believe this view is outdated, since many design teams now produce their best work from home offices.\"\n\nStatement: \"The writer disagrees with critics who say remote work reduces creativity.\"",
    "options": {
      "A": "No: the writer accepts that creativity falls at home, which contradicts the claim",
      "B": "Not Given: the writer does not give an opinion on creativity",
      "C": "No: the writer thinks the critics just partly understand design",
      "D": "Yes: the writer calls the view outdated and cites productive home offices"
    },
    "answer": "D",
    "explanation": "The writer calls the critics' view outdated, so the writer disagrees with them. The answer is Yes.",
    "id": 443
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"A recent survey found that 62 percent of commuters would use a bicycle if safe lanes were available.\"\n\nStatement: \"Most commuters say they would cycle if safer lanes existed.\"",
    "options": {
      "A": "False: the passage says fewer than half would cycle",
      "B": "Not Given: the passage does not say how many would cycle",
      "C": "True: 62 percent is a majority of commuters",
      "D": "False: the passage says safe lanes already exist"
    },
    "answer": "C",
    "explanation": "62 percent is more than half, so 'most' is correct.",
    "id": 444
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"The festival takes place every August in the old town. Visitors usually arrive by train because parking is limited.\"\n\nStatement: \"Most festival visitors travel by car.\"",
    "options": {
      "A": "True: the passage says parking is available for most visitors",
      "B": "False: the passage says visitors usually come by train because of limited parking",
      "C": "Not Given: the passage does not describe how visitors travel, so the claim cannot be checked",
      "D": "True: the passage says the old town has no railway station"
    },
    "answer": "B",
    "explanation": "Visitors usually arrive by train, which contradicts the claim that most travel by car.",
    "id": 445
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"Recycling rates in the country rose from 35 percent in 2010 to 58 percent in 2020, mainly because of a new sorting system.\"\n\nStatement: \"A new sorting system helped to improve recycling rates.\"",
    "options": {
      "A": "False: the passage says the sorting system caused rates to drop",
      "B": "Not Given: the passage gives no reason for the change",
      "C": "True: the passage names a new sorting system as the main reason",
      "D": "False: the passage says rates stayed the same"
    },
    "answer": "C",
    "explanation": "The sorting system is named as the main reason for the rise, so the statement is True.",
    "id": 446
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"Some people say that advertising to children should be banned. I would go further and argue that all advertising during children's television should stop.\"\n\nStatement: \"The writer supports a ban on advertising to children.\"",
    "options": {
      "A": "No: the writer thinks the existing rules are enough",
      "B": "Yes: the writer goes further than the call for a ban",
      "C": "Not Given: the writer does not state a view on advertising",
      "D": "No: the writer opposes any limits on advertisers"
    },
    "answer": "B",
    "explanation": "The writer would 'go further' than a ban, so the writer certainly supports one.",
    "id": 447
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"Wind turbines are often criticised for the noise they make. Studies measuring noise at 500 metres show levels similar to a quiet office, which I take to be reassuring.\"\n\nStatement: \"The writer finds the noise from wind turbines acceptable at a distance.\"",
    "options": {
      "A": "No: the writer says the noise is unbearable at 500 metres",
      "B": "Yes: the writer finds levels similar to a quiet office reassuring",
      "C": "Not Given: the writer does not discuss turbine noise",
      "D": "No: the writer says the studies measured noise just inside offices"
    },
    "answer": "B",
    "explanation": "Calling the measured levels reassuring means the writer finds the noise acceptable at that distance.",
    "id": 448
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"The new stadium will cost 400 million euros. Whether this money could have been better spent on schools is a question the writer leaves to readers.\"\n\nStatement: \"The writer thinks the stadium money should have gone to schools.\"",
    "options": {
      "A": "Not Given: the writer leaves that question to readers",
      "B": "True: the writer says schools needed the money more",
      "C": "False: the writer says the stadium was the right choice",
      "D": "True: the writer calls the cost of the stadium low"
    },
    "answer": "A",
    "explanation": "The writer takes no position, so the claim is Not Given.",
    "id": 449
  },
  {
    "domain": "reading_tfng",
    "question": "Passage: \"The marathon was first included in the Olympic Games in 1896. Women's marathon running was only added to the programme in 1984.\"\n\nWhich statement is False according to the passage?",
    "options": {
      "A": "The marathon was part of the first modern Games.",
      "B": "A women's marathon was introduced in the 1980s.",
      "C": "The men's race had existed for almost ninety years before the women's race.",
      "D": "Women have run in the Olympic marathon since 1896."
    },
    "answer": "D",
    "explanation": "The women's race began in 1984, so women running since 1896 is false.",
    "id": 450
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"The airline announced that it would add three new routes next year. Two of them will serve cities in Asia.\"\n\nStatement: \"The airline will begin flying to cities in Africa next year.\"",
    "options": {
      "A": "True: the passage lists African cities among the new routes",
      "B": "False: the passage says no new routes will be added",
      "C": "Not Given: only two Asian routes are named, the third is not described",
      "D": "True: the passage names African cities as the third destination"
    },
    "answer": "C",
    "explanation": "The third route is not identified, so Africa cannot be confirmed or ruled out.",
    "id": 451
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"Space tourism may become affordable within a generation. Nobody can say, however, whether the environmental cost will be acceptable.\"\n\nStatement: \"The writer predicts that space tourism will damage the environment.\"",
    "options": {
      "A": "True: the writer clearly expects serious environmental damage",
      "B": "False: the writer says it will be harmless to the environment",
      "C": "True: the writer says the cost will probably be too high",
      "D": "Not Given: the writer says the environmental cost is uncertain, not predicted"
    },
    "answer": "D",
    "explanation": "The writer leaves the environmental cost open, so no prediction of damage is made. The answer is Not Given.",
    "id": 452
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"The orchestra will perform in three German cities this spring. Tickets for the Berlin concert have already sold out.\"\n\nStatement: \"The orchestra will tour other countries later this year.\"",
    "options": {
      "A": "True: the three German cities show a wider tour is planned",
      "B": "Not Given: the passage mentions only a spring tour in Germany",
      "C": "False: the passage says the tour is limited to Germany for the year",
      "D": "True: the sold-out Berlin concert has led to foreign dates"
    },
    "answer": "B",
    "explanation": "Nothing is said about later dates or other countries, so the statement is Not Given.",
    "id": 453
  },
  {
    "domain": "reading_tfng",
    "question": "Passage: \"The conference will take place in Lisbon from 9 to 11 June. Registration closes on 1 May, and speakers will be announced in March.\"\n\nWhich statement is True according to the passage?",
    "options": {
      "A": "The conference lasts three days.",
      "B": "Registration closes in June.",
      "C": "The conference will be held in Madrid.",
      "D": "Speakers will be announced in May."
    },
    "answer": "A",
    "explanation": "From 9 to 11 June covers three days. The other details are incorrect.",
    "id": 454
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"The government has promised cheaper train tickets. Past experience suggests that such promises are rarely kept.\"\n\nStatement: \"The writer trusts the government's promise about train tickets.\"",
    "options": {
      "A": "Yes: the writer thinks the promise is likely to be met",
      "B": "No: the writer says such promises are rarely kept",
      "C": "Not Given: the writer does not comment on the promise",
      "D": "Yes: the writer has been satisfied by earlier promises"
    },
    "answer": "B",
    "explanation": "The writer expects the promise to be broken, which is the opposite of trust.",
    "id": 455
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"Many people believe that cats always land on their feet. In reality, a cat needs a minimum height of about thirty centimetres to turn in the air.\"\n\nStatement: \"A cat needs some height to be able to land on its feet.\"",
    "options": {
      "A": "True: a minimum height of about thirty centimetres is required to turn",
      "B": "False: the passage says cats land safely from any height",
      "C": "Not Given: the passage does not say how cats turn in the air",
      "D": "False: the passage says cats need over a metre to land safely, which contradicts the statement"
    },
    "answer": "A",
    "explanation": "The passage states a minimum height is needed for the turn, which matches the statement.",
    "id": 456
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"The new tram line will connect the airport with the city centre. Construction is expected to take three years, and the budget has been set at 120 million euros.\"\n\nStatement: \"The tram line will be cheaper than the previous airport link.\"",
    "options": {
      "A": "Not Given: no earlier airport link or its cost is mentioned in the passage",
      "B": "True: the budget figure of 120 million euros proves it costs less",
      "C": "False: the passage says the tram line will cost more than expected",
      "D": "True: the three-year schedule shows the cost will be lower"
    },
    "answer": "A",
    "explanation": "The passage gives the new budget but says nothing about an earlier link, so no comparison can be checked. That makes it Not Given.",
    "id": 457
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"The author describes how rising sea levels threaten island nations. She does not suggest, however, that richer countries have a duty to help.\"\n\nStatement: \"The author argues that wealthy countries must support island nations.\"",
    "options": {
      "A": "Yes: the author says richer countries have a clear duty to help",
      "B": "No: the author says she does not suggest they have a duty to help",
      "C": "Not Given: the author does not say what richer countries should do",
      "D": "Yes: the author calls the threat to islands exaggerated"
    },
    "answer": "B",
    "explanation": "The passage says she does not suggest that richer countries have a duty to help, which contradicts the claim that she argues they must. The text states her position, so the answer is No and not Not Given.",
    "id": 458
  },
  {
    "domain": "reading_tfng",
    "question": "Passage: \"Bamboo can grow up to ninety centimetres in a single day, making it one of the fastest growing plants on Earth. It is also used in construction in many Asian countries.\"\n\nWhich statement is False according to the passage?",
    "options": {
      "A": "Bamboo grows very quickly.",
      "B": "Bamboo is used only in furniture making.",
      "C": "Bamboo is used as a building material in Asia.",
      "D": "Bamboo can grow almost a metre in one day."
    },
    "answer": "B",
    "explanation": "The passage says bamboo is used in construction, so 'only furniture' is false.",
    "id": 459
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"Penguins cannot fly, but they are strong swimmers. The emperor penguin can dive to depths of over 500 metres.\"\n\nStatement: \"Emperor penguins are able to dive very deep.\"",
    "options": {
      "A": "False: the passage says emperor penguins avoid deep water",
      "B": "Not Given: the passage does not mention diving",
      "C": "True: the passage gives a depth of over 500 metres",
      "D": "False: the passage says just smaller penguins dive deeply"
    },
    "answer": "C",
    "explanation": "A dive depth of over 500 metres supports the statement.",
    "id": 460
  },
  {
    "domain": "reading_tfng",
    "question": "Passage: \"The new hospital wing will house 120 beds. It is expected to open in September, provided that building inspections are passed.\"\n\nWhich statement is Not Given in the passage?",
    "options": {
      "A": "The wing will have 120 beds.",
      "B": "The opening depends on passing inspections.",
      "C": "The wing will include a children's ward.",
      "D": "The wing should open in the autumn."
    },
    "answer": "C",
    "explanation": "The passage does not describe any wards. The other three statements are supported.",
    "id": 461
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"The cave paintings were discovered in 1940 by four teenagers. Scientists have since dated the oldest images to around 17,000 years ago.\"\n\nStatement: \"The teenagers who found the paintings were later honoured by the government.\"",
    "options": {
      "A": "True: the discovery in 1940 led to official recognition",
      "B": "False: the passage says the teenagers were punished",
      "C": "Not Given: no honour or later event for the teenagers is mentioned",
      "D": "True: the age of the images shows the discoverers were celebrated"
    },
    "answer": "C",
    "explanation": "The passage never says what happened to the teenagers afterwards, so this detail is Not Given.",
    "id": 462
  },
  {
    "domain": "reading_tfng",
    "question": "Passage: \"Compared with cars, trains produce far fewer emissions per passenger. A full intercity train can replace several hundred cars on the road.\"\n\nWhich statement is True according to the passage?",
    "options": {
      "A": "Trains produce more emissions than cars.",
      "B": "A train can replace about ten cars.",
      "C": "Trains generate less pollution per traveller than cars.",
      "D": "Trains release the same emissions per passenger as cars."
    },
    "answer": "C",
    "explanation": "'Far fewer emissions per passenger' matches the first statement.",
    "id": 463
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"Translation software has improved greatly. Whether it will ever replace human translators remains an open question.\"\n\nStatement: \"The writer believes translation software will soon make translators unnecessary.\"",
    "options": {
      "A": "Yes: the writer expects translators to disappear within years",
      "B": "Not Given: the writer does not discuss translators",
      "C": "No: the writer calls the question open, not settled",
      "D": "Yes: the writer says software has improved but is still poor"
    },
    "answer": "C",
    "explanation": "The writer leaves the future open and does not predict that translators will be unnecessary.",
    "id": 464
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"The village council has approved a new playground. The opening date has not yet been announced.\"\n\nStatement: \"The playground will open this summer.\"",
    "options": {
      "A": "True: the council says it will open this summer",
      "B": "Not Given: the opening date has not been announced",
      "C": "False: the passage says it will open next year",
      "D": "True: the approval means it opens within weeks"
    },
    "answer": "B",
    "explanation": "No date is given, so the claim about summer cannot be checked.",
    "id": 465
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"Nobody disputes that sugar affects health. The real question is whether a tax on sugary drinks is the best way to change behaviour.\"\n\nStatement: \"The writer doubts that health is affected by sugar.\"",
    "options": {
      "A": "Yes: the writer questions the link between sugar and illness",
      "B": "Not Given: the writer does not mention health effects, so the claim cannot be checked",
      "C": "Yes: the writer thinks the tax is a certain success",
      "D": "No: the writer says nobody disputes that sugar affects health"
    },
    "answer": "D",
    "explanation": "The writer accepts the link, so doubting it contradicts the text.",
    "id": 466
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"Experts recommend that adults take 10,000 steps a day. The writer suggests that this figure originated in a marketing campaign rather than in scientific research.\"\n\nStatement: \"The writer questions the scientific basis of the 10,000-step target.\"",
    "options": {
      "A": "No: he accepts the target as science-based",
      "B": "Not Given: he does not discuss where it came from",
      "C": "Yes: he says it came from marketing, not science",
      "D": "No: he proves the target is dangerous"
    },
    "answer": "C",
    "explanation": "Saying the figure began as marketing questions its scientific basis.",
    "id": 467
  },
  {
    "domain": "reading_tfng",
    "question": "Passage: \"Tidal power uses the movement of the sea to produce electricity. Unlike wind, tides are predictable years in advance, but suitable locations are rare and construction is costly.\"\n\nWhich statement is False according to the passage?",
    "options": {
      "A": "Suitable sites for tidal power are uncommon.",
      "B": "Tidal power is difficult to predict.",
      "C": "Building tidal plants requires large investment.",
      "D": "The movement of the sea can generate electricity."
    },
    "answer": "B",
    "explanation": "The passage says tides can be predicted years ahead, so difficulty of prediction is false.",
    "id": 468
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"Some scientists claim that coffee prevents disease. I find the evidence thin, and I think headlines have exaggerated the results.\"\n\nStatement: \"The writer is sceptical about claims that coffee prevents disease.\"",
    "options": {
      "A": "No: the writer accepts the claims without question",
      "B": "Not Given: the writer does not mention the evidence",
      "C": "No: the writer says coffee has certain benefits",
      "D": "Yes: the writer calls the evidence thin and the headlines exaggerated"
    },
    "answer": "D",
    "explanation": "'Evidence thin' and 'exaggerated' show scepticism, so the answer is Yes.",
    "id": 469
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"It is tempting to blame social media for declining attention spans. The writer finds the evidence for this too weak to support such a conclusion.\"\n\nStatement: \"The writer agrees that social media has shortened attention spans.\"",
    "options": {
      "A": "Yes: the writer treats the link as firmly certain",
      "B": "Not Given: the writer does not discuss attention spans",
      "C": "Yes: the writer says social media has improved focus",
      "D": "No: the writer finds the evidence too weak"
    },
    "answer": "D",
    "explanation": "The writer rejects the conclusion because of weak evidence.",
    "id": 470
  },
  {
    "domain": "reading_tfng",
    "question": "Passage: \"The film festival lasts ten days and screens around 200 films. Tickets for individual screenings cost twelve euros, while a pass for the whole festival costs 90 euros.\"\n\nWhich statement is True according to the passage?",
    "options": {
      "A": "A single ticket costs nine euros.",
      "B": "The festival screens about twenty films.",
      "C": "The pass costs more than 150 euros.",
      "D": "A festival pass costs less than buying ten single tickets."
    },
    "answer": "D",
    "explanation": "Ten single tickets would cost 120 euros, which is more than the 90 euro pass.",
    "id": 471
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"Some argue that zoos are cruel. Others claim they protect endangered species. The writer's own position on the matter is not stated in this passage.\"\n\nStatement: \"The writer supports the work of zoos.\"",
    "options": {
      "A": "True: the writer says zoos protect endangered species",
      "B": "Not Given: the passage states that the writer's position is not given",
      "C": "False: the writer says zoos are cruel",
      "D": "True: the writer lists reasons why zoos should be praised"
    },
    "answer": "B",
    "explanation": "The writer reports two views but does not take a side, so the claim is Not Given.",
    "id": 472
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"There is a popular belief that people use only ten percent of their brains. This is a myth, and the writer finds it surprising that it persists.\"\n\nStatement: \"The writer accepts that humans use only a tenth of their brains.\"",
    "options": {
      "A": "Yes: the writer takes the ten percent figure as correct",
      "B": "Not Given: the writer says nothing about brain use",
      "C": "No: the writer calls it a myth",
      "D": "Yes: the writer says people use half of their brains"
    },
    "answer": "C",
    "explanation": "The writer calls the claim a myth, so the answer is No.",
    "id": 473
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"Marathon running has grown in popularity over the past decade. I suspect this partly reflects the growth of charity events, but I have no data to confirm it.\"\n\nStatement: \"The writer has evidence that charity events caused the rise in marathon running.\"",
    "options": {
      "A": "No: the writer says he has no data to confirm the idea",
      "B": "Yes: the writer shows figures linking charity events to the rise",
      "C": "Not Given: the writer does not mention charity events",
      "D": "Yes: the writer proves the link through his own survey"
    },
    "answer": "A",
    "explanation": "The writer admits having no data, so the claim that he has evidence contradicts the text.",
    "id": 474
  },
  {
    "domain": "reading_tfng",
    "question": "Passage: \"Jellyfish have existed for over 500 million years. They have no brain, heart or bones, and about 95 percent of their body is water.\"\n\nWhich statement is Not Given in the passage?",
    "options": {
      "A": "Jellyfish stings are dangerous to humans.",
      "B": "Jellyfish are mostly made of water.",
      "C": "Jellyfish do not have a heart.",
      "D": "Jellyfish are an ancient group of animals."
    },
    "answer": "A",
    "explanation": "Stings are not discussed anywhere in the passage.",
    "id": 475
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"Fast fashion is often blamed for pollution. While this may be true, the writer feels that consumer habits deserve equal attention.\"\n\nStatement: \"The writer thinks fast fashion is the only cause of textile pollution.\"",
    "options": {
      "A": "No: the writer says consumer habits deserve equal attention",
      "B": "Yes: the writer states that fast fashion is largely to blame",
      "C": "Not Given: the writer does not mention other causes",
      "D": "Yes: the writer agrees strongly with the blame placed on fast fashion"
    },
    "answer": "A",
    "explanation": "By giving consumer habits equal attention, the writer rejects the idea that fast fashion is the only cause.",
    "id": 476
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"Tea was first brought to Europe by Dutch traders in the early seventeenth century. It reached Britain some decades later.\"\n\nStatement: \"Tea reached Britain before it arrived in other parts of Europe.\"",
    "options": {
      "A": "False: it reached Europe through the Dutch and Britain decades later",
      "B": "True: the passage says British traders were the first to import it",
      "C": "Not Given: the passage does not say when it reached Britain",
      "D": "True: the passage says Britain received tea in the early seventeenth century"
    },
    "answer": "A",
    "explanation": "Tea arrived in Europe first and reached Britain some decades later, so the order in the statement is reversed.",
    "id": 477
  },
  {
    "domain": "reading_tfng",
    "question": "Passage: \"Mosses are small plants that grow in damp places. They have no true roots and absorb water directly through their leaves.\"\n\nWhich statement is Not Given in the passage?",
    "options": {
      "A": "Mosses grow faster than ferns in shaded areas.",
      "B": "Mosses grow in damp conditions.",
      "C": "Mosses take in water through their leaves.",
      "D": "Mosses do not have real roots."
    },
    "answer": "A",
    "explanation": "No comparison with ferns appears in the passage. The other statements are all stated.",
    "id": 478
  },
  {
    "domain": "reading_tfng",
    "question": "Passage: \"Many people use public libraries for more than books. In the town of Brandt, the library offers free computer classes, a children's story hour, and a quiet study area open until ten at night.\"\n\nWhich statement is True according to the passage?",
    "options": {
      "A": "The computer classes at the library cost a small fee.",
      "B": "The story hour is held for adult readers.",
      "C": "The study area closes at six in the afternoon.",
      "D": "The library in Brandt is open to readers in the evening."
    },
    "answer": "D",
    "explanation": "The study area is open until ten at night, so evening use is correct. The classes are free and the story hour is for children.",
    "id": 479
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"Online learning offers flexibility that traditional classes cannot match. Yet the lack of face-to-face contact may leave some students feeling isolated.\"\n\nStatement: \"The writer sees both advantages and disadvantages in online learning.\"",
    "options": {
      "A": "No: the writer sees just benefits in online learning",
      "B": "Not Given: the writer does not discuss isolation",
      "C": "Yes: flexibility is a benefit and isolation is a possible problem",
      "D": "No: the writer sees just the isolation problem"
    },
    "answer": "C",
    "explanation": "The writer names flexibility as an advantage and possible isolation as a drawback.",
    "id": 480
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"Many coastal towns in the region rely on fishing. However, the town of Marlow, unlike its neighbours, has depended on tourism since the 1950s.\"\n\nStatement: \"Marlow's economy depends on fishing, like those of its neighbours.\"",
    "options": {
      "A": "True: the passage says fishing is the main activity in most towns there",
      "B": "Not Given: the passage does not say what Marlow's economy is based on",
      "C": "False: the passage says Marlow depends on tourism, unlike its neighbours",
      "D": "True: the passage says fishing began in Marlow in the 1950s"
    },
    "answer": "C",
    "explanation": "The passage contrasts Marlow with neighbouring fishing towns and says it has relied on tourism since the 1950s, so the statement contradicts the text.",
    "id": 481
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"The school plans to introduce a four-day week next year. Parents will be informed by letter in March.\"\n\nStatement: \"Parents have already agreed to the four-day week.\"",
    "options": {
      "A": "True: the letter in March confirms their agreement, which supports the statement",
      "B": "False: the passage says parents are opposed to the plan",
      "C": "Not Given: the passage says parents will be informed, not that they agreed",
      "D": "True: the plan is already in place so parents have accepted it"
    },
    "answer": "C",
    "explanation": "Parents will only be informed. Whether they agree is not mentioned, so the answer is Not Given.",
    "id": 482
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"I disagree with those who claim that classical music is dying. Attendance at concerts has grown steadily in the last decade.\"\n\nStatement: \"The writer believes classical music is losing its audience.\"",
    "options": {
      "A": "Yes: the writer agrees that audiences are shrinking",
      "B": "No: the writer points to steady growth in attendance",
      "C": "Not Given: the writer says nothing about concert numbers",
      "D": "Yes: the writer says attendance has stayed the same"
    },
    "answer": "B",
    "explanation": "The writer rejects the idea of decline and cites growth, so the claim is No.",
    "id": 483
  },
  {
    "domain": "reading_tfng",
    "question": "Passage: \"The summer school offers courses in art, music and coding. Places are limited to 25 per course, and a waiting list opens once a course is full.\"\n\nWhich statement is True according to the passage?",
    "options": {
      "A": "Students can join a waiting list for a full course.",
      "B": "Each course accepts up to 50 students.",
      "C": "Coding is not available this summer.",
      "D": "Only art and music courses have waiting lists."
    },
    "answer": "A",
    "explanation": "A waiting list opens once a course is full, so joining one is possible.",
    "id": 484
  },
  {
    "domain": "reading_tfng",
    "question": "Passage: \"Honey never spoils if it is kept sealed. Jars found in ancient tombs have been judged edible after thousands of years, because honey is low in water and acidic.\"\n\nWhich statement is Not Given in the passage?",
    "options": {
      "A": "Honey from mountain regions keeps longer than other kinds.",
      "B": "Sealed honey does not spoil.",
      "C": "Honey is low in water content.",
      "D": "Honey has been found in ancient tombs."
    },
    "answer": "A",
    "explanation": "Mountain honey is not mentioned. The other statements are supported.",
    "id": 485
  },
  {
    "domain": "reading_tfng",
    "question": "Passage: \"Satellites in low orbit travel at about 28,000 kilometres per hour and circle the Earth roughly every 90 minutes. Those in geostationary orbit remain above one point on the equator.\"\n\nWhich statement is False according to the passage?",
    "options": {
      "A": "Low-orbit satellites circle the Earth in 90 minutes.",
      "B": "Geostationary satellites move quickly across the whole sky.",
      "C": "Geostationary satellites stay above one place on the equator.",
      "D": "Low-orbit satellites travel at very high speed."
    },
    "answer": "B",
    "explanation": "Geostationary satellites stay above one point, so moving across the sky is false.",
    "id": 486
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"Young people today read less than their parents did, according to several studies. This worrying trend should lead schools to rethink their reading programmes.\"\n\nStatement: \"The writer believes schools should change how they teach reading.\"",
    "options": {
      "A": "No: the writer says schools should keep their current programmes",
      "B": "Not Given: the writer does not say what schools should do",
      "C": "No: the writer says reading programmes are already effective",
      "D": "Yes: the writer says schools should rethink reading programmes"
    },
    "answer": "D",
    "explanation": "'Rethink their reading programmes' matches 'change how they teach reading', so the answer is Yes.",
    "id": 487
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"Saffron is the world's most expensive spice by weight. Each flower produces only three threads, which must be picked by hand.\"\n\nStatement: \"Saffron is harvested by machine.\"",
    "options": {
      "A": "True: the passage confirms machines now collect the threads",
      "B": "Not Given: the passage does not say how saffron is harvested",
      "C": "False: the threads must be picked by hand",
      "D": "True: the three threads per flower are cut by a tool"
    },
    "answer": "C",
    "explanation": "Hand picking is stated, so the statement about machine harvesting is False.",
    "id": 488
  },
  {
    "domain": "reading_tfng",
    "question": "Passage: \"Before 1990, the town's main employer was a steel works. After its closure, the council invested in a technology park, which now provides about 3,000 jobs.\"\n\nWhich statement is True according to the passage?",
    "options": {
      "A": "The steel works still employs most local people.",
      "B": "The technology park provides jobs in the town.",
      "C": "The council sold the land to a private company.",
      "D": "The technology park employs about 30,000 people."
    },
    "answer": "B",
    "explanation": "The passage says the technology park now provides about 3,000 jobs in the town, so it does provide local jobs. The steel works closed, and the 3,000 figure is not 30,000.",
    "id": 489
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"Dr Lindqvist joined the hospital in 2008 and became head of surgery six years later.\"\n\nStatement: \"Dr Lindqvist became head of surgery in 2014.\"",
    "options": {
      "A": "True: 2008 plus six years makes 2014",
      "B": "False: the calculation gives 2012",
      "C": "Not Given: the passage does not say when she became head",
      "D": "False: she was head of surgery from the moment she joined"
    },
    "answer": "A",
    "explanation": "Six years after 2008 is 2014, so the statement is True.",
    "id": 490
  },
  {
    "domain": "reading_tfng",
    "question": "Passage: \"The artist Mira Held worked in Vienna for most of her life and rarely exhibited abroad. Her paintings, mostly landscapes, are now held by three national galleries.\"\n\nWhich statement is Not Given in the passage?",
    "options": {
      "A": "She spent most of her working life in Vienna.",
      "B": "Most of her paintings are landscapes.",
      "C": "Several national galleries own her work.",
      "D": "She taught painting at the Vienna academy."
    },
    "answer": "D",
    "explanation": "Teaching is not mentioned. Everything else is supported by the text.",
    "id": 491
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"Many employers still value a degree above all else. In my experience, practical skills often matter more when it comes to promotion.\"\n\nStatement: \"The writer believes experience can be more important than a degree for promotion.\"",
    "options": {
      "A": "No: the writer says a degree usually decides promotion, which contradicts the claim",
      "B": "Not Given: the writer gives no view on what leads to promotion",
      "C": "Yes: practical skills often matter more for promotion in the writer's view",
      "D": "No: the writer thinks degrees are worthless"
    },
    "answer": "C",
    "explanation": "'Practical skills often matter more' paraphrases the claim, so the answer is Yes.",
    "id": 492
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"The museum charges adults eight euros. Children under twelve enter free when accompanied by an adult.\"\n\nStatement: \"Teenagers pay less than adults at the museum.\"",
    "options": {
      "A": "True: the passage says everyone under eighteen enters free",
      "B": "False: the passage says teenagers pay the same as adults",
      "C": "Not Given: the passage names prices for adults and young children only",
      "D": "True: the free entry for children also applies to teenagers"
    },
    "answer": "C",
    "explanation": "Only adults and children under twelve are mentioned. Teenagers are not covered, so the statement cannot be checked.",
    "id": 493
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"Tourists often visit the castle in summer. In winter, the road to it is usually closed because of snow.\"\n\nStatement: \"The castle can be reached easily all year round.\"",
    "options": {
      "A": "False: the road is usually closed by snow in winter",
      "B": "True: the passage says the road stays open in the winter",
      "C": "Not Given: the passage does not describe access",
      "D": "True: the passage says visitors can drive up in most seasons"
    },
    "answer": "A",
    "explanation": "A road closed in winter contradicts easy access all year.",
    "id": 494
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"The orchid species grows only on the island's northern slopes. Conservationists estimate that fewer than 200 plants remain.\"\n\nStatement: \"The orchid also grows on the island's southern slopes.\"",
    "options": {
      "A": "True: the passage confirms it grows on the southern side too",
      "B": "Not Given: the passage does not say where it grows",
      "C": "True: the 200 remaining plants are spread across the island",
      "D": "False: it grows only on the northern slopes"
    },
    "answer": "D",
    "explanation": "The word 'only' limits the orchid to the northern slopes, so the southern slopes claim is False.",
    "id": 495
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"Rainfall in the valley averages 600 millimetres a year, most of it falling between October and February.\"\n\nStatement: \"The valley is wetter than the neighbouring region.\"",
    "options": {
      "A": "True: the average of 600 millimetres shows it is wet",
      "B": "Not Given: no figure for the neighbouring region is given to compare",
      "C": "False: the passage says the neighbouring region gets more rain, which contradicts the statement",
      "D": "True: the winter rainfall proves a higher total than elsewhere"
    },
    "answer": "B",
    "explanation": "There is no comparison with another region in the passage, so the statement is Not Given.",
    "id": 496
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"In 2019, researchers followed 800 students for two years. Those who slept at least eight hours a night scored on average 12 percent higher in maths tests.\"\n\nStatement: \"Students who slept eight hours or more performed better in maths.\"",
    "options": {
      "A": "True: the 12 percent higher average score matches the claim",
      "B": "False: the passage shows no difference between the sleep groups",
      "C": "Not Given: the passage does not mention test performance at all",
      "D": "False: the passage says the higher scores were in languages"
    },
    "answer": "A",
    "explanation": "A 12 percent higher average maths score for students sleeping eight hours or more supports the statement directly.",
    "id": 497
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"Public libraries have survived the arrival of the internet. Whether they will remain relevant over the next fifty years is difficult to say.\"\n\nStatement: \"The writer is confident that libraries will still matter in fifty years.\"",
    "options": {
      "A": "Yes: the writer clearly expects libraries to remain relevant",
      "B": "No: the writer says the future is difficult to predict",
      "C": "Not Given: the writer does not discuss the future of libraries",
      "D": "Yes: the writer is sure that libraries will disappear"
    },
    "answer": "B",
    "explanation": "The writer calls the future hard to say, so he is not confident. The claim contradicts the writer's view.",
    "id": 498
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"The mayor says the new law will reduce traffic. The writer notes that similar laws elsewhere have had little effect, but does not predict what will happen here.\"\n\nStatement: \"The writer expects the new law to fail in the city.\"",
    "options": {
      "A": "True: the writer says the law will probably fail",
      "B": "Not Given: the writer does not predict the local outcome",
      "C": "False: the writer says the law will succeed here",
      "D": "True: the writer says the mayor has already proved it works"
    },
    "answer": "B",
    "explanation": "The writer only reports little effect elsewhere and makes no prediction, so the claim is Not Given.",
    "id": 499
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"Electric buses were introduced in the city in 2021. By 2024 they made up one third of the public bus fleet.\"\n\nStatement: \"Electric buses account for a third of the city's bus fleet.\"",
    "options": {
      "A": "False: the passage says they make up less than a quarter of the fleet",
      "B": "Not Given: the passage says nothing about the size of the fleet",
      "C": "False: the passage says they replaced most diesel buses by 2024",
      "D": "True: one third of the fleet by 2024 is the same as a third"
    },
    "answer": "D",
    "explanation": "One third equals a third, so the statement paraphrases the passage correctly.",
    "id": 500
  },
  {
    "domain": "reading_tfng",
    "question": "Passage: \"A study of 1,500 office workers found that those with plants on their desks reported lower stress. The researchers could not say whether the plants themselves or the people's general attitude explained the result.\"\n\nWhich statement is True according to the passage?",
    "options": {
      "A": "The study could not identify the exact reason for lower stress.",
      "B": "The study proved that plants reduce stress.",
      "C": "The study included fewer than a thousand workers.",
      "D": "The researchers believe attitude played no role."
    },
    "answer": "A",
    "explanation": "The researchers could not decide between two explanations, which matches the correct statement.",
    "id": 501
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"Free public transport has been tried in several cities. The results, in my view, are mixed and do not prove that the policy should be copied everywhere.\"\n\nStatement: \"The writer thinks free public transport should be introduced in all cities.\"",
    "options": {
      "A": "Yes: the writer recommends free transport in most cities, which supports the claim",
      "B": "Not Given: the writer does not give a view on the policy",
      "C": "Yes: the writer thinks the results were largely negative",
      "D": "No: the results are mixed and do not support copying it everywhere"
    },
    "answer": "D",
    "explanation": "The writer says the policy should not be copied everywhere, which contradicts 'all cities'.",
    "id": 502
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"The bridge was designed by a young engineer who had never built one before. It opened in 1932 and is still used by around 20,000 vehicles daily.\"\n\nStatement: \"The bridge's designer had previous experience of bridge building.\"",
    "options": {
      "A": "True: the passage says the engineer built several earlier bridges",
      "B": "False: the engineer had never built a bridge before",
      "C": "Not Given: the passage does not mention the engineer's background",
      "D": "True: the daily use of 20,000 vehicles shows long experience"
    },
    "answer": "B",
    "explanation": "The passage says the engineer had never built one before, which contradicts the statement.",
    "id": 503
  },
  {
    "domain": "reading_tfng",
    "question": "Passage: \"The village of Elmstead has a population of 2,400. Its primary school, built in 1962, has 180 pupils, and the only supermarket closed in 2019.\"\n\nWhich statement about Elmstead is Not Given in the passage?",
    "options": {
      "A": "The primary school was built in the 1960s.",
      "B": "The village no longer has a supermarket.",
      "C": "The primary school has fewer than 200 pupils.",
      "D": "The village has a secondary school for older pupils."
    },
    "answer": "D",
    "explanation": "The passage mentions only a primary school. The other statements restate the date, the closure and the pupil number.",
    "id": 504
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"Unlike most lizards, the species described here gives birth to live young. The female carries the eggs inside her body until they hatch.\"\n\nStatement: \"This lizard lays its eggs in a nest.\"",
    "options": {
      "A": "True: the passage confirms the eggs are left in a protected nest",
      "B": "Not Given: the passage rarely says where the eggs are kept",
      "C": "False: the eggs are carried inside the female until they hatch",
      "D": "True: the passage says most lizards give birth to live young"
    },
    "answer": "C",
    "explanation": "The eggs stay inside the female's body, so a nest is not used. The statement contradicts the passage.",
    "id": 505
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"Dr Okafor has studied volcanic ash for twenty years. Her latest paper suggests that ash clouds can travel further than models predicted.\"\n\nStatement: \"Dr Okafor's research has proved that existing models are wrong.\"",
    "options": {
      "A": "True: the passage says her paper confirms most models failed",
      "B": "False: the passage says her research supports current models, which contradicts the statement",
      "C": "True: the twenty years of study show the models are wrong",
      "D": "Not Given: her paper only suggests this and does not say it is proved"
    },
    "answer": "D",
    "explanation": "The passage says her paper 'suggests' something, which is weaker than 'proved'. The strength of the claim is not supported, so it is Not Given.",
    "id": 506
  },
  {
    "domain": "reading_tfng",
    "question": "Passage: \"The poet Anna Keil published her first collection at twenty-two. Critics praised it, though sales were modest, and she supported herself as a translator for years.\"\n\nWhich statement is False according to the passage?",
    "options": {
      "A": "Critics responded positively to her first book.",
      "B": "Her first collection sold extremely well.",
      "C": "She worked as a translator.",
      "D": "She was in her early twenties when it appeared."
    },
    "answer": "B",
    "explanation": "Sales were modest, so extremely high sales is false.",
    "id": 507
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"The textile factory employed 300 workers in 1960. Automation reduced this figure to 90 by 2010, although output rose.\"\n\nStatement: \"Production at the factory fell between 1960 and 2010.\"",
    "options": {
      "A": "True: the passage says output fell with the loss of workers",
      "B": "False: the passage says output rose despite fewer workers",
      "C": "Not Given: the passage gives no figures for output",
      "D": "True: the number of workers fell, so production fell with it"
    },
    "answer": "B",
    "explanation": "The text says output rose, so the claim about falling production is False.",
    "id": 508
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the information given in the passage?\n\nPassage: \"The reservoir supplies drinking water to nearly half a million people. During the dry summer of 2022 its level dropped to 30 percent.\"\n\nStatement: \"The reservoir's water level fell sharply in 2022.\"",
    "options": {
      "A": "False: the passage says the level stayed stable in 2022",
      "B": "Not Given: the passage does not mention the level in 2022",
      "C": "True: a drop to 30 percent in the dry summer shows a sharp fall",
      "D": "False: the passage says the level rose to 30 percent"
    },
    "answer": "C",
    "explanation": "A fall to 30 percent during a dry summer supports a sharp drop in 2022. The statement is True.",
    "id": 509
  },
  {
    "domain": "reading_tfng",
    "question": "Do the following statements agree with the views of the writer?\n\nPassage: \"Cycling to work saves money and improves fitness. I would add that it is often faster than driving in congested cities.\"\n\nStatement: \"The writer believes cycling can be quicker than driving in busy cities.\"",
    "options": {
      "A": "No: the writer says driving is usually quicker",
      "B": "Not Given: the writer does not compare speeds",
      "C": "No: the writer says cycling is slower but cheaper",
      "D": "Yes: the writer says it is often faster than driving in congested cities"
    },
    "answer": "D",
    "explanation": "'Often faster than driving in congested cities' matches the statement.",
    "id": 510
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the paragraph and choose the heading that best summarises its main idea.\n\nParagraph: Urban beekeeping has grown quickly in several European cities. Rooftop hives need little space, and city gardens offer a variety of flowers across the seasons. Some studies suggest urban colonies produce more honey than rural ones, although researchers warn that too many hives can starve wild pollinators.",
    "options": {
      "A": "A ban on keeping pollinators in public parks",
      "B": "Why city roofs suit hives, with a warning about numbers",
      "C": "The way bees communicate inside a hive",
      "D": "How honey production has collapsed in rural areas"
    },
    "answer": "B",
    "explanation": "The paragraph covers the advantages of city hives and then the risk of too many colonies. The other headings pick up topics (rural decline, communication, a ban) that the paragraph never develops.",
    "id": 511
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the paragraph and choose the heading that best summarises its main idea.\n\nParagraph: Teenagers' body clocks shift later during puberty, so many fall asleep after eleven at night yet must wake for school at seven. Several schools that moved their start time by an hour reported better attendance and fewer car accidents among older students.",
    "options": {
      "A": "A comparison of sleep habits in different countries",
      "B": "Why teenagers should go to bed much earlier on weekday evenings",
      "C": "Later school starts as a response to teenage body clocks",
      "D": "The dangers of driving without enough practice"
    },
    "answer": "C",
    "explanation": "The main idea is that school timetables were adjusted to fit changed body clocks, with good results. Earlier bedtimes, driving practice and international comparisons are not discussed.",
    "id": 512
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the paragraph and choose the heading that best summarises its main idea.\n\nParagraph: Glass can be recycled repeatedly without losing quality, yet in many regions fewer than half of bottles are returned. Collection systems that charge a small refundable deposit achieve return rates above ninety percent, which suggests that financial incentives work better than public campaigns.",
    "options": {
      "A": "Deposits as a way to raise return rates",
      "B": "The history of the glass bottle industry",
      "C": "Public campaigns that persuaded households to recycle",
      "D": "The loss of quality in repeatedly recycled glass"
    },
    "answer": "A",
    "explanation": "The paragraph argues that deposits raise returns. The quality heading contradicts the first sentence, and the campaigns heading reverses the paragraph's conclusion.",
    "id": 513
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the paragraph and choose the heading that best summarises its main idea.\n\nParagraph: When sea temperatures rise by even one degree for several weeks, corals expel the algae that live in their tissue and give them colour and food. The coral turns white and, unless the water cools quickly, it starves. Recovery is possible, but it takes a decade or more.",
    "options": {
      "A": "The role of algae in cooling ocean water",
      "B": "A ten year plan to breed new heat tolerant coral species",
      "C": "How heat stress causes corals to lose their algae",
      "D": "Why white corals attract more tourists"
    },
    "answer": "C",
    "explanation": "The text explains a cause and its effect: warm water leads corals to expel algae. Tourism, breeding plans and cooling are inventions not found in the paragraph.",
    "id": 514
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the paragraph and choose the heading that best summarises its main idea.\n\nParagraph: In medieval towns, craftsmen formed guilds that set prices, trained apprentices and checked the quality of goods. Membership gave a worker status and protection, but the guilds also kept outsiders away and could slow the spread of new methods.",
    "options": {
      "A": "Protection and restriction under the guild system",
      "B": "Methods used to price goods in modern retail markets",
      "C": "The decline of towns after the plague",
      "D": "How apprentices became wealthy merchants"
    },
    "answer": "A",
    "explanation": "The paragraph weighs what guilds offered members against what they held back. The other headings name a plague, apprentice wealth and modern pricing, none of which is the focus.",
    "id": 515
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the paragraph and choose the heading that best summarises its main idea.\n\nParagraph: Companies that allowed staff to work from home two days a week found that resignations fell and office costs dropped. However, managers reported that new employees learned more slowly when they could not watch colleagues at work, so some firms now ask trainees to attend daily.",
    "options": {
      "A": "Why most city offices will disappear within ten years",
      "B": "A guide to managing employees who resign",
      "C": "The effect of commuting on air quality",
      "D": "Benefits of hybrid work and a problem for newcomers"
    },
    "answer": "D",
    "explanation": "Two sides are covered: gains for firms and a learning problem for trainees. No prediction about offices, advice on resignations or comment on air quality appears.",
    "id": 516
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the paragraph and choose the heading that best summarises its main idea.\n\nParagraph: Young children seem to absorb a second language effortlessly, yet researchers note that adults often progress faster in the first months because they understand grammar rules and study deliberately. Children's advantage appears later, particularly in pronunciation.",
    "options": {
      "A": "Different strengths of child and adult language learners",
      "B": "Why grammar rules should be dropped from early school lessons",
      "C": "A study of bilingual families in two countries",
      "D": "The best age to start learning pronunciation"
    },
    "answer": "A",
    "explanation": "Both groups and their respective strengths are described, so a heading about differing strengths fits. The other headings introduce advice or studies the paragraph does not contain.",
    "id": 517
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the paragraph and choose the heading that best summarises its main idea.\n\nParagraph: Beneath the Sahara lies a vast reservoir of water laid down thousands of years ago. Pumping it supports farms in otherwise dry areas, but the water is not replaced by rainfall, so some wells have already begun to fail.",
    "options": {
      "A": "How ancient peoples dug the first wells",
      "B": "Rainfall patterns that sustain farms across the Sahara",
      "C": "A valuable water source that cannot be renewed",
      "D": "The spread of desert into farmland"
    },
    "answer": "C",
    "explanation": "The key point is that the water is useful but not replaced. The rainfall heading states the opposite of the text, and the other two topics are never mentioned.",
    "id": 518
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the paragraph and choose the heading that best summarises its main idea.\n\nParagraph: Schools in several countries have reduced handwriting lessons in favour of keyboard skills. Yet experiments suggest that students who take notes by hand remember concepts better, probably because they must summarise rather than copy word for word.",
    "options": {
      "A": "A history of the invention of the pen",
      "B": "Evidence that handwriting may aid understanding",
      "C": "The speed advantage of typing over handwriting in class",
      "D": "Why schools have banned keyboards in lessons"
    },
    "answer": "B",
    "explanation": "The paragraph turns on experimental evidence favouring handwritten notes. Typing speed is not compared, keyboards are not banned, and pen history is absent.",
    "id": 519
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the paragraph and choose the heading that best summarises its main idea.\n\nParagraph: After an eruption closed airspace across Europe, tour operators in Iceland expected visitor numbers to fall. Instead, interest rose sharply, and within five years the country was receiving several times more tourists than before, creating pressure on roads, hotels and fragile landscapes.",
    "options": {
      "A": "Methods for predicting volcanic eruptions",
      "B": "How airlines recovered after the long flight ban",
      "C": "A fall in visitors after natural disasters",
      "D": "An unexpected tourism boom and its pressures"
    },
    "answer": "D",
    "explanation": "The surprise is a rise in tourism followed by strain on facilities. The text does not discuss airline recovery or forecasting, and visitor numbers rose rather than fell.",
    "id": 520
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the paragraph and choose the heading that best summarises its main idea.\n\nParagraph: Streets lined with mature trees can be up to five degrees cooler than bare streets in summer, since leaves shade surfaces and release moisture. Planners now count trees as infrastructure, although planting works only if the roots have enough soil to grow.",
    "options": {
      "A": "Trees as a practical tool for cooling cities",
      "B": "Why summers are becoming longer in Europe",
      "C": "The cost of replacing old street lighting in cities",
      "D": "Types of soil that damage tree roots"
    },
    "answer": "A",
    "explanation": "The paragraph presents trees as a cooling measure for towns. Lighting costs, longer summers and harmful soils are not part of its argument.",
    "id": 521
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the paragraph and choose the heading that best summarises its main idea.\n\nParagraph: Before the printing press, a book was copied by hand and might take months to produce. Printed books were cheaper and identical, so scholars in different towns could discuss the same text page by page, which helped ideas spread faster.",
    "options": {
      "A": "The scholars who invented new alphabets",
      "B": "How printing changed the sharing of knowledge",
      "C": "The cost of paper in medieval towns",
      "D": "Why hand copied books were more beautiful than printed ones"
    },
    "answer": "B",
    "explanation": "The central idea is the effect of printing on how ideas travelled. Beauty of manuscripts, alphabet invention and paper costs are not discussed.",
    "id": 522
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the paragraph and choose the heading that best summarises its main idea.\n\nParagraph: Tiny fragments of plastic have been found in rivers, soil and even drinking water. Scientists are still unsure how much harm they cause to humans, but studies in fish show damage to growth and behaviour, so several countries have banned microbeads in cosmetics.",
    "options": {
      "A": "A proven link between plastic and human illness",
      "B": "How fish farms are replacing river fishing",
      "C": "Uncertain health effects but early government action",
      "D": "The cheapest ways to filter drinking water"
    },
    "answer": "C",
    "explanation": "The text admits uncertainty about people while noting official bans. A proven link contradicts the text, and filtration and fish farming are never raised.",
    "id": 523
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the paragraph and choose the heading that best summarises its main idea.\n\nParagraph: Runners often assume that more mileage brings faster times, yet coaches observe that rest days allow muscles to rebuild. Athletes who add a single recovery day to each week tend to suffer fewer injuries and improve more steadily.",
    "options": {
      "A": "Why long runs cause most injuries",
      "B": "How to choose a suitable marathon route",
      "C": "The value of rest in athletic training",
      "D": "The history of competitive running"
    },
    "answer": "C",
    "explanation": "Rest and recovery are the subject throughout. Long runs are not blamed, and routes and history are not covered.",
    "id": 524
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the paragraph and choose the heading that best summarises its main idea.\n\nParagraph: Engineers have built apartment towers from cross laminated timber, a material made by gluing layers of wood at right angles. It is lighter than concrete and stores carbon, but builders must still address fire safety and moisture, and local regulations limit how tall wooden buildings may be.",
    "options": {
      "A": "The decline of concrete in road building",
      "B": "Why architects dislike glued materials",
      "C": "Possibilities and limits of tall wooden buildings",
      "D": "A forest planting programme in northern Europe and Asia"
    },
    "answer": "C",
    "explanation": "The paragraph lists strengths and constraints of timber towers. Roads, architects' dislike and forest planting are unrelated to what is said.",
    "id": 525
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the paragraph and choose the heading that best summarises its main idea.\n\nParagraph: Several museums now offer virtual tours that let people examine objects from home. Curators initially feared that online visits would reduce attendance, but surveys show that viewers who explore a collection online are more likely to buy a ticket later.",
    "options": {
      "A": "Why ticket prices have risen in recent years",
      "B": "Online access as a way to attract real visitors",
      "C": "Fears that museums will lose their most valuable objects",
      "D": "The training of museum curators"
    },
    "answer": "B",
    "explanation": "The finding is that online viewing leads to later visits. The curators' fear concerned attendance, not lost objects, and training and prices are absent.",
    "id": 526
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the paragraph and choose the heading that best summarises its main idea.\n\nParagraph: Emperor penguins breed on sea ice, which makes them sensitive to changes in the ice season. Satellite images of their droppings allow scientists to count colonies from space, a method that has revealed several previously unknown breeding sites.",
    "options": {
      "A": "Using satellite images to locate penguin colonies",
      "B": "The diet of penguins during the breeding season",
      "C": "How sea ice forms near the poles",
      "D": "A steady decline in penguin numbers at known sites"
    },
    "answer": "A",
    "explanation": "The paragraph's focus is a counting method based on satellite pictures. Diet, ice formation and a numerical decline are not described.",
    "id": 527
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the paragraph and choose the heading that best summarises its main idea.\n\nParagraph: Dyslexia affects the way people process written words, not their general intelligence. Early screening in the first years of school allows teachers to provide targeted reading support, and children who receive such help often catch up with classmates.",
    "options": {
      "A": "Computer programs that replace reading lessons in schools",
      "B": "A link between dyslexia and low intelligence",
      "C": "The benefit of identifying reading difficulties early",
      "D": "Why children should start school later"
    },
    "answer": "C",
    "explanation": "Early screening and support form the core idea. The intelligence link is explicitly denied, and school starting age and software are not mentioned.",
    "id": 528
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the paragraph and choose the heading that best summarises its main idea.\n\nParagraph: In some Scandinavian cities, shops no longer accept cash. Supporters point to faster queues and fewer robberies, but older residents and visitors without local bank accounts find it hard to pay, and campaigners argue that the system excludes vulnerable groups.",
    "options": {
      "A": "Bank charges for foreign visitors",
      "B": "How robberies have increased in shops across Scandinavian cities",
      "C": "Advantages of cashless shopping and who it leaves out",
      "D": "The introduction of new coins and notes"
    },
    "answer": "C",
    "explanation": "The paragraph balances faster payment against exclusion. Robberies fell rather than rose, and coins and bank charges are not discussed.",
    "id": 529
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the paragraph and choose the heading that best summarises its main idea.\n\nParagraph: Metal-rich nodules lie scattered on the ocean floor, and companies want to collect them for use in batteries. Biologists warn that the seabed communities, which grow very slowly, would take centuries to recover, and an international authority is still drafting rules.",
    "options": {
      "A": "Commercial interest in seabed minerals against ecological concerns",
      "B": "A treaty that already protects the deep ocean",
      "C": "How batteries are recycled after use",
      "D": "The shortage of metals used on land"
    },
    "answer": "A",
    "explanation": "Company plans and biologists' warnings are the two strands. Land shortages and recycling are not raised, and the rules are still being drafted, so no treaty protects the area yet.",
    "id": 530
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the paragraph and choose the heading that best summarises its main idea.\n\nParagraph: For centuries, pepper and cloves were worth more than their weight in silver in Europe, so merchants and governments competed to control the sea routes to Asia. The search for a direct passage led to voyages that reshaped the world map.",
    "options": {
      "A": "Methods for preserving food on long voyages",
      "B": "Why Asian merchants refused to sell spices",
      "C": "How the value of spices drove exploration",
      "D": "The growth of silver mining in Europe"
    },
    "answer": "C",
    "explanation": "The text links high spice prices to voyages of discovery. Food preservation, refusal to trade and silver mining do not appear.",
    "id": 531
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the paragraph and choose the heading that best summarises its main idea.\n\nParagraph: Many libraries now offer more than books: tool lending, language classes and quiet rooms for remote workers. Librarians say these services attract younger visitors, though funding cuts mean some branches have had to shorten their opening hours.",
    "options": {
      "A": "A plan to build libraries in every village",
      "B": "New roles for libraries under financial pressure",
      "C": "Why tool shops are closing in town centres",
      "D": "The decline in book borrowing among university students"
    },
    "answer": "B",
    "explanation": "The paragraph covers added services and a funding problem. No fall in borrowing, shop closures or building plan is mentioned.",
    "id": 532
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the paragraph and choose the heading that best summarises its main idea.\n\nParagraph: Pupils in classrooms next to railway lines scored lower on reading tests than pupils in quieter schools. When sound absorbing ceilings were installed, the gap narrowed, which indicates that noise itself, rather than family background, was responsible.",
    "options": {
      "A": "Why quiet classrooms reduce student attendance rates",
      "B": "The effect of family income on exam results",
      "C": "Plans to relocate schools away from stations",
      "D": "Evidence that noise reduces reading performance"
    },
    "answer": "D",
    "explanation": "The ceiling experiment points to noise as the cause. Family income is set aside as an explanation, and relocation and attendance are not discussed.",
    "id": 533
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the paragraph and choose the heading that best summarises its main idea.\n\nParagraph: Early wind farms were placed on migration routes and killed many birds. Newer projects use radar to detect flocks and stop the blades temporarily, which has cut collisions considerably, although developers admit that the technology adds to installation costs.",
    "options": {
      "A": "Technology that reduces harm to birds at a price",
      "B": "Why migrating birds prefer to cross open farmland areas",
      "C": "A ban on all new wind farms",
      "D": "The first wind turbines built in Europe"
    },
    "answer": "A",
    "explanation": "Radar-based shutdowns lower collisions but raise costs. Bird preferences, the first turbines and a ban are not part of the text.",
    "id": 534
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the paragraph and choose the heading that best summarises its main idea.\n\nParagraph: Most cocoa is grown by small farmers in West Africa, who earn only a small share of the price of a chocolate bar. Certification schemes promise higher payments, but critics say the extra income rarely reaches families because it is absorbed by the costs of meeting the standards.",
    "options": {
      "A": "A new cocoa variety that grows faster",
      "B": "Doubts about whether certification helps cocoa farmers",
      "C": "How chocolate is made in large factories",
      "D": "Why cocoa prices have fallen for shoppers"
    },
    "answer": "B",
    "explanation": "Critics question whether higher payments actually reach families. Factory production, shoppers' prices and new varieties are absent.",
    "id": 535
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the paragraph and choose the heading that best summarises its main idea.\n\nParagraph: Memory champions often rely on an ancient technique in which they imagine placing items along a familiar route. Brain scans show that the method uses regions linked to spatial navigation, which may explain why ordinary students can learn it within weeks.",
    "options": {
      "A": "The decline of memory with age",
      "B": "A memory method based on spatial thinking",
      "C": "A route planning app for city drivers",
      "D": "Why champions have naturally larger brains"
    },
    "answer": "B",
    "explanation": "The technique and its link to navigation areas are the main points. Brain size, ageing and apps are not discussed.",
    "id": 536
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the paragraph and choose the heading that best summarises its main idea.\n\nParagraph: Thousands of fragments of old satellites circle the Earth at high speed, and even a fleck of paint can damage a spacecraft. Agencies track the largest pieces and move working satellites out of the way, but there is as yet no practical method of removing the debris.",
    "options": {
      "A": "How satellites are launched into orbit from space centres",
      "B": "The growing hazard of objects left in orbit",
      "C": "A successful programme to clean up space",
      "D": "The special paint used on spacecraft"
    },
    "answer": "B",
    "explanation": "The paragraph is about the danger and the lack of a removal method. Launch methods and a working clean up do not feature, and paint is only a small example.",
    "id": 537
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the paragraph and choose the heading that best summarises its main idea.\n\nParagraph: A barrage across an estuary can generate power predictably, because tides follow a known timetable. However, the structure alters sediment flows and can harm wading birds, which is why a number of proposed schemes have stalled in the planning stage.",
    "options": {
      "A": "Reliable energy from tides against environmental objections",
      "B": "A scheme that has doubled local bird numbers",
      "C": "The shortage of estuaries suitable for shipping",
      "D": "Why wind is more predictable than water"
    },
    "answer": "A",
    "explanation": "Predictable power and ecological harm are the two sides of the discussion. Shipping, a wind comparison and rising bird numbers are not in the text.",
    "id": 538
  },
  {
    "domain": "reading_headings_matching",
    "question": "In an IELTS matching headings task there are more headings than paragraphs. What does this mean for the candidate?",
    "options": {
      "A": "Two headings can be joined to describe a longer paragraph",
      "B": "Some headings will stay unused, so spare ones can be ignored",
      "C": "Each heading is used once, so a leftover heading shows an error",
      "D": "The extra headings belong to the example paragraph"
    },
    "answer": "B",
    "explanation": "A list of headings normally includes extra choices that fit no paragraph. A spare heading is therefore expected and is not a sign of error, and a heading is not split or merged.",
    "id": 539
  },
  {
    "domain": "reading_headings_matching",
    "question": "A matching headings task shows one paragraph already completed as an example, with its heading given. How should you treat that heading?",
    "options": {
      "A": "As a wrong choice that was left in by mistake",
      "B": "As already used, so it is not chosen again for another paragraph",
      "C": "As a clue that the next paragraph has the same topic",
      "D": "As a model answer that can be reused for a later paragraph with a similar topic"
    },
    "answer": "B",
    "explanation": "The example shows a finished match, and its heading is removed from the available choices. It does not signal the topic of later paragraphs.",
    "id": 540
  },
  {
    "domain": "reading_headings_matching",
    "question": "Which approach usually works best when matching headings to paragraphs?",
    "options": {
      "A": "Read the full text twice before looking at any of the headings",
      "B": "Choose the longest heading first, since it carries the most detail",
      "C": "Underline words that appear in both a heading and a paragraph, then choose the heading with the most matches",
      "D": "Find the main idea of each paragraph, then test each heading against the whole paragraph"
    },
    "answer": "D",
    "explanation": "Headings summarise the whole paragraph, so the main idea is what must fit. Shared words are often traps, and length says nothing about correctness.",
    "id": 541
  },
  {
    "domain": "reading_headings_matching",
    "question": "The headings in a task are labelled i to viii. How should you write an answer on a paper answer sheet?",
    "options": {
      "A": "Copy the complete wording of the heading you choose onto the answer sheet",
      "B": "Write the paragraph letter beside the heading number",
      "C": "Write the first word of the chosen heading",
      "D": "Write the roman numeral of the chosen heading, for example iv"
    },
    "answer": "D",
    "explanation": "The instructions ask for the numeral that labels the heading, not its text. Writing words or letters in its place usually gives no mark.",
    "id": 542
  },
  {
    "domain": "reading_headings_matching",
    "question": "A heading uses several exact words found in a paragraph, but the paragraph argues the opposite point. What is the best conclusion?",
    "options": {
      "A": "The heading is correct because its wording closely matches the paragraph text and key terms",
      "B": "The heading is probably a distractor that copies wording but changes the meaning",
      "C": "The heading belongs to the next paragraph in the text",
      "D": "The heading is correct if the paragraph is long enough"
    },
    "answer": "B",
    "explanation": "Examiners build distractors from the same words used in a different sense. Meaning, not wording, decides the match.",
    "id": 543
  },
  {
    "domain": "reading_headings_matching",
    "question": "A heading's key word appears in a paragraph only inside a minor example. Is the heading likely to be right?",
    "options": {
      "A": "Probably not, since a heading should cover the main idea of the full paragraph",
      "B": "Yes, because a mention of the key word is enough",
      "C": "Yes, if the example is in the first sentence",
      "D": "Probably, since examiners often rely on minor details when they write the headings"
    },
    "answer": "A",
    "explanation": "A heading summarises the paragraph as a whole. A detail in one example is more typical of a distractor.",
    "id": 544
  },
  {
    "domain": "reading_headings_matching",
    "question": "In a matching information task you must find which extract contains the statement below. Choose the extract that matches.\n\nStatement: a reason why an earlier approach failed",
    "options": {
      "A": "A canal is defined as a man made channel used for transport or irrigation.",
      "B": "Over three hundred kilometres of canals were dug during the following decade.",
      "C": "Researchers now predict that a second scheme will cost twice as much as originally planned by the ministry.",
      "D": "The first scheme collapsed because farmers were not consulted about where the canals should run."
    },
    "answer": "D",
    "explanation": "Only the correct extract gives a cause of failure for an earlier scheme. The others make a prediction, give a definition and report a figure.",
    "id": 545
  },
  {
    "domain": "reading_headings_matching",
    "question": "In a matching information task you must find which extract contains the statement below. Choose the extract that matches.\n\nStatement: a prediction about future demand",
    "options": {
      "A": "Operators complain that charging stations are often poorly placed.",
      "B": "The first electric bus entered service in the city in 2012 after a short trial period.",
      "C": "Analysts expect the number of electric buses to double within the next eight years.",
      "D": "Diesel engines were once the standard choice for city transport."
    },
    "answer": "C",
    "explanation": "Looking ahead with the word expect marks a prediction. The remaining extracts record a past event, a complaint and a historical fact.",
    "id": 546
  },
  {
    "domain": "reading_headings_matching",
    "question": "In a matching information task you must find which extract contains the statement below. Choose the extract that matches.\n\nStatement: a definition of a technical term",
    "options": {
      "A": "Habitats with high biodiversity attract thousands of paying visitors from abroad each year.",
      "B": "Biodiversity refers to the variety of living species found within a particular habitat.",
      "C": "The survey recorded forty species of beetle in a single field.",
      "D": "Scientists disagree about how quickly biodiversity is declining."
    },
    "answer": "B",
    "explanation": "Only the first extract explains what the term means. The others mention it in a claim about tourism, a disagreement and a count.",
    "id": 547
  },
  {
    "domain": "reading_headings_matching",
    "question": "In a matching information task you must find which extract contains the statement below. Choose the extract that matches.\n\nStatement: a comparison between two groups of people",
    "options": {
      "A": "Teachers described the new timetable as tiring but rewarding.",
      "B": "Pupils taught in small groups gained more than those in large classes over the same year.",
      "C": "The programme was designed by a team of educational psychologists.",
      "D": "Pupils in the study came from twelve primary and secondary schools across the northern region."
    },
    "answer": "B",
    "explanation": "The correct extract sets two groups side by side on one measure. The others describe the sample, give an opinion and name the designers.",
    "id": 548
  },
  {
    "domain": "reading_headings_matching",
    "question": "In a matching information task you must find which extract contains the statement below. Choose the extract that matches.\n\nStatement: a statistic showing the size of a problem",
    "options": {
      "A": "Almost thirty percent of food bought by households is thrown away uneaten.",
      "B": "Several charities collect surplus food from shops each evening.",
      "C": "Supermarkets have begun selling misshaped vegetables and fruit at lower prices to shoppers.",
      "D": "Throwing away food was once considered wasteful by most families."
    },
    "answer": "A",
    "explanation": "A percentage is the numerical evidence of the problem's size. The other extracts describe responses or an attitude without a figure.",
    "id": 549
  },
  {
    "domain": "reading_headings_matching",
    "question": "In a matching information task you must find which extract contains the statement below. Choose the extract that matches.\n\nStatement: a criticism of a research method",
    "options": {
      "A": "The survey asked people to recall their habits, which makes the results unreliable.",
      "B": "The survey was repeated every two years between 1990 and 2010 in several large cities.",
      "C": "The results were published in a journal for public health.",
      "D": "Participants were invited by letter and given a small payment."
    },
    "answer": "A",
    "explanation": "Only the first extract judges the method negatively. The rest simply describe the timing, the publication and the recruitment.",
    "id": 550
  },
  {
    "domain": "reading_headings_matching",
    "question": "In a matching information task you must find which extract contains the statement below. Choose the extract that matches.\n\nStatement: a recommendation addressed to city planners",
    "options": {
      "A": "Riders say that heavy rain is the main reason they stop cycling.",
      "B": "Parked cars occupy more than a third of the street area.",
      "C": "Cycle lanes in the old town were first painted in the 1990s.",
      "D": "Planners should place cycle lanes away from parking spaces to protect riders from car doors."
    },
    "answer": "D",
    "explanation": "The word should signals advice directed at planners. The others give history, riders' reports and a measurement.",
    "id": 551
  },
  {
    "domain": "reading_headings_matching",
    "question": "In a matching information task you must find which extract contains the statement below. Choose the extract that matches.\n\nStatement: an example of a plant adapted to dry conditions",
    "options": {
      "A": "The cactus stores water in its thick stem and loses very little through its spines.",
      "B": "Rainforest plants often grow large leaves to catch scarce sunlight under the dense forest canopy.",
      "C": "Water shortages affect farmers in about half of the world's countries.",
      "D": "Seeds of many desert plants stay inactive for several years."
    },
    "answer": "A",
    "explanation": "The cactus is a specific plant with a feature suited to dryness. A rainforest trait, a general seed habit and a global statement do not fit as a single example.",
    "id": 552
  },
  {
    "domain": "reading_headings_matching",
    "question": "In a matching information task you must find which extract contains the statement below. Choose the extract that matches.\n\nStatement: a warning about a possible side effect",
    "options": {
      "A": "Patients taking the drug may feel drowsy and should avoid driving for the first week.",
      "B": "It is taken twice daily with water and a small amount of food.",
      "C": "Its inventor first noticed the effect while studying a rare fungus.",
      "D": "The drug was approved after a long clinical trial involving two thousand volunteers in several countries."
    },
    "answer": "A",
    "explanation": "A risk with advice to take care is a warning. Approval, dosage and discovery are factual details of other kinds.",
    "id": 553
  },
  {
    "domain": "reading_headings_matching",
    "question": "In a matching information task you must find which extract contains the statement below. Choose the extract that matches.\n\nStatement: an explanation of how a process works",
    "options": {
      "A": "Clouds are classified by height into low, middle and high groups.",
      "B": "Warm air rises from the ground and cools, causing the water vapour in it to form clouds.",
      "C": "Early weather observers kept daily records of cloud shapes.",
      "D": "Some countries try to produce rain by adding chemicals to clouds."
    },
    "answer": "B",
    "explanation": "The correct extract describes steps in a process and why clouds form. The others give a classification, a technique and a historical habit.",
    "id": 554
  },
  {
    "domain": "reading_headings_matching",
    "question": "In a matching information task you must find which extract contains the statement below. Choose the extract that matches.\n\nStatement: a contrast between past and present practice",
    "options": {
      "A": "Many people still enjoy receiving handwritten birthday cards.",
      "B": "Companies now spend large sums on secure data storage.",
      "C": "Letters once took weeks to cross the ocean, whereas messages now arrive in seconds.",
      "D": "Postal workers in the nineteenth century often walked long distances to deliver letters to villages."
    },
    "answer": "C",
    "explanation": "Whereas links two periods with a clear difference. The other extracts concern only one period or a personal preference.",
    "id": 555
  },
  {
    "domain": "reading_headings_matching",
    "question": "In a matching information task you must find which extract contains the statement below. Choose the extract that matches.\n\nStatement: the name of a person responsible for a discovery",
    "options": {
      "A": "Symptoms include a persistent cough and loss of weight.",
      "B": "Tuberculosis remains one of the most common infectious diseases worldwide, despite effective treatments.",
      "C": "Treatment normally lasts at least six months.",
      "D": "The bacterium was first identified in 1882 by the German physician Robert Koch."
    },
    "answer": "D",
    "explanation": "Only the first extract credits a named individual with finding something. The rest describe the disease's prevalence, symptoms and treatment.",
    "id": 556
  },
  {
    "domain": "reading_headings_matching",
    "question": "In a matching information task you must find which extract contains the statement below. Choose the extract that matches.\n\nStatement: an opinion held by a single expert",
    "options": {
      "A": "Automatic translation tools have improved rapidly since 2016.",
      "B": "Professor Lund believes that automatic translation will never replace skilled interpreters.",
      "C": "Interpreters usually train for several years before qualifying.",
      "D": "Conferences often provide translation through headsets."
    },
    "answer": "B",
    "explanation": "A view attributed to a named person is an opinion. The others state general facts about progress, training and conferences.",
    "id": 557
  },
  {
    "domain": "reading_headings_matching",
    "question": "In a matching information task you must find which extract contains the statement below. Choose the extract that matches.\n\nStatement: a consequence of a change in government policy",
    "options": {
      "A": "Sugary drinks are often sold in plastic bottles and cans of several different sizes.",
      "B": "The government hoped to improve public health through the tax.",
      "C": "After the tax was introduced, sales of sugary drinks fell by around a fifth.",
      "D": "Health groups have long urged people to drink more water."
    },
    "answer": "C",
    "explanation": "Only the first extract reports a result that followed the policy. The others give a fact about packaging, a campaign and the aim of the tax.",
    "id": 558
  },
  {
    "domain": "reading_headings_matching",
    "question": "Match the statement with the researcher who holds that view. Each researcher is used once.\n\nDr Alvarez thinks that early screening is the most valuable step. Dr Bergstrom argues that treatment costs matter more than screening. Dr Chung believes that public education should come before either. Dr Dumont suggests that new technology will change both.\n\nStatement: Teaching the public must be the first priority.",
    "options": {
      "A": "Dr Alvarez",
      "B": "Dr Chung",
      "C": "Dr Dumont",
      "D": "Dr Bergstrom"
    },
    "answer": "B",
    "explanation": "Dr Chung places public education before screening and treatment. The others favour screening, cost or technology.",
    "id": 559
  },
  {
    "domain": "reading_headings_matching",
    "question": "Match the statement with the researcher who holds that view. Each researcher is used once.\n\nDr Evans claims that the rise in sea level will be slow. Dr Fischer thinks it will accelerate after 2050. Dr Gomez doubts that current models are accurate enough to say. Dr Hale argues that coastal cities should start building defences now.\n\nStatement: The data available do not allow a confident forecast.",
    "options": {
      "A": "Dr Evans",
      "B": "Dr Hale",
      "C": "Dr Gomez",
      "D": "Dr Fischer"
    },
    "answer": "C",
    "explanation": "Dr Gomez questions the accuracy of the models. Dr Evans and Dr Fischer make forecasts, and Dr Hale recommends action.",
    "id": 560
  },
  {
    "domain": "reading_headings_matching",
    "question": "Match the statement with the researcher who holds that view. Each researcher is used once.\n\nMs Ibrahim says that remote learning suits independent students. Mr Jensen says it works well only when teachers give personal feedback. Ms Kowalski argues that it widens the gap between rich and poor pupils. Mr Lindqvist says it saves money for universities.\n\nStatement: Differences in income can make online study less fair.",
    "options": {
      "A": "Ms Kowalski",
      "B": "Mr Lindqvist",
      "C": "Ms Ibrahim",
      "D": "Mr Jensen"
    },
    "answer": "A",
    "explanation": "Ms Kowalski connects remote study to inequality between pupils. The others discuss student type, feedback and savings.",
    "id": 561
  },
  {
    "domain": "reading_headings_matching",
    "question": "Match the statement with the researcher who holds that view. Each researcher is used once.\n\nDr Moreau believes the ancient settlement was abandoned because of drought. Dr Nakamura says that war was the main cause. Dr Okafor suggests that trade routes shifted and left the town isolated. Dr Petrov thinks that disease spread quickly through the population.\n\nStatement: A change in commercial links may have led to the town's decline.",
    "options": {
      "A": "Dr Okafor",
      "B": "Dr Petrov",
      "C": "Dr Nakamura",
      "D": "Dr Moreau"
    },
    "answer": "A",
    "explanation": "Dr Okafor points to moved trade routes. The others name drought, war and disease as causes.",
    "id": 562
  },
  {
    "domain": "reading_headings_matching",
    "question": "Match the statement with the researcher who holds that view. Each researcher is used once.\n\nProfessor Quinn supports a four day working week because it raises productivity. Professor Rossi warns that it may increase stress by squeezing the same work into fewer days. Professor Sato says the result depends on the industry. Professor Tanaka argues that workers prefer higher pay to free time.\n\nStatement: The outcome of a shorter week varies between sectors.",
    "options": {
      "A": "Professor Sato",
      "B": "Professor Rossi",
      "C": "Professor Quinn",
      "D": "Professor Tanaka"
    },
    "answer": "A",
    "explanation": "Professor Sato says the effect depends on the industry, which is the idea of variation between sectors. The others state a benefit, a risk and a preference.",
    "id": 563
  },
  {
    "domain": "reading_headings_matching",
    "question": "Match the statement with the researcher who holds that view. Each researcher is used once.\n\nDr Underwood claims that children learn fastest through play. Dr Vasquez says that structured lessons give better results in reading. Dr Whitfield believes the two should be combined. Dr Xu suggests that results depend mostly on the teacher's skill.\n\nStatement: A blend of two teaching styles gives the best outcome.",
    "options": {
      "A": "Dr Underwood",
      "B": "Dr Vasquez",
      "C": "Dr Xu",
      "D": "Dr Whitfield"
    },
    "answer": "D",
    "explanation": "Dr Whitfield favours combining play and lessons. Dr Underwood and Dr Vasquez each back one style, and Dr Xu stresses teacher skill.",
    "id": 564
  },
  {
    "domain": "reading_headings_matching",
    "question": "Match the statement with the researcher who holds that view. Each researcher is used once.\n\nMs Yilmaz argues that nuclear power is essential to cut emissions. Mr Zander says renewable sources will be sufficient by 2040. Ms Abbott warns that storage of waste has not been solved. Mr Brandt claims that nuclear plants cost too much to build.\n\nStatement: Dealing with waste remains an unresolved difficulty.",
    "options": {
      "A": "Mr Brandt",
      "B": "Ms Yilmaz",
      "C": "Ms Abbott",
      "D": "Mr Zander"
    },
    "answer": "C",
    "explanation": "Ms Abbott raises the unsolved problem of waste storage. Mr Brandt objects to cost, and the other two speak about emissions and renewables.",
    "id": 565
  },
  {
    "domain": "reading_headings_matching",
    "question": "Match the statement with the researcher who holds that view. Each researcher is used once.\n\nDr Carter believes the new vaccine should be given to older adults first. Dr Delgado argues that children should be vaccinated first to reduce spread. Dr Eriksen suggests that healthcare workers have the strongest claim. Dr Fonseca says the decision should rest on local infection rates.\n\nStatement: Priority should depend on conditions in each area.",
    "options": {
      "A": "Dr Fonseca",
      "B": "Dr Eriksen",
      "C": "Dr Delgado",
      "D": "Dr Carter"
    },
    "answer": "A",
    "explanation": "Dr Fonseca links the decision to local rates. The other three each name a particular group to vaccinate first.",
    "id": 566
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the passage, then choose the ending that completes the sentence according to the passage.\n\nPassage: Tea plants grow best at high altitude, where cool nights slow their growth and concentrate flavour. Plantations at lower levels yield more leaf but of less value.\n\nSentence: Tea grown at high altitude is valued because",
    "options": {
      "A": "it produces a larger harvest of leaf.",
      "B": "slow growth lowers the amount of water needed.",
      "C": "plantations are cheaper to run there.",
      "D": "cool nights concentrate its flavour."
    },
    "answer": "D",
    "explanation": "The passage says cool nights slow growth and concentrate flavour. A bigger harvest belongs to the lower plantations.",
    "id": 567
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the passage, then choose the ending that completes the sentence according to the passage.\n\nPassage: The festival began as a small market in 1920. It expanded after the railway arrived, and by 1950 it attracted visitors from neighbouring countries.\n\nSentence: The festival grew considerably after",
    "options": {
      "A": "a campaign in several countries.",
      "B": "the market closed in 1950.",
      "C": "its move to a neighbouring country.",
      "D": "the arrival of the railway."
    },
    "answer": "D",
    "explanation": "The railway is named as the point of expansion. The other endings alter the facts or invent events.",
    "id": 568
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the passage, then choose the ending that completes the sentence according to the passage.\n\nPassage: Engineers tested two bridge designs. The arched design carried heavier loads but cost twice as much, while the flat design was cheaper but bent under strain.\n\nSentence: Compared with the flat design, the arched design",
    "options": {
      "A": "carried less weight but lasted longer.",
      "B": "was cheaper and more flexible under heavy strain.",
      "C": "supported more weight at a higher cost.",
      "D": "cost the same but bent more easily."
    },
    "answer": "C",
    "explanation": "The arched design carried heavier loads and cost twice as much. Each other ending reverses or invents a comparison.",
    "id": 569
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the passage, then choose the ending that completes the sentence according to the passage.\n\nPassage: Tigers once lived across most of Asia, but hunting and loss of forest have confined them to a small fraction of their former range. Conservation programmes have recently stabilised numbers in a few countries.\n\nSentence: The tiger's current range is small mainly because of",
    "options": {
      "A": "conservation programmes in several countries.",
      "B": "a change in the climate of Asia.",
      "C": "competition with other large cats.",
      "D": "hunting and the loss of forest."
    },
    "answer": "D",
    "explanation": "The two causes given are hunting and forest loss. Conservation programmes are credited with a recent recovery, not the shrinking range.",
    "id": 570
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the passage, then choose the ending that completes the sentence according to the passage.\n\nPassage: When the library introduced self service machines, queues at the desk shortened. Staff were then free to run reading groups, although some older users missed talking to them at the counter.\n\nSentence: One result of the self service machines was that staff",
    "options": {
      "A": "spent more hours helping older users at the desk.",
      "B": "lost their jobs after the queues shortened.",
      "C": "were asked to design the new machines.",
      "D": "had time to organise reading groups."
    },
    "answer": "D",
    "explanation": "Shorter queues freed staff for reading groups. Older users missing the counter is a side effect, not an increase in desk help.",
    "id": 571
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the passage, then choose the ending that completes the sentence according to the passage.\n\nPassage: Researchers fitted collars to wolves to follow their movements. The data showed that packs travelled up to fifty kilometres in a night, far more than had been assumed.\n\nSentence: The collar data revealed that wolf packs",
    "options": {
      "A": "stayed within a small area during the night.",
      "B": "moved less often than earlier studies suggested.",
      "C": "travelled much greater distances than expected.",
      "D": "avoided areas with human settlement."
    },
    "answer": "C",
    "explanation": "The passage states that distances were far more than assumed. Staying close contradicts this.",
    "id": 572
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the passage, then choose the ending that completes the sentence according to the passage.\n\nPassage: Before the vaccine, the disease killed thousands of children every year. After a national programme began, deaths fell sharply, though occasional outbreaks still occur in communities with low uptake.\n\nSentence: Outbreaks of the disease today are linked to",
    "options": {
      "A": "a rise in deaths among young children each year.",
      "B": "areas where few people take the vaccine.",
      "C": "the end of the national programme.",
      "D": "the discovery of a new vaccine."
    },
    "answer": "B",
    "explanation": "The passage ties outbreaks to communities with low uptake. The programme has not ended and deaths have fallen.",
    "id": 573
  },
  {
    "domain": "reading_headings_matching",
    "question": "Read the passage, then choose the ending that completes the sentence according to the passage.\n\nPassage: Solar panels become less efficient as they heat up. Some manufacturers now add cooling layers beneath the cells, which raises output on hot days by a few percent.\n\nSentence: Adding a cooling layer helps because",
    "options": {
      "A": "panels last longer when they are kept dry.",
      "B": "the cells produce more heat on cloudy days in winter.",
      "C": "panels lose efficiency when they become hot.",
      "D": "hot days reduce the amount of sunlight."
    },
    "answer": "C",
    "explanation": "Heat reduces efficiency, so cooling restores some output. Sunlight levels and moisture are not discussed.",
    "id": 574
  },
  {
    "domain": "reading_headings_matching",
    "question": "In an IELTS matching information task, the answers appear in the order of the text. Is this correct?",
    "options": {
      "A": "Yes, but in the Academic module",
      "B": "Yes, each answer follows the previous one in the passage",
      "C": "No, the answers are placed in order of difficulty",
      "D": "No, the statements can refer to paragraphs in any order"
    },
    "answer": "D",
    "explanation": "In matching information, statements are not arranged in text order, so the whole passage must be scanned. Most other question types do follow text order.",
    "id": 575
  },
  {
    "domain": "reading_headings_matching",
    "question": "A matching information task says that a paragraph letter may be used more than once. What follows from this?",
    "options": {
      "A": "Each paragraph contains one of the statements in the list",
      "B": "Some paragraphs contain no information at all",
      "C": "Paragraph letters should be written twice",
      "D": "Two statements can both refer to the same paragraph"
    },
    "answer": "D",
    "explanation": "The note means a paragraph can supply more than one answer. It does not mean any paragraph is empty or that letters are doubled.",
    "id": 576
  },
  {
    "domain": "reading_headings_matching",
    "question": "In a matching features task, the options are researchers labelled A to D. The instructions say you may use any letter more than once. How many statements could one researcher match?",
    "options": {
      "A": "One, since each option has a single statement",
      "B": "None, because options are for headings",
      "C": "Two, since pairs are the most allowed",
      "D": "Several, because letters can be repeated"
    },
    "answer": "D",
    "explanation": "The instruction explicitly allows repetition, so one researcher may match several statements.",
    "id": 577
  },
  {
    "domain": "reading_headings_matching",
    "question": "Which skill is tested most directly by a matching information task?",
    "options": {
      "A": "Understanding the writer's attitude to a controversial subject",
      "B": "Summarising the passage in one sentence",
      "C": "Choosing a title for the whole passage",
      "D": "Locating specific details in a long text by scanning for meaning"
    },
    "answer": "D",
    "explanation": "The task asks you to find where a particular detail appears, which relies on scanning and paraphrase recognition. Attitude and summary are tested in other tasks.",
    "id": 578
  },
  {
    "domain": "reading_headings_matching",
    "question": "You cannot find the paragraph for one matching information statement after a minute of searching. What is the most sensible next step?",
    "options": {
      "A": "Stay on it until you find the answer, however long it takes",
      "B": "Mark it, move on to the other statements and return later",
      "C": "Guess a paragraph and stop checking the others",
      "D": "Skip all remaining questions in the section"
    },
    "answer": "B",
    "explanation": "Time per section is about twenty minutes, so staying stuck costs marks elsewhere. Other answers can narrow the choices later.",
    "id": 579
  },
  {
    "domain": "reading_headings_matching",
    "question": "Is there a penalty for a wrong answer in a matching task in IELTS Reading?",
    "options": {
      "A": "No, marks are given for correct answers and there is no deduction for errors",
      "B": "Yes, a wrong answer removes one mark from the section",
      "C": "No, but a blank answer loses half a mark",
      "D": "Yes, but in matching and True/False questions"
    },
    "answer": "A",
    "explanation": "IELTS Reading awards one mark per correct answer with no negative marking, so an attempt is always better than a blank.",
    "id": 580
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract and the summary sentence.\n\nExtract: Honeybees tell nestmates where food lies through a movement called the waggle dance. The angle of the dance against vertical shows the direction of the food in relation to the sun.\n\nSummary: Bees show food direction by performing a ______.\n\nWhich answer correctly fills the gap using NO MORE THAN TWO WORDS from the extract?",
    "options": {
      "A": "nestmates dance",
      "B": "movement called",
      "C": "waggle dance",
      "D": "vertical angle"
    },
    "answer": "C",
    "explanation": "The extract names the movement as the waggle dance, two words copied exactly. Movement called is only the lead-in to the name, and the other two join words that the extract never uses as a label.",
    "id": 581
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract and the summary sentence.\n\nExtract: Coastal wetlands absorb storm surge before it reaches inland towns. A three-kilometre belt of marsh cut wave height by more than half in one study.\n\nSummary: Marshland acts against ______ before it reaches inland towns.\n\nWhich answer correctly fills the gap using NO MORE THAN TWO WORDS from the extract?",
    "options": {
      "A": "wave height",
      "B": "marsh belt",
      "C": "storm surge",
      "D": "inland towns"
    },
    "answer": "C",
    "explanation": "The wetlands absorb storm surge, so that is what the marsh acts against. Wave height is what the study measured, and inland towns are what is being protected.",
    "id": 582
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract and the summary sentence.\n\nExtract: Sleep researchers recorded 40 volunteers over fourteen nights. Volunteers who slept fewer than six hours scored lower on memory tasks than those who slept eight hours.\n\nSummary: Short sleepers scored lower on ______ tasks.\n\nWhich answer correctly fills the gap using ONE WORD ONLY from the extract?",
    "options": {
      "A": "recorded",
      "B": "volunteer",
      "C": "sleep",
      "D": "memory"
    },
    "answer": "D",
    "explanation": "Only memory tasks are linked to the lower scores. The other words appear in the extract but do not fit the gap in meaning.",
    "id": 583
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract and the summary sentence.\n\nExtract: Glaciers form where snow builds up faster than it melts. Over decades, the weight of new snow squeezes older layers into dense ice.\n\nSummary: Glaciers appear where snow ______ faster than it melts.\n\nWhich answer correctly fills the gap using NO MORE THAN TWO WORDS from the extract?",
    "options": {
      "A": "dense ice",
      "B": "new snow",
      "C": "squeezes older",
      "D": "builds up"
    },
    "answer": "D",
    "explanation": "The extract says snow builds up faster than it melts, and builds up is two words that fit the grammar. New snow and dense ice are noun phrases and squeezes older is a fragment from the next sentence.",
    "id": 584
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract and the summary sentence.\n\nExtract: The old harbour crane, built in 1912, lifted cargo until 1978. It now stands as a museum piece and draws about 90,000 visitors a year.\n\nSummary: The crane was used for cargo until ______.\n\nWhich answer correctly fills the gap using NO MORE THAN TWO WORDS AND/OR A NUMBER from the extract?",
    "options": {
      "A": "90,000",
      "B": "1912",
      "C": "1978",
      "D": "a museum"
    },
    "answer": "C",
    "explanation": "Cargo work ended in 1978. The year 1912 is the construction date and 90,000 is the visitor figure, so both are real numbers from the extract that answer other questions.",
    "id": 585
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract and the summary sentence.\n\nExtract: Researchers tracked migrating storks with lightweight satellite tags. The tags revealed that some birds fly over the Sahara in a single stretch, without stopping to rest.\n\nSummary: Some storks fly across the Sahara ______.\n\nWhich answer correctly fills the gap using NO MORE THAN TWO WORDS from the extract?",
    "options": {
      "A": "to rest",
      "B": "without stopping",
      "C": "with satellite tags",
      "D": "in a single stretch"
    },
    "answer": "B",
    "explanation": "Without stopping is two words and fits the sentence. In a single stretch carries a similar meaning but has four words, so it breaks the limit, and the other two do not complete the sentence correctly.",
    "id": 586
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract and the summary sentence.\n\nExtract: Most volcanic eruptions are preceded by small earthquakes. Monitoring stations record these tremors and compare them with earlier eruptions to estimate when a larger event may follow.\n\nSummary: Scientists watch ______ at monitoring stations to anticipate eruptions.\n\nWhich answer correctly fills the gap using NO MORE THAN TWO WORDS from the extract?",
    "options": {
      "A": "monitoring stations",
      "B": "earlier eruptions",
      "C": "small earthquakes",
      "D": "larger event"
    },
    "answer": "C",
    "explanation": "The extract says small earthquakes are the warning signal that stations record. Earlier eruptions are the comparison data, and the larger event is what is being predicted.",
    "id": 587
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract and the summary sentence.\n\nExtract: In the first trial, 120 patients took the new drug for twelve weeks. Their blood pressure fell by an average of nine points, while the comparison group showed no change.\n\nSummary: The comparison group experienced ______ in blood pressure.\n\nWhich answer correctly fills the gap using NO MORE THAN TWO WORDS from the extract?",
    "options": {
      "A": "no change",
      "B": "average drop",
      "C": "nine points",
      "D": "twelve weeks"
    },
    "answer": "A",
    "explanation": "No change is the exact description of the comparison group. Nine points is the fall in the drug group and the other two are details about the treatment group.",
    "id": 588
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract and the summary sentence.\n\nExtract: Many libraries now offer digital lending. Readers borrow e-books through an app, and titles return automatically on the due date, so no late fees are charged.\n\nSummary: With digital lending, titles return ______ on the due date.\n\nWhich answer correctly fills the gap using ONE WORD ONLY from the extract?",
    "options": {
      "A": "digitally",
      "B": "borrowed",
      "C": "late",
      "D": "automatically"
    },
    "answer": "D",
    "explanation": "Automatically is the single word the extract uses for how titles return. Digitally appears nowhere in that form, and late and borrowed do not fit the meaning.",
    "id": 589
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract and the summary sentence.\n\nExtract: The city introduced a congestion charge in 2003. Within a year, traffic in the central zone fell by about fifteen per cent, and bus passenger numbers rose.\n\nSummary: Traffic in the central zone dropped by about ______ after the charge began.\n\nWhich answer correctly fills the gap using NO MORE THAN THREE WORDS from the extract?",
    "options": {
      "A": "a year",
      "B": "fifteen per cent",
      "C": "bus passenger",
      "D": "central zone"
    },
    "answer": "B",
    "explanation": "Fifteen per cent is the size of the fall and has three words, within the limit. A year is the time frame, and the other two are noun phrases that name things, not an amount.",
    "id": 590
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract and the summary sentence.\n\nExtract: Tea was first grown in China and reached Europe in the seventeenth century. Dutch traders carried the first cargoes, and by 1700 tea was fashionable among wealthy families in England.\n\nSummary: Tea arrived in Europe in the ______ century.\n\nWhich answer correctly fills the gap using ONE WORD ONLY from the extract?",
    "options": {
      "A": "fashionable",
      "B": "seventeenth",
      "C": "eighteenth",
      "D": "Dutch"
    },
    "answer": "B",
    "explanation": "The extract states the seventeenth century. Eighteenth is a near-miss that comes from reading the date 1700 as the arrival date, when 1700 only shows that tea was already fashionable by then.",
    "id": 591
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract and the summary sentence.\n\nExtract: Solar panels lose a little efficiency each year. After twenty-five years, most still produce about eighty per cent of their original output, which is why many warranties cover that period.\n\nSummary: Many warranties last for ______.\n\nWhich answer correctly fills the gap using NO MORE THAN TWO WORDS from the extract?",
    "options": {
      "A": "eighty per cent",
      "B": "each year",
      "C": "twenty-five years",
      "D": "original output"
    },
    "answer": "C",
    "explanation": "Warranties cover the twenty-five year period, and the hyphenated twenty-five counts as one word, giving two words in total. Eighty per cent is the output level, not the length of the warranty.",
    "id": 592
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract and the summary sentence.\n\nExtract: The museum's new wing was designed by a local architect and finished two months ahead of schedule. Its glass roof lets in daylight, which reduces the need for electric lighting.\n\nSummary: The glass roof lowers demand for ______.\n\nWhich answer correctly fills the gap using NO MORE THAN TWO WORDS from the extract?",
    "options": {
      "A": "new wing",
      "B": "glass roof",
      "C": "local architect",
      "D": "electric lighting"
    },
    "answer": "D",
    "explanation": "Daylight reduces the need for electric lighting, and the phrase is copied exactly. The other options are things mentioned in the extract that are not reduced by the roof.",
    "id": 593
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract and the summary sentence.\n\nExtract: Urban foxes eat mainly insects and fruit, along with scraps from household bins. Studies show they rarely hunt larger animals such as pet cats.\n\nSummary: Urban foxes feed on insects, fruit and ______ from household bins.\n\nWhich answer correctly fills the gap using ONE WORD ONLY from the extract?",
    "options": {
      "A": "studies",
      "B": "scraps",
      "C": "animals",
      "D": "cats"
    },
    "answer": "B",
    "explanation": "Scraps is the single word the extract attaches to household bins. Cats and animals are what foxes rarely hunt, and studies is the source of the claim.",
    "id": 594
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract and the summary sentence.\n\nExtract: Tides are caused mainly by the gravitational pull of the Moon. Because the Moon orbits Earth every 27 days, the timing of high tide moves about fifty minutes later each day.\n\nSummary: High tide arrives about ______ later each day.\n\nWhich answer correctly fills the gap using NO MORE THAN TWO WORDS AND/OR A NUMBER from the extract?",
    "options": {
      "A": "each day",
      "B": "the Moon",
      "C": "27 days",
      "D": "fifty minutes"
    },
    "answer": "D",
    "explanation": "The extract gives fifty minutes as the daily shift. The 27 days figure is the Moon's orbit time, which is a different number answering a different question.",
    "id": 595
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract and the summary sentence.\n\nExtract: Bamboo is technically a grass. Some species grow up to ninety centimetres in a single day, making it one of the fastest-growing plants on Earth.\n\nSummary: Botanically, bamboo is classed as a ______.\n\nWhich answer correctly fills the gap using ONE WORD ONLY from the extract?",
    "options": {
      "A": "tree",
      "B": "species",
      "C": "grass",
      "D": "plant"
    },
    "answer": "C",
    "explanation": "The first sentence says bamboo is technically a grass. Plant is a general word from the extract that does not give the classification, and tree is a common belief the extract does not support.",
    "id": 596
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract and the summary sentence.\n\nExtract: Before the printing press existed, books were copied by hand, usually by monks. A single Bible could take a scribe more than a year to complete.\n\nSummary: A scribe might need over ______ to copy one Bible.\n\nWhich answer correctly fills the gap using NO MORE THAN TWO WORDS from the extract?",
    "options": {
      "A": "more than",
      "B": "a year",
      "C": "by hand",
      "D": "the monks"
    },
    "answer": "B",
    "explanation": "The extract says a Bible could take more than a year, and a year fits the gap after over. More than repeats the comparison already in the sentence and the other two do not give a length of time.",
    "id": 597
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract and the summary sentence.\n\nExtract: Cyclists who wore bright clothing were seen from further away than those in dark clothing. Reflective strips added a further twenty metres of visibility at night.\n\nSummary: At night, reflective strips added ______ of visibility.\n\nWhich answer correctly fills the gap using NO MORE THAN TWO WORDS AND/OR A NUMBER from the extract?",
    "options": {
      "A": "twenty metres",
      "B": "bright clothing",
      "C": "dark clothing",
      "D": "further away"
    },
    "answer": "A",
    "explanation": "The strips added twenty metres. The other options describe clothing types or distances in general terms, not the gain from reflective strips.",
    "id": 598
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract and the summary sentence.\n\nExtract: Rice farming in the region depends on monsoon rain. In years when the rains arrive late, farmers delay planting and yields can drop by a third.\n\nSummary: When rains come late, farmers ______ planting.\n\nWhich answer correctly fills the gap using ONE WORD ONLY from the extract?",
    "options": {
      "A": "delay",
      "B": "drop",
      "C": "arrive",
      "D": "depend"
    },
    "answer": "A",
    "explanation": "Delay is the verb used for what farmers do when rains are late. Depend, arrive and drop appear in the extract but describe rice farming, the rains and yields respectively.",
    "id": 599
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract and the summary sentence.\n\nExtract: The company buys cotton from farms certified as organic. It also runs a take-back scheme in which customers return worn garments for recycling.\n\nSummary: Customers can hand in old clothes through a ______.\n\nWhich answer correctly fills the gap using NO MORE THAN TWO WORDS from the extract?",
    "options": {
      "A": "take-back scheme",
      "B": "worn garments",
      "C": "certified scheme",
      "D": "organic farms"
    },
    "answer": "A",
    "explanation": "The extract names the take-back scheme, and the hyphenated take-back counts as one word. Worn garments are the items returned, not the system for returning them.",
    "id": 600
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract and the summary sentence.\n\nExtract: Early telephones needed a human operator to connect each call. Automatic exchanges, introduced in the 1920s in many cities, removed that need and cut costs.\n\nSummary: Automatic exchanges made the ______ unnecessary.\n\nWhich answer correctly fills the gap using NO MORE THAN TWO WORDS from the extract?",
    "options": {
      "A": "each call",
      "B": "early telephones",
      "C": "many cities",
      "D": "human operator"
    },
    "answer": "D",
    "explanation": "Automatic exchanges removed the need for the human operator. Each call and many cities are details of the sentence and not the thing made unnecessary.",
    "id": 601
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract and the summary sentence.\n\nExtract: A drought lasting three years left the reservoir at 20 per cent of its capacity. Authorities responded by banning garden watering and fixing leaking pipes.\n\nSummary: Authorities stopped ______ and repaired leaking pipes.\n\nWhich answer correctly fills the gap using NO MORE THAN TWO WORDS from the extract?",
    "options": {
      "A": "reservoir capacity",
      "B": "leaking pipes",
      "C": "three years",
      "D": "garden watering"
    },
    "answer": "D",
    "explanation": "Garden watering was banned. Leaking pipes were repaired, so that option repeats the second action rather than naming the banned one.",
    "id": 602
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract and the summary sentence.\n\nExtract: The orchestra's youth programme provides free instruments to children from low-income families. Over 300 children have joined since it began in 2015.\n\nSummary: Children from low-income families are given free ______.\n\nWhich answer correctly fills the gap using ONE WORD ONLY from the extract?",
    "options": {
      "A": "programme",
      "B": "instruments",
      "C": "orchestra",
      "D": "families"
    },
    "answer": "B",
    "explanation": "The programme provides free instruments. The other words appear nearby but do not complete the phrase free ______ in a meaningful way.",
    "id": 603
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract and the summary sentence.\n\nExtract: Penguins huddle together in winter to conserve heat. Birds at the edge of the group regularly swap places with those in the centre, so no individual stays exposed for long.\n\nSummary: Penguins ______ places so that none stays exposed for long.\n\nWhich answer correctly fills the gap using ONE WORD ONLY from the extract?",
    "options": {
      "A": "swap",
      "B": "huddle",
      "C": "exposed",
      "D": "conserve"
    },
    "answer": "A",
    "explanation": "The extract says edge birds swap places with those in the centre. Huddle and conserve describe other parts of the behaviour, and exposed does not fit the grammar.",
    "id": 604
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract and the summary sentence.\n\nExtract: The bridge is 1,200 metres long and carries about 40,000 vehicles daily.\n\nSummary: The bridge measures ______ in length.\n\nWhich answer correctly fills the gap using NO MORE THAN TWO WORDS AND/OR A NUMBER from the extract?",
    "options": {
      "A": "1,200 metres",
      "B": "40,000 daily",
      "C": "40,000 vehicles",
      "D": "1,200 vehicles"
    },
    "answer": "A",
    "explanation": "The length is 1,200 metres. The number 40,000 refers to traffic, and 1,200 vehicles mixes a real number with the wrong unit.",
    "id": 605
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract and the summary sentence.\n\nExtract: In the survey, most respondents named lack of time as the main barrier to exercise. Cost came second, followed by poor weather.\n\nSummary: The second most common barrier to exercise was ______.\n\nWhich answer correctly fills the gap using ONE WORD ONLY from the extract?",
    "options": {
      "A": "cost",
      "B": "time",
      "C": "survey",
      "D": "weather"
    },
    "answer": "A",
    "explanation": "Cost came second. Time was the main barrier in first place and weather came third.",
    "id": 606
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract and the summary sentence.\n\nExtract: Mangrove forests protect coastlines and provide nurseries for young fish. Over the past fifty years, nearly a third of the world's mangroves have been cleared for shrimp farms.\n\nSummary: Many mangroves have been cleared for ______.\n\nWhich answer correctly fills the gap using NO MORE THAN TWO WORDS from the extract?",
    "options": {
      "A": "fifty years",
      "B": "young fish",
      "C": "coastlines",
      "D": "shrimp farms"
    },
    "answer": "D",
    "explanation": "The extract says mangroves were cleared for shrimp farms. Young fish and coastlines are things mangroves support, and fifty years is the time span.",
    "id": 607
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract and the summary sentence.\n\nExtract: The festival's organisers cap attendance at 8,000 to prevent overcrowding. Tickets are released in two batches, the first in March and the second in June.\n\nSummary: The second batch of tickets is released in ______.\n\nWhich answer correctly fills the gap using ONE WORD ONLY from the extract?",
    "options": {
      "A": "March",
      "B": "June",
      "C": "attendance",
      "D": "batches"
    },
    "answer": "B",
    "explanation": "The second batch goes on sale in June. March is the month of the first batch, which is the near-miss the question is built around.",
    "id": 608
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract and the summary sentence.\n\nExtract: Lichens grow very slowly, often less than a millimetre a year. Because of this, scientists use their size to estimate how long a rock surface has been exposed.\n\nSummary: Lichen size helps estimate how long rock has been ______.\n\nWhich answer correctly fills the gap using ONE WORD ONLY from the extract?",
    "options": {
      "A": "measured",
      "B": "exposed",
      "C": "slowly",
      "D": "growing"
    },
    "answer": "B",
    "explanation": "Lichen size indicates how long a rock surface has been exposed. Growing and slowly relate to the lichen itself, and measured does not appear in that sense.",
    "id": 609
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract.\n\nExtract: When the town replaced paper tickets with a mobile app, many older residents complained that the change excluded them. The council then opened help desks in libraries, and complaints fell sharply within a month.\n\nQuestion: What does the extract suggest about the help desks?",
    "options": {
      "A": "They replaced the new app with paper tickets again after a month.",
      "B": "They were opened before the app was launched in the town.",
      "C": "They cut complaints from residents who struggled with the app.",
      "D": "They were used mostly by younger residents of the town."
    },
    "answer": "C",
    "explanation": "Complaints fell sharply after the help desks opened, which points to a helpful effect. The extract says the desks came after the app, and nothing suggests paper tickets returned or that younger users used them.",
    "id": 610
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract.\n\nExtract: Dr Hale argues that urban gardens improve wellbeing less through exercise than through social contact. Her survey of 600 gardeners found that those who worked in groups reported higher happiness than those who gardened alone, even when time spent was equal.\n\nQuestion: What is Dr Hale's main claim?",
    "options": {
      "A": "Gardening alone is the most enjoyable form of daily exercise for most people.",
      "B": "Urban gardens are healthier places than rural gardens are.",
      "C": "Social contact explains the benefit better than exercise does.",
      "D": "Group gardeners spend more hours outdoors than solitary ones."
    },
    "answer": "C",
    "explanation": "She places social contact above exercise and uses equal time spent to rule out hours as the cause. The other options either reverse her point, contradict the equal-time detail or bring in rural gardens that the extract never mentions.",
    "id": 611
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract.\n\nExtract: Although the new tram line was praised for its speed, residents near the route report constant noise. Planners admit they underestimated this, and a review of barriers is promised by spring.\n\nQuestion: What do the planners accept?",
    "options": {
      "A": "The tram line is slower than planned.",
      "B": "They did not judge the noise problem accurately.",
      "C": "Noise barriers are already in place.",
      "D": "Residents were not consulted about the route beforehand."
    },
    "answer": "B",
    "explanation": "Planners admit they underestimated the noise. Speed was praised, consultation is not discussed and barriers are only promised for the future.",
    "id": 612
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract.\n\nExtract: The first paragraph describes a fisherman who has caught fewer fish every year since 1990, while his boat has grown bigger and its engine more powerful.\n\nQuestion: Why does the writer mention the fisherman?",
    "options": {
      "A": "To show that modern fishing boats are unsafe at sea.",
      "B": "To show that effort has brought smaller catches.",
      "C": "To argue that commercial fishing should be banned.",
      "D": "To compare two different methods of catching fish."
    },
    "answer": "B",
    "explanation": "The contrast is between a stronger boat and a shrinking catch, which illustrates effort rising while results fall. Safety, a ban and a comparison of methods are not raised.",
    "id": 613
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract.\n\nExtract: Researchers placed cameras at 40 sites to count woodland birds. Counts were highest at sites with dense undergrowth, although sites near paths recorded the greatest variety of species.\n\nQuestion: Which sites recorded the greatest variety of species?",
    "options": {
      "A": "Sites close to paths",
      "B": "Sites with dense undergrowth",
      "C": "Sites with the most cameras",
      "D": "Sites in open fields"
    },
    "answer": "A",
    "explanation": "Variety was greatest near paths. Dense undergrowth gave the highest counts of birds, which is a different measure, and open fields and camera numbers are not mentioned.",
    "id": 614
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract.\n\nExtract: The author of the report warns that figures for online sales growth can mislead, since they compare a pandemic year with a normal one. A fairer comparison, she suggests, would use the average of three years.\n\nQuestion: What does the author recommend?",
    "options": {
      "A": "Ignoring online sales figures",
      "B": "Using pandemic-year data as the baseline for comparison",
      "C": "Comparing sales with a three-year average",
      "D": "Comparing sales with the previous month"
    },
    "answer": "C",
    "explanation": "She proposes a three-year average as the fairer baseline. The pandemic year is the unfair one she criticises, and she does not suggest dropping the figures or switching to monthly data.",
    "id": 615
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract.\n\nExtract: Chess was once seen as a game of pure intellect. Recent studies, however, show that stamina matters: grandmasters can lose several kilos during a tournament, and fitter players make fewer late mistakes.\n\nQuestion: What is the passage mainly about?",
    "options": {
      "A": "The history of chess tournaments around the world",
      "B": "How grandmasters lose weight before major events",
      "C": "The physical demands of a game seen as mental",
      "D": "Why chess is harder than most other sports"
    },
    "answer": "C",
    "explanation": "The passage challenges the view of chess as purely intellectual by pointing to stamina. Weight loss is a supporting detail, and the passage makes no comparison of difficulty or history.",
    "id": 616
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract.\n\nExtract: Coffee prices rose for three years because of poor harvests in two major producing countries. This year harvests recovered, yet shop prices have barely fallen, as retailers say their costs for rent and wages have increased.\n\nQuestion: According to retailers, why have prices barely fallen?",
    "options": {
      "A": "Harvests have not recovered.",
      "B": "Producing countries raised export prices.",
      "C": "Customers buy less coffee than before.",
      "D": "Their own running costs have gone up."
    },
    "answer": "D",
    "explanation": "Retailers point to higher rent and wages. The extract states that harvests recovered, and export prices and customer demand are not mentioned.",
    "id": 617
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract.\n\nExtract: The Roman coins were found by a farmer in 1962 and were first displayed locally. After an inquiry in 2019, they were moved to the national collection, where specialists study them.\n\nQuestion: What happened to the coins in 2019?",
    "options": {
      "A": "They were transferred to a national collection.",
      "B": "They were discovered by a farmer.",
      "C": "They were sold to specialists.",
      "D": "They were put on local display in the town."
    },
    "answer": "A",
    "explanation": "The move to the national collection followed the 2019 inquiry. Discovery and local display belong to earlier years, and specialists study the coins rather than buy them.",
    "id": 618
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract.\n\nExtract: Wind farms are cheapest to build onshore, yet offshore sites offer steadier winds. Engineers therefore weigh construction cost against reliability of output.\n\nQuestion: Which trade-off do engineers consider?",
    "options": {
      "A": "Higher wind speed against the noise levels near homes",
      "B": "Lower building cost against steadier power output",
      "C": "Offshore access against onshore safety",
      "D": "Turbine size against maintenance needs"
    },
    "answer": "B",
    "explanation": "Onshore is cheaper to build and offshore is steadier, and engineers balance the two. Noise, safety and maintenance are not part of the comparison.",
    "id": 619
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract.\n\nExtract: Some critics call the new curriculum too ambitious. Yet pupils in the pilot schools improved in every subject tested, which suggests that high expectations may be justified.\n\nQuestion: What is the writer's view of the curriculum?",
    "options": {
      "A": "The critics have proved it too ambitious.",
      "B": "It would work better with fewer subjects.",
      "C": "The pilot schools were not representative.",
      "D": "The pilot results support its high aims."
    },
    "answer": "D",
    "explanation": "The writer uses the pilot results to suggest high expectations may be justified. Critics are presented as a view the writer partly answers, and the extract does not question the pilot sample or the number of subjects.",
    "id": 620
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract.\n\nExtract: In Japanese train stations, staff point at signals and call out their status aloud, a practice called shisa kanko. Tests suggest that this reduces errors by nearly 85 per cent compared with silent checking.\n\nQuestion: What is the purpose of the practice?",
    "options": {
      "A": "To train new drivers quickly on unfamiliar lines",
      "B": "To lower mistakes by adding voice and gesture",
      "C": "To warn passengers about delays on the platform",
      "D": "To replace automatic signals with staff signals"
    },
    "answer": "B",
    "explanation": "The extract links pointing and calling out to fewer errors than silent checking. Passenger warnings, driver training and replacing signals are not mentioned.",
    "id": 621
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract.\n\nExtract: The bakery began as a market stall in 1998. By 2010 it had five shops, but the founder closed three in 2015, saying that quality had suffered as it grew.\n\nQuestion: Why did the founder close three shops?",
    "options": {
      "A": "Rents had risen sharply across the city centre.",
      "B": "The market stall had reopened under a new owner.",
      "C": "Sales had fallen since the year 2010 began.",
      "D": "She felt quality was declining as the firm grew."
    },
    "answer": "D",
    "explanation": "The founder gave quality as the reason. Rents, sales and the stall are not mentioned as causes.",
    "id": 622
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract.\n\nExtract: Dolphins use signature whistles that work like names. When a dolphin hears its own whistle copied by another, it responds, which suggests that individuals recognise the sound that identifies them.\n\nQuestion: What does the response to copied whistles suggest?",
    "options": {
      "A": "Dolphins can recognise their own identifying sound.",
      "B": "Dolphins can imitate human speech.",
      "C": "Whistles are mainly used when hunting.",
      "D": "Young dolphins copy older ones at random."
    },
    "answer": "A",
    "explanation": "Responding to a copy of its own whistle shows recognition of that sound. Speech, hunting and random copying are not part of the extract.",
    "id": 623
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract.\n\nExtract: Plastic bag use fell by 70 per cent after a five-pence charge was introduced. However, sales of heavier reusable bags rose, and the overall weight of plastic purchased fell by much less.\n\nQuestion: What point does the writer make?",
    "options": {
      "A": "The charge failed to change shoppers' behaviour at all.",
      "B": "Plastic purchases doubled in the year after the charge.",
      "C": "Reusable bags are cheaper to produce than paper bags.",
      "D": "The charge cut bag use far more than overall plastic."
    },
    "answer": "D",
    "explanation": "Bag use fell sharply but total plastic fell by much less because heavier bags were bought. The charge did change behaviour, and cost and doubling are not stated.",
    "id": 624
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract.\n\nExtract: Applicants should submit forms by 1 May. Late forms are accepted until 15 May, but only with a signed explanation from a teacher.\n\nQuestion: A form arrives on 10 May without any explanation. What happens to it?",
    "options": {
      "A": "It is not accepted.",
      "B": "It is treated as received on 1 May.",
      "C": "It is accepted after a short delay.",
      "D": "It is held until the teacher signs."
    },
    "answer": "A",
    "explanation": "Late forms need a signed explanation, so a late form without one does not qualify. Nothing in the extract offers a delay, a holding period or a backdated date.",
    "id": 625
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract.\n\nExtract: The study measured reaction times before and after a ten-minute walk. Walkers improved by 8 per cent, but a group who sat for ten minutes improved by 3 per cent, suggesting practice alone explains part of the gain.\n\nQuestion: Why did the researchers include a group who sat?",
    "options": {
      "A": "To measure how much gain came from repetition alone",
      "B": "To make the study run for much longer than planned",
      "C": "To prove that walking harms reaction time in adults",
      "D": "To test whether sitting for ten minutes is tiring"
    },
    "answer": "A",
    "explanation": "The sitting group shows what improvement occurs without a walk, so the extra gain for walkers can be judged. The other purposes are not supported.",
    "id": 626
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract.\n\nExtract: Though she trained as an engineer, Moreno became famous as a novelist. Critics note that her plots resemble technical puzzles in which every detail has a function.\n\nQuestion: What do critics notice about Moreno's novels?",
    "options": {
      "A": "They are mostly about engineers.",
      "B": "They give less attention to character than to puzzles.",
      "C": "Her engineering training seems to shape her plotting.",
      "D": "Her first books were technical manuals."
    },
    "answer": "C",
    "explanation": "Critics link technical-puzzle plots to her engineering background. The extract does not say her novels are about engineers, rank character below plot or mention manuals.",
    "id": 627
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract.\n\nExtract: Heavy rain delayed the start of the marathon by an hour. Organisers cut the entry fee for next year to apologise, though several runners said a refund would have been fairer.\n\nQuestion: What did some runners want?",
    "options": {
      "A": "A later start next year",
      "B": "A free entry next year",
      "C": "A shorter course",
      "D": "Their money returned"
    },
    "answer": "D",
    "explanation": "Several runners said a refund would be fairer. The course length and start time are not discussed, and a reduced fee is what organisers already offered.",
    "id": 628
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract.\n\nExtract: The mayor said the library would stay open, but funding was cut by a quarter. Opening hours will be shortened on weekdays.\n\nQuestion: What will happen at the library?",
    "options": {
      "A": "It will lose a quarter of its books.",
      "B": "It will operate for reduced hours.",
      "C": "It will move to a new building.",
      "D": "It will close at weekends."
    },
    "answer": "B",
    "explanation": "Funding cuts lead to shortened weekday hours, and the library stays open. Weekend closure, losing books and moving are not stated.",
    "id": 629
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Read the extract.\n\nExtract: The council plans to plant 5,000 trees along the river path by 2030. Local groups want the work finished by 2027, arguing that shade is needed before the hottest summers arrive.\n\nQuestion: Why do local groups want an earlier finish?",
    "options": {
      "A": "They think 5,000 trees is too few.",
      "B": "They want the river path closed sooner.",
      "C": "They want shade in place before the hottest summers.",
      "D": "They fear the council will cancel the plan before 2030."
    },
    "answer": "C",
    "explanation": "The groups argue that shade is needed before the hottest summers. Their view on the number of trees, closing the path or cancellation is not given.",
    "id": 630
  },
  {
    "domain": "reading_completion_mcq",
    "question": "A summary task says NO MORE THAN TWO WORDS. The extract contains the phrase long-term storage. Which answer is acceptable?",
    "options": {
      "A": "the long-term storage",
      "B": "storage of food",
      "C": "long-term storage",
      "D": "long term storage space"
    },
    "answer": "C",
    "explanation": "A hyphenated word counts as one word, so long-term storage is two words. Adding the article gives three words, and the other two either add words or change the phrase.",
    "id": 631
  },
  {
    "domain": "reading_completion_mcq",
    "question": "A candidate chooses the right word from the extract but writes it with a spelling error on the answer sheet. How is the answer marked?",
    "options": {
      "A": "It is accepted if the meaning is clear.",
      "B": "It receives a half mark.",
      "C": "It is marked incorrect.",
      "D": "It is accepted if the first letters are right."
    },
    "answer": "C",
    "explanation": "Spelling must be correct for the mark. IELTS does not give partial credit and does not judge by meaning or first letters.",
    "id": 632
  },
  {
    "domain": "reading_completion_mcq",
    "question": "With two minutes left in the Reading test, a candidate is unsure about three answers. What is the best action?",
    "options": {
      "A": "Write a best guess for each, as wrong answers lose no marks.",
      "B": "Cross them out to avoid losing half a mark for each one.",
      "C": "Copy the answers given for the previous set of questions.",
      "D": "Leave them blank so that the score already earned is protected."
    },
    "answer": "A",
    "explanation": "Marks are not deducted for wrong answers, so a guess can only help. Blank answers earn nothing and the other ideas rest on penalties that do not exist.",
    "id": 633
  },
  {
    "domain": "reading_completion_mcq",
    "question": "In the paper-based test, how much extra time is given to copy Reading answers onto the answer sheet?",
    "options": {
      "A": "Thirty minutes before Writing begins",
      "B": "Ten minutes after the Reading test",
      "C": "Five minutes at the end of the section",
      "D": "None, so answers go on the sheet within the 60 minutes."
    },
    "answer": "D",
    "explanation": "Unlike Listening on paper, Reading has no transfer time. Candidates should write answers on the sheet as they work through the passages.",
    "id": 634
  },
  {
    "domain": "reading_completion_mcq",
    "question": "A candidate has 60 minutes for three Reading sections. Which time plan is the most commonly recommended?",
    "options": {
      "A": "30 minutes on the first section and 15 on each of the others",
      "B": "The whole hour on the hardest section of the three",
      "C": "10 minutes on the first and 25 on each other section",
      "D": "About 20 minutes per section, adjusted for difficulty"
    },
    "answer": "D",
    "explanation": "A roughly equal split suits a test with three sections and 40 questions in 60 minutes. Spending much longer on one section leaves too little time for the rest.",
    "id": 635
  },
  {
    "domain": "reading_completion_mcq",
    "question": "A summary completion task gives a box of words labelled A to H. What should the candidate write on the answer sheet?",
    "options": {
      "A": "The first three letters of the word",
      "B": "The letter of the chosen word",
      "C": "The word and its letter together",
      "D": "The chosen word in capitals"
    },
    "answer": "B",
    "explanation": "When a list is supplied, the instructions ask for the letter. Writing the word itself or extra text can lose the mark.",
    "id": 636
  },
  {
    "domain": "reading_completion_mcq",
    "question": "In a summary completion task, how are the gaps usually ordered in relation to the text?",
    "options": {
      "A": "They jump randomly between different sections.",
      "B": "They follow the order of the text.",
      "C": "They are arranged alphabetically by answer.",
      "D": "They run in reverse order through the text."
    },
    "answer": "B",
    "explanation": "The summary follows the text, so answers normally appear in the same order. This helps a reader find each answer by working forward.",
    "id": 637
  },
  {
    "domain": "reading_completion_mcq",
    "question": "A summary reads: There was an ______ in visitor numbers. The extract mentions a rise, a decline, growth and an increase. Which word fits grammatically?",
    "options": {
      "A": "decline",
      "B": "increase",
      "C": "rise",
      "D": "growth"
    },
    "answer": "B",
    "explanation": "The article an requires a word that starts with a vowel sound, and only increase does. The other words would need a different article.",
    "id": 638
  },
  {
    "domain": "reading_completion_mcq",
    "question": "A candidate writes every Reading answer in capital letters. How are the answers treated?",
    "options": {
      "A": "Capitals are accepted when the spelling is correct.",
      "B": "Capitals are accepted for names but not other words.",
      "C": "Capitals lose half a mark for each word.",
      "D": "Capitals are marked wrong for common nouns."
    },
    "answer": "A",
    "explanation": "IELTS accepts capital letters in answers. Only the content and the spelling are judged.",
    "id": 639
  },
  {
    "domain": "reading_completion_mcq",
    "question": "A candidate knows from outside study that a statement in the extract is wrong in real life. What should they do?",
    "options": {
      "A": "Answer with their own knowledge.",
      "B": "Leave the question blank.",
      "C": "Choose the option closest to common belief.",
      "D": "Answer according to what the extract says."
    },
    "answer": "D",
    "explanation": "Reading questions test what the text says. Outside knowledge can lead to answers that the text does not support.",
    "id": 640
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Which feature most often marks a wrong option in a multiple-choice question?",
    "options": {
      "A": "It summarises the paragraph neatly.",
      "B": "It matches the writer's final conclusion.",
      "C": "It paraphrases the writer's meaning accurately.",
      "D": "It repeats words from the extract but changes the meaning."
    },
    "answer": "D",
    "explanation": "Distractors borrow vocabulary from the extract to look right while saying something different. Accurate paraphrase is what the correct option usually looks like.",
    "id": 641
  },
  {
    "domain": "reading_completion_mcq",
    "question": "A summary says: the ______ of the river. What type of word should the candidate look for?",
    "options": {
      "A": "A noun",
      "B": "An adverb",
      "C": "A past tense verb",
      "D": "A conjunction"
    },
    "answer": "A",
    "explanation": "After the and before of, the gap needs a noun. A verb, adverb or conjunction cannot fill that position.",
    "id": 642
  },
  {
    "domain": "reading_completion_mcq",
    "question": "Extract: Prices rose by 12 per cent last year. Instruction: NO MORE THAN TWO WORDS AND/OR A NUMBER. Which answer fits the gap in Prices rose by ______?",
    "options": {
      "A": "per cent rise",
      "B": "12 per cent",
      "C": "about 12 per cent",
      "D": "rose by 12 per cent"
    },
    "answer": "B",
    "explanation": "12 per cent is a number plus two words, which the limit allows. About 12 per cent has three words and the others add or drop content.",
    "id": 643
  },
  {
    "domain": "reading_completion_mcq",
    "question": "A candidate cannot find the answer to one gap after three minutes. What is the sensible step?",
    "options": {
      "A": "Mark it, move on and return if time remains.",
      "B": "Leave the rest of the sheet blank.",
      "C": "Abandon every later question in the section.",
      "D": "Keep reading until it is found."
    },
    "answer": "A",
    "explanation": "Time is limited at about 20 minutes per section. Moving on protects marks on easier questions and allows a return visit.",
    "id": 644
  },
  {
    "domain": "reading_completion_mcq",
    "question": "How many questions are there in the IELTS Reading test?",
    "options": {
      "A": "60",
      "B": "30",
      "C": "40",
      "D": "50"
    },
    "answer": "C",
    "explanation": "Reading has three sections with 40 questions in total, for 60 minutes. The other numbers do not match the format.",
    "id": 645
  },
  {
    "domain": "reading_completion_mcq",
    "question": "In the paper-based test, what should candidates use to write Listening and Reading answers?",
    "options": {
      "A": "A pencil, on the answer sheet",
      "B": "A felt-tip marker, on the answer sheet",
      "C": "A black pen, on the answer sheet",
      "D": "A pen for Reading and a pencil for Listening"
    },
    "answer": "A",
    "explanation": "Listening and Reading answer sheets on paper are completed in pencil. Using a pen is not the instruction.",
    "id": 646
  },
  {
    "domain": "reading_completion_mcq",
    "question": "What is the best way to locate the answer to a summary completion gap?",
    "options": {
      "A": "Find the section the summary covers using keywords, then read closely.",
      "B": "Take the answer from the final paragraph of the text",
      "C": "Read the whole text first and look for answers at the end of the passage",
      "D": "Choose a word taken from the summary sentence itself"
    },
    "answer": "A",
    "explanation": "The summary paraphrases a specific part of the text, so keywords lead to the right area. Answers need the exact words of the text, not words from the summary.",
    "id": 647
  },
  {
    "domain": "reading_completion_mcq",
    "question": "A task says NO MORE THAN THREE WORDS and a candidate writes four. Even if the meaning is correct, how is the answer marked?",
    "options": {
      "A": "It is accepted when three words match.",
      "B": "It is marked incorrect.",
      "C": "It earns half a mark.",
      "D": "It is accepted if the extra word is crossed out."
    },
    "answer": "B",
    "explanation": "The word limit is part of the task. An answer over the limit does not earn the mark, even if the extra word is part of a correct phrase.",
    "id": 648
  },
  {
    "domain": "reading_completion_mcq",
    "question": "In a choose-two multiple-choice question, how are the two correct letters treated?",
    "options": {
      "A": "The first letter alone is marked.",
      "B": "Both need to be right to earn any mark.",
      "C": "Each correct letter earns a mark, in either order.",
      "D": "They need to be written in alphabetical order."
    },
    "answer": "C",
    "explanation": "Each correct answer scores separately and the order does not matter. Treating the pair as a single answer misreads the task.",
    "id": 649
  },
  {
    "domain": "reading_completion_mcq",
    "question": "A candidate writes Reading answers only in the question booklet and nothing on the answer sheet. What is marked?",
    "options": {
      "A": "The booklet is marked after the test.",
      "B": "Both are compared and the better is used.",
      "C": "Only the answer sheet is marked.",
      "D": "The booklet counts if the handwriting is clear."
    },
    "answer": "C",
    "explanation": "Marking uses the answer sheet. Anything left in the booklet scores nothing.",
    "id": 650
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "How many questions and how much time are given for the Reading test in both Academic and General Training?",
    "options": {
      "A": "40 questions in 60 minutes",
      "B": "40 questions in 40 minutes plus 10 minutes to transfer answers",
      "C": "30 questions in 45 minutes",
      "D": "60 questions in 60 minutes"
    },
    "answer": "A",
    "explanation": "Both modules have 40 questions in 60 minutes. Extra transfer time is given in Listening, not in Reading.",
    "id": 651
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "A candidate taking the paper-based test finishes marking answers on the question paper with 5 minutes left. What should they know about transferring answers?",
    "options": {
      "A": "Reading has no transfer time, so answers go on the answer sheet within 60 minutes",
      "B": "Ten extra minutes are added at the end of Reading to copy the answers across",
      "C": "The invigilator copies the answers for the candidate during the final minutes of the test",
      "D": "Answers on the question paper are marked by the examiner if time runs out"
    },
    "answer": "A",
    "explanation": "Unlike Listening, the Reading test has no extra transfer time. Only the answer sheet is marked, so answers must be copied before the 60 minutes end.",
    "id": 652
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "A candidate is unsure about three answers at the end of the Reading test. What is the best decision?",
    "options": {
      "A": "Write two answers for each question, so that one is likely to be right",
      "B": "Leave them blank, since blank answers receive half a mark",
      "C": "Leave them blank, since wrong answers lower the total score",
      "D": "Guess an answer for each one, since wrong answers do not lose marks"
    },
    "answer": "D",
    "explanation": "Reading has no negative marking, so a guess can only help. Writing two answers for one question usually makes the answer wrong.",
    "id": 653
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "How many marks is each correct answer worth in IELTS Reading?",
    "options": {
      "A": "Marks vary with the difficulty of each question type",
      "B": "One mark each for Academic and two marks each for General Training",
      "C": "Two marks each for Section 3 and one mark for the other sections",
      "D": "One mark each, with the raw score out of 40 converted to a band"
    },
    "answer": "D",
    "explanation": "Each of the 40 questions carries one mark. The total is converted to a band from 0 to 9.",
    "id": 654
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "Which statement about converting raw scores to bands is correct for the two Reading modules?",
    "options": {
      "A": "General Training generally needs more correct answers than Academic for the same band",
      "B": "Academic needs more correct answers than General Training for every band",
      "C": "The tables are decided by each test centre on the test day",
      "D": "Both modules use exactly the same raw score table for every band"
    },
    "answer": "A",
    "explanation": "General Training texts are more accessible, so a higher raw score is needed for the same band. The difference is built into separate conversion tables.",
    "id": 655
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "Which candidate is most likely to be asked to take Academic Reading?",
    "options": {
      "A": "A worker applying for a permit for training below degree level",
      "B": "A person who needs the test for general immigration to an English-speaking country",
      "C": "A learner who wants to study for work experience in a school",
      "D": "A student applying for an undergraduate or postgraduate university course"
    },
    "answer": "D",
    "explanation": "Academic is the usual choice for higher education and some professional registration. General Training is for work experience, training below degree level and migration.",
    "id": 656
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "What do the three Academic Reading passages usually come from?",
    "options": {
      "A": "Personal letters and emails between friends and colleagues",
      "B": "Books, journals, magazines and newspapers written for a non-specialist reader",
      "C": "University lecture handouts that need specialist knowledge to follow",
      "D": "Workplace notices, advertisements and staff handbooks for new employees"
    },
    "answer": "B",
    "explanation": "Academic texts are authentic and written for a general audience, so no specialist knowledge is required. Notices and handbooks feature in General Training.",
    "id": 657
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "What kind of material appears in Section 1 of General Training Reading?",
    "options": {
      "A": "Workplace texts such as contracts and job descriptions",
      "B": "Social survival texts such as notices, adverts and timetables",
      "C": "Short academic extracts from journals on science topics",
      "D": "A single long text on a general topic from a magazine or book"
    },
    "answer": "B",
    "explanation": "Section 1 focuses on everyday survival in an English-speaking country. Workplace material is in Section 2, and the long general text is Section 3.",
    "id": 658
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "Which description fits Section 2 of General Training Reading?",
    "options": {
      "A": "Four extracts from academic textbooks on history",
      "B": "Three short notices on housing and transport timetables",
      "C": "One long magazine article with a detailed argument",
      "D": "Two short work-related texts, such as a job description or training material"
    },
    "answer": "D",
    "explanation": "Section 2 focuses on workplace survival with two shorter texts. The long, more complex text appears in Section 3.",
    "id": 659
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "Which description fits Section 3 of General Training Reading?",
    "options": {
      "A": "Several very short adverts that are quick to scan",
      "B": "Two company policy leaflets about holiday entitlement",
      "C": "One longer, more complex text of general interest from a book, magazine or newspaper",
      "D": "A set of timetables and notice board announcements"
    },
    "answer": "C",
    "explanation": "General Training texts increase in difficulty, and Section 3 has one longer, denser text. Short adverts and leaflets are earlier sections.",
    "id": 660
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "Which feature can appear in Academic Reading but is NOT typical of General Training Section 1?",
    "options": {
      "A": "A text that contains detailed logical argument with diagrams or graphs",
      "B": "A notice that lists opening times for a public library",
      "C": "A leaflet that explains how to use a recycling scheme",
      "D": "An advert for a rental flat with a contact number"
    },
    "answer": "A",
    "explanation": "At least one Academic text contains detailed logical argument and may include graphs or diagrams. Section 1 texts are practical everyday items.",
    "id": 661
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "What is skimming?",
    "options": {
      "A": "Reading just the last paragraph to find out the conclusion",
      "B": "Reading every sentence slowly to understand each detail",
      "C": "Looking for one specific word, name or number in the text",
      "D": "Reading quickly to get the general idea of a text"
    },
    "answer": "D",
    "explanation": "Skimming gives the gist, for example from titles, first sentences and the layout. Scanning is a search for specific details.",
    "id": 662
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "What is scanning?",
    "options": {
      "A": "Moving your eyes quickly to find a specific name, date or number",
      "B": "Translating unfamiliar words into your own language",
      "C": "Reading slowly to infer the writer's attitude to the topic",
      "D": "Reading the first and last paragraphs for the gist of the text"
    },
    "answer": "A",
    "explanation": "Scanning is a search for specific information, usually helped by capital letters, digits or keywords. It does not require reading everything.",
    "id": 663
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "A candidate has 60 minutes for three sections. Which time plan is the usual recommendation?",
    "options": {
      "A": "About 20 minutes for each section, adjusted for harder passages",
      "B": "About 10 minutes for Section 1 and 25 minutes for each of the others",
      "C": "About 40 minutes for Section 3, since it is the most valuable",
      "D": "About 30 minutes for Section 1 and 15 minutes for each of the others"
    },
    "answer": "A",
    "explanation": "Each section has roughly the same number of questions, so about 20 minutes each is a standard guide. Extra time on one section leaves too little for another.",
    "id": 664
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "A candidate cannot find the answer to Question 7 after three minutes. What is the best strategy?",
    "options": {
      "A": "Skip all questions of that type for the rest of the test",
      "B": "Keep searching until the answer appears, since all questions are equal",
      "C": "Mark the question, move on and come back if time remains",
      "D": "Leave the whole section and start Section 3 instead"
    },
    "answer": "C",
    "explanation": "Getting stuck on one question costs several others. Moving on keeps momentum, and the marked question can be revisited at the end.",
    "id": 665
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "Why is it useful to read the title, subheadings and first lines of paragraphs before the questions?",
    "options": {
      "A": "They are written by a different author, so they can be left out",
      "B": "They contain the exact answers to most of the questions in the section",
      "C": "They show the layout and gist, which helps locate answers later",
      "D": "They are not marked, so examiners expect candidates to ignore them"
    },
    "answer": "C",
    "explanation": "Titles, subheadings and topic sentences give the layout and main ideas. They guide scanning but rarely contain the actual answer.",
    "id": 666
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "A candidate reads the passage first, word by word, before looking at any questions, and runs out of time. Which method is usually better?",
    "options": {
      "A": "Translate the first paragraph into the first language to check it",
      "B": "Answer the questions in reverse order from the end of the section",
      "C": "Read the passage twice slowly and then answer from memory",
      "D": "Skim for the gist, read the questions, then scan for each answer"
    },
    "answer": "D",
    "explanation": "Skimming, then scanning with the question words as a guide, saves time. Slow reading of every word rarely fits into 20 minutes per passage.",
    "id": 667
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "A question asks: 'In which year was the museum extended?' What should a candidate scan for?",
    "options": {
      "A": "The longest sentence in the paragraph about the building",
      "B": "A four-digit year near the word 'museum' or a synonym",
      "C": "A capital letter at the start of a paragraph about the museum",
      "D": "A word that has the same meaning as 'extended' in the title"
    },
    "answer": "B",
    "explanation": "The question asks for a year, so scanning for four-digit numbers near the topic words is efficient. The matching word may be a paraphrase such as 'enlarged'.",
    "id": 668
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "A question asks: 'Who designed the original bridge?' What kind of answer should a candidate predict before scanning?",
    "options": {
      "A": "A person's name, probably capitalised",
      "B": "A date written as a month and a year in the paragraph",
      "C": "An adjective that describes the bridge or its design",
      "D": "A number with a unit of measurement such as metres"
    },
    "answer": "A",
    "explanation": "'Who' signals a person or organisation, so capitalised names are the best cue. Predicting the answer type speeds scanning.",
    "id": 669
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "Read: 'The company relocated its head office in 2009 after a fire damaged the old building. The new offices opened a year later.' When did the new offices open?",
    "options": {
      "A": "In 2011",
      "B": "In 2010",
      "C": "In 2008",
      "D": "In 2009"
    },
    "answer": "B",
    "explanation": "The head office moved in 2009 and the new offices opened a year later, which makes 2010. Scanning must be followed by careful reading of the number's context.",
    "id": 670
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "Read: 'Most visitors arrive by train, but a growing number now cycle. Cycle hire stands were added in 2018, and use has doubled since.' What is the best one-line gist?",
    "options": {
      "A": "Cycling is growing among visitors, helped by hire stands",
      "B": "Visitors prefer cycling to every other form of transport",
      "C": "Hire stands were built because the train service stopped running",
      "D": "Train travel has decreased because of the new hire stands"
    },
    "answer": "A",
    "explanation": "The passage says train travel is still the main way, but cycling is growing and hire stands help. The other statements go beyond the text.",
    "id": 671
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "Read: 'Sleep scientists once believed that the brain rests during sleep. Recent studies show that some regions are very active, and this activity may help store memories.' What is the main point?",
    "options": {
      "A": "Sleep studies have been replaced by memory research",
      "B": "The brain stays active in sleep, which may support memory",
      "C": "The brain switches off during sleep and so cannot store memories",
      "D": "Scientists have proved that sleep creates new memories"
    },
    "answer": "B",
    "explanation": "The passage corrects an older belief and links activity to memory with hedged language ('may'). Claiming proof or a full shutdown misrepresents it.",
    "id": 672
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "A skimming task shows a paragraph that starts: 'Several factors explain the decline in bee populations.' What is the likely content of the rest of the paragraph?",
    "options": {
      "A": "A set of instructions for keeping bees",
      "B": "A personal story about one beekeeper",
      "C": "A list or discussion of reasons for the decline",
      "D": "A description of the history of honey production"
    },
    "answer": "C",
    "explanation": "The first sentence announces the topic and its type of content, which is reasons. First sentences of paragraphs help predict development.",
    "id": 673
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "In a heading-matching task, which part of each paragraph usually gives the best clue to its main idea?",
    "options": {
      "A": "The final word of the paragraph and its punctuation",
      "B": "The longest example given in the paragraph",
      "C": "The first and last sentences, often the main idea",
      "D": "The numbers and dates in the middle of the paragraph"
    },
    "answer": "C",
    "explanation": "Topic sentences are often first or last, so they summarise the paragraph. Examples and figures support the main idea but are rarely the heading itself.",
    "id": 674
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "A candidate picks a heading because it shares one word with a paragraph, but the paragraph is about something else. What is the likely problem?",
    "options": {
      "A": "The candidate should have chosen the heading with the most words",
      "B": "Matching one word instead of the whole idea can mislead",
      "C": "Headings in this task rarely share words with the paragraph",
      "D": "The candidate should have skipped the paragraph and moved on"
    },
    "answer": "B",
    "explanation": "Distractor headings often share keywords with the paragraph but do not match its main idea. Check the whole paragraph's meaning, not one word.",
    "id": 675
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "What is the usual relationship between the order of questions and the text for completion and True/False/Not Given tasks?",
    "options": {
      "A": "The answers are placed in the text in random order",
      "B": "The answers normally appear in the same order as the questions in the text",
      "C": "The answers are all found in the first two paragraphs",
      "D": "The answers appear in reverse order from the final paragraph"
    },
    "answer": "B",
    "explanation": "For most question types such as completion and True/False/Not Given, answers follow the order of the passage. Matching information tasks are the exception.",
    "id": 676
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "Which task type does NOT follow the text order, so the candidate may have to search the whole text?",
    "options": {
      "A": "Sentence completion with a word limit",
      "B": "Note completion under a heading",
      "C": "True/False/Not Given statements",
      "D": "Matching information to paragraphs"
    },
    "answer": "D",
    "explanation": "In a matching information task the statements are not in order, so each one needs a search of the whole text. The other tasks usually run in text order.",
    "id": 677
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "Why do the questions rarely use the same words as the text?",
    "options": {
      "A": "The test checks if candidates know the exact quote from the passage",
      "B": "The examiners use the same words, but with different spelling",
      "C": "Writers paraphrase the text, so candidates must recognise synonyms and rephrasing",
      "D": "The questions are copied from a different passage on the same topic"
    },
    "answer": "C",
    "explanation": "IELTS tests understanding, so questions paraphrase the passage. Finding synonyms is a core skill.",
    "id": 678
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "A question says 'a rise in unemployment'. Which phrase in a passage would most probably match it?",
    "options": {
      "A": "A fall in the prices of consumer goods",
      "B": "A rise in the pay of skilled workers",
      "C": "An increase in the number of people out of work",
      "D": "A decrease in job vacancies in the public sector"
    },
    "answer": "C",
    "explanation": "'Rise' becomes 'increase' and 'unemployment' becomes 'people out of work'. The other phrases involve different economic ideas.",
    "id": 679
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "A candidate is told to give answers for a Reading task in 'NO MORE THAN TWO WORDS'. The text says 'the main market square'. What is the best answer if the gap needs the place?",
    "options": {
      "A": "main market square in town",
      "B": "square of the main market",
      "C": "market square",
      "D": "the main market square"
    },
    "answer": "C",
    "explanation": "The limit is two words, so 'market square' fits. 'The main market square' and the other versions exceed the limit.",
    "id": 680
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "Why does a General Training candidate often need to read more quickly in Section 1 than in Section 3?",
    "options": {
      "A": "Section 1 has fewer questions, so time is not an issue",
      "B": "Section 1 has no questions about specific details",
      "C": "Section 1 has many short texts, so quick scanning is the main skill",
      "D": "Section 1 has the longest text, which needs speed reading and a high pace"
    },
    "answer": "C",
    "explanation": "Section 1 uses short everyday items, and scanning efficiently leaves time for the harder Section 3. Section 3 is the longest and most complex.",
    "id": 681
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "Which difference in text difficulty is correct for General Training Reading?",
    "options": {
      "A": "The texts increase in difficulty from Section 1 to Section 3",
      "B": "The first section is the most difficult and the last the easiest",
      "C": "Difficulty is random and changes in every test",
      "D": "All three sections have texts of equal difficulty"
    },
    "answer": "A",
    "explanation": "The three sections of General Training move from everyday survival texts to workplace texts and then a longer general text, which is the hardest.",
    "id": 682
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "Which statement about technical words in Academic Reading texts is correct?",
    "options": {
      "A": "Technical terms are removed from the Academic passages",
      "B": "A short glossary is given for a technical term",
      "C": "Technical terms are explained by the invigilator on request",
      "D": "Candidates are expected to know the technical terms before the test"
    },
    "answer": "B",
    "explanation": "If a text includes a technical term that a non-specialist may not know, a glossary is supplied. No specialist knowledge is required.",
    "id": 683
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "Which of these is a mistake in skimming?",
    "options": {
      "A": "Reading the title and the first sentence of each paragraph",
      "B": "Stopping to look up and think about every unknown word",
      "C": "Noticing headings, captions and typographical features",
      "D": "Gaining a general idea of what each paragraph contains"
    },
    "answer": "B",
    "explanation": "Skimming means moving fast, so dwelling on each unknown word defeats the purpose. The other habits are efficient skimming techniques.",
    "id": 684
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "Which of these helps with scanning for a name or a date?",
    "options": {
      "A": "Reading the whole passage aloud under your breath slowly",
      "B": "Underlining all adjectives in the first paragraph",
      "C": "Reading every paragraph from the end to the start",
      "D": "Looking for capital letters or digits on the page"
    },
    "answer": "D",
    "explanation": "Names have capital letters and dates have digits, so they are visible at a glance. The other habits slow the search.",
    "id": 685
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "A candidate finds a word in the text that matches a question word exactly, but the surrounding sentence says the opposite of the question. What should the candidate do?",
    "options": {
      "A": "Ignore the sentence and look for a longer word match elsewhere",
      "B": "Choose the next paragraph without reading it carefully",
      "C": "Accept the match as the answer because the two words are identical",
      "D": "Check the whole sentence, since matching words can be distractors"
    },
    "answer": "D",
    "explanation": "Writers use the same words in a different meaning to create distractors. Understanding the sentence matters more than matching words.",
    "id": 686
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "A candidate has 15 minutes left in Reading and has not started Section 3. What is the best action?",
    "options": {
      "A": "Skim Section 3 and answer the easiest questions first",
      "B": "Give up on Section 3 and review earlier answers in detail",
      "C": "Read the whole text slowly and answer the first question",
      "D": "Guess all the answers before looking at the passage"
    },
    "answer": "A",
    "explanation": "Skimming and scanning can still produce several marks in 15 minutes. Filling every answer is wise because wrong answers are not penalised.",
    "id": 687
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "What is the main reason that a long Academic passage should not be read word for word?",
    "options": {
      "A": "The questions are about the grammar of each sentence",
      "B": "The text is written in a way that is not designed to be understood",
      "C": "Reading slowly makes the answers harder to understand",
      "D": "There is not enough time, and most of the text will not be tested directly"
    },
    "answer": "D",
    "explanation": "With about 20 minutes per section, careful reading of everything is too slow. Questions ask only about parts of the text.",
    "id": 688
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "An Academic text contains a graph with the caption 'Annual rainfall, 2000 to 2020'. A question asks for the year of highest rainfall. What is the efficient way to find it?",
    "options": {
      "A": "Look at the graph and its caption, then check the text near it for the year",
      "B": "Guess a year in the middle of the range",
      "C": "Read the whole of the text from the first line without looking at the graph",
      "D": "Wait for the last paragraph to give the answer"
    },
    "answer": "A",
    "explanation": "Graphs and captions are part of the text and often hold the answer. Looking at them first saves time.",
    "id": 689
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "Which of these correctly describes a True/False/Not Given task on the GT paper compared with the Academic paper?",
    "options": {
      "A": "The task type is the same, but texts differ in style and difficulty",
      "B": "True/False/Not Given is used in the Academic paper but not in General Training",
      "C": "True/False/Not Given statements are about opinions in General Training",
      "D": "General Training uses Yes/No/Not Given for all the statements"
    },
    "answer": "A",
    "explanation": "Both modules can use the same question types, so the difference lies in the style and difficulty of the texts rather than the task format.",
    "id": 690
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "A candidate in General Training meets a table showing bus times in Section 1. Which skill is most useful?",
    "options": {
      "A": "Summarising the table in one sentence",
      "B": "Inferring the author's purpose from the title",
      "C": "Scanning for the specific time or route in the table",
      "D": "Reading all the rows in full to find the author's attitude"
    },
    "answer": "C",
    "explanation": "Timetables are everyday survival texts and answers are usually a specific time or place, so scanning is the key skill.",
    "id": 691
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "A candidate wants to improve speed in Reading. Which routine is the most effective?",
    "options": {
      "A": "Timed 20-minute sections that practise skimming and scanning",
      "B": "Doing untimed tasks until every answer is right each time",
      "C": "Memorising long lists of rare words from a dictionary each day",
      "D": "Reading long novels slowly for several hours every week at home"
    },
    "answer": "A",
    "explanation": "Timed practice builds the habit of skimming and scanning to a deadline. Untimed practice and rare words do not match the test pressure.",
    "id": 692
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "Why is it important to check spelling of answers copied from the passage?",
    "options": {
      "A": "Spelling is ignored in Reading because the focus is on meaning",
      "B": "A misspelled answer is marked wrong even if the idea is right",
      "C": "Just the first letter is checked in a completion answer",
      "D": "Examiners accept any spelling that sounds the same"
    },
    "answer": "B",
    "explanation": "In Reading, answers copied from the text must be correctly spelled to earn the mark. Both British and American spellings are accepted when correct.",
    "id": 693
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "A student asks if capital letters matter when writing Reading answers on the answer sheet. What is the correct advice?",
    "options": {
      "A": "Capital letters are accepted just for names of people",
      "B": "Either case is acceptable, as long as the answer is clear",
      "C": "Capital letters are required for every answer on the answer sheet",
      "D": "Lower-case letters are required, and capital letters are marked wrong"
    },
    "answer": "B",
    "explanation": "Either case is accepted in IELTS Reading, though clear handwriting is vital because the examiner must read each answer.",
    "id": 694
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "A candidate chooses General Training because they think it is easier, but their target university requires Academic. What is the likely result?",
    "options": {
      "A": "The result will be accepted because the bands are identical",
      "B": "The result is accepted if the candidate retakes just the Writing paper",
      "C": "The result may be rejected by the university, even with a high band",
      "D": "The result will be upgraded to Academic by the test centre"
    },
    "answer": "C",
    "explanation": "Institutions specify which module they accept, and universities normally require Academic. The candidate would have to take the correct module.",
    "id": 695
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "Which item is an example of a text likely in General Training Section 2?",
    "options": {
      "A": "A leaflet about a leisure centre's swimming classes",
      "B": "A newspaper article about space exploration",
      "C": "A staff handbook section on health and safety rules",
      "D": "A timetable of local ferry services"
    },
    "answer": "C",
    "explanation": "Section 2 focuses on the workplace, for instance handbooks, contracts and job descriptions. Timetables and leaflets belong to Section 1.",
    "id": 696
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "What does a candidate do when a Reading question asks 'Which paragraph mentions a criticism of the policy?'",
    "options": {
      "A": "Pick the first paragraph, because criticism usually comes first",
      "B": "Pick the last paragraph, since criticism usually comes last",
      "C": "Choose the paragraph with the title closest to the word 'policy'",
      "D": "Search each paragraph for a negative view or critical language about the policy"
    },
    "answer": "D",
    "explanation": "The task asks for paragraphs that contain a specific idea, so each paragraph needs a check. Position in the text gives no reliable clue.",
    "id": 697
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "When can reading the questions before the passage be an advantage?",
    "options": {
      "A": "It saves time because no passage reading is needed",
      "B": "It shows the correct answers in the instructions",
      "C": "It allows candidates to skip the passage and answer from general knowledge",
      "D": "It tells candidates what to look for while skimming and scanning"
    },
    "answer": "D",
    "explanation": "Reading questions first gives a purpose, such as names, dates or reasons. The passage is still needed to confirm each answer.",
    "id": 698
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "A passage states: 'Experts suggest that the new tax will increase prices, but no figures are yet available.' A statement says: 'The new tax will raise prices by 5 percent.' How should this be marked in a True/False/Not Given task?",
    "options": {
      "A": "True, because the text says that prices will increase",
      "B": "Not Given, because the text gives no figure",
      "C": "True, because experts support the idea",
      "D": "False, because the text says prices will not rise"
    },
    "answer": "B",
    "explanation": "The passage does not mention 5 percent, so the specific claim is Not Given. It is not contradicted, so it cannot be False.",
    "id": 699
  },
  {
    "domain": "reading_gt_vs_academic",
    "question": "A candidate takes the computer-delivered test and wants to use the same strategy as for paper. Which part of the strategy remains valid?",
    "options": {
      "A": "Writing answers directly on the question paper",
      "B": "Skimming, scanning and timing the three sections",
      "C": "Using the extra transfer time at the end of Reading",
      "D": "Reading every word of each passage before the questions"
    },
    "answer": "B",
    "explanation": "The same skills and timing apply in both delivery modes. Paper-specific actions such as transfer to an answer sheet do not apply on a computer.",
    "id": 700
  },
  {
    "domain": "writing_criteria",
    "question": "Which set names the four equally weighted marking criteria for IELTS Writing Task 2?",
    "options": {
      "A": "Task Response, Coherence and Cohesion, Lexical Resource, Grammatical Range and Accuracy",
      "B": "Task Response, Coherence and Cohesion, Lexical Resource, Pronunciation and Grammatical Accuracy",
      "C": "Task Response, Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy",
      "D": "Task Achievement, Coherence and Cohesion, Lexical Resource, Grammatical Range and Accuracy"
    },
    "answer": "A",
    "explanation": "Task 2 is marked on Task Response, Coherence and Cohesion, Lexical Resource and Grammatical Range and Accuracy. Task Achievement is the name used for Task 1, and Fluency and Pronunciation belong to the Speaking test.",
    "id": 701
  },
  {
    "domain": "writing_criteria",
    "question": "Which criterion name is used for Writing Task 1 in both the Academic and the General Training modules?",
    "options": {
      "A": "Task Completion, which checks how many words were written in total",
      "B": "Task Achievement, which checks how fully the task requirements are covered",
      "C": "Task Response, which checks how well a position is argued and supported",
      "D": "Task Fulfilment, which checks how closely the answer follows a model plan"
    },
    "answer": "B",
    "explanation": "Task 1 is assessed on Task Achievement. Task Response is the label for the Task 2 essay, and the other two names are not IELTS criteria.",
    "id": 702
  },
  {
    "domain": "writing_criteria",
    "question": "What share of the marks for a single Writing task does each of the four criteria carry?",
    "options": {
      "A": "The weighting changes with the length of the response the candidate writes",
      "B": "Task criteria carry more weight than the three language criteria combined",
      "C": "Each criterion carries an equal quarter of the marks for that task",
      "D": "Lexical Resource and grammar carry one third each, and the rest share one third"
    },
    "answer": "C",
    "explanation": "All four criteria are weighted equally at 25 percent. A strong argument cannot make up for weak grammar, and the reverse is also true.",
    "id": 703
  },
  {
    "domain": "writing_criteria",
    "question": "A candidate writes only 138 words for an Academic Task 1 report. Which criterion is directly affected by the shortfall?",
    "options": {
      "A": "Coherence and Cohesion, because short texts have too few paragraphs",
      "B": "Grammatical Range and Accuracy, because few clauses were attempted",
      "C": "Lexical Resource, because a short text shows a limited range of words",
      "D": "Task Achievement, because a response under 150 words is penalised there"
    },
    "answer": "D",
    "explanation": "Under-length responses are penalised in Task Achievement (Task 1) or Task Response (Task 2). The language criteria are judged on what is written, not on how much.",
    "id": 704
  },
  {
    "domain": "writing_criteria",
    "question": "A Task 2 essay of 190 words is submitted. Where does the under-length penalty fall?",
    "options": {
      "A": "Task Response, since the minimum for Task 2 is 250 words",
      "B": "Lexical Resource, since too few different words were produced",
      "C": "Task Response, since the minimum for Task 2 is 200 words",
      "D": "Coherence and Cohesion, since the essay lacks enough paragraphs"
    },
    "answer": "A",
    "explanation": "The minimum for Task 2 is 250 words, and a shorter essay loses marks in Task Response because ideas are rarely developed fully. The figure of 200 words is not an IELTS requirement.",
    "id": 705
  },
  {
    "domain": "writing_criteria",
    "question": "A candidate misspells 'accommodation' and 'government' several times but the meaning stays clear. Which criterion records these errors?",
    "options": {
      "A": "Grammatical Range and Accuracy, which includes spelling and punctuation",
      "B": "Lexical Resource, which includes spelling and word formation",
      "C": "Coherence and Cohesion, which includes spelling and layout",
      "D": "Task Response, which includes spelling of the key topic words"
    },
    "answer": "B",
    "explanation": "Spelling and word formation are assessed under Lexical Resource. Grammatical Range and Accuracy covers sentence structures and punctuation.",
    "id": 706
  },
  {
    "domain": "writing_criteria",
    "question": "Which criterion covers the use of commas, full stops and sentence boundaries in a Writing response?",
    "options": {
      "A": "Task Achievement, which includes punctuation and presentation",
      "B": "Lexical Resource, which includes punctuation and capital letters",
      "C": "Grammatical Range and Accuracy, which includes punctuation",
      "D": "Coherence and Cohesion, which includes punctuation and capital letters"
    },
    "answer": "C",
    "explanation": "Punctuation is judged within Grammatical Range and Accuracy. Paragraphing and linking belong to Coherence and Cohesion.",
    "id": 707
  },
  {
    "domain": "writing_criteria",
    "question": "A candidate writes the whole Task 2 answer as one block with no paragraph breaks. Which criterion is most affected?",
    "options": {
      "A": "Task Response, which includes the layout of the whole essay",
      "B": "Lexical Resource, which includes the visual organisation of ideas",
      "C": "Grammatical Range and Accuracy, which includes text structure",
      "D": "Coherence and Cohesion, which includes sensible paragraphing"
    },
    "answer": "D",
    "explanation": "Paragraphing is part of Coherence and Cohesion. The other criteria do not look at how the text is divided on the page.",
    "id": 708
  },
  {
    "domain": "writing_criteria",
    "question": "Almost every sentence in an essay opens with Firstly, Secondly, Moreover, Furthermore or In addition. How does an examiner view this?",
    "options": {
      "A": "As mechanical use of linking words, which holds Coherence and Cohesion down",
      "B": "As a vocabulary strength, since the range of linking phrases is wide",
      "C": "As a grammar weakness, since linking words are marked as sentence structures",
      "D": "As good cohesion, since more linking words give a higher Coherence mark"
    },
    "answer": "A",
    "explanation": "Over-use or mechanical use of cohesive devices is described at the lower bands of Coherence and Cohesion. Natural progression of ideas matters more than the number of connectors.",
    "id": 709
  },
  {
    "domain": "writing_criteria",
    "question": "Which description matches Band 5 for Academic Task 1?",
    "options": {
      "A": "Covers all requirements and gives a clear overview with minor omissions",
      "B": "Presents a clear overview with key features highlighted and well supported",
      "C": "Recounts details mechanically with no clear overview of the main features",
      "D": "Misses the purpose of the task and presents irrelevant data throughout"
    },
    "answer": "C",
    "explanation": "At Band 5 the response tends to list details mechanically and lacks a clear overview. A clear overview is a Band 7 feature, and an irrelevant response sits at a much lower band.",
    "id": 710
  },
  {
    "domain": "writing_criteria",
    "question": "Which Lexical Resource description is typical of Band 9?",
    "options": {
      "A": "Adequate range with some inaccuracy when less common words are attempted",
      "B": "Sufficient range with some flexibility and awareness of style and collocation",
      "C": "Very natural and sophisticated control of vocabulary, with rare minor slips",
      "D": "A wide range of vocabulary with occasional errors in spelling and word choice"
    },
    "answer": "C",
    "explanation": "Band 9 shows very natural and sophisticated control with only rare slips. The other descriptions fit Bands 8, 7 and 6 in decreasing order of precision.",
    "id": 711
  },
  {
    "domain": "writing_criteria",
    "question": "Which Grammatical Range and Accuracy description is typical of Band 6?",
    "options": {
      "A": "A mix of simple and complex forms with limited flexibility and few blocking errors",
      "B": "A limited range of structures with frequent errors that may cause difficulty for the reader",
      "C": "A wide range of structures with the majority of sentences error-free",
      "D": "Rare use of subordinate clauses, with most sentences being fragments or memorised chunks"
    },
    "answer": "A",
    "explanation": "Band 6 shows a mix of simple and complex forms and errors that seldom block understanding. The error-free majority of sentences is a Band 8 mark, and frequent errors point to Band 5.",
    "id": 712
  },
  {
    "domain": "writing_criteria",
    "question": "Which Coherence and Cohesion feature is expected at Band 7 but not Band 6?",
    "options": {
      "A": "Paragraphs present in the essay but not clearly connected",
      "B": "Cohesive devices used effectively but sometimes faulty or mechanical",
      "C": "Some organisation of information, although progression may be lacking",
      "D": "Logical organisation with clear progression throughout the response"
    },
    "answer": "D",
    "explanation": "Band 7 requires logical organisation and clear progression throughout. At Band 6 cohesion can be faulty or mechanical, which is why the other statements describe Band 6 or below.",
    "id": 713
  },
  {
    "domain": "writing_criteria",
    "question": "Which statement matches Band 5 for Coherence and Cohesion?",
    "options": {
      "A": "Skilful paragraphing and a wide range of cohesive devices used naturally",
      "B": "Some organisation, but inadequate, inaccurate or over-used cohesive devices",
      "C": "No organisation of ideas and no use of any linking words or paragraphs",
      "D": "Logical organisation and a range of cohesive devices with slight under-use"
    },
    "answer": "B",
    "explanation": "Band 5 shows some organisation but weak or over-used cohesive devices and possible repetition. The other statements describe Band 9, Band 7 and a very low band.",
    "id": 714
  },
  {
    "domain": "writing_criteria",
    "question": "Which Lexical Resource feature is described at Band 6?",
    "options": {
      "A": "A limited range with mistakes that cause some difficulty for the reader",
      "B": "Sufficient range with precision and occasional errors in choosing the best word",
      "C": "Adequate range, with less common words attempted but at times inaccurate",
      "D": "A narrow range that is repeated and often copied from the question wording"
    },
    "answer": "C",
    "explanation": "At Band 6 the range is adequate and less common items are attempted with some inaccuracy. Precision is a Band 7 feature, and limited range with difficulty for the reader describes Band 5.",
    "id": 715
  },
  {
    "domain": "writing_criteria",
    "question": "An examiner writes: 'sufficient range allowing some flexibility and precision, with awareness of style and collocation.' Which band does this describe for Lexical Resource?",
    "options": {
      "A": "Band 5",
      "B": "Band 8",
      "C": "Band 7",
      "D": "Band 6"
    },
    "answer": "C",
    "explanation": "Awareness of style and collocation together with some flexibility and precision is the Band 7 description. Band 8 adds a skilful use of uncommon items and rare errors.",
    "id": 716
  },
  {
    "domain": "writing_criteria",
    "question": "Which Grammatical Range and Accuracy description fits Band 8?",
    "options": {
      "A": "A mixture of simple and complex forms with errors that rarely impede communication",
      "B": "Limited structures with complex sentences that are less accurate than simple ones",
      "C": "A wide range of structures with most sentences error-free and few slips",
      "D": "A variety of complex structures used with some flexibility and good control"
    },
    "answer": "C",
    "explanation": "Band 8 combines a wide range of structures with mostly error-free sentences. Flexible complex structures with good control is Band 7, and the last two describe Bands 6 and 5.",
    "id": 717
  },
  {
    "domain": "writing_criteria",
    "question": "Which Task Response description fits Band 7 for a Task 2 essay?",
    "options": {
      "A": "Expresses a position but development is unclear in places and ideas repeat",
      "B": "Addresses the parts of the task although some are more fully covered than others",
      "C": "Fully addresses all parts with a fully developed position and extended ideas",
      "D": "Addresses all parts of the task and presents a clear position throughout"
    },
    "answer": "D",
    "explanation": "A clear position throughout is the Band 7 feature. Unclear or repetitive conclusions are linked to Band 6, and full extension of ideas is a Band 9 mark.",
    "id": 718
  },
  {
    "domain": "writing_criteria",
    "question": "Which description matches Task Response at Band 6?",
    "options": {
      "A": "A position expressed but not developed, with some ideas that may be irrelevant",
      "B": "A relevant position, although conclusions may become unclear or repetitive",
      "C": "A response that fails to take any position and discusses only one side",
      "D": "A clear position presented throughout, with ideas extended and well supported"
    },
    "answer": "B",
    "explanation": "Band 6 shows a relevant position with conclusions that may become unclear or repetitive. A clear position throughout is Band 7, while undeveloped positions fit Band 5.",
    "id": 719
  },
  {
    "domain": "writing_criteria",
    "question": "Which description matches Task Response at Band 5?",
    "options": {
      "A": "Addresses every part of the question with ideas that are relevant and supported",
      "B": "Presents a relevant position though some conclusions are unclear or repetitive",
      "C": "A position is given but development is unclear, and conclusions may be missing",
      "D": "Copies the question wording and states one opinion without any reasons at all"
    },
    "answer": "C",
    "explanation": "At Band 5 there is a position but weak development, and the conclusion may be absent. A relevant position with repetitive conclusions is Band 6.",
    "id": 720
  },
  {
    "domain": "writing_criteria",
    "question": "What distinguishes a Band 9 Task Response from a Band 8 Task Response?",
    "options": {
      "A": "The answer uses more sophisticated vocabulary than the question itself uses",
      "B": "All parts are fully addressed, and ideas are fully extended and well supported",
      "C": "The answer contains more words than the minimum required for the task",
      "D": "All parts are sufficiently addressed, with well developed and relevant ideas"
    },
    "answer": "B",
    "explanation": "Band 9 asks for fully addressed parts and fully extended, well supported ideas, while Band 8 is sufficiently addressed and well developed. Vocabulary and length belong to other criteria.",
    "id": 721
  },
  {
    "domain": "writing_criteria",
    "question": "A General Training letter to a manager is written in a relaxed, chatty tone with slang. Which criterion is mainly affected?",
    "options": {
      "A": "Lexical Resource alone, because informal words are not scored elsewhere",
      "B": "Coherence and Cohesion, because tone is judged within paragraph links",
      "C": "Grammatical Range and Accuracy, because slang counts as a grammar error",
      "D": "Task Achievement, because the tone must suit the reader and purpose"
    },
    "answer": "D",
    "explanation": "Consistent and appropriate tone is a Task Achievement requirement in the General Training letter. Slang may also affect Lexical Resource, but the tone itself is judged against the task.",
    "id": 722
  },
  {
    "domain": "writing_criteria",
    "question": "A General Training letter answers two of the three bullet points and ignores the third. What is the likely effect?",
    "options": {
      "A": "Coherence and Cohesion is lowered, since the paragraphs are fewer",
      "B": "Grammatical Range and Accuracy is lowered, since fewer clauses appear",
      "C": "Task Achievement is lowered, since not all requirements were covered",
      "D": "Lexical Resource is lowered, since the vocabulary range appears smaller"
    },
    "answer": "C",
    "explanation": "Each bullet point is a requirement, so omitting one reduces Task Achievement. The other criteria are judged on the language and organisation actually produced.",
    "id": 723
  },
  {
    "domain": "writing_criteria",
    "question": "An Academic Task 1 response about a bar chart gives reasons why the figures changed and adds the writer's own opinions about causes. What is the problem?",
    "options": {
      "A": "Task 1 describes the data, so guessing at causes reduces Task Achievement",
      "B": "Opinions are acceptable as long as they appear in the final paragraph",
      "C": "Opinions in Task 1 are welcome and raise Task Achievement when well argued",
      "D": "Opinions are scored under Lexical Resource and the vocabulary range suffers"
    },
    "answer": "A",
    "explanation": "Academic Task 1 requires reporting the information shown, not explaining or guessing causes. Unsupported speculation weakens Task Achievement.",
    "id": 724
  },
  {
    "domain": "writing_criteria",
    "question": "A candidate repeats the word 'important' eight times in a 260-word essay and uses 'good' and 'bad' for most evaluations. Which criterion is lowered?",
    "options": {
      "A": "Lexical Resource, because the range of vocabulary is limited",
      "B": "Coherence and Cohesion, because repeating words breaks the paragraph flow",
      "C": "Grammatical Range and Accuracy, because adjectives are a grammar category",
      "D": "Task Response, because evaluations without variety lack a clear position"
    },
    "answer": "A",
    "explanation": "Repetition and a narrow set of words limit Lexical Resource. The position and structure of the essay can still be clear.",
    "id": 725
  },
  {
    "domain": "writing_criteria",
    "question": "Nearly every sentence in a response has the pattern subject, verb, object, and no subordinate clauses appear. Which criterion suffers most?",
    "options": {
      "A": "Coherence and Cohesion, because simple sentences cannot be linked",
      "B": "Task Response, because simple sentences cannot carry developed ideas",
      "C": "Lexical Resource, because short sentences use fewer different words",
      "D": "Grammatical Range and Accuracy, because the range of structures is narrow"
    },
    "answer": "D",
    "explanation": "The range of sentence structures is judged under Grammatical Range and Accuracy. Simple sentences can be accurate, but a narrow range keeps that criterion low.",
    "id": 726
  },
  {
    "domain": "writing_criteria",
    "question": "The essay uses 'this' and 'it' so often that the reader cannot tell what they refer to. Which criterion is most clearly affected?",
    "options": {
      "A": "Task Response, which covers the clarity of each referred idea in the essay",
      "B": "Grammatical Range and Accuracy, which covers all pronoun forms and agreement",
      "C": "Lexical Resource, which covers the accuracy of pronouns in each sentence",
      "D": "Coherence and Cohesion, which covers clear reference and substitution"
    },
    "answer": "D",
    "explanation": "Clear referencing is one of the cohesive devices judged under Coherence and Cohesion. Unclear reference makes the text harder to follow.",
    "id": 727
  },
  {
    "domain": "writing_criteria",
    "question": "An essay question asks candidates to discuss both views and give their own opinion. A candidate discusses only one view and never states a personal opinion. Which criterion is lowered?",
    "options": {
      "A": "Grammatical Range and Accuracy, since opinion sentences were left out",
      "B": "Lexical Resource, since opinions are expressed with limited vocabulary",
      "C": "Coherence and Cohesion, since the essay is organised around a single view",
      "D": "Task Response, since not all parts of the question were addressed"
    },
    "answer": "D",
    "explanation": "Failing to address every part of the question is a Task Response problem. The other criteria are judged on language and organisation rather than on coverage.",
    "id": 728
  },
  {
    "domain": "writing_criteria",
    "question": "A candidate learns an essay template starting 'In today's modern society, there is a heated debate...' and uses it for every topic. What is the risk?",
    "options": {
      "A": "Templates are rewarded because they show control of academic style",
      "B": "Templates raise Coherence and Cohesion but have no effect on other criteria",
      "C": "Memorised or irrelevant text earns no credit and may be penalised",
      "D": "Templates are ignored, so the response is marked as if they were absent"
    },
    "answer": "C",
    "explanation": "Examiners do not credit memorised text that does not answer the question, and heavily memorised answers are penalised. A response must address the actual prompt.",
    "id": 729
  },
  {
    "domain": "writing_criteria",
    "question": "A Task 2 essay is well written but about a different topic from the one given. What does the examiner do?",
    "options": {
      "A": "Marks the language criteria normally and lowers just Coherence and Cohesion",
      "B": "Gives the same Task Response mark as for any essay of similar length",
      "C": "Gives a very low Task Response mark because the response is off-topic",
      "D": "Gives full marks if the language is accurate and the argument is clear"
    },
    "answer": "C",
    "explanation": "An off-topic response cannot satisfy Task Response and receives a very low mark for that criterion, even if the language is good. Relevance is a basic requirement.",
    "id": 730
  },
  {
    "domain": "writing_criteria",
    "question": "A candidate's Writing criterion bands are Task Response 6, Coherence and Cohesion 6, Lexical Resource 7, Grammatical Range and Accuracy 7. What is the average band for this task?",
    "options": {
      "A": "7.0",
      "B": "6.0",
      "C": "6.75",
      "D": "6.5"
    },
    "answer": "D",
    "explanation": "The four bands total 26, and 26 divided by 4 is 6.5. Each criterion has equal weight, so no single one changes the result more than the others.",
    "id": 731
  },
  {
    "domain": "writing_criteria",
    "question": "A Task 1 response is marked 5, 6, 6, 7 on the four criteria. What is the average band for that task?",
    "options": {
      "A": "5.5",
      "B": "6.25",
      "C": "6.5",
      "D": "6.0"
    },
    "answer": "D",
    "explanation": "The total is 24 and the average is 6.0. All four criteria are weighted equally.",
    "id": 732
  },
  {
    "domain": "writing_criteria",
    "question": "Which statement about the importance of Task 1 and Task 2 in the Writing band is correct?",
    "options": {
      "A": "Task 2 contributes twice as much as Task 1 to the Writing score",
      "B": "Task 1 contributes twice as much as Task 2 to the Writing score",
      "C": "Task 2 is marked, but Task 1 is used just to decide borderline cases",
      "D": "Both tasks contribute the same amount to the Writing score"
    },
    "answer": "A",
    "explanation": "Task 2 carries double the weight of Task 1. That is why 40 minutes is recommended for Task 2 and 20 minutes for Task 1.",
    "id": 733
  },
  {
    "domain": "writing_criteria",
    "question": "How much time is recommended for each Writing task within the 60 minutes?",
    "options": {
      "A": "About 30 minutes for each task, since both need full planning",
      "B": "About 15 minutes for Task 1 and 45 minutes for Task 2",
      "C": "About 40 minutes for Task 1 and 20 minutes for Task 2",
      "D": "About 20 minutes for Task 1 and 40 minutes for Task 2"
    },
    "answer": "D",
    "explanation": "Task 2 is worth more and needs 250 words, so it gets the longer slot. The recommended split is 20 and 40 minutes, although candidates may divide the hour themselves.",
    "id": 734
  },
  {
    "domain": "writing_criteria",
    "question": "A candidate writes 235 words for Academic Task 1 on a process diagram, which has a minimum of 150 words. What does the length mean for the mark?",
    "options": {
      "A": "No penalty applies for exceeding the minimum, but time for Task 2 may suffer",
      "B": "The extra words lower Task Achievement because Task 1 has a maximum length",
      "C": "The extra words raise Lexical Resource because more vocabulary is displayed",
      "D": "The extra words are ignored and just the first 150 are marked"
    },
    "answer": "A",
    "explanation": "Task 1 has a minimum but no maximum. A long response can still be marked fully, yet it may take time away from the more heavily weighted Task 2.",
    "id": 735
  },
  {
    "domain": "writing_criteria",
    "question": "A candidate uses the phrase 'a lot of' nine times and 'thing' six times in an essay. Which criterion does this reduce?",
    "options": {
      "A": "Coherence and Cohesion, because vague phrases are weak linking devices",
      "B": "Lexical Resource, because the vocabulary is imprecise and repetitive",
      "C": "Grammatical Range and Accuracy, because quantifiers are grammar items",
      "D": "Task Response, because vague phrases show the position is unclear"
    },
    "answer": "B",
    "explanation": "Vague, repeated words show a limited range and little precision, which are Lexical Resource features. The structure and argument may still be sound.",
    "id": 736
  },
  {
    "domain": "writing_criteria",
    "question": "A candidate writes 'He go to school every day and she don't like it.' Which criterion records the errors?",
    "options": {
      "A": "Coherence and Cohesion, because the two clauses were linked weakly",
      "B": "Task Response, because the sentence does not support a clear position",
      "C": "Grammatical Range and Accuracy, because agreement is a grammar point",
      "D": "Lexical Resource, because the verbs were chosen with the wrong form"
    },
    "answer": "C",
    "explanation": "Subject-verb agreement errors belong to Grammatical Range and Accuracy. Word choice and spelling would be Lexical Resource.",
    "id": 737
  },
  {
    "domain": "writing_criteria",
    "question": "A candidate writes 'the economy growth' where 'economic growth' was needed. Which criterion is the best fit for this error?",
    "options": {
      "A": "Coherence and Cohesion, because the phrase breaks the sentence link",
      "B": "Task Achievement, because the key term was changed from the prompt",
      "C": "Lexical Resource, because it is a word formation error",
      "D": "Grammatical Range and Accuracy, because adjectives are treated as grammar"
    },
    "answer": "C",
    "explanation": "Choosing the wrong word form is a word formation issue and is credited under Lexical Resource. A grammar error would involve structure or agreement.",
    "id": 738
  },
  {
    "domain": "writing_criteria",
    "question": "A candidate writes 'make a mistake' as 'do a mistake' and 'heavy rain' as 'strong rain'. Which feature of Lexical Resource do these errors show?",
    "options": {
      "A": "Weak control of collocation",
      "B": "Narrow use of linking devices",
      "C": "Limited range of sentence types",
      "D": "Poor spelling of common words"
    },
    "answer": "A",
    "explanation": "Words that normally go together are called collocations, and errors with them are a Lexical Resource weakness. Spelling, linking and sentence types belong elsewhere or are not at issue.",
    "id": 739
  },
  {
    "domain": "writing_criteria",
    "question": "An essay uses 'kids', 'stuff' and 'a bunch of' in a formal discussion of education policy. Which criterion is the best fit for this problem?",
    "options": {
      "A": "Lexical Resource, which includes appropriate style and register of words",
      "B": "Task Response, which includes a ban on informal words in essays",
      "C": "Coherence and Cohesion, which includes the formality of the whole text",
      "D": "Grammatical Range and Accuracy, which includes spoken versus written forms"
    },
    "answer": "A",
    "explanation": "Style and register of vocabulary are part of Lexical Resource. Informal words in a formal essay show weak awareness of style.",
    "id": 740
  },
  {
    "domain": "writing_criteria",
    "question": "The conclusion of an essay states that the writer fully supports the idea, but the introduction said the writer mostly disagrees. Which criterion is affected?",
    "options": {
      "A": "Lexical Resource, because opposite words were used in the text",
      "B": "Task Response, because the position is not consistent",
      "C": "Grammatical Range and Accuracy, because opposite clauses were joined",
      "D": "Coherence and Cohesion alone, because the paragraphs were reordered"
    },
    "answer": "B",
    "explanation": "Task Response asks for a clear position throughout. A contradictory conclusion weakens it, although a muddled structure might also hurt coherence.",
    "id": 741
  },
  {
    "domain": "writing_criteria",
    "question": "Each paragraph of an essay makes a claim, but none of them gives an example or explanation. Which criterion is most affected?",
    "options": {
      "A": "Grammatical Range and Accuracy, because claims are single clauses",
      "B": "Lexical Resource, because examples are a type of vocabulary",
      "C": "Coherence and Cohesion, because unsupported claims are not linked",
      "D": "Task Response, because ideas are not extended or supported"
    },
    "answer": "D",
    "explanation": "Developing and supporting ideas is part of Task Response. Without support, the essay cannot rise much above a mid band for that criterion.",
    "id": 742
  },
  {
    "domain": "writing_criteria",
    "question": "An Academic Task 1 response on a line graph has a perfect structure and accurate grammar but includes no numbers or specific data from the graph. What is the main issue?",
    "options": {
      "A": "Task Achievement is lowered because key features are not supported by data",
      "B": "No issue arises, because Task 1 does not require any specific data",
      "C": "Lexical Resource is lowered because numbers are counted as vocabulary",
      "D": "Coherence and Cohesion is lowered because numbers link the paragraphs"
    },
    "answer": "A",
    "explanation": "Task Achievement expects key features to be selected and supported with accurate data. Language quality cannot replace missing information.",
    "id": 743
  },
  {
    "domain": "writing_criteria",
    "question": "An Academic Task 1 report describes every single figure in a table in turn but gives no summary of the main trend. Which feature is missing?",
    "options": {
      "A": "A final conclusion that predicts future results",
      "B": "A clear overview of the main trends or differences",
      "C": "A personal opinion about the data shown",
      "D": "A formal salutation addressed to the reader"
    },
    "answer": "B",
    "explanation": "Academic Task 1 requires an overview of the main features. Salutations belong to General Training letters, and opinions or predictions are not expected.",
    "id": 744
  },
  {
    "domain": "writing_criteria",
    "question": "A candidate writes the General Training letter in the first person, begins with 'Dear Sir or Madam' and ends with 'Yours faithfully'. When is this the correct pairing?",
    "options": {
      "A": "When the recipient's name is not known and the tone is formal",
      "B": "When writing to a friend and the tone is informal",
      "C": "When the letter is semi-formal and sent to a neighbour",
      "D": "When the first name of the recipient is known"
    },
    "answer": "A",
    "explanation": "'Dear Sir or Madam' pairs with 'Yours faithfully' for a formal letter to an unnamed person. A named recipient takes 'Yours sincerely' in British convention.",
    "id": 745
  },
  {
    "domain": "writing_criteria",
    "question": "A candidate begins a letter to a close friend with 'Dear Sir or Madam' and ends with 'Yours faithfully'. Which criterion is mainly affected?",
    "options": {
      "A": "Grammatical Range and Accuracy, because the greeting is a grammar item",
      "B": "Task Achievement, because tone and format do not match the reader",
      "C": "Coherence and Cohesion, because the closing does not link to the opening",
      "D": "Lexical Resource, because the phrases show a limited vocabulary"
    },
    "answer": "B",
    "explanation": "A formal frame for a friend is the wrong register for the situation, which falls under Task Achievement. The language may still be accurate.",
    "id": 746
  },
  {
    "domain": "writing_criteria",
    "question": "Is handwriting quality a marking criterion in the paper-based Writing test?",
    "options": {
      "A": "No, and illegible words are guessed by the examiner from context",
      "B": "No, but words that cannot be read cannot be credited",
      "C": "Yes, it counts as part of Task Achievement or Task Response",
      "D": "Yes, neat writing earns marks under Coherence and Cohesion"
    },
    "answer": "B",
    "explanation": "Handwriting is not a criterion, but an examiner can only mark what can be read. Illegible words may be ignored and therefore cannot earn credit.",
    "id": 747
  },
  {
    "domain": "writing_criteria",
    "question": "Which of these is NOT a criterion used to assess IELTS Writing?",
    "options": {
      "A": "Pronunciation",
      "B": "Lexical Resource",
      "C": "Grammatical Range and Accuracy",
      "D": "Coherence and Cohesion"
    },
    "answer": "A",
    "explanation": "Pronunciation is a Speaking criterion. The other three are shared by both Writing tasks.",
    "id": 748
  },
  {
    "domain": "writing_criteria",
    "question": "A candidate asks what the examiner means by 'cohesive devices'. Which example fits that term?",
    "options": {
      "A": "Statistics and examples that support the main arguments in each paragraph",
      "B": "Complex sentences containing relative clauses, conditionals and passives",
      "C": "Rare idioms and phrasal verbs that show a wide range of vocabulary in use",
      "D": "Reference words, substitution and linking phrases such as 'in contrast'"
    },
    "answer": "D",
    "explanation": "Cohesive devices connect ideas within and between sentences, including reference, substitution and conjunctions. Idioms, clause types and examples belong to other criteria.",
    "id": 749
  },
  {
    "domain": "writing_criteria",
    "question": "A paragraph has one central idea per paragraph, with a topic sentence followed by support. Which feature of Coherence and Cohesion is this?",
    "options": {
      "A": "Full coverage of every part of the question",
      "B": "Wide use of less common vocabulary",
      "C": "Accurate use of complex verb tenses",
      "D": "Clear paragraphing and logical progression of ideas"
    },
    "answer": "D",
    "explanation": "One main idea per paragraph with a topic sentence is the core of logical organisation and paragraphing, which are Coherence and Cohesion features.",
    "id": 750
  },
  {
    "domain": "writing_criteria",
    "question": "A candidate's essay is accurate and well organised but the ideas are very simple and predictable. Which criterion is most likely to hold the mark back?",
    "options": {
      "A": "Grammatical Range and Accuracy, because predictable ideas mean simple grammar",
      "B": "Task Response, because ideas are not well developed or extended",
      "C": "Lexical Resource, because predictable ideas need only common words",
      "D": "Coherence and Cohesion, because predictable ideas cannot be linked"
    },
    "answer": "B",
    "explanation": "Task Response rewards relevant, extended and supported ideas. Language can be accurate while the ideas remain too simple to reach a higher band.",
    "id": 751
  },
  {
    "domain": "writing_criteria",
    "question": "A Task 2 essay is organised into introduction, two body paragraphs and conclusion, but each body paragraph jumps between two unrelated ideas. Which criterion is lowered most?",
    "options": {
      "A": "Lexical Resource, because the paragraphs use too many topic words",
      "B": "Coherence and Cohesion, because each paragraph lacks a clear central topic",
      "C": "Grammatical Range and Accuracy, because the paragraphs contain mixed tenses",
      "D": "Task Response, because an essay may contain one idea per paragraph"
    },
    "answer": "B",
    "explanation": "Paragraphs with unrelated ideas break the logical organisation that Coherence and Cohesion measures. The overall essay form is still present.",
    "id": 752
  },
  {
    "domain": "writing_criteria",
    "question": "A candidate writes Task 2 in note form, using short bullet points rather than full paragraphs. How is this likely to be treated?",
    "options": {
      "A": "It is treated as an inappropriate format and scores poorly",
      "B": "It is welcomed because bullet points make the key ideas clear",
      "C": "It raises Coherence and Cohesion because the points are numbered",
      "D": "It is marked as normal text because format is not assessed"
    },
    "answer": "A",
    "explanation": "Writing tasks need connected text. Bullet points do not show cohesion or developed sentences, so the response is penalised.",
    "id": 753
  },
  {
    "domain": "writing_criteria",
    "question": "Which pair correctly names the one criterion that changes between Task 1 and Task 2 and its Task 2 label?",
    "options": {
      "A": "Lexical Resource changes to Task Response",
      "B": "Task Achievement changes to Task Response",
      "C": "Coherence and Cohesion changes to Task Response",
      "D": "Grammatical Range and Accuracy changes to Task Response"
    },
    "answer": "B",
    "explanation": "Only the first criterion differs by task: Task Achievement for Task 1 and Task Response for Task 2. The other three criteria keep the same names in both.",
    "id": 754
  },
  {
    "domain": "writing_criteria",
    "question": "Which sentence shows an acceptable use of a complex structure that would be credited under Grammatical Range and Accuracy?",
    "options": {
      "A": "Public transport has improved. Many commuters prefer cars. Cars are comfortable.",
      "B": "Improved public transport and many commuters prefer private car.",
      "C": "Although public transport has improved, many commuters still prefer private cars.",
      "D": "Public transport improving, many commuters prefer the cars still."
    },
    "answer": "C",
    "explanation": "The sentence beginning with Although uses a subordinate clause correctly to link two ideas. One other sentence is accurate but entirely simple, and the rest contain structural errors that do not show range.",
    "id": 755
  },
  {
    "domain": "writing_criteria",
    "question": "A candidate wants to raise the Lexical Resource score. Which approach is most useful?",
    "options": {
      "A": "Using topic-specific words accurately with correct collocation",
      "B": "Replacing common words with rare words whatever their meaning",
      "C": "Copying phrases from the question to stay on topic",
      "D": "Learning long idioms to use in every essay"
    },
    "answer": "A",
    "explanation": "Accurate topic vocabulary and correct collocation show range and control. Forcing rare words in raises error risk, and copying the question or memorised idioms earns little credit.",
    "id": 756
  },
  {
    "domain": "writing_criteria",
    "question": "Which change is most likely to improve Coherence and Cohesion for a candidate whose essay reads as a list of separate sentences?",
    "options": {
      "A": "Increasing the total word count to well above 250 words",
      "B": "Linking ideas with reference words and logical connectors",
      "C": "Writing longer sentences with several subordinate clauses",
      "D": "Adding more advanced vocabulary to every sentence in the text"
    },
    "answer": "B",
    "explanation": "A list-like text lacks links between sentences, so better use of reference and connectors is the direct remedy. Vocabulary, sentence length and total words address other criteria.",
    "id": 757
  },
  {
    "domain": "writing_criteria",
    "question": "What does the descriptor 'may be difficult to read because of faulty punctuation' refer to?",
    "options": {
      "A": "Lower Coherence and Cohesion descriptors that include layout and paragraphing",
      "B": "Lower Grammatical Range and Accuracy descriptors that include punctuation",
      "C": "Lower Lexical Resource descriptors that include word formation and spelling",
      "D": "Lower Task Achievement descriptors that include text length and format"
    },
    "answer": "B",
    "explanation": "Punctuation is part of Grammatical Range and Accuracy, and faulty punctuation features in the lower band descriptors for that criterion.",
    "id": 758
  },
  {
    "domain": "writing_criteria",
    "question": "Which statement about the relationship between Writing Task 1 and Task 2 criteria is correct?",
    "options": {
      "A": "Task 1 is marked on content alone, and Task 2 on language",
      "B": "Task 2 uses different language criteria from those in Task 1",
      "C": "Task 1 uses three criteria and Task 2 uses four",
      "D": "The same four criteria apply, with the first one named differently"
    },
    "answer": "D",
    "explanation": "Both tasks are marked on four criteria, and only Task Achievement and Task Response differ in name. Language criteria are identical.",
    "id": 759
  },
  {
    "domain": "writing_criteria",
    "question": "Which pair of criteria is mainly about HOW the writer says things rather than WHAT the writer says?",
    "options": {
      "A": "Coherence and Cohesion and Task Response",
      "B": "Task Response and Coherence and Cohesion",
      "C": "Task Response and Lexical Resource",
      "D": "Lexical Resource and Grammatical Range and Accuracy"
    },
    "answer": "D",
    "explanation": "Vocabulary and grammar describe the language used, while Task Response concerns ideas and Coherence and Cohesion concerns organisation and linking.",
    "id": 760
  },
  {
    "domain": "writing_criteria",
    "question": "A candidate wrote 'Nowadays, many people are living in cities.' as the first line of every essay they ever practised, regardless of the question. Which risk best describes this habit?",
    "options": {
      "A": "The opening raises Lexical Resource because it contains a time adverb",
      "B": "The opening lowers Coherence and Cohesion because it uses a present tense",
      "C": "The opening is too short, so Task Response will fall to Band 4 or below",
      "D": "The opening may ignore the question, and memorised phrases may be penalised"
    },
    "answer": "D",
    "explanation": "Generic openings that do not fit the prompt can be treated as memorised or irrelevant material. A better start paraphrases the actual question.",
    "id": 761
  },
  {
    "domain": "writing_criteria",
    "question": "In Band 9 for Coherence and Cohesion, how is cohesion described?",
    "options": {
      "A": "Attention to cohesion is so natural that it is almost invisible",
      "B": "Cohesion is accurate, but linking words are noticeable and frequent",
      "C": "Cohesive devices are used in every sentence for clear emphasis",
      "D": "Cohesion is present in paragraphs but weak between sentences"
    },
    "answer": "A",
    "explanation": "At Band 9 cohesion is managed so skilfully that it does not draw attention to itself. Frequent noticeable linkers suggest a lower band.",
    "id": 762
  },
  {
    "domain": "writing_criteria",
    "question": "What does 'range' mean in the criterion name Grammatical Range and Accuracy?",
    "options": {
      "A": "The number of words that the candidate writes in total",
      "B": "The number of different topics that the candidate writes about",
      "C": "The variety of sentence structures a candidate can use",
      "D": "The variety of tenses alone, without considering clause types"
    },
    "answer": "C",
    "explanation": "Range refers to the variety of structures such as complex sentences, passives and conditionals. It is separate from accuracy, which measures errors.",
    "id": 763
  },
  {
    "domain": "writing_criteria",
    "question": "Which feature separates Band 7 from Band 6 in Task Achievement for General Training Task 1?",
    "options": {
      "A": "The letter is longer than 200 words and has four paragraphs",
      "B": "The purpose of the letter is clearly presented and the tone is consistent",
      "C": "The letter has a date at the top and an address for the sender",
      "D": "The letter uses at least five idioms to show natural English"
    },
    "answer": "B",
    "explanation": "Band 7 shows a clear purpose and a consistent tone appropriate to the reader. Length, layout details and idioms are not what separates the bands.",
    "id": 764
  },
  {
    "domain": "writing_criteria",
    "question": "Which description fits an essay that scores Band 6 for Lexical Resource?",
    "options": {
      "A": "It uses vocabulary copied directly from the question and a few memorised phrases",
      "B": "It uses very limited vocabulary and the errors prevent understanding",
      "C": "It uses adequate vocabulary and makes errors that do not impede communication",
      "D": "It uses a wide, natural range and has rare slips in word choice"
    },
    "answer": "C",
    "explanation": "Band 6 allows an adequate range and some errors if the message stays clear. Very limited vocabulary and impeded meaning are lower, and rare slips are higher.",
    "id": 765
  },
  {
    "domain": "writing_criteria",
    "question": "A student asks whether using contractions such as 'don't' and 'it's' in Task 2 will cost marks. What is the best answer?",
    "options": {
      "A": "They suit informal writing, so formal essays should use full forms",
      "B": "They are marked as grammar errors and lose a band each time they appear",
      "C": "They are required in the essay to show natural English style",
      "D": "They are ignored by examiners in every written response"
    },
    "answer": "A",
    "explanation": "Task 2 expects an academic or semi-formal register, so full forms are safer. Contractions are not errors in themselves, but they weaken register awareness.",
    "id": 766
  },
  {
    "domain": "writing_criteria",
    "question": "A Task 2 essay on 'Some people think children should start school at age 4. Others disagree. Discuss both views.' includes two paragraphs for each view and a clear closing opinion. What is a likely strength?",
    "options": {
      "A": "It meets Coherence if each paragraph begins with 'Firstly' or 'Secondly'",
      "B": "It raises Grammatical Range by listing the views as short, simple sentences",
      "C": "It covers all parts of the task by weighing both views and giving a position",
      "D": "It satisfies Lexical Resource by repeating the question words in each paragraph"
    },
    "answer": "C",
    "explanation": "Discussing both views and stating an opinion covers every part of the question, which is a Task Response strength. The other options describe weaker habits.",
    "id": 767
  },
  {
    "domain": "writing_criteria",
    "question": "A candidate lists four causes of a problem in the first body paragraph but explains none of them, then ignores the 'solutions' part of the question. What is the most likely result?",
    "options": {
      "A": "A lowered Coherence mark because the question's solution part reuses the same layout",
      "B": "A lowered Task Response mark because ideas are undeveloped and one part is missing",
      "C": "A lowered Grammatical Range mark because no complex sentences appear in the list",
      "D": "A lowered Lexical Resource mark because the causes are just named, not described"
    },
    "answer": "B",
    "explanation": "Both undeveloped ideas and a missing part of the question are Task Response issues. Lexical and grammatical performance may still be adequate.",
    "id": 768
  },
  {
    "domain": "writing_criteria",
    "question": "An examiner finds that a response contains frequent errors that make it hard to understand some sentences, though the topic is on point. Which criterion would show the biggest drop?",
    "options": {
      "A": "Lexical Resource, because grammar errors are counted in vocabulary",
      "B": "Grammatical Range and Accuracy, because errors make reading harder",
      "C": "Coherence and Cohesion, because errors show a lack of paragraph links",
      "D": "Task Response, because difficulty for the reader means the topic is missed"
    },
    "answer": "B",
    "explanation": "Frequent errors that cause difficulty are described in the lower Grammatical Range and Accuracy bands. The topic itself is still addressed.",
    "id": 769
  },
  {
    "domain": "writing_criteria",
    "question": "In Task 1 for General Training, which three letter types are mentioned in the test format?",
    "options": {
      "A": "Formal, semi-formal and informal letters",
      "B": "Formal, technical and creative letters",
      "C": "Business, academic and personal reports",
      "D": "Complaint, application and invitation reports"
    },
    "answer": "A",
    "explanation": "General Training Task 1 asks for a letter whose tone may be formal, semi-formal or informal depending on the recipient. Academic reports are a separate Task 1 type.",
    "id": 770
  },
  {
    "domain": "writing_task1",
    "question": "An Academic candidate has 20 minutes for Task 1 and finishes the report after 12 minutes. What is the best use of the remaining time?",
    "options": {
      "A": "Rewrite the whole introduction using different words so the report looks more original",
      "B": "Add a paragraph giving personal opinions on why the trend happened in the country shown",
      "C": "Check that the overview is clear, the figures are accurate and the grammar is correct",
      "D": "Start planning the Task 2 essay on the same page so that the time is used well"
    },
    "answer": "C",
    "explanation": "Task 1 rewards accurate reporting and a clear overview, so checking data and language is the best use of time. Opinions about causes are not asked for, and Task 2 planning belongs to its own 40 minutes.",
    "id": 771
  },
  {
    "domain": "writing_task1",
    "question": "The minimum length for IELTS Writing Task 1 is 150 words. A candidate writes 128 words but covers every key feature accurately. What is the likely effect?",
    "options": {
      "A": "The script is not marked until the candidate adds the missing 22 words at the end",
      "B": "No penalty is applied because accuracy of the data matters more than word count",
      "C": "A penalty is applied under Task Achievement because the response is under length",
      "D": "The Lexical Resource band is reduced while the other three criteria stay the same"
    },
    "answer": "C",
    "explanation": "Under-length responses are penalised in Task Achievement, even if the content is accurate. The penalty is not limited to vocabulary, and nothing is added after the test.",
    "id": 772
  },
  {
    "domain": "writing_task1",
    "question": "A bar chart shows that the share of households with a dishwasher rose from 20% in 2000 to 35% in 2020. Which sentence reports the change correctly?",
    "options": {
      "A": "The proportion rose by 15 percentage points, from 20% to 35%, over the two decades",
      "B": "The proportion rose by 15%, from 20% to 35%, over the two decades shown on the chart",
      "C": "The proportion rose by 35 percentage points between the years 2000 and 2020 overall",
      "D": "The proportion doubled from 20% to 35% between the first and the final year recorded"
    },
    "answer": "A",
    "explanation": "A move from 20% to 35% is 15 percentage points, which is a 75% relative increase. Calling it a 15% rise, a 35-point rise or a doubling misreports the figures.",
    "id": 773
  },
  {
    "domain": "writing_task1",
    "question": "In an Academic Task 1 report, where does the overview normally go?",
    "options": {
      "A": "In a new paragraph after the conclusion, using a heading such as Overview in capitals",
      "B": "At the very end of the report, in the same paragraph as the final piece of data",
      "C": "Inside the first body paragraph, mixed in with the specific numbers for each category",
      "D": "After the introduction sentence, or as a separate short paragraph before the detailed data"
    },
    "answer": "D",
    "explanation": "The overview states the main trends or contrasts and is usually placed early, right after the introduction. Placing it with detailed data or after a conclusion weakens clarity, and headings are not used.",
    "id": 774
  },
  {
    "domain": "writing_task1",
    "question": "A candidate begins an Academic Task 1 report with: 'I think the chart is very interesting and shows that people should eat less sugar.' What is the main problem?",
    "options": {
      "A": "It gives a personal opinion and a recommendation, not an objective description of the data",
      "B": "It uses the first person singular, which is acceptable in General Training letters but rare",
      "C": "It repeats the title of the chart word for word, so no paraphrase has been attempted",
      "D": "It is too short as an introduction and needs a second sentence before the overview"
    },
    "answer": "A",
    "explanation": "Academic Task 1 asks for an objective description of the visual. Opinions and advice are off task. The sentence does not copy the title, and its length is not the issue.",
    "id": 775
  },
  {
    "domain": "writing_task1",
    "question": "Which verb pair correctly describes a line that rose, then stayed level for several years?",
    "options": {
      "A": "It fluctuated and then rocketed, remaining at around 40 units from 2008 to 2012",
      "B": "It climbed and then levelled off, staying at around 40 units from 2008 to 2012",
      "C": "It soared and then collapsed, remaining at around 40 units from 2008 to 2012",
      "D": "It dipped and then levelled off, remaining at around 40 units from 2008 to 2012"
    },
    "answer": "B",
    "explanation": "Climbed followed by levelled off matches a rise and then a plateau. The other pairs describe a fall, a collapse or wild movement, which do not match a flat stretch.",
    "id": 776
  },
  {
    "domain": "writing_task1",
    "question": "A line graph shows three lines. Two of them follow a similar upward pattern and the third falls. How should the body paragraphs be organised?",
    "options": {
      "A": "Write one long paragraph about the falling line and skip the two that agree",
      "B": "Describe every year in order, giving the value of each line before moving on",
      "C": "Group the two similar lines in one paragraph and describe the falling line in another",
      "D": "Give each line a separate heading and a bullet list of the numbers beside it"
    },
    "answer": "C",
    "explanation": "Grouping lines by similarity creates logical paragraphs and supports coherence. Listing year by year or using headings and bullets does not fit an academic report.",
    "id": 777
  },
  {
    "domain": "writing_task1",
    "question": "A General Training candidate must write to a landlord whom they have never met to complain about a broken heater. Which opening and closing are correct?",
    "options": {
      "A": "Hi there, ... Best wishes",
      "B": "Dear Sir or Madam, ... With sincere regards",
      "C": "Dear Sir or Madam, ... Yours faithfully",
      "D": "Dear Mr Becker, ... Yours faithfully"
    },
    "answer": "C",
    "explanation": "When the name is unknown, the formal pair is Dear Sir or Madam with Yours faithfully. Yours sincerely goes with a named person, and Hi there is informal.",
    "id": 778
  },
  {
    "domain": "writing_task1",
    "question": "The GT Task 1 prompt asks the candidate to write to a close friend about a holiday plan. Which sentence is best suited to the register?",
    "options": {
      "A": "I am writing to inform you of my forthcoming travel arrangements for the summer.",
      "B": "Please be advised that I intend to take a holiday, and your attendance is requested.",
      "C": "I'm so excited about the trip, and I was wondering if you'd like to come along.",
      "D": "I would be grateful if you could confirm your availability at your earliest convenience."
    },
    "answer": "C",
    "explanation": "A letter to a friend is informal, so contractions and warm, personal language fit. The other sentences are stiff and formal and would sound odd between friends.",
    "id": 779
  },
  {
    "domain": "writing_task1",
    "question": "A GT Task 1 question lists three bullet points to cover in the letter. A candidate writes well about two and omits the third. Which criterion is most directly affected?",
    "options": {
      "A": "Lexical Resource, because the missing bullet lowers the range of vocabulary used",
      "B": "Pronunciation, because the missing point reduces the clarity of the spoken delivery",
      "C": "Grammatical Range and Accuracy, because a bullet point is a type of sentence structure",
      "D": "Task Achievement, because not every bullet point was fully addressed"
    },
    "answer": "D",
    "explanation": "Covering all bullet points is part of Task Achievement. Pronunciation is not assessed in Writing, and vocabulary and grammar scores depend on language, not on coverage.",
    "id": 780
  },
  {
    "domain": "writing_task1",
    "question": "What fraction of the Writing band score comes from Task 1 and what fraction from Task 2?",
    "options": {
      "A": "One third from Task 1 and two thirds from Task 2",
      "B": "One quarter from Task 1 and three quarters from Task 2",
      "C": "Two thirds from Task 1 and one third from Task 2",
      "D": "Half from each task, since both are marked on four criteria"
    },
    "answer": "A",
    "explanation": "Task 2 carries more weight than Task 1, in the ratio of two thirds to one third. Both tasks use four criteria, but they do not count equally.",
    "id": 781
  },
  {
    "domain": "writing_task1",
    "question": "A candidate spends 35 minutes on Task 1 and then has only 25 minutes for Task 2. Why is this a poor strategy?",
    "options": {
      "A": "Task 1 has no word minimum, so extra time spent on it does not improve the score",
      "B": "The two tasks are timed separately by the invigilator, so the plan cannot change",
      "C": "Task 2 is marked first, and an unfinished essay stops the examiner from reading Task 1",
      "D": "Task 2 contributes twice as much to the Writing score, so it needs the longer time"
    },
    "answer": "D",
    "explanation": "Task 2 is weighted twice as heavily, and the suggested split is about 20 and 40 minutes. Task 1 does have a 150-word minimum, and the invigilator does not time the tasks separately.",
    "id": 782
  },
  {
    "domain": "writing_task1",
    "question": "A table shows the number of visitors to four museums in three years. Which opening sentence best paraphrases the question 'The table shows the number of visitors to four museums'?",
    "options": {
      "A": "The table compares how many people visited four different museums in three separate years.",
      "B": "This table is about museums, and I am going to describe it in the following paragraphs.",
      "C": "The table shows the number of visitors to four museums in a certain number of years.",
      "D": "Four museums are shown by the table, with the number of visitors in each of the museums."
    },
    "answer": "A",
    "explanation": "A good introduction restates the prompt with different words and structure while keeping the meaning. The other sentences copy the wording or add filler that gives no information.",
    "id": 783
  },
  {
    "domain": "writing_task1",
    "question": "Which feature is most suitable for an overview of a line graph showing smartphone sales in five countries over ten years?",
    "options": {
      "A": "The graph has five lines in different colours and a vertical axis marked in millions",
      "B": "Smartphones are popular because they are cheap and offer many useful applications",
      "C": "Sales rose in all five countries, with the steepest growth in the final three years",
      "D": "In 2015 sales in the second country were 12 million, compared with 9 million in 2014"
    },
    "answer": "C",
    "explanation": "An overview summarises the main trends without detailed numbers. Specific figures belong in body paragraphs, and describing colours or explaining causes does not help.",
    "id": 784
  },
  {
    "domain": "writing_task1",
    "question": "An Academic candidate is shown a diagram of how paper is recycled, with seven stages. How should the process be described?",
    "options": {
      "A": "With a numbered list of the stages and no complete sentences, to save time",
      "B": "In order, using sequencing language and mostly the present simple passive",
      "C": "By focusing on the first and the last stage and leaving the middle ones out",
      "D": "As a story in the past tense, starting with the first time paper was recycled"
    },
    "answer": "B",
    "explanation": "Process descriptions follow the sequence with linking words and usually the passive voice. A narrative past tense, list notes or missing stages do not meet the task.",
    "id": 785
  },
  {
    "domain": "writing_task1",
    "question": "A map task shows a village in 1990 and today. What is the best focus for the overview?",
    "options": {
      "A": "The main changes overall, such as more housing and less farmland",
      "B": "An explanation of why the council approved the new buildings in the first place",
      "C": "A prediction of how the village will look in fifty years' time",
      "D": "A list of every street name shown on both of the maps in alphabetical order"
    },
    "answer": "A",
    "explanation": "Map comparisons require reporting the main changes. Predictions and reasons are not shown on the map, and listing every street is a detail, not an overview.",
    "id": 786
  },
  {
    "domain": "writing_task1",
    "question": "Which phrase is the most accurate for describing the figure 49.8% in a pie chart?",
    "options": {
      "A": "Over half",
      "B": "Almost half",
      "C": "Exactly one half",
      "D": "Roughly a third"
    },
    "answer": "B",
    "explanation": "49.8% is just below 50%, so almost half is accurate. Over half is too high, a third is too low, and exactly one half ignores the small gap.",
    "id": 787
  },
  {
    "domain": "writing_task1",
    "question": "A candidate writes: 'The number of users increased dramatically then it went down slowly.' Which correction improves cohesion and accuracy most?",
    "options": {
      "A": "The number of users was increasing dramatically then it was going down slow.",
      "B": "The users' number increased dramatically then it went slow down in the end.",
      "C": "The number of users increase dramatically, then they went down slowly after.",
      "D": "The number of users increased dramatically and then declined slowly."
    },
    "answer": "D",
    "explanation": "The corrected version keeps parallel verbs and uses 'and then' with the adverb in the right form. The others contain wrong verb forms, word order or adjective-adverb errors.",
    "id": 788
  },
  {
    "domain": "writing_task1",
    "question": "In a table of unemployment rates, one country's figure is 8.1% and another's is 4.0%. Which comparison is correct?",
    "options": {
      "A": "The first rate was about twice as high as the second",
      "B": "The first rate was roughly half as high as the second",
      "C": "The first rate was 4.1 times the size of the second",
      "D": "The first rate was four times higher than the second"
    },
    "answer": "A",
    "explanation": "8.1 divided by 4.0 is just over 2, so roughly twice as high is right. The other statements reverse the ratio or use the wrong multiplier.",
    "id": 789
  },
  {
    "domain": "writing_task1",
    "question": "A GT candidate writes a letter to a manager with a complaint about a delayed delivery. Which register is expected?",
    "options": {
      "A": "Semi-formal, with first names and a long personal story about the candidate's week",
      "B": "Informal, with slang and jokes to keep the manager interested in the problem",
      "C": "Very emotional, using strong words to show how angry the customer feels",
      "D": "Formal, with polite but direct language and a clear request for action"
    },
    "answer": "D",
    "explanation": "A complaint to a manager is formal and focused on a clear request. Slang, first names and emotional language lower the appropriate tone.",
    "id": 790
  },
  {
    "domain": "writing_task1",
    "question": "What is the purpose of the first sentence of a GT letter such as 'I am writing to ask about the evening course in photography'?",
    "options": {
      "A": "It shows the examiner that the candidate has memorised a template for letters",
      "B": "It gives the writer's full address, which is required in the body of the letter",
      "C": "It replaces the greeting, so that no Dear line is needed at the top of the page",
      "D": "It states the reason for the letter immediately, which helps the reader follow the message"
    },
    "answer": "D",
    "explanation": "Letters open with the purpose to make the message clear. Addresses are not required, the greeting is still needed, and a natural opening is not a memorised template.",
    "id": 791
  },
  {
    "domain": "writing_task1",
    "question": "A candidate has memorised a full Task 1 introduction and uses it for any chart. How is this treated by examiners?",
    "options": {
      "A": "It is accepted if the sentence is longer than two lines and well punctuated",
      "B": "Memorised material is not credited and may be seen as irrelevant to the task",
      "C": "It earns extra credit for Lexical Resource because the language is accurate",
      "D": "It raises the Coherence and Cohesion band, since the structure looks organised"
    },
    "answer": "B",
    "explanation": "Memorised text is disregarded by examiners, and a response that is mostly memorised can score very low under Task Achievement. It does not raise any criterion.",
    "id": 792
  },
  {
    "domain": "writing_task1",
    "question": "A bar chart shows exports in 2010 (18 billion) and 2020 (27 billion). What is the percentage increase?",
    "options": {
      "A": "67%",
      "B": "9%",
      "C": "33.3%",
      "D": "50%"
    },
    "answer": "D",
    "explanation": "The rise is 9 billion, and 9 divided by 18 is 0.5, so the increase is 50%. Nine is the absolute change, 33% divides by the later figure, and 67% is a miscalculation.",
    "id": 793
  },
  {
    "domain": "writing_task1",
    "question": "A line graph shows a value of 60 in 2005, 45 in 2010 and 45 in 2015. Which description is accurate?",
    "options": {
      "A": "It fell from 60 to 45 between 2005 and 2010 and then rose gradually until 2015",
      "B": "It fell from 60 to 45 between 2005 and 2010 and then stayed stable until 2015",
      "C": "It rose from 45 to 60 between 2005 and 2010 and then fell back by 2015",
      "D": "It remained stable at 60 until 2010 and then dropped to 45 by 2015"
    },
    "answer": "B",
    "explanation": "The values show a drop followed by no change. Rising again, a late fall or a reversed pattern do not match the figures.",
    "id": 794
  },
  {
    "domain": "writing_task1",
    "question": "Which linking word best completes the sentence: 'Sales of tablets rose sharply; ____, laptop sales fell.'?",
    "options": {
      "A": "for instance",
      "B": "in contrast",
      "C": "therefore",
      "D": "as a result of this"
    },
    "answer": "B",
    "explanation": "The two trends move in opposite directions, so in contrast is the right link. The other connectors suggest cause, example or consequence, which are not supported.",
    "id": 795
  },
  {
    "domain": "writing_task1",
    "question": "An Academic candidate writes 'In conclusion, the government should build more public transport' at the end of a Task 1 report on bus use. What is wrong?",
    "options": {
      "A": "It adds a recommendation not supported by the task, which only asks for a description of data",
      "B": "A conclusion is not allowed in Task 1, so the sentence should be placed before the introduction",
      "C": "The word should is a modal verb and is not suitable for any kind of academic writing",
      "D": "The sentence is too short, so it needs two further sentences to become a full paragraph"
    },
    "answer": "A",
    "explanation": "Task 1 does not ask for recommendations. A brief summary can be acceptable, but advice is off task. The modal verb is not the issue and length is not the problem.",
    "id": 796
  },
  {
    "domain": "writing_task1",
    "question": "Which of the following is a suitable way to avoid repeating 'increase' throughout a report?",
    "options": {
      "A": "Repeat increase in each sentence to keep the meaning identical across the report",
      "B": "Use nouns such as increase in place of verbs, so that no verbs need to be repeated",
      "C": "Replace increase with a different word each time, even if it changes the meaning",
      "D": "Use varied vocabulary such as rise, grow, climb and go up, with accurate collocations"
    },
    "answer": "D",
    "explanation": "Range of accurate synonyms supports Lexical Resource. Replacing words without regard to meaning causes errors, and repeating one word limits the range.",
    "id": 797
  },
  {
    "domain": "writing_task1",
    "question": "A candidate describes a pie chart with the sentence 'Rent takes up 30% of the budget, which is the biggest slice because people want nice homes.' What is the main concern?",
    "options": {
      "A": "Percentages are not allowed to be used in sentences about pie charts under any criteria",
      "B": "Rent should be written in capital letters when a category from the chart is mentioned",
      "C": "The sentence is too long, and a limit of ten words applies to sentences in Task 1",
      "D": "The explanation of why people want nice homes is speculation not supported by the chart"
    },
    "answer": "D",
    "explanation": "Reasons not given in the data are speculation and are not part of an objective report. There is no restriction on percentages, sentence length limits or capitalisation of categories.",
    "id": 798
  },
  {
    "domain": "writing_task1",
    "question": "The prompt for a GT letter says 'Write to a friend and invite them to your wedding. Give details of the date and place, and suggest how they can travel.' Which closing is appropriate?",
    "options": {
      "A": "With kind regards from the management of the venue and its staff, Mia",
      "B": "I look forward to receiving your written confirmation. Yours sincerely, Ms Hartmann",
      "C": "Hope to see you there, and let me know if you need help travelling. Love, Mia",
      "D": "Yours faithfully, Mia Hartmann, Event Coordinator at the venue office"
    },
    "answer": "C",
    "explanation": "An invitation to a friend ends with a warm, informal sign-off such as Love. Formal closings with surnames or titles do not match the register.",
    "id": 799
  },
  {
    "domain": "writing_task1",
    "question": "Two charts are shown: one for 1990 and one for 2020. Where should the comparison between the years be made?",
    "options": {
      "A": "Outside the text, in a table drawn by the candidate in the margin of the page",
      "B": "In a closing sentence, after each chart has been described on its own",
      "C": "Throughout the body, with the main contrast stated in the overview",
      "D": "In the introduction, before any figures have been presented to the reader"
    },
    "answer": "C",
    "explanation": "Comparisons should run through the report and be summarised in the overview. Saving them for a last sentence or the introduction weakens the structure, and tables of the candidate's own are not required.",
    "id": 800
  },
  {
    "domain": "writing_task1",
    "question": "A candidate writes a Task 1 response of 210 words and a Task 2 response of 240 words. What can be said about word counts?",
    "options": {
      "A": "Task 2 meets the minimum because the total across both tasks exceeds 400 words",
      "B": "Both are under length because the two tasks have a combined minimum of 500 words",
      "C": "Task 1 meets the minimum, but Task 2 falls under its minimum of 250 words and may be penalised",
      "D": "Both meet the minimum because the average of 210 and 240 is above 150"
    },
    "answer": "C",
    "explanation": "Task 1 needs at least 150 words and Task 2 needs at least 250, each counted separately. 240 is short of 250, so a penalty is possible.",
    "id": 801
  },
  {
    "domain": "writing_task1",
    "question": "A table shows average monthly rents in three cities. The candidate writes 'City A is more expensive than City B, which is more expensive than City C.' What skill does this show?",
    "options": {
      "A": "Using the passive voice to describe the stages of a manufacturing process",
      "B": "Using a conditional sentence to show an unreal situation in the past",
      "C": "Using reported speech to give the opinion of the person who made the table",
      "D": "Using comparative structures to rank items from the data"
    },
    "answer": "D",
    "explanation": "The sentence ranks three items with comparatives. It has no conditional, passive or reported speech.",
    "id": 802
  },
  {
    "domain": "writing_task1",
    "question": "Which feature is the best choice to include in the overview of a bar chart comparing the leisure activities of men and women?",
    "options": {
      "A": "The writer's opinion on whether men or women have healthier hobbies",
      "B": "The activity with the biggest gender difference and the one that is similar for both",
      "C": "A description of the colours used for the bars representing men and women",
      "D": "The exact percentage of men who prefer each activity in the second category"
    },
    "answer": "B",
    "explanation": "Overviews highlight key contrasts and similarities. Exact numbers and colours are details, and opinions do not belong in Task 1.",
    "id": 803
  },
  {
    "domain": "writing_task1",
    "question": "A letter task asks the candidate to 'explain what happened and say what you would like the company to do'. How should the body be organised?",
    "options": {
      "A": "A list of bullet points with a title for each point, written in capitals",
      "B": "A single sentence covering the events, followed by a paragraph about the company's history",
      "C": "One long paragraph that mixes the events with the request and a thank-you",
      "D": "One paragraph explaining the events and another stating the action requested"
    },
    "answer": "D",
    "explanation": "Matching paragraphs to the bullet points creates a clear, organised letter. A single block, bullets or irrelevant history reduce coherence and task coverage.",
    "id": 804
  },
  {
    "domain": "writing_task1",
    "question": "A candidate describes a table by listing every number in the order shown, without grouping or comparing. Which criterion is lowered the most?",
    "options": {
      "A": "Grammatical Range, because tables do not allow complex sentences to be written",
      "B": "Lexical Resource, because numbers cannot count as vocabulary in this assessment",
      "C": "Pronunciation, because the numbers are not spoken aloud during the writing test",
      "D": "Task Achievement, because key features are not selected or highlighted"
    },
    "answer": "D",
    "explanation": "Task 1 requires selecting and highlighting key features. Listing every number is a common cause of a lower Task Achievement band. Pronunciation is not assessed in Writing.",
    "id": 805
  },
  {
    "domain": "writing_task1",
    "question": "What is the correct form: 'The graph shows that the number of cars ____ steadily since 2000.'?",
    "options": {
      "A": "was risen",
      "B": "have rose",
      "C": "is rising up",
      "D": "has risen"
    },
    "answer": "D",
    "explanation": "The present perfect with a singular subject, has risen, links the past to now with 'since'. The other forms contain agreement or verb-form errors.",
    "id": 806
  },
  {
    "domain": "writing_task1",
    "question": "A candidate has 150 words in a Task 1 report but copies two whole sentences from the question paper. How are copied phrases treated?",
    "options": {
      "A": "They are ignored for the word total but earn a bonus for accuracy",
      "B": "They are counted and also awarded credit under Lexical Resource",
      "C": "They are not counted in the word total at marking",
      "D": "They are counted but are replaced by a lower grammar score"
    },
    "answer": "C",
    "explanation": "Words copied from the task are not counted in assessing the response, which can leave it under length. They earn no credit for vocabulary or accuracy.",
    "id": 807
  },
  {
    "domain": "writing_task1",
    "question": "In an Academic report on a process diagram of how cheese is made, which sentence is best?",
    "options": {
      "A": "First, heat the milk and then add bacteria, so that the thickening can start.",
      "B": "First, the milk is heated, and then bacteria are added to start the thickening.",
      "C": "First, we heat the milk, and then we are adding bacteria to start the thickening.",
      "D": "First, the milk was heated by me, and then bacteria are added to thicken it."
    },
    "answer": "B",
    "explanation": "A process report is impersonal and usually passive. The first answer uses a consistent passive and a clear sequence. The others use first person, mixed tenses or instructions.",
    "id": 808
  },
  {
    "domain": "writing_task1",
    "question": "A line graph covers 1980 to 2020, and the final two sentences of the overview predict what will happen in 2030. What is the likely effect?",
    "options": {
      "A": "The prediction is required, since every overview needs a forward-looking sentence",
      "B": "The prediction improves the band because it shows advanced future tenses",
      "C": "The prediction is not based on the data and does not add to the overview",
      "D": "The prediction is allowed if it contains at least two numbers from the graph"
    },
    "answer": "C",
    "explanation": "Predictions go beyond the data and are not expected. They do not raise the score, and a numerical rule for predictions does not exist.",
    "id": 809
  },
  {
    "domain": "writing_task1",
    "question": "A candidate is describing a pie chart with the categories 40%, 30%, 20% and 10%. Which statement gives the most useful comparison?",
    "options": {
      "A": "The largest category was twice as big as the 20% category and four times the smallest",
      "B": "The pie chart has four slices, and each one is a different size from the others",
      "C": "The 10% slice was shown in the top right corner, next to the legend",
      "D": "The slices add up to 100%, which is a typical feature of any pie chart"
    },
    "answer": "A",
    "explanation": "Comparing proportions using the data is the key skill. Counting slices or noting that percentages total 100 are obvious points, and position in the picture is not a data feature.",
    "id": 810
  },
  {
    "domain": "writing_task1",
    "question": "Which of these Task 1 introductions is the most appropriate?",
    "options": {
      "A": "Electricity is a form of energy that is produced in power stations around the world.",
      "B": "The graph is about electricity and shows four lines in colours of red, blue, green and black.",
      "C": "The line graph illustrates how electricity use changed in four countries between 1990 and 2015.",
      "D": "I am going to tell you about electricity use, which is a very important topic today."
    },
    "answer": "C",
    "explanation": "A good introduction restates what the visual shows, the countries and the time period. The other options are personal, general or describe appearance rather than content.",
    "id": 811
  },
  {
    "domain": "writing_task1",
    "question": "A candidate describes a rise from 12% to 24% and writes 'The proportion rose twofold.' Is this acceptable?",
    "options": {
      "A": "Yes, because the figure doubled from 12% to 24%",
      "B": "Yes, but the candidate then has to list the first and the last values again",
      "C": "No, because the rise was 12 percentage points and not a multiple",
      "D": "No, because twofold is used for numbers above 100 in academic writing"
    },
    "answer": "A",
    "explanation": "24 is double 12, so twofold or doubled is correct. A rise of 12 points can also be mentioned, but the multiple is accurate too.",
    "id": 812
  },
  {
    "domain": "writing_task1",
    "question": "In a GT letter, the third bullet asks the writer to 'suggest a time to meet'. Which sentence addresses it?",
    "options": {
      "A": "Would Thursday at about three o'clock suit you for a short meeting?",
      "B": "I met a colleague last Thursday, and we spoke for around three hours.",
      "C": "Meetings are common in most workplaces and are often held in the afternoon.",
      "D": "Thursday is the fifth day of the week and comes after Wednesday."
    },
    "answer": "A",
    "explanation": "Making a concrete suggestion for a time answers the bullet. The other sentences are about meetings in general, a past event, or a calendar fact.",
    "id": 813
  },
  {
    "domain": "writing_task1",
    "question": "A Task 1 candidate uses 'the figure for tea consumption' five times in one paragraph. Which solution is best?",
    "options": {
      "A": "Delete the noun phrase and leave the subject of the sentence blank",
      "B": "Replace each phrase with a different noun, whatever it means",
      "C": "Use pronouns and synonyms such as it or this category, keeping the meaning clear",
      "D": "Keep the phrase, since repeating key terms makes the response more precise"
    },
    "answer": "C",
    "explanation": "Reference words and accurate synonyms improve cohesion and vocabulary range. Blank subjects or random nouns produce errors, and heavy repetition limits the score.",
    "id": 814
  },
  {
    "domain": "writing_task1",
    "question": "A bar chart shows that sales in Q1 were 40, in Q2 were 60, in Q3 were 50, and in Q4 were 70. Which statement is accurate?",
    "options": {
      "A": "Sales rose steadily in every quarter and ended at the same level as in Q2",
      "B": "Sales fluctuated during the year but ended at their highest point in the fourth quarter",
      "C": "Sales fell during the year and reached their lowest point in the fourth quarter",
      "D": "Sales stayed the same from the second quarter to the final quarter of the year"
    },
    "answer": "B",
    "explanation": "The figures went up, down, then up again, ending at 70, the maximum. A steady rise, a fall or a flat line do not fit.",
    "id": 815
  },
  {
    "domain": "writing_task1",
    "question": "Which sentence is best for a General Training letter to a neighbour you know well, apologising for a noisy party?",
    "options": {
      "A": "I wish to express my sincere regret for the disturbance caused on the evening in question.",
      "B": "Apologies are hereby offered regarding the noise, which was regrettable and unintended.",
      "C": "I'm really sorry about the noise on Saturday, and I'll make sure it doesn't happen again.",
      "D": "We apologise for any inconvenience and thank you for your patience in this matter."
    },
    "answer": "C",
    "explanation": "Between neighbours who know each other, a warm and informal tone fits. The other sentences are legal or corporate in style.",
    "id": 816
  },
  {
    "domain": "writing_task1",
    "question": "Which type of visual is most likely to require the language of sequence such as 'after that' and 'finally'?",
    "options": {
      "A": "A table comparing average salaries in six countries",
      "B": "A diagram showing how a product is manufactured",
      "C": "A bar chart comparing exam results of two classes",
      "D": "A pie chart showing how a budget is divided"
    },
    "answer": "B",
    "explanation": "A process diagram has stages, so sequence language is needed. Tables, pie charts and bar charts call for comparison language.",
    "id": 817
  },
  {
    "domain": "writing_task1",
    "question": "A candidate reports 'In 2010, 15% of people used buses, whereas 40% used cars.' Which function does 'whereas' perform?",
    "options": {
      "A": "It introduces a contrast between two pieces of data in one sentence",
      "B": "It shows that the buses and the cars had an equal share of travellers",
      "C": "It begins a conclusion that sums up the whole of the report",
      "D": "It adds a reason why buses were less popular than cars in 2010"
    },
    "answer": "A",
    "explanation": "Whereas signals contrast. It does not give causes, show equality or conclude a text.",
    "id": 818
  },
  {
    "domain": "writing_task1",
    "question": "What is the best way to deal with a Task 1 chart that contains many small categories, for example 12 data points on a pie chart?",
    "options": {
      "A": "Select and compare the main features, and group or summarise the smaller details",
      "B": "Mention every category in order, even if that makes the report longer than needed",
      "C": "Ignore the chart and write about the general topic from personal experience",
      "D": "Describe the smallest category, because it is the most unusual one"
    },
    "answer": "A",
    "explanation": "Good reports select and summarise key features rather than listing everything. Writing about the smallest item or ignoring the data fails the task.",
    "id": 819
  },
  {
    "domain": "writing_task1",
    "question": "Which of these verb tenses is the most likely for describing a graph of data from 1995 to 2005?",
    "options": {
      "A": "The simple past, for example 'sales increased'",
      "B": "The future perfect, for example 'sales will have increased'",
      "C": "The past perfect continuous, for example 'sales had been increasing'",
      "D": "The present continuous, for example 'sales are increasing'"
    },
    "answer": "A",
    "explanation": "A graph with completed past years is described mainly in the simple past. The other tenses do not fit a closed period with finished data.",
    "id": 820
  },
  {
    "domain": "writing_task1",
    "question": "A GT candidate writes the bullet answers in the letter but begins each paragraph with a different, unrelated greeting. What criterion is most affected?",
    "options": {
      "A": "Grammatical Range, because a greeting is a type of conditional sentence",
      "B": "Coherence and Cohesion, as the greetings break the flow of the letter",
      "C": "Pronunciation, because greetings are spoken more than they are written",
      "D": "Lexical Resource, since greetings count as examples of rare vocabulary"
    },
    "answer": "B",
    "explanation": "Repeated, unrelated greetings disrupt organisation and flow. That falls under Coherence and Cohesion.",
    "id": 821
  },
  {
    "domain": "writing_task1",
    "question": "Which opening line suits a semi-formal letter to a teacher you know slightly, asking for a reference?",
    "options": {
      "A": "Dear Ms Weber, I hope you are well, and I'm writing to ask a favour.",
      "B": "To whom it may concern, a reference is required for my application.",
      "C": "Hi Anna, hope all is great, just wanted to ask you something quick!",
      "D": "Dear Sir or Madam, I wish to make an application for a reference letter."
    },
    "answer": "A",
    "explanation": "A semi-formal tone mixes polite language with a named greeting. The other options are too formal, too casual or impersonal.",
    "id": 822
  },
  {
    "domain": "writing_task1",
    "question": "The statement 'The number of tourists remained constant between 2012 and 2016' means what?",
    "options": {
      "A": "The figure fell sharply during those years before returning",
      "B": "The figure grew slowly during those years but did not fall",
      "C": "The figure stayed at about the same level during those years",
      "D": "The figure was recorded at the start of the period and then not again"
    },
    "answer": "C",
    "explanation": "Remained constant means no significant change. Slow growth, falls or missing data are different meanings.",
    "id": 823
  },
  {
    "domain": "writing_task1",
    "question": "A candidate writes only 90 words for Task 1 and spends the rest of the time on a longer Task 2. What is the effect on the Writing mark?",
    "options": {
      "A": "Task 1 is not marked, and Task 2 counts for the full Writing result",
      "B": "Task 1 is marked at half value, and Task 2 is marked at half value",
      "C": "Task 1 is not penalised, since the word minimum applies to Task 2 in the exam",
      "D": "Task 1 is penalised for being under length, and it still counts for one third of Writing"
    },
    "answer": "D",
    "explanation": "Task 1 still contributes one third, and a very short response is penalised for Task Achievement. Both tasks have minimums.",
    "id": 824
  },
  {
    "domain": "writing_task1",
    "question": "A table has a blank cell for 2005 in one column. How should the candidate handle it?",
    "options": {
      "A": "Describe the empty cell as a drop to zero in that year",
      "B": "Note that the 2005 figure is missing, then report the rest",
      "C": "Ignore the whole table because the data is incomplete",
      "D": "Invent a likely figure based on the trend in the other years"
    },
    "answer": "B",
    "explanation": "Report only what is shown and note missing data if relevant. Inventing or misreading data is inaccurate.",
    "id": 825
  },
  {
    "domain": "writing_task1",
    "question": "Which word best fills the gap: 'The population showed a ____ increase, from 5.0 million to 5.1 million.'?",
    "options": {
      "A": "sharp",
      "B": "slight",
      "C": "tremendous",
      "D": "dramatic"
    },
    "answer": "B",
    "explanation": "A change of 0.1 million is small, so slight is accurate. The other adjectives describe large changes.",
    "id": 826
  },
  {
    "domain": "writing_task1",
    "question": "A formal letter to a hotel manager ends with 'Yours faithfully'. Which signature line fits?",
    "options": {
      "A": "A nickname, such as Jo-Jo",
      "B": "A full name, such as Jonas Keller",
      "C": "A blank line, since the signature is optional",
      "D": "A first name, such as Jonas"
    },
    "answer": "B",
    "explanation": "A formal letter closes with the full name. A first name or nickname is too informal, and omitting the name leaves the letter incomplete.",
    "id": 827
  },
  {
    "domain": "writing_task1",
    "question": "Which is the best sentence to start the second body paragraph of a Task 1 report?",
    "options": {
      "A": "In my opinion, the second category is more important.",
      "B": "Now I will finish by saying that I enjoyed this chart.",
      "C": "Another thing is that charts are very useful for learners.",
      "D": "Next, the second category shows a more varied picture."
    },
    "answer": "D",
    "explanation": "A transition that introduces the next set of data supports cohesion. The others are personal, off-topic or general comments.",
    "id": 828
  },
  {
    "domain": "writing_task1",
    "question": "The wording 'the percentage of men who smoked dropped from 28% to 19%' contains which kind of precision?",
    "options": {
      "A": "An opinion about the reason for the fall in smoking",
      "B": "A definition of the word smoker in a medical sense",
      "C": "Accurate reporting of the start and end figures of a change",
      "D": "A prediction of the future rate of smoking in the population"
    },
    "answer": "C",
    "explanation": "Reporting start and end values is accurate data description. No opinion, prediction or definition appears.",
    "id": 829
  },
  {
    "domain": "writing_task1",
    "question": "A bar chart has two sets of bars, one for 2010 and one for 2020, across five regions. What is the most efficient body structure?",
    "options": {
      "A": "Describe all of 2010 first, then all of 2020, without comparing",
      "B": "Group the regions that rose and those that fell, giving both years each time",
      "C": "Describe each region in a separate paragraph, for a total of five paragraphs",
      "D": "Write one sentence per bar, using the same sentence pattern for every one"
    },
    "answer": "B",
    "explanation": "Grouping by trend creates comparisons and a logical structure. Separate paragraphs or one sentence per bar become a list.",
    "id": 830
  },
  {
    "domain": "writing_task1",
    "question": "A map shows a school with a playground to the east of the building in 2000. Today the building has been extended to the north and a car park stands where the playground was. Which description of the change is accurate?",
    "options": {
      "A": "The playground and the car park both stand beside the building today",
      "B": "The school was demolished and the playground was extended to the west",
      "C": "The playground was replaced by a car park, and the building was extended to the north",
      "D": "The playground was kept, and the building was moved to the west"
    },
    "answer": "C",
    "explanation": "Matching what changed on the map is the key skill. The playground became a car park and the building grew northward, while the other descriptions contradict the changes shown.",
    "id": 831
  },
  {
    "domain": "writing_task1",
    "question": "An Academic Task 1 asks for 'at least 150 words'. Is there an upper limit on the number of words?",
    "options": {
      "A": "There is no strict maximum, but time is limited and extra detail can reduce focus",
      "B": "Yes, the upper limit is 250 words, the same as the Task 2 minimum",
      "C": "No, and extra words are rewarded with a higher Lexical Resource band",
      "D": "Yes, the examiner stops reading at 200 words and ignores the rest"
    },
    "answer": "A",
    "explanation": "There is no fixed maximum, but time and focus limit the length. Examiners do not stop at a set number, and extra words earn no reward.",
    "id": 832
  },
  {
    "domain": "writing_task1",
    "question": "A candidate begins a GT letter with a clear purpose, but then adds a paragraph about their weekend that has nothing to do with the bullets. What is the likely effect?",
    "options": {
      "A": "The extra paragraph raises Task Achievement, as it shows a wide range of ideas",
      "B": "The irrelevant material does not help Task Achievement and may weaken focus",
      "C": "The extra paragraph is penalised under Pronunciation for being unrelated",
      "D": "The extra paragraph is ignored, so it has no effect on any criterion"
    },
    "answer": "B",
    "explanation": "Irrelevant content does not meet the task and can lower Task Achievement or Coherence. Pronunciation is not assessed in Writing.",
    "id": 833
  },
  {
    "domain": "writing_task1",
    "question": "In which situation is a General Training letter most likely to be written in a semi-formal tone?",
    "options": {
      "A": "Writing to a colleague you know a little, asking to swap a shift",
      "B": "Writing to a government office about a legal matter involving a fine",
      "C": "Writing to your best friend about plans for the weekend",
      "D": "Writing to an unknown company director to apply for a job"
    },
    "answer": "A",
    "explanation": "A colleague you know slightly calls for a polite but relaxed tone. Government and unknown directors need formal language, and a best friend needs informal.",
    "id": 834
  },
  {
    "domain": "writing_task1",
    "question": "A line graph shows two lines that cross in 2012. Which sentence reports this accurately?",
    "options": {
      "A": "The lines did not meet, as the first line stayed above the second one",
      "B": "Until 2012 the first line was higher, but after that point the second line overtook it",
      "C": "Until 2012 the second line was higher, and it stayed higher until the end",
      "D": "Until 2012 both lines were equal, and after 2012 they both fell together"
    },
    "answer": "B",
    "explanation": "A crossing means the order of the lines changed. The other options misstate the order or deny the crossing.",
    "id": 835
  },
  {
    "domain": "writing_task1",
    "question": "A candidate writes 'Cars is the most popular way to travel.' What type of error is it?",
    "options": {
      "A": "A spelling error, because the word cars should have a capital letter",
      "B": "A vocabulary error, because popular is not a suitable adjective for travel",
      "C": "A punctuation error, because a comma is needed after the word cars",
      "D": "A subject-verb agreement error, since the plural subject needs 'are' or the noun should be singular"
    },
    "answer": "D",
    "explanation": "The plural noun cars does not agree with is. This error affects Grammatical Range and Accuracy. Punctuation, capitals and the adjective are not the main problem.",
    "id": 836
  },
  {
    "domain": "writing_task1",
    "question": "Which of the following can be used to show a figure that stayed at the top of the range for a period?",
    "options": {
      "A": "It stabilised at a low of 90 in 2014 and then went higher for two years",
      "B": "It plunged to 90 in 2014 and remained at that level for two years",
      "C": "It reached a trough of 90 in 2014 and remained at that level for two years",
      "D": "It reached a peak of 90 in 2014 and remained at that level for two years"
    },
    "answer": "D",
    "explanation": "Peak means the highest point, and 'remained at that level' shows stability. A trough is the lowest point, and the other options conflict.",
    "id": 837
  },
  {
    "domain": "writing_task1",
    "question": "When is it suitable to use 'Dear Sir or Madam' in a GT letter?",
    "options": {
      "A": "When writing to a company or a person with no name given",
      "B": "When writing to a family member whose name is known",
      "C": "When writing to a person whose name is clearly given in the prompt",
      "D": "When writing to a friend who lives in a different country"
    },
    "answer": "A",
    "explanation": "Dear Sir or Madam is used when the recipient is unknown. For named people or friends, the name is used.",
    "id": 838
  },
  {
    "domain": "writing_task1",
    "question": "A table shows hours of study per week: Group A 14, Group B 21, Group C 7. Which statement is correct?",
    "options": {
      "A": "Group B studied three times as many hours as Group C",
      "B": "Group A studied three times as many hours as Group C",
      "C": "Group C studied half as many hours as Group A and Group B together",
      "D": "Group B studied twice as many hours as Group A"
    },
    "answer": "A",
    "explanation": "21 divided by 7 is 3. Group A is 14, which is twice Group C. Group B is 1.5 times Group A. Group C is 7, compared with 35 for A and B together.",
    "id": 839
  },
  {
    "domain": "writing_task1",
    "question": "A candidate must choose a verb for a line that went from 80 down to 20 in a single year. Which choice best matches the change?",
    "options": {
      "A": "It levelled off from 80 to 20 within one year",
      "B": "It plunged from 80 to 20 within one year",
      "C": "It dipped slightly from 80 to 20 within one year",
      "D": "It edged down from 80 to 20 within one year"
    },
    "answer": "B",
    "explanation": "A drop of 60 units in one year is very large, so plunged is accurate. Dipped slightly, levelled off and edged down describe small or no change.",
    "id": 840
  },
  {
    "question": "An essay prompt reads: 'Some people think universities should teach practical skills. Others believe academic knowledge is more valuable. Discuss both views and give your own opinion.' Which essay type is this?",
    "options": {
      "A": "Problem and solution essay",
      "B": "Discussion essay with an opinion",
      "C": "Two-part direct question essay",
      "D": "Advantages and disadvantages essay"
    },
    "answer": "B",
    "explanation": "The words discuss both views and give your opinion mark a discussion essay. The opinion must be clear in the conclusion and ideally in the introduction.",
    "domain": "writing_task2",
    "id": 841
  },
  {
    "question": "A prompt says: 'In many cities, traffic is a serious problem. What are the causes, and what can be done?' How many main ideas should the essay cover?",
    "options": {
      "A": "The writer's personal commuting story",
      "B": "One solution without causes",
      "C": "Causes of traffic with a brief mention of fixes",
      "D": "Causes and solutions, each developed"
    },
    "answer": "D",
    "explanation": "The prompt has two parts, so the essay needs to address both. A partial answer lowers the Task Response band.",
    "domain": "writing_task2",
    "id": 842
  },
  {
    "question": "Which statement best describes the weight of Writing Task 2 in the Writing band?",
    "options": {
      "A": "It counts the same as Task 1",
      "B": "It counts for twice as much as Task 1",
      "C": "It counts half as much as Task 1",
      "D": "It is not scored separately"
    },
    "answer": "B",
    "explanation": "Task 2 carries more weight, about two thirds of the Writing score. Spending time on it matters.",
    "domain": "writing_task2",
    "id": 843
  },
  {
    "question": "What is the minimum word count for Task 2?",
    "options": {
      "A": "200 words",
      "B": "250 words",
      "C": "150 words",
      "D": "300 words"
    },
    "answer": "B",
    "explanation": "Task 2 requires at least 250 words. Task 1 has a lower minimum of 150 words.",
    "domain": "writing_task2",
    "id": 844
  },
  {
    "question": "A candidate writes 190 words for Task 2 and ends the essay well. What is the likely consequence?",
    "options": {
      "A": "No penalty if the ideas are well developed and clearly linked",
      "B": "The essay is marked on grammar alone",
      "C": "A penalty in Task 1 instead",
      "D": "A penalty in Task Response for being under length"
    },
    "answer": "D",
    "explanation": "Essays under the minimum are penalised in Task Response. A good ending does not remove that penalty.",
    "domain": "writing_task2",
    "id": 845
  },
  {
    "question": "A candidate has 60 minutes for both Writing tasks. Which time plan is recommended for Task 2?",
    "options": {
      "A": "About 10 minutes",
      "B": "About 40 minutes",
      "C": "About 55 minutes",
      "D": "About 20 minutes"
    },
    "answer": "B",
    "explanation": "Task 2 is worth more and is longer, so about forty minutes is advised. Task 1 gets about twenty minutes.",
    "domain": "writing_task2",
    "id": 846
  },
  {
    "question": "A candidate reads: 'Some people believe that children should start school at a very young age. To what extent do you agree or disagree?' Which opening is the most effective for the thesis?",
    "options": {
      "A": "I agree, since schools provide structure and early learning for most young children.",
      "B": "Young children start school at different ages in different places.",
      "C": "I partly agree, because early schooling helps social skills but can limit play.",
      "D": "In this essay I will describe my own first day at school."
    },
    "answer": "C",
    "explanation": "A clear position that answers the question directly gives a strong thesis. The other openings restate or announce without taking a stance.",
    "domain": "writing_task2",
    "id": 847
  },
  {
    "question": "An introduction paraphrases the prompt: 'Technology makes people lonely.' Which paraphrase keeps the meaning?",
    "options": {
      "A": "Digital devices can leave people feeling isolated.",
      "B": "Technology makes people productive and more efficient at work.",
      "C": "Screens can damage the eyesight of users.",
      "D": "Technology is making people more social and connected."
    },
    "answer": "A",
    "explanation": "A good paraphrase changes the words but keeps the idea. Digital devices and isolated match technology and lonely.",
    "domain": "writing_task2",
    "id": 848
  },
  {
    "question": "Which sentence is the best topic sentence for a body paragraph about the cost of public transport?",
    "options": {
      "A": "One benefit of cheaper public transport is that more people can commute.",
      "B": "Public transport is a topic that many people discuss at home, at work and in the news.",
      "C": "In my town the bus is usually blue and runs on time.",
      "D": "Several other aspects of transport could be mentioned here."
    },
    "answer": "A",
    "explanation": "A topic sentence states a clear main idea that the paragraph will develop. The other sentences are vague or irrelevant.",
    "domain": "writing_task2",
    "id": 849
  },
  {
    "question": "What is the main role of a conclusion in Task 2?",
    "options": {
      "A": "To ask the reader to decide",
      "B": "To introduce a new viewpoint that the essay has not yet covered",
      "C": "To summarise the main points and restate the position",
      "D": "To repeat the introduction word for word"
    },
    "answer": "C",
    "explanation": "A conclusion closes the essay by restating the position and the key points. New arguments leave the essay unfinished.",
    "domain": "writing_task2",
    "id": 850
  },
  {
    "question": "An essay's introduction and conclusion give opposite opinions on the topic. Which criterion is most affected?",
    "options": {
      "A": "Handwriting speed",
      "B": "Pronunciation",
      "C": "Fluency",
      "D": "Task Response"
    },
    "answer": "D",
    "explanation": "Task Response covers a clear and consistent position. Contradictory views weaken that position.",
    "domain": "writing_task2",
    "id": 851
  },
  {
    "question": "A candidate memorises a full essay about technology and uses it on a topic about health. What can happen?",
    "options": {
      "A": "The response may be accepted if the vocabulary is strong",
      "B": "The essay may be returned for rewriting",
      "C": "The response may be marked as off-topic and penalised",
      "D": "The response is marked as a Task 1 answer"
    },
    "answer": "C",
    "explanation": "Memorised text that does not answer the question is penalised. Examiners look for a response to the specific prompt.",
    "domain": "writing_task2",
    "id": 852
  },
  {
    "question": "An essay answers a question about 'online shopping' by describing online banking. How will the essay be treated?",
    "options": {
      "A": "It receives credit for vocabulary but a low Task Response",
      "B": "It receives a pass for grammar",
      "C": "It is marked as if it were on-topic",
      "D": "It is off-topic and receives a low Task Response score"
    },
    "answer": "D",
    "explanation": "Task Response needs the essay to address the task. Going off-topic limits the band for that criterion.",
    "domain": "writing_task2",
    "id": 853
  },
  {
    "question": "A prompt asks: 'What are the advantages and disadvantages of working from home?' Which plan is suitable?",
    "options": {
      "A": "Advantages in detail with disadvantages left out of the essay",
      "B": "Advantages in one paragraph and disadvantages in the next",
      "C": "A history of remote work in three paragraphs",
      "D": "A description of the writer's own home office"
    },
    "answer": "B",
    "explanation": "An advantages and disadvantages essay discusses both sides in a balanced way. A short evaluation may follow.",
    "domain": "writing_task2",
    "id": 854
  },
  {
    "question": "Which of the following is a two-part question essay prompt?",
    "options": {
      "A": "Why do people move to cities? Is this a positive development?",
      "B": "Describe the chart below in your own words.",
      "C": "Discuss both views and then give your own opinion on the issue.",
      "D": "To what extent do you agree or disagree?"
    },
    "answer": "A",
    "explanation": "A two-part question asks two direct questions. Both must be answered in the essay.",
    "domain": "writing_task2",
    "id": 855
  },
  {
    "question": "A candidate writes four short paragraphs: introduction, two body paragraphs and conclusion, totalling 270 words. Is this structure acceptable?",
    "options": {
      "A": "Yes, it follows a clear essay structure",
      "B": "No, essays need at least six paragraphs",
      "C": "Yes, if each body paragraph has a subheading",
      "D": "No, the introduction should be skipped to save time"
    },
    "answer": "A",
    "explanation": "A four-paragraph essay with a clear introduction, body and conclusion is a standard structure that works well.",
    "domain": "writing_task2",
    "id": 856
  },
  {
    "question": "Which choice is the best way to develop a main idea in a body paragraph?",
    "options": {
      "A": "List five related facts without any explanation",
      "B": "Repeat the idea in different words",
      "C": "Explain it and add a specific example",
      "D": "Ask the reader a question at the end"
    },
    "answer": "C",
    "explanation": "Support with an explanation and a relevant example shows development. Repetition adds length without content.",
    "domain": "writing_task2",
    "id": 857
  },
  {
    "question": "A candidate uses the same linking word, 'Moreover', at the beginning of every sentence. How may the examiner see this?",
    "options": {
      "A": "As a sign of grammatical range",
      "B": "As natural use of linking devices that improves Coherence and Cohesion for readers",
      "C": "As rich vocabulary that raises Lexical Resource",
      "D": "As mechanical use of linking devices that lowers cohesion"
    },
    "answer": "D",
    "explanation": "Over-using connectors makes the text mechanical. Coherence and Cohesion rewards natural, varied linking.",
    "domain": "writing_task2",
    "id": 858
  },
  {
    "question": "Which sentence uses a formal register suitable for Task 2?",
    "options": {
      "A": "I reckon schools need more cash from the state.",
      "B": "Governments obviously ought to spend loads on teachers.",
      "C": "It is widely argued that governments should invest more in education.",
      "D": "Everyone knows that the government wastes a great deal of money on schools."
    },
    "answer": "C",
    "explanation": "Formal academic writing avoids slang and casual speech. The correct sentence uses a neutral, impersonal structure.",
    "domain": "writing_task2",
    "id": 859
  },
  {
    "question": "Is it acceptable to use personal examples in Task 2?",
    "options": {
      "A": "Yes, if they are relevant and support the argument",
      "B": "Yes, but they score lower than statistics",
      "C": "No, examples need a named research study",
      "D": "No, examples should come from published sources"
    },
    "answer": "A",
    "explanation": "Task 2 allows relevant examples from knowledge or experience. They need to support the point being made.",
    "domain": "writing_task2",
    "id": 860
  },
  {
    "question": "A candidate writes in bullet points for the body of the essay. How is this likely to affect the response?",
    "options": {
      "A": "It earns credit for brevity",
      "B": "It weakens paragraphing and cohesion",
      "C": "It improves the score for grammar",
      "D": "It strengthens the structure by separating the ideas"
    },
    "answer": "B",
    "explanation": "Essays need connected paragraphs. Lists do not show the cohesion that the criteria assess.",
    "domain": "writing_task2",
    "id": 861
  },
  {
    "question": "Which approach best prepares a thesis statement for an opinion essay?",
    "options": {
      "A": "Write both positions without choosing",
      "B": "Hide your position until the conclusion so the essay builds suspense",
      "C": "Begin with a long personal story",
      "D": "State your position and the main reasons in the introduction"
    },
    "answer": "D",
    "explanation": "A clear position given early helps the reader follow the argument. The reasons preview the body paragraphs.",
    "domain": "writing_task2",
    "id": 862
  },
  {
    "question": "Which sentence introduces a counter-argument appropriately?",
    "options": {
      "A": "Although some people claim that cars are essential, public transport offers a clearer benefit.",
      "B": "Many people say different things about cars and trains.",
      "C": "Cars are essential and public transport is not a realistic choice for most commuters.",
      "D": "Cars exist and public transport also exists in cities."
    },
    "answer": "A",
    "explanation": "A concession followed by the writer's view shows balance. The other sentences do not link ideas or take a view.",
    "domain": "writing_task2",
    "id": 863
  },
  {
    "question": "A student spends 15 minutes planning a 40-minute Task 2 essay. Is this a sensible use of time?",
    "options": {
      "A": "No, planning should be skipped to save time",
      "B": "No, about five minutes of planning leaves more time to write",
      "C": "Yes, longer planning produces better paragraphs and fewer errors",
      "D": "Yes, the plan is marked as part of the essay"
    },
    "answer": "B",
    "explanation": "A short plan organises ideas, but fifteen minutes leaves too little time to write 250 words. The plan itself is not marked.",
    "domain": "writing_task2",
    "id": 864
  },
  {
    "question": "What does 'To what extent do you agree or disagree?' ask you to do?",
    "options": {
      "A": "Describe both sides without opinion",
      "B": "Define the word agree and the word disagree",
      "C": "List the extent of the problem",
      "D": "State how far you agree and justify it"
    },
    "answer": "D",
    "explanation": "The phrase asks for a position with a degree of agreement. A partly agree answer is acceptable if justified.",
    "domain": "writing_task2",
    "id": 865
  },
  {
    "question": "A candidate answers 'Discuss both views and give your opinion' by only presenting one view. What is the result?",
    "options": {
      "A": "The task is only partly answered and Task Response is limited",
      "B": "The essay becomes a problem-solution essay",
      "C": "The response gets full credit for clarity and organisation",
      "D": "The examiner ignores the missing view and marks the rest"
    },
    "answer": "A",
    "explanation": "A discussion essay must address both views. Missing one weakens the response.",
    "domain": "writing_task2",
    "id": 866
  },
  {
    "question": "Which first sentence is the best example of a paraphrased introduction to this prompt: 'Many young people leave rural areas to work in cities.'?",
    "options": {
      "A": "Cities are bigger than rural areas in many ways.",
      "B": "Rural areas have many young people in them.",
      "C": "A growing number of young adults relocate from the countryside to urban jobs.",
      "D": "Many young people leave rural areas to work in cities each year."
    },
    "answer": "C",
    "explanation": "A paraphrase uses different vocabulary and structure while keeping the meaning. Copying the prompt gains no credit.",
    "domain": "writing_task2",
    "id": 867
  },
  {
    "question": "A candidate repeats words from the prompt many times in the essay. Which criterion is most affected?",
    "options": {
      "A": "Lexical Resource",
      "B": "Task 1 weighting",
      "C": "Pronunciation",
      "D": "Fluency"
    },
    "answer": "A",
    "explanation": "Repeating the same words shows limited vocabulary range. Lexical Resource rewards variety and precision.",
    "domain": "writing_task2",
    "id": 868
  },
  {
    "question": "Which of these is a complex sentence with a subordinate clause?",
    "options": {
      "A": "Technology is convenient and fast for most people.",
      "B": "Technology is good for people and also bad for them.",
      "C": "While technology offers convenience, it can reduce face-to-face contact.",
      "D": "Technology offers convenience and it also reduces face-to-face contact in society."
    },
    "answer": "C",
    "explanation": "A complex sentence uses a subordinating word such as while and a dependent clause. Grammatical Range rewards such variety.",
    "domain": "writing_task2",
    "id": 869
  },
  {
    "question": "An essay contains several errors that do not make the meaning unclear. What is a likely effect on Grammatical Range and Accuracy?",
    "options": {
      "A": "The highest band for that criterion",
      "B": "No band, because errors are not scored",
      "C": "A band in the middle range, not the lowest",
      "D": "The lowest band for that criterion"
    },
    "answer": "C",
    "explanation": "Errors that do not cause confusion limit but do not destroy the score. Higher bands show mainly error-free sentences.",
    "domain": "writing_task2",
    "id": 870
  },
  {
    "question": "Which of the following is a problem with this introduction: 'Nowadays, everyone on the planet knows that pollution is bad.'?",
    "options": {
      "A": "It gives a precise and well-supported thesis",
      "B": "It uses a correct paraphrase of the prompt",
      "C": "It is too formal for an introduction in Task 2",
      "D": "It makes a sweeping claim without support"
    },
    "answer": "D",
    "explanation": "Over-generalisations weaken the argument. A modest and precise claim is more convincing.",
    "domain": "writing_task2",
    "id": 871
  },
  {
    "question": "A candidate uses 'In my opinion' in the first sentence and the last sentence. Is it acceptable?",
    "options": {
      "A": "Yes, but a repeated phrase lowers the score",
      "B": "Yes, stating an opinion clearly is acceptable",
      "C": "No, the phrase is too informal for essays",
      "D": "No, opinion essays should avoid the first person"
    },
    "answer": "B",
    "explanation": "In an opinion essay, expressing a view is expected. Using the phrase in the introduction and conclusion is not an error.",
    "domain": "writing_task2",
    "id": 872
  },
  {
    "question": "What is a suitable function of the second body paragraph in a discussion essay?",
    "options": {
      "A": "To present the other view and explain it",
      "B": "To repeat the first body paragraph",
      "C": "To repeat the title of the essay in a new form",
      "D": "To list unrelated sentences"
    },
    "answer": "A",
    "explanation": "In a discussion essay each view needs its own paragraph. This gives balance.",
    "domain": "writing_task2",
    "id": 873
  },
  {
    "question": "Which sentence best links two body paragraphs?",
    "options": {
      "A": "Furthermore, I enjoy studying at home with my family.",
      "B": "On the other hand, supporters of remote learning point to flexibility.",
      "C": "Remote learning exists in many countries around the world.",
      "D": "Remote learning is useful. It is also useful in many different ways."
    },
    "answer": "B",
    "explanation": "A linking phrase such as on the other hand shows contrast and moves the argument forward.",
    "domain": "writing_task2",
    "id": 874
  },
  {
    "question": "In a problem-solution essay, what makes a solution convincing?",
    "options": {
      "A": "It is original and surprising, even if hard to apply",
      "B": "It is realistic and directly linked to the problem",
      "C": "It is original even if it is costly to introduce",
      "D": "It is short and avoids detail"
    },
    "answer": "B",
    "explanation": "Solutions need to address the stated problem and be practical. Extreme or unrelated ideas weaken the response.",
    "domain": "writing_task2",
    "id": 875
  },
  {
    "question": "A prompt asks: 'Is this a positive or negative development?' What should the thesis do?",
    "options": {
      "A": "Choose one answer or give a balanced judgement",
      "B": "Ignore the question and describe the topic",
      "C": "List both words and explain what each one means",
      "D": "State that it is a development"
    },
    "answer": "A",
    "explanation": "The question calls for an evaluative answer. The writer can pick a side or balance them but must make the stance clear.",
    "domain": "writing_task2",
    "id": 876
  },
  {
    "question": "Which of these supports the idea that 'exercise improves mental health'?",
    "options": {
      "A": "Exercise is more popular among younger adults than older adults.",
      "B": "Many people exercise in the morning before they go to work each day.",
      "C": "Regular walking is linked to lower stress levels in many studies.",
      "D": "Sports centres have grown in popularity in recent years."
    },
    "answer": "C",
    "explanation": "A relevant supporting statement links evidence to the claim. The others do not show the connection.",
    "domain": "writing_task2",
    "id": 877
  },
  {
    "question": "A candidate invents a statistic, 'ninety-seven percent of people agree', to support an argument. How may the examiner view this?",
    "options": {
      "A": "As an accurate fact that strengthens the argument for the reader",
      "B": "As acceptable if the figure is cited in the text",
      "C": "As an unsupported claim that does not strengthen the argument",
      "D": "As proof that raises the score for Task Response"
    },
    "answer": "C",
    "explanation": "Examiners do not check facts, but vague or invented statistics rarely strengthen reasoning. Clear logic and examples are more convincing.",
    "domain": "writing_task2",
    "id": 878
  },
  {
    "question": "Which of the following belongs in a Task 2 conclusion?",
    "options": {
      "A": "A summary of the position and main reasons",
      "B": "A final rhetorical question to the reader",
      "C": "A list of the new vocabulary the writer has used",
      "D": "A new argument that supports the position"
    },
    "answer": "A",
    "explanation": "A conclusion reflects the essay's content. New ideas and requests to the examiner do not belong.",
    "domain": "writing_task2",
    "id": 879
  },
  {
    "question": "Which phrase signals a contrast?",
    "options": {
      "A": "For instance",
      "B": "However",
      "C": "Moreover",
      "D": "Similarly"
    },
    "answer": "B",
    "explanation": "However introduces an opposing idea. Moreover adds, similarly compares and for instance gives an example.",
    "domain": "writing_task2",
    "id": 880
  },
  {
    "question": "Which phrase introduces an example?",
    "options": {
      "A": "For instance",
      "B": "Nevertheless",
      "C": "In contrast",
      "D": "Consequently"
    },
    "answer": "A",
    "explanation": "For instance introduces an example. The others signal contrast or result.",
    "domain": "writing_task2",
    "id": 881
  },
  {
    "question": "Which phrase signals a result?",
    "options": {
      "A": "For example",
      "B": "On the other hand",
      "C": "In addition",
      "D": "As a result"
    },
    "answer": "D",
    "explanation": "As a result introduces a consequence. On the other hand contrasts, in addition adds and for example illustrates.",
    "domain": "writing_task2",
    "id": 882
  },
  {
    "question": "A candidate writes 'People is happy when they have money.' Which problem does this show?",
    "options": {
      "A": "Subject-verb agreement error",
      "B": "Spelling error in a common word",
      "C": "Word order error in the sentence",
      "D": "Punctuation error with a comma"
    },
    "answer": "A",
    "explanation": "People is plural, so the verb should be are. The mistake is in agreement.",
    "domain": "writing_task2",
    "id": 883
  },
  {
    "question": "A candidate writes 'Their are many reasons.' What is the error?",
    "options": {
      "A": "A wrong tense",
      "B": "Confusion of there and their",
      "C": "Confusion of weather and whether in the sentence",
      "D": "A missing article"
    },
    "answer": "B",
    "explanation": "There are is correct. Their shows possession and is a common spelling confusion.",
    "domain": "writing_task2",
    "id": 884
  },
  {
    "question": "A candidate writes only two sentences per body paragraph and no examples. What is the likely weakness?",
    "options": {
      "A": "The paragraph is too long",
      "B": "The tone is too formal",
      "C": "Ideas are not fully developed",
      "D": "The vocabulary is too advanced"
    },
    "answer": "C",
    "explanation": "Developed paragraphs explain and support the point. Short paragraphs without examples remain thin.",
    "domain": "writing_task2",
    "id": 885
  },
  {
    "question": "In Task 2, which element is directly about answering the question asked?",
    "options": {
      "A": "Grammatical Range and Accuracy",
      "B": "Lexical Resource",
      "C": "Coherence and Cohesion",
      "D": "Task Response"
    },
    "answer": "D",
    "explanation": "Task Response covers how fully and relevantly the essay answers the prompt. The others assess language and organisation.",
    "domain": "writing_task2",
    "id": 886
  },
  {
    "question": "A response is well organised and linked, but only half of the question is answered. Which score is limited the most?",
    "options": {
      "A": "Grammatical Range and Accuracy",
      "B": "Task Response",
      "C": "Coherence and Cohesion",
      "D": "Lexical Resource"
    },
    "answer": "B",
    "explanation": "Missing part of the task limits Task Response regardless of how well organised the writing is.",
    "domain": "writing_task2",
    "id": 887
  },
  {
    "question": "Which essay type would be best matched to the prompt: 'Some people say that the best way to reduce crime is to give longer prison sentences. Others believe there are better ways.'?",
    "options": {
      "A": "Two-part direct question essay",
      "B": "Problem and solution essay",
      "C": "Discussion of both views",
      "D": "Advantages and disadvantages essay"
    },
    "answer": "C",
    "explanation": "The prompt gives two views, which signals a discussion essay.",
    "domain": "writing_task2",
    "id": 888
  },
  {
    "question": "A prompt reads: 'The number of people living alone is increasing. Do the advantages outweigh the disadvantages?' Which thesis answers it?",
    "options": {
      "A": "The advantages of independence are greater than the disadvantages of isolation.",
      "B": "Living alone is a topic in many countries.",
      "C": "Isolation exists in most cities around the world.",
      "D": "Many people live alone nowadays, and the number of such households keeps rising."
    },
    "answer": "A",
    "explanation": "The question asks for a judgement. A thesis that weighs advantages against disadvantages answers it.",
    "domain": "writing_task2",
    "id": 889
  },
  {
    "question": "Which word could replace 'important' to improve variety in this sentence: 'Education is important for society'?",
    "options": {
      "A": "obvious",
      "B": "frequent",
      "C": "general",
      "D": "essential"
    },
    "answer": "D",
    "explanation": "Essential is a close synonym and fits academic writing. The others do not fit the meaning.",
    "domain": "writing_task2",
    "id": 890
  },
  {
    "question": "Which sentence shows correct use of the conditional for a realistic future possibility?",
    "options": {
      "A": "If governments invested in rail, fewer people will drove.",
      "B": "If governments will invest in rail, fewer people drive.",
      "C": "If governments invest in rail, fewer people will drive.",
      "D": "If governments invest in rail, fewer people would drove."
    },
    "answer": "C",
    "explanation": "A first conditional uses present simple in the if-clause and will in the main clause.",
    "domain": "writing_task2",
    "id": 891
  },
  {
    "question": "What is a good use of a short sentence in Task 2?",
    "options": {
      "A": "To replace complex sentences in the middle",
      "B": "To avoid linking words",
      "C": "To increase the word count quickly",
      "D": "To state a clear point after a longer sentence"
    },
    "answer": "D",
    "explanation": "A short sentence can add emphasis and clarity when combined with longer ones. Variety is the goal.",
    "domain": "writing_task2",
    "id": 892
  },
  {
    "question": "A candidate writes 330 words for Task 2 and has 5 spelling errors. Is a longer essay always better?",
    "options": {
      "A": "No, essays over 300 words lose a band for being too long",
      "B": "Yes, length compensates for spelling errors",
      "C": "No, quality and relevance matter more than extra words",
      "D": "Yes, extra words raise Task Response and show effort"
    },
    "answer": "C",
    "explanation": "Extra words help only if they stay relevant and accurate. There is no automatic reward for length.",
    "domain": "writing_task2",
    "id": 893
  },
  {
    "question": "A candidate writes an essay in two long paragraphs. Which criterion is likely to suffer?",
    "options": {
      "A": "Pronunciation and Fluency in the essay",
      "B": "Coherence and Cohesion",
      "C": "Reading speed",
      "D": "Pronunciation"
    },
    "answer": "B",
    "explanation": "Paragraphing is part of Coherence and Cohesion. Long blocks make the structure hard to follow.",
    "domain": "writing_task2",
    "id": 894
  },
  {
    "question": "A candidate writes the essay in capital letters throughout. What is the safest advice?",
    "options": {
      "A": "Capitals are preferred in paper-based tests because they are easier to read",
      "B": "Use capitals for the heading of each paragraph",
      "C": "Alternate capitals and lowercase for variety",
      "D": "Write in clear standard letters with correct capitalisation"
    },
    "answer": "D",
    "explanation": "Standard capitalisation shows control of punctuation and is easier to read.",
    "domain": "writing_task2",
    "id": 895
  },
  {
    "question": "The prompt says: 'Give reasons for your answer and include any relevant examples from your own knowledge or experience.' What does this instruction mean?",
    "options": {
      "A": "Support your view with reasons and examples",
      "B": "Copy examples from the question paper into the essay",
      "C": "Write about your own life",
      "D": "Skip reasons if you have examples"
    },
    "answer": "A",
    "explanation": "The instruction invites support through reasons and examples, from general knowledge or personal experience.",
    "domain": "writing_task2",
    "id": 896
  },
  {
    "question": "A candidate has 5 minutes left and has not written the conclusion. What is the best action?",
    "options": {
      "A": "Leave the essay unfinished",
      "B": "Write a short conclusion that summarises the position",
      "C": "Rewrite the introduction so that it matches the body",
      "D": "Add a new body paragraph"
    },
    "answer": "B",
    "explanation": "A brief conclusion completes the essay and shows overall structure.",
    "domain": "writing_task2",
    "id": 897
  },
  {
    "question": "A candidate starts the essay with the phrase 'Since the beginning of time'. Why is this weak?",
    "options": {
      "A": "It shows advanced vocabulary and style",
      "B": "It is incorrect grammar for an academic essay in this context",
      "C": "It is too short to be a good opening",
      "D": "It is a vague cliche that does not address the prompt"
    },
    "answer": "D",
    "explanation": "Cliche openings add words without content. A direct paraphrase is stronger.",
    "domain": "writing_task2",
    "id": 898
  },
  {
    "question": "What is the best way to check a Task 2 essay in the last two minutes?",
    "options": {
      "A": "Check the word count of each paragraph",
      "B": "Rewrite the weakest paragraph of the essay if time allows",
      "C": "Scan for obvious errors like spelling and verb forms",
      "D": "Add another example to each paragraph"
    },
    "answer": "C",
    "explanation": "A quick proofread catches small slips. There is no time for major changes.",
    "domain": "writing_task2",
    "id": 899
  },
  {
    "question": "Which is a sensible number of body paragraphs for a 250-word opinion essay?",
    "options": {
      "A": "Five short body paragraphs",
      "B": "Six paragraphs of equal length",
      "C": "One long body paragraph",
      "D": "Two or three body paragraphs"
    },
    "answer": "D",
    "explanation": "Two or three body paragraphs give space to develop each idea. One block weakens paragraphing, and many tiny paragraphs cannot be developed.",
    "domain": "writing_task2",
    "id": 900
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "How long does the whole IELTS Speaking test last?",
    "options": {
      "A": "Between 11 and 14 minutes",
      "B": "Between 20 and 25 minutes",
      "C": "Between 5 and 8 minutes in total",
      "D": "Between 30 and 40 minutes"
    },
    "answer": "A",
    "explanation": "The Speaking test is a short face-to-face interview of 11 to 14 minutes across three parts. The other ranges are too long or too short.",
    "id": 901
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "A candidate is asked in Part 1 'Do you work or are you a student?' What type of question is this?",
    "options": {
      "A": "An abstract question about society that needs a long, developed argument",
      "B": "A familiar-topic question about the candidate's own life, usually answered in two or three sentences",
      "C": "A cue-card task that needs two minutes of continuous speaking without help",
      "D": "A reading task in which the candidate gives answers from a printed text"
    },
    "answer": "B",
    "explanation": "Part 1 covers everyday topics such as work, study and home. Abstract discussion belongs to Part 3, and the cue card belongs to Part 2.",
    "id": 902
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "How much preparation time does a candidate receive in Part 2 before speaking?",
    "options": {
      "A": "Two minutes, with no paper provided",
      "B": "One minute, with paper and a pencil provided to make notes",
      "C": "Three minutes, with the examiner helping to plan the answer",
      "D": "Thirty seconds, with a recording of the topic played aloud"
    },
    "answer": "B",
    "explanation": "Candidates get one minute and may write notes. The examiner does not help plan, and the time is not two or three minutes.",
    "id": 903
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "A candidate stops speaking after 50 seconds in Part 2 and says 'That's all.' What is the usual response from the examiner?",
    "options": {
      "A": "The examiner ends the test, since a short answer means the candidate cannot continue",
      "B": "The examiner repeats the cue card in a different language so the candidate can restart",
      "C": "The examiner moves on at once and marks the candidate as having finished the part",
      "D": "The examiner may encourage the candidate to continue, since the long turn is meant to last one to two minutes"
    },
    "answer": "D",
    "explanation": "Part 2 is expected to last up to two minutes, and examiners may prompt a candidate who stops early. Ending the test or repeating the card in another language is not standard.",
    "id": 904
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "Which part of the Speaking test involves discussing abstract ideas linked to the Part 2 topic?",
    "options": {
      "A": "Part 1",
      "B": "Part 2",
      "C": "Part 3",
      "D": "The introduction and identity check"
    },
    "answer": "C",
    "explanation": "Part 3 is a two-way discussion on more abstract issues related to the Part 2 topic. Part 1 is familiar topics and Part 2 is the long turn.",
    "id": 905
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "A candidate is told 'Describe a teacher who influenced you. You should say who the teacher was, what subject they taught, and how they influenced you.' What should the candidate do?",
    "options": {
      "A": "Ignore the points on the card and speak about a different, favourite topic",
      "B": "Answer the first point and then wait for the examiner to ask more questions",
      "C": "Read the card aloud twice and then give one short sentence as an answer",
      "D": "Cover the card points in order and add detail and a personal comment"
    },
    "answer": "D",
    "explanation": "The card's points guide the talk, and candidates can develop them with detail. Speaking about another topic or giving a single sentence does not show fluency.",
    "id": 906
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "What does the Fluency and Coherence criterion mainly assess?",
    "options": {
      "A": "How smoothly and logically the candidate speaks, without long pauses to search for words",
      "B": "How closely the candidate's accent resembles a British speaker",
      "C": "How quickly the candidate speaks compared with the examiner",
      "D": "How many difficult words the candidate uses in a single answer"
    },
    "answer": "A",
    "explanation": "Fluency and Coherence is about speaking at length with logical links and limited hesitation. Accent and speed are not the target, and rare vocabulary belongs to a different criterion.",
    "id": 907
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "A candidate speaks with a strong regional accent but is easy to understand. How is this treated under Pronunciation?",
    "options": {
      "A": "It is penalised, because a standard British accent earns the high bands",
      "B": "It is ignored, because Pronunciation is not assessed in the Speaking test",
      "C": "It is not penalised, as clarity and the use of features such as stress and intonation matter",
      "D": "It is penalised, because accent has to be neutral for the examiner to mark"
    },
    "answer": "C",
    "explanation": "Pronunciation is judged on how easily the speech can be understood and how well features like stress, rhythm and intonation are used, not on a specific accent.",
    "id": 908
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "Which four criteria are used to assess Speaking?",
    "options": {
      "A": "Task Achievement, Coherence and Cohesion, Lexical Resource, and Grammatical Range",
      "B": "Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy, and Pronunciation",
      "C": "Fluency, Vocabulary, Spelling, and Handwriting",
      "D": "Listening Accuracy, Fluency, Pronunciation, and Task Response"
    },
    "answer": "B",
    "explanation": "Those four criteria are the Speaking descriptors. Task Achievement and Task Response belong to Writing, and spelling and handwriting are not assessed in Speaking.",
    "id": 909
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "Are the four Speaking criteria weighted equally?",
    "options": {
      "A": "No, Pronunciation counts for half of the Speaking band score",
      "B": "Yes, each one contributes equally to the Speaking band score",
      "C": "No, Lexical Resource counts for the largest share in Part 3 alone",
      "D": "No, Fluency counts twice as much as the other three criteria"
    },
    "answer": "B",
    "explanation": "Each of the four criteria carries equal weight. No criterion counts double or half.",
    "id": 910
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "A candidate answers a Part 1 question with just one word each time. What is the main concern?",
    "options": {
      "A": "The answers are too long and the examiner will stop the candidate",
      "B": "The examiner will give a high mark for being direct and clear",
      "C": "The answers are too short to show fluency, vocabulary and grammar",
      "D": "The candidate will lose points if the answer is grammatically wrong"
    },
    "answer": "C",
    "explanation": "Short answers give the examiner little language to assess. Developed answers of a couple of sentences show range and fluency.",
    "id": 911
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "The examiner asks 'Do you like cooking?' Which answer shows a better development in Part 1?",
    "options": {
      "A": "Cooking is a thing that people do in a kitchen with food.",
      "B": "Yes, quite a lot. I started in my teens, and now I try new recipes at weekends.",
      "C": "Yes, I like it. It is a nice hobby for me.",
      "D": "I do not know, because I have not tried it much."
    },
    "answer": "B",
    "explanation": "A short extension with a reason or example shows fluency. A one-word answer or a vague dictionary-style statement does not.",
    "id": 912
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "Is the Speaking test recorded?",
    "options": {
      "A": "No, recording is used for computer-delivered Listening tests",
      "B": "No, the examiner relies on notes taken during the interview",
      "C": "Yes, it is audio recorded, and the recording can be reviewed on an enquiry",
      "D": "Yes, but the recording is given to the candidate immediately after the test"
    },
    "answer": "C",
    "explanation": "The Speaking test is audio recorded to allow checking if a candidate asks for a re-mark. The candidate does not receive the recording on the day.",
    "id": 913
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "What happens at the start of the Speaking test before Part 1?",
    "options": {
      "A": "The candidate is asked to read a short text aloud for pronunciation",
      "B": "The candidate is given the cue card and told to prepare for a minute",
      "C": "The examiner explains the band score the candidate is likely to receive",
      "D": "The examiner introduces themselves and checks the candidate's identity"
    },
    "answer": "D",
    "explanation": "The test opens with introductions and an ID check. Reading aloud is not part of the test, and the examiner does not state the likely score.",
    "id": 914
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "Can the examiner tell the candidate their band score at the end of the Speaking test?",
    "options": {
      "A": "Yes, the score is given on the spot if the candidate asks politely",
      "B": "No, because the Speaking test is not given a band score at all",
      "C": "No, scores are released with the official results",
      "D": "Yes, but for Part 1 and Part 2 and not for Part 3"
    },
    "answer": "C",
    "explanation": "Examiners do not reveal scores. Speaking receives a band like the other skills, released with the results.",
    "id": 915
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "A candidate does not understand a Part 1 question. What is the best action?",
    "options": {
      "A": "Ask the examiner politely to repeat or rephrase the question",
      "B": "Stay silent until the examiner moves on to the next question",
      "C": "Switch to another language to ask what the question means",
      "D": "Guess an answer that is not related to the question and hope for the best"
    },
    "answer": "A",
    "explanation": "Asking for repetition is acceptable and natural. Silence, off-topic answers or another language do not help the performance.",
    "id": 916
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "In Part 2 the examiner says 'Thank you' after the candidate speaks for two minutes and then asks one or two short questions. What is this called?",
    "options": {
      "A": "The Part 3 discussion on abstract issues",
      "B": "The grammar check on the previous answer",
      "C": "The retake of Part 2 with a different topic",
      "D": "Rounding-off questions linked to the topic"
    },
    "answer": "D",
    "explanation": "After the long turn, the examiner may ask one or two brief rounding-off questions on the same topic before Part 3.",
    "id": 917
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "Which question is most typical for Part 3?",
    "options": {
      "A": "What is your full name and where do you come from?",
      "B": "Do you prefer tea or coffee in the morning?",
      "C": "Describe your favourite teacher using the points on the card.",
      "D": "How do you think education will change in future decades?"
    },
    "answer": "D",
    "explanation": "Part 3 asks for opinions, comparisons and predictions on general topics. The other questions fit the introduction, Part 2 and Part 1.",
    "id": 918
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "A candidate repeats 'very good' and 'very nice' in every answer. Which criterion is most clearly affected?",
    "options": {
      "A": "Fluency, because repeated words are spoken more slowly",
      "B": "Lexical Resource, because the range of vocabulary is narrow",
      "C": "Pronunciation, because very is a difficult word to say clearly",
      "D": "Grammatical Range, because adjectives are a type of tense"
    },
    "answer": "B",
    "explanation": "A narrow range of repeated words lowers Lexical Resource. The other criteria are not the main issue.",
    "id": 919
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "Which sentence is a better use of a conditional structure in Part 3?",
    "options": {
      "A": "If more people work from home, cities would have been less crowded.",
      "B": "If more people worked from home, cities will be less crowded probably yes.",
      "C": "If more people would work from home, cities are less crowded.",
      "D": "If more people worked from home, cities would probably be less crowded."
    },
    "answer": "D",
    "explanation": "A second conditional with 'would' fits a hypothetical present or future situation. The others have errors in form or tense.",
    "id": 920
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "Which of the following gives the best example of paraphrasing in Speaking?",
    "options": {
      "A": "Replacing a word with another one that has a different meaning",
      "B": "Using a memorised answer from a book for any question",
      "C": "Replacing 'It was a very big problem' with 'It was a major issue'",
      "D": "Repeating the examiner's question word for word before answering"
    },
    "answer": "C",
    "explanation": "Paraphrasing expresses the same idea in other words and shows lexical range. Repeating the question or giving memorised text does not.",
    "id": 921
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "A candidate pauses for ten seconds to think of the exact word for 'drought'. What is a more effective solution?",
    "options": {
      "A": "Use a different expression, such as a long dry spell, and keep going",
      "B": "Say the word in the candidate's own first language and then carry on",
      "C": "Move to a different topic to avoid the difficulty with the word",
      "D": "Stop speaking and wait for the examiner to supply the word that is needed"
    },
    "answer": "A",
    "explanation": "Circumlocution keeps the speech flowing and shows resourcefulness. Waiting, switching language or changing topic do not.",
    "id": 922
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "Which feature belongs to the Pronunciation criterion?",
    "options": {
      "A": "Using stress and intonation for clear meaning",
      "B": "Using linking words to organise an argument",
      "C": "Using a wide range of idioms and phrasal verbs",
      "D": "Using accurate tenses in complex sentences"
    },
    "answer": "A",
    "explanation": "Stress and intonation are pronunciation features. Idioms belong to vocabulary, tenses to grammar and linking words to coherence.",
    "id": 923
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "The cue card in Part 2 includes the line 'and explain why it was important to you'. How should the candidate treat it?",
    "options": {
      "A": "Include an explanation, since the last point asks for one",
      "B": "Answer it before any other point, since it is the most important",
      "C": "Skip it, because the first three points on the card are marked",
      "D": "Leave it for Part 3, where explanations are required"
    },
    "answer": "A",
    "explanation": "All points on the card guide the talk, and the final prompt often asks for a reason. Skipping it can leave the answer incomplete.",
    "id": 924
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "Which of these is a good strategy for using the one minute of preparation time in Part 2?",
    "options": {
      "A": "Write nothing and think silently about the weather",
      "B": "Write the whole answer as a script and read it aloud",
      "C": "Write a few keywords for each card point, not whole sentences",
      "D": "Use the minute to ask the examiner to explain what the topic means"
    },
    "answer": "C",
    "explanation": "Keywords provide a quick structure while leaving room for natural speech. A full script is unrealistic and sounds read.",
    "id": 925
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "A candidate says 'I am agree with you.' in Part 3. Which criterion does this error affect?",
    "options": {
      "A": "Task Response",
      "B": "Pronunciation",
      "C": "Fluency and Coherence, as it breaks flow",
      "D": "Grammatical Range and Accuracy"
    },
    "answer": "D",
    "explanation": "The correct form is 'I agree'. A grammatical slip like this affects Grammatical Range and Accuracy. Task Response belongs to Writing.",
    "id": 926
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "What is the best way to answer 'Why do some people prefer living in big cities?' in Part 3?",
    "options": {
      "A": "Give a reason, add an example and mention another view",
      "B": "Give one word, then repeat the question to the examiner",
      "C": "Describe your own house in a long and detailed way",
      "D": "Say 'I don't know' and wait for the next question to be asked"
    },
    "answer": "A",
    "explanation": "Part 3 rewards developed ideas with reasons, examples and balance. Short or unrelated answers show little.",
    "id": 927
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "Is it acceptable to say 'Let me think for a moment' in the Speaking test?",
    "options": {
      "A": "Yes, and it is a required phrase at the start of every answer",
      "B": "Yes, natural fillers like this are fine if used sparingly",
      "C": "No, any filler phrase is marked as a major error in Fluency",
      "D": "No, it is accepted in Part 1 and not in the other parts"
    },
    "answer": "B",
    "explanation": "Occasional natural fillers are normal in spoken English. Overuse can cause problems, but they are not forbidden or required.",
    "id": 928
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "Which word is a better linking device to show contrast in Part 3?",
    "options": {
      "A": "For instance",
      "B": "Therefore",
      "C": "Moreover",
      "D": "However"
    },
    "answer": "D",
    "explanation": "However signals contrast. Moreover adds, therefore shows a result, and for instance gives an example.",
    "id": 929
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "The examiner asks a Part 1 question about 'your hometown'. Which answer is the most appropriate?",
    "options": {
      "A": "It's a medium-sized town near Hamburg, known for its old harbour.",
      "B": "Hometowns are described in many books written by famous authors.",
      "C": "My hometown is a place in which people live and where there are buildings.",
      "D": "I think that the capital of a country is more important than a town."
    },
    "answer": "A",
    "explanation": "A personal, specific answer fits Part 1. The other responses are vague, off-topic or too general.",
    "id": 930
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "A candidate gives the answer 'I like football' and then adds nothing. How might the candidate improve it?",
    "options": {
      "A": "Add a reason and an example, like playing with friends",
      "B": "Stop talking and look at the examiner in silence",
      "C": "Change the subject to a topic that is not on the list of questions",
      "D": "Repeat the sentence three times to add emphasis for the examiner"
    },
    "answer": "A",
    "explanation": "Developing an answer with a reason and example shows fluency and vocabulary. Repetition and silence do not.",
    "id": 931
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "In which part is a candidate most likely to speak for one to two minutes without interruption?",
    "options": {
      "A": "Part 2",
      "B": "Part 3",
      "C": "The identity check",
      "D": "Part 1"
    },
    "answer": "A",
    "explanation": "The Part 2 long turn is one to two minutes of uninterrupted speech. Parts 1 and 3 are question-and-answer.",
    "id": 932
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "Which is the best response to the question 'Would you like to travel more in the future?'",
    "options": {
      "A": "No, I prefer to stay at home most of the time.",
      "B": "I travel because travelling is something that I do when I travel.",
      "C": "Definitely. I'd love to visit Japan, because I'm fascinated by its food and architecture.",
      "D": "Travel is the movement of people between places, and it has a long history."
    },
    "answer": "C",
    "explanation": "A clear opinion with a reason and an example is natural and developed. The other options are a definition, a one-word answer or circular.",
    "id": 933
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "Why might a candidate who speaks very quickly still receive a mid-range Fluency band?",
    "options": {
      "A": "Speed alone does not count if the speech lacks logical links and contains many self-corrections",
      "B": "Fluency is judged by the length of the answer and not its content",
      "C": "Fluency depends on the number of idioms used per minute",
      "D": "Fast speech is penalised and slow speech is rewarded in Fluency"
    },
    "answer": "A",
    "explanation": "Fluency and Coherence measure smooth, logical speech, not simply speed. It is not about idioms per minute.",
    "id": 934
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "Which is an example of a self-correction that is acceptable?",
    "options": {
      "A": "He goes, no, I mean he goes, no, I mean he goes to work.",
      "B": "He go... sorry, he goes to work by train every day.",
      "C": "He works, uh, um, uh, uh, he works, uh, uh by train.",
      "D": "He goes to work by train, by train, by train, by train."
    },
    "answer": "B",
    "explanation": "A single quick self-correction is natural. Repeated hesitations or repetitions lower fluency.",
    "id": 935
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "What is the main purpose of Part 1 in the Speaking test?",
    "options": {
      "A": "To check the candidate's knowledge of English literature and writing skills",
      "B": "To give the candidate a chance to read a short text aloud for marking",
      "C": "To test advanced academic vocabulary on abstract subjects in a formal talk",
      "D": "To ease the candidate in and test everyday English on familiar topics"
    },
    "answer": "D",
    "explanation": "Part 1 is a warm-up on familiar topics. Abstract and academic language is more typical of Part 3.",
    "id": 936
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "A candidate describes a past holiday and uses the present tense for all events, such as 'Last year I go to Spain.' Which criterion is affected most?",
    "options": {
      "A": "Lexical Resource",
      "B": "Grammatical Range and Accuracy",
      "C": "Pronunciation",
      "D": "Fluency and Coherence, as it breaks flow"
    },
    "answer": "B",
    "explanation": "Using the wrong tense reduces grammatical accuracy. The criteria for pronunciation and vocabulary are not the main concern.",
    "id": 937
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "Which question belongs in Part 3 after a Part 2 card about a favourite park?",
    "options": {
      "A": "Can you tell me your full name and where you were born?",
      "B": "How important are public green spaces for people in large cities?",
      "C": "What is your favourite colour and why do you like it?",
      "D": "Describe the last time you visited a park, using the points on the card."
    },
    "answer": "B",
    "explanation": "Part 3 builds on the Part 2 topic with a broader, more abstract question. The others are Part 1, the opening or Part 2 in style.",
    "id": 938
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "Which of these is NOT an element of the Speaking test structure?",
    "options": {
      "A": "A discussion of more abstract questions",
      "B": "An introduction and identity check",
      "C": "A written exercise on handwriting",
      "D": "A long turn using a cue card"
    },
    "answer": "C",
    "explanation": "Speaking has no written exercise. It includes an introduction and ID check, a long turn and a discussion.",
    "id": 939
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "A candidate keeps looking at notes taken in Part 2 and reads them word for word. What effect does this have?",
    "options": {
      "A": "It is ignored, because notes count as part of the real answer",
      "B": "The speech sounds read rather than natural, which lowers fluency",
      "C": "It is penalised under Writing since notes are written text",
      "D": "It is rewarded since reading proves that the candidate is well prepared"
    },
    "answer": "B",
    "explanation": "Notes are meant as prompts, not scripts. Reading word for word reduces natural fluency. It has nothing to do with the Writing paper.",
    "id": 940
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "How should a candidate reply when asked 'What kind of music do you enjoy?'",
    "options": {
      "A": "Answer 'I do not enjoy any' and then stay silent",
      "B": "Mention a genre, give a reason and add a short example",
      "C": "Ask the examiner what kind of music they enjoy instead",
      "D": "Say that music is a kind of art that people enjoy in many ways"
    },
    "answer": "B",
    "explanation": "A specific, developed answer serves Part 1 well. A generic statement, silence or a return question does not.",
    "id": 941
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "In Part 3 a candidate is asked to compare life now with life fifty years ago. Which phrase would be best?",
    "options": {
      "A": "The past was the past and now is now, and that is all of it.",
      "B": "I compare to the past, and now is information and more information.",
      "C": "Compared with the past, people now access more information.",
      "D": "Fifty years is a number between forty and sixty, and it is long."
    },
    "answer": "C",
    "explanation": "A clear comparison with correct grammar and a topic link is best. The other options are ungrammatical or empty.",
    "id": 942
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "Which of these shows range in Grammatical Range and Accuracy?",
    "options": {
      "A": "A mix of simple and complex sentences, such as relative clauses, with few errors",
      "B": "Using very short sentences in every answer with perfect accuracy",
      "C": "Using memorised phrases in every answer, whatever the question",
      "D": "Using long sentences that contain many errors in every line"
    },
    "answer": "A",
    "explanation": "A mix of structures with good control shows range and accuracy. Only short sentences or many errors do not.",
    "id": 943
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "A candidate is given the cue card topic 'Describe a book you enjoyed' but has not read many books. What is the best advice?",
    "options": {
      "A": "Invent a topic that has nothing to do with the card",
      "B": "Refuse to answer the question and ask for a different card",
      "C": "Stay silent for two minutes and then say thank you",
      "D": "Describe a book or something similar, such as a film, and speak at length"
    },
    "answer": "D",
    "explanation": "Candidates can adapt the topic and should speak at length, even drawing on a similar experience. Refusing or staying silent earns nothing.",
    "id": 944
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "Which sign of coherence can be seen in a Part 2 talk?",
    "options": {
      "A": "A list of unrelated sentences about many topics at random",
      "B": "A repeated opening phrase that is used in every answer",
      "C": "A beginning, a middle and an end, with links such as 'after that' and 'finally'",
      "D": "A single long sentence with no pauses at all in the talk"
    },
    "answer": "C",
    "explanation": "Logical organisation with links shows coherence. Random sentences or repeated phrases do not.",
    "id": 945
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "The examiner asks 'Why?' after a Part 3 answer. What does this typically show?",
    "options": {
      "A": "The examiner is going to end the test early",
      "B": "The candidate gave a wrong answer and has to start again",
      "C": "The examiner wants the candidate to extend the answer",
      "D": "The candidate should switch to the Part 2 topic"
    },
    "answer": "C",
    "explanation": "A follow-up 'Why?' invites more development and gives the candidate a chance to show language. It is not a correction.",
    "id": 946
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "Which idiom would be most natural in Part 1 to say you were nervous at an event?",
    "options": {
      "A": "I had butterflies in my hands and in my shoes at the stage.",
      "B": "I put the butterflies in the stomach before the stage.",
      "C": "I was a butterfly of the stomach and was nervous on stage.",
      "D": "I had butterflies in my stomach before I went on stage."
    },
    "answer": "D",
    "explanation": "Having butterflies in your stomach is a natural idiom for nervousness. The others distort the expression.",
    "id": 947
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "Is the Speaking test the same for Academic and General Training candidates?",
    "options": {
      "A": "Yes, the same format and criteria are used for both modules",
      "B": "No, General Training candidates are tested on Part 1",
      "C": "No, Academic candidates take a longer Speaking test with extra parts",
      "D": "No, the Speaking test is given in writing to Academic candidates"
    },
    "answer": "A",
    "explanation": "The Speaking test is the same for both modules. Only Reading and Writing differ.",
    "id": 948
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "How should a candidate respond to a Part 3 question on an unfamiliar topic, such as space tourism?",
    "options": {
      "A": "Repeat the key words of the question until the examiner moves on",
      "B": "Use general knowledge and personal opinion to give a reasoned answer, even without specialist facts",
      "C": "Say that the topic is too difficult and ask the examiner to change it",
      "D": "Refuse to speak until the candidate has looked up the subject"
    },
    "answer": "B",
    "explanation": "Part 3 tests language, not expert knowledge. A reasoned opinion is sufficient.",
    "id": 949
  },
  {
    "domain": "speaking_parts_criteria",
    "question": "Which of the following is the best example of a linking phrase to add a related point in Part 3?",
    "options": {
      "A": "Because of that, as a consequence, and so, cost issue.",
      "B": "On the contrary to that, we consider cost of an issue.",
      "C": "In contrast to that, it is the same cost issue to consider.",
      "D": "In addition, there is also a cost issue to consider."
    },
    "answer": "D",
    "explanation": "In addition adds a related idea. The others misuse contrast or pile up connectors without sense.",
    "id": 950
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Choose the sentence that is grammatically correct.",
    "options": {
      "A": "If the government would have invested earlier, traffic is lighter today.",
      "B": "If the government invested earlier, traffic would be lighter today.",
      "C": "If the government has invested earlier, traffic would have been lighter.",
      "D": "If the government had invested earlier, traffic would be lighter today."
    },
    "answer": "D",
    "explanation": "A mixed conditional uses 'had + past participle' in the if-clause for a past condition and 'would + base verb' for a present result. The other versions mix the tense forms incorrectly.",
    "id": 951
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which word best completes the collocation? 'The report ____ attention to a serious shortage of nurses.'",
    "options": {
      "A": "makes",
      "B": "puts",
      "C": "takes",
      "D": "draws"
    },
    "answer": "D",
    "explanation": "'Draw attention to' is the fixed collocation. The other verbs are common in different phrases, such as 'make a point' or 'pay attention'.",
    "id": 952
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which sentence is the best paraphrase of: 'The number of tourists has risen sharply since 2015.'?",
    "options": {
      "A": "There has been a steep increase in visitor numbers since 2015.",
      "B": "Visitors have been rising slowly in the years after 2015.",
      "C": "Tourists increased sharply up until about 2015.",
      "D": "The number of tourists was sharp in 2015."
    },
    "answer": "A",
    "explanation": "The paraphrase keeps the time reference and the strong rise using 'steep increase' and 'visitor numbers'. The other options change the speed, the time or the meaning.",
    "id": 953
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which sentence uses the article correctly?",
    "options": {
      "A": "She is a honest person with an university degree.",
      "B": "She is a honest person with a university degree.",
      "C": "She is an honest person with a university degree.",
      "D": "She is an honest person with an university degree."
    },
    "answer": "C",
    "explanation": "'Honest' begins with a vowel sound, so it takes 'an', and 'university' begins with a /j/ consonant sound, so it takes 'a'. Articles depend on pronunciation and not on spelling.",
    "id": 954
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Choose the best linking word: 'The city has excellent public transport; ____, many residents still prefer to drive.'",
    "options": {
      "A": "moreover",
      "B": "consequently",
      "C": "for example",
      "D": "nevertheless"
    },
    "answer": "D",
    "explanation": "The second clause contrasts with the first, so a contrast word is needed. 'Therefore' and 'moreover' add result or extra support, which does not fit.",
    "id": 955
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which sentence contains a subject-verb agreement error?",
    "options": {
      "A": "The results of the survey were surprising.",
      "B": "A number of students are applying this year.",
      "C": "The number of applications are increasing each year.",
      "D": "Each of the candidates has a separate booking."
    },
    "answer": "C",
    "explanation": "'The number of' takes a singular verb, so 'is increasing' is correct. The other sentences are accurate.",
    "id": 956
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which word form completes the sentence correctly? 'Her ____ in the final interview impressed the panel.'",
    "options": {
      "A": "performance",
      "B": "performed",
      "C": "performing",
      "D": "perform"
    },
    "answer": "A",
    "explanation": "A noun is needed after 'her', and 'performance' is the noun. The other forms are verbs or participles.",
    "id": 957
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Choose the correct preposition: 'Many students are not interested ____ learning grammar rules in isolation.'",
    "options": {
      "A": "on",
      "B": "about",
      "C": "at",
      "D": "in"
    },
    "answer": "D",
    "explanation": "'Interested in' is the standard collocation. 'About' is used with 'concerned' or 'worried', not with 'interested'.",
    "id": 958
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which phrasal verb best completes: 'The team will ____ a survey of 500 residents next month.'?",
    "options": {
      "A": "make out",
      "B": "carry out",
      "C": "bring out",
      "D": "put out"
    },
    "answer": "B",
    "explanation": "'Carry out a survey' is the standard collocation for performing a study. 'Make out' means to see or understand with difficulty, and the others have unrelated meanings.",
    "id": 959
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Rewrite without changing the meaning: 'It is unlikely that prices will fall.'",
    "options": {
      "A": "Prices are not likely falling.",
      "B": "Prices are unlikely to fall.",
      "C": "Prices unlikely will fall.",
      "D": "Prices are unlikely they will fall."
    },
    "answer": "B",
    "explanation": "The structure 'be unlikely + to + infinitive' is a correct transformation. The others break the grammar of the structure.",
    "id": 960
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "A candidate writes: 'The graph shows the number of peoples who visited the museum.' What is the error?",
    "options": {
      "A": "'peoples' should be 'people'",
      "B": "'visited' should be 'visiting'",
      "C": "'the number of' should be 'a number'",
      "D": "'shows' should be 'show'"
    },
    "answer": "A",
    "explanation": "'People' is already plural, so it takes no -s in this sense. The other parts of the sentence are correct.",
    "id": 961
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which sentence is punctuated correctly?",
    "options": {
      "A": "Although it was raining, they continued the experiment.",
      "B": "Although it was raining; they continued the experiment.",
      "C": "Although, it was raining they continued the experiment.",
      "D": "Although it was raining they, continued the experiment."
    },
    "answer": "A",
    "explanation": "A comma follows a subordinate clause that opens a sentence. A semicolon cannot join a dependent clause to a main clause.",
    "id": 962
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which word is closest in meaning to 'substantial' in the phrase 'a substantial increase in profits'?",
    "options": {
      "A": "intermittent",
      "B": "negligible",
      "C": "temporary",
      "D": "considerable"
    },
    "answer": "D",
    "explanation": "'Substantial' means large in amount or significance, as does 'considerable'. 'Negligible' means the opposite.",
    "id": 963
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Choose the correct tense: 'By the time the lecture ended, the students ____ all the notes.'",
    "options": {
      "A": "were writing",
      "B": "had written",
      "C": "have written",
      "D": "would write"
    },
    "answer": "B",
    "explanation": "'By the time' with a past simple clause calls for the past perfect in the earlier action. The others do not show that sequence.",
    "id": 964
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which sentence best avoids repetition when paraphrasing 'Education is important for economic development'?",
    "options": {
      "A": "Schooling plays a key role in a country's financial growth.",
      "B": "Economic development is important for education.",
      "C": "Education matters a great deal in economic development.",
      "D": "Education is important for economic growth."
    },
    "answer": "A",
    "explanation": "The paraphrase replaces both key terms with synonyms while keeping the meaning. One alternative reverses the relationship between the ideas, and the others keep the original words.",
    "id": 965
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which sentence uses 'despite' correctly?",
    "options": {
      "A": "Despite the heavy rain, but the match went ahead.",
      "B": "Despite of the heavy rain, the match went ahead.",
      "C": "Despite it rained heavily, the match went ahead.",
      "D": "Despite the heavy rain, the match went ahead."
    },
    "answer": "D",
    "explanation": "'Despite' is followed by a noun phrase or an -ing form, without 'of' and without 'but'. The other versions use the wrong structure.",
    "id": 966
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "In 'The company has recently launched a new product, ____ has already attracted many customers.' which word fits?",
    "options": {
      "A": "who",
      "B": "what",
      "C": "which",
      "D": "where"
    },
    "answer": "C",
    "explanation": "'Which' introduces a non-defining relative clause referring to the whole product. 'Who' is for people and 'where' for places.",
    "id": 967
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "A student writes: 'I look forward to hear from you.' What is the correction?",
    "options": {
      "A": "I look forward to have heard from you.",
      "B": "I look forward hearing from you.",
      "C": "I look forward to hearing from you.",
      "D": "I look forward to heard from you."
    },
    "answer": "C",
    "explanation": "In 'look forward to', 'to' is a preposition, so the verb takes the -ing form. This is a very common error in General Training letters.",
    "id": 968
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which is the best synonym for 'mitigate' in an essay about climate change?",
    "options": {
      "A": "ignore the long-term cause of",
      "B": "argue against",
      "C": "measure the exact size of",
      "D": "reduce the effect of"
    },
    "answer": "D",
    "explanation": "'Mitigate' means to make something less severe. The other phrases give different meanings.",
    "id": 969
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which sentence is a correct second conditional?",
    "options": {
      "A": "If I had more time, I would take a second course.",
      "B": "If I had more time, I will take a second course.",
      "C": "If I would have more time, I took a second course.",
      "D": "If I will have more time, I would take a second course."
    },
    "answer": "A",
    "explanation": "The second conditional uses the past simple in the if-clause and 'would' with the base verb in the main clause. It expresses an unreal present situation.",
    "id": 970
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which sentence is written in the passive voice correctly?",
    "options": {
      "A": "The results were publish in a national journal last year.",
      "B": "The results were published in a national journal last year.",
      "C": "The results published in a national journal last year.",
      "D": "The results have been publishing in a national journal last year."
    },
    "answer": "B",
    "explanation": "The passive needs 'be + past participle', and the past simple 'were published' matches 'last year'. The other forms lack the right structure or tense.",
    "id": 971
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which of these shows a correct use of 'fewer' or 'less'?",
    "options": {
      "A": "There is fewer traffic on the road than before.",
      "B": "There are fewer cars on the road than before.",
      "C": "There are less traffic on the road than before.",
      "D": "There are less cars on the road than before."
    },
    "answer": "B",
    "explanation": "'Fewer' is used with countable plural nouns such as cars, and 'less' with uncountable nouns such as traffic. The other sentences mix them.",
    "id": 972
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Choose the best word: 'The government should take ____ to protect the environment.'",
    "options": {
      "A": "measures",
      "B": "approaches",
      "C": "methods",
      "D": "moves"
    },
    "answer": "A",
    "explanation": "'Take measures' is a standard collocation, and 'take steps' is similar. The other nouns do not combine with 'take' in this meaning.",
    "id": 973
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which sentence is the most formal, suitable for a Task 2 essay?",
    "options": {
      "A": "You can see that technology is changing education.",
      "B": "Everybody knows that new gadgets have really changed school life.",
      "C": "It is argued that technology has transformed education.",
      "D": "People say that tech has changed school a lot."
    },
    "answer": "C",
    "explanation": "Academic writing prefers impersonal structures such as 'It is often argued that'. The other sentences use informal vocabulary or a direct address to the reader.",
    "id": 974
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which pair of words is most appropriate to complete: 'Not only ____ the experiment fail, but it also cost a great deal of money.'?",
    "options": {
      "A": "has",
      "B": "was",
      "C": "does",
      "D": "did"
    },
    "answer": "D",
    "explanation": "After 'Not only' at the start of a sentence, the auxiliary comes before the subject, and the past simple needs 'did'. 'Has' would require a present perfect.",
    "id": 975
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which adjective collocates with 'increase' to describe a big, sudden rise?",
    "options": {
      "A": "wide",
      "B": "strict",
      "C": "sharp",
      "D": "hard"
    },
    "answer": "C",
    "explanation": "'A sharp increase' is the standard pairing in Task 1 language. The other adjectives are real words, but they do not combine with 'increase'.",
    "id": 976
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which sentence correctly uses 'whereas'?",
    "options": {
      "A": "Some students prefer lectures, whereas, others favour group work and.",
      "B": "Some students prefer lectures, whereas others favour group work.",
      "C": "Whereas some students prefer lectures but others favour group work.",
      "D": "Some students prefer lectures whereas of others favour group work."
    },
    "answer": "B",
    "explanation": "'Whereas' links two contrasting clauses within one sentence. The other versions add extra words or misplace the connecting word.",
    "id": 977
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "What is the best paraphrase of 'a large proportion of the population'?",
    "options": {
      "A": "a few of the inhabitants",
      "B": "a small number of the local people",
      "C": "a significant percentage of residents",
      "D": "the whole group of citizens"
    },
    "answer": "C",
    "explanation": "The paraphrase keeps the idea of a large share. The other options change the quantity.",
    "id": 978
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which sentence has the correct word order?",
    "options": {
      "A": "The lecturer asked us where we had found the data.",
      "B": "The lecturer asked us where had we found the data.",
      "C": "The lecturer asked us where we found had the data.",
      "D": "The lecturer asked us where did we find the data."
    },
    "answer": "A",
    "explanation": "In reported questions, the word order is the same as in a statement, with no inversion. The other versions keep the question order or misplace the auxiliary.",
    "id": 979
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which verb best completes the sentence? 'The new law will ____ a major change in how companies operate.'",
    "options": {
      "A": "bring up",
      "B": "bring forward",
      "C": "bring about",
      "D": "bring out"
    },
    "answer": "C",
    "explanation": "'Bring about' means cause something to happen. 'Bring out' means release or reveal, and the other phrases are not natural here.",
    "id": 980
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which sentence uses a comma correctly with a non-defining relative clause?",
    "options": {
      "A": "My brother who lives in Munich, works as an engineer.",
      "B": "My brother, who lives in Munich, works as an engineer.",
      "C": "My brother, who lives in Munich works as an engineer.",
      "D": "My brother who, lives in Munich works as an engineer."
    },
    "answer": "B",
    "explanation": "Non-defining clauses are placed between commas at both ends. The other versions leave out or misplace a comma.",
    "id": 981
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which word is spelled correctly in British and American English?",
    "options": {
      "A": "analyse (British) and analyze (American)",
      "B": "analise (British) and analyze (American)",
      "C": "analyze (British) and analize (American)",
      "D": "analize (British) and analyse (American)"
    },
    "answer": "A",
    "explanation": "British English uses -yse for analyse, and American uses -yze. The other pairs contain forms that do not exist or reverse the convention.",
    "id": 982
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which phrase is the best way to introduce an example in an essay?",
    "options": {
      "A": "For instance,",
      "B": "On the other hand,",
      "C": "As a result,",
      "D": "In conclusion,"
    },
    "answer": "A",
    "explanation": "'For instance' introduces an example, while the other phrases show contrast, summary and consequence.",
    "id": 983
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which sentence is the clearest paraphrase of 'Few people disagree with this idea'?",
    "options": {
      "A": "Some people have not heard of this idea.",
      "B": "A few people favour this idea.",
      "C": "Many people reject this idea.",
      "D": "Most people accept this idea."
    },
    "answer": "D",
    "explanation": "'Few disagree' means most agree. A careless reader may take 'few' to mean support, but it refers to the disagreeing group.",
    "id": 984
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which is the best correction? 'The data shows that unemployment has fall.'",
    "options": {
      "A": "The data show that unemployment has falling.",
      "B": "The data show that unemployment has fallen.",
      "C": "The data shows that unemployment has fell.",
      "D": "The data shows that unemployment have fallen."
    },
    "answer": "B",
    "explanation": "The present perfect needs the past participle 'fallen'. 'Data' is treated as plural in formal academic writing, although the singular is increasingly accepted.",
    "id": 985
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which expression means 'to start something new'?",
    "options": {
      "A": "break even on",
      "B": "break the ice with",
      "C": "break down in",
      "D": "break new ground"
    },
    "answer": "D",
    "explanation": "'Break new ground' means to do something innovative. 'Break the ice' means start a conversation, and 'break even' means neither gain nor lose money.",
    "id": 986
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Choose the sentence with correct parallel structure.",
    "options": {
      "A": "She enjoys swimming, to cycle and hiking.",
      "B": "She enjoys swimming, cycle and hiking.",
      "C": "She enjoys swimming, cycling and hiking.",
      "D": "She enjoys to swim, cycling and hike."
    },
    "answer": "C",
    "explanation": "Items in a list must have the same grammatical form, and all three here are -ing forms. The others mix infinitives and base forms.",
    "id": 987
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which word fits the gap? 'The more you practise, ____ your speaking becomes.'",
    "options": {
      "A": "the most fluent",
      "B": "the more fluent",
      "C": "so fluent",
      "D": "more fluent than"
    },
    "answer": "B",
    "explanation": "The comparative pattern 'the more ..., the more ...' needs 'the' and a comparative adjective. The other forms do not fit this structure.",
    "id": 988
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "What is the effect of memorising a whole paragraph for Writing Task 2?",
    "options": {
      "A": "The memorised text may be ignored, lowering the marks.",
      "B": "The paragraph is accepted if the grammar is correct.",
      "C": "The examiner counts it as vocabulary range.",
      "D": "The paragraph gains extra marks for accuracy."
    },
    "answer": "A",
    "explanation": "Memorised material that is not relevant to the question is disregarded or penalised. Producing original, relevant language is what the descriptors reward.",
    "id": 989
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which sentence uses the present perfect correctly?",
    "options": {
      "A": "I live in Hamburg since 2019.",
      "B": "I have lived in Hamburg since 2019.",
      "C": "I am living in Hamburg since 2019.",
      "D": "I have lived in Hamburg in 2019."
    },
    "answer": "B",
    "explanation": "'Since' with a starting point in the past takes the present perfect. A finished time expression such as 'in 2019' alone does not.",
    "id": 990
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which word is a more precise alternative to 'big' in 'a big problem'?",
    "options": {
      "A": "towering",
      "B": "broad",
      "C": "lengthy",
      "D": "serious"
    },
    "answer": "D",
    "explanation": "'Serious problem' is a common collocation that is also more precise. The other adjectives describe physical size.",
    "id": 991
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which sentence contains a correct use of 'its' and 'it's'?",
    "options": {
      "A": "It's clear that the city has lost its main bridge.",
      "B": "Its clear that the city has lost its main bridge.",
      "C": "It's clear that the city has lost it's main bridge.",
      "D": "Its clear that the city has lost it's main bridge."
    },
    "answer": "A",
    "explanation": "'It's' is short for 'it is', and 'its' is the possessive. Only the first version uses both properly.",
    "id": 992
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "In Task 2, which sentence is a suitable thesis statement for an opinion essay?",
    "options": {
      "A": "I strongly believe governments should fund public transport.",
      "B": "Public transport has buses and trains.",
      "C": "This essay will discuss many things about transport.",
      "D": "Many people in big cities use public transport every day."
    },
    "answer": "A",
    "explanation": "A thesis states a position that answers the question. The other options describe, announce or state facts without taking a position.",
    "id": 993
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which word means the opposite of 'scarce'?",
    "options": {
      "A": "restricted",
      "B": "abundant",
      "C": "insufficient",
      "D": "inadequate"
    },
    "answer": "B",
    "explanation": "'Abundant' means plentiful, whereas 'insufficient', 'restricted' and 'inadequate' describe too little.",
    "id": 994
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which sentence is correct?",
    "options": {
      "A": "Neither of the manager nor the employees were available.",
      "B": "Neither the manager or the employees were available.",
      "C": "Neither the manager nor the employees were available.",
      "D": "Neither the manager nor the employees was available."
    },
    "answer": "C",
    "explanation": "'Neither' pairs with 'nor', and the verb agrees with the nearer subject, which is plural here. The other forms break either rule.",
    "id": 995
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which sentence has a correct use of the word 'affect' or 'effect'?",
    "options": {
      "A": "Pollution has a harmful affect on marine life.",
      "B": "Pollution has harmful effects of marine life.",
      "C": "Pollution effects marine life with harm.",
      "D": "Pollution has a harmful effect on marine life."
    },
    "answer": "D",
    "explanation": "'Effect' is the noun and 'affect' is usually the verb. 'A harmful effect' follows the correct article and noun.",
    "id": 996
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which is the best way to rewrite 'Most students pass if they study' as a first conditional?",
    "options": {
      "A": "If students studied, they would pass.",
      "B": "If students study, they will pass.",
      "C": "If students will study, they pass.",
      "D": "If students had studied, they would have passed."
    },
    "answer": "B",
    "explanation": "The first conditional uses the present simple in the if-clause and 'will' in the main clause. It refers to a real possibility.",
    "id": 997
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which verb is the most formal replacement for 'get' in 'get permission from the authorities'?",
    "options": {
      "A": "capture",
      "B": "approach",
      "C": "obtain",
      "D": "possess"
    },
    "answer": "C",
    "explanation": "'Obtain permission' is the formal and natural choice. 'Approach', 'capture' and 'possess' do not collocate with permission.",
    "id": 998
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which sentence has a misplaced modifier?",
    "options": {
      "A": "Walking down the street, I thought the trees looked beautiful.",
      "B": "Walking down the street, the trees looked beautiful to me.",
      "C": "The trees looked beautiful as I walked down the street.",
      "D": "As I walked down the street, the trees looked beautiful."
    },
    "answer": "B",
    "explanation": "The opening phrase implies that the trees are walking, so the modifier is attached to the wrong subject. The other sentences fix it by naming the walker.",
    "id": 999
  },
  {
    "domain": "grammar_vocab_paraphrase",
    "question": "Which sentence has the correct use of 'a number of' versus 'the number of'?",
    "options": {
      "A": "The number of problems have been reported, and a number of complaints is rising.",
      "B": "A number of problems has been reported, and the number of complaints are rising.",
      "C": "A number of problems have been reported, and the number of complaints is rising.",
      "D": "A number of problems have been reported, and the number of complaints are rising."
    },
    "answer": "C",
    "explanation": "'A number of' takes a plural verb, and 'the number of' takes a singular verb. Only the sentence with 'a number of problems have' and 'the number of complaints is' applies both rules.",
    "id": 1000
  }
];
