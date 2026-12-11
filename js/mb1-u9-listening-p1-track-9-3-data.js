/**
 * Mastering B1 Exams · Unit 9 · Listening Part 1 · Track 9.3
 * Keys null until audio / audioscript confirmed.
 */
(function (W) {
  function opt(n, letter, label) {
    return { letter: letter, label: label, img: "img/q" + n + "-" + letter.toLowerCase() + ".jpg" };
  }

  W.MB1_U9_LISTENING_P1 = {
    id: "mb1-u9-listen-p1-9-3",
    trackLabel: "Track 9.3",
    audioSrc: "",
    speakEx1Intro:
      "Work in pairs. Look at the three pictures in question 1 in Exercise 2 below. Describe what you see in each picture. Use the vocabulary in the box.",
    wordBox: [
      "behind",
      "near",
      "next to",
      "on the left",
      "on the other side",
      "opposite",
    ],
    introHtml:
      "<strong>9.3</strong> You will hear people talking in seven different situations. For questions 1&ndash;7, choose the best answer (<strong>A</strong>, <strong>B</strong> or <strong>C</strong>).",
    examNote:
      "You hear the recording twice in the exam. Answer keys will be added when the audio is wired.",
    examTipHtml:
      "<strong>What to expect in the exam</strong><ul class=\"mb1-oc-tip-list\" style=\"margin:8px 0 0;padding-left:1.1rem;\">" +
      "<li>You will hear each recording twice. The second time you listen, you can check your answers.</li>" +
      "<li>The pictures often show similar scenes &mdash; listen for details, not only the general topic.</li>" +
      "</ul>",
    questions: [
      {
        num: 1,
        prompt: "Where is the Newton Building?",
        key: null,
        options: [
          opt(1, "A", "Path and bridge towards the yellow building"),
          opt(1, "B", "Yellow building across a pond; brown building on the left"),
          opt(1, "C", "Yellow building on the right; brown building on the left; canal between"),
        ],
      },
      {
        num: 2,
        prompt: "What subject did the woman do best in?",
        key: null,
        options: [
          opt(2, "A", "Calculator (maths)"),
          opt(2, "B", "Globe and map (geography)"),
          opt(2, "C", "Test tube, flask and DNA (science)"),
        ],
      },
      {
        num: 3,
        prompt: "How will students receive a student card?",
        key: null,
        options: [
          opt(3, "A", "Student card in an envelope"),
          opt(3, "B", "Card handed over at a desk"),
          opt(3, "C", "Digital student card on a phone"),
        ],
      },
      {
        num: 4,
        prompt: "What was the noise?",
        key: null,
        options: [
          opt(4, "A", "Worker with a jackhammer outside the building"),
          opt(4, "B", "Woman talking on her phone"),
          opt(4, "C", "Children playing hopscotch"),
        ],
      },
      {
        num: 5,
        prompt: "What does the woman plan to study?",
        key: null,
        options: [
          opt(5, "A", "Painting at an easel"),
          opt(5, "B", "Using a sewing machine"),
          opt(5, "C", "Taking a photograph"),
        ],
      },
      {
        num: 6,
        prompt: "What does the man want?",
        key: null,
        options: [
          opt(6, "A", "Laptop power adapter"),
          opt(6, "B", "Double wall socket"),
          opt(6, "C", "Headphones"),
        ],
      },
      {
        num: 7,
        prompt: "How does the woman prefer to learn?",
        key: null,
        options: [
          opt(7, "A", "Reading a book at a desk"),
          opt(7, "B", "Watching a lesson on a computer"),
          opt(7, "C", "Looking at a painting in a gallery"),
        ],
      },
    ],
  };
})(typeof window !== "undefined" ? window : undefined);
