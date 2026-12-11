/**
 * Mastering B1 Exams · Unit 1 · Listening Part 1 · Track 1.1 (In style).
 * Keys: set `key` when audio is confirmed; null = not scored on Check yet.
 */
(function (W) {
  W.MB1_U1_LISTENING_P1 = {
    id: "mb1-u1-listen-p1-1-1",
    trackLabel: "Track 1.1",
    audioSrc: "",
    introHtml:
      "<strong>1</strong> <strong>1.1</strong> Read question 1 and look at the three pictures. Then listen to and read the extract from the Audioscript. The underlined sections contain words or phrases which refer to pictures A, B and C. Choose the correct answer (<strong>A</strong>, <strong>B</strong> or <strong>C</strong>).",
    examNote:
      "For questions 2&ndash;7, listen to Track 1.1 and choose <strong>A</strong>, <strong>B</strong> or <strong>C</strong>. (Answer keys for 2&ndash;7 will be added when the audio is wired.)",
    questions: [
      {
        num: 1,
        prompt: "What does the woman decide to order?",
        key: "B",
        options: [
          { letter: "A", label: "Risotto (rice)", img: "img/q1-a.jpg" },
          { letter: "B", label: "Pizza with mushrooms and peppers", img: "img/q1-b.jpg" },
          { letter: "C", label: "Pasta with prawns", img: "img/q1-c.jpg" },
        ],
      },
      {
        num: 2,
        prompt: "How is the man getting to work today?",
        key: null,
        options: [
          { letter: "A", label: "London taxi", img: "img/q2-a.jpg" },
          { letter: "B", label: "Bicycle", img: "img/q2-b.jpg" },
          { letter: "C", label: "Car", img: "img/q2-c.jpg" },
        ],
      },
      {
        num: 3,
        prompt: "What has the woman lost?",
        key: null,
        options: [
          { letter: "A", label: "Phone charger", img: "img/q3-a.jpg" },
          { letter: "B", label: "Passport", img: "img/q3-b.jpg" },
          { letter: "C", label: "Travel neck pillow", img: "img/q3-c.jpg" },
        ],
      },
      {
        num: 4,
        prompt: "What T-shirt is the woman wearing in the photo?",
        key: null,
        options: [
          { letter: "A", label: "Plain white T-shirt · blue glasses", img: "img/q4-a.jpg" },
          { letter: "B", label: "Striped T-shirt · red glasses", img: "img/q4-b.jpg" },
          { letter: "C", label: "Black T-shirt · singer graphic", img: "img/q4-c.jpg" },
        ],
      },
      {
        num: 5,
        prompt: "What is the price of the newest smartwatch this week?",
        key: null,
        options: [
          { letter: "A", label: "\u00a3100", img: "img/q5-a.jpg" },
          { letter: "B", label: "\u00a3200", img: "img/q5-b.jpg" },
          { letter: "C", label: "\u00a3300", img: "img/q5-c.jpg" },
        ],
      },
      {
        num: 6,
        prompt: "Which magazine does the man decide to buy?",
        key: null,
        options: [
          { letter: "A", label: "Music / concert", img: "img/q6-a.jpg" },
          { letter: "B", label: "Sports car", img: "img/q6-b.jpg" },
          { letter: "C", label: "Cooking", img: "img/q6-c.jpg" },
        ],
      },
      {
        num: 7,
        prompt: "Why are the streets around the main square closed today?",
        key: null,
        options: [
          { letter: "A", label: "Outdoor concert", img: "img/q7-a.jpg" },
          { letter: "B", label: "Public speech", img: "img/q7-b.jpg" },
          { letter: "C", label: "Street market", img: "img/q7-c.jpg" },
        ],
      },
    ],
    audioscriptQ1: {
      title: "Audioscript extract · Question 1",
      lines: [
        { speaker: "Woman", text: "I\u2019m glad we decided to have Italian food. I really like this restaurant." },
        { speaker: "Man", html: "Me too. What do you want to eat? <u class=\"mb1-l-hit mb1-l-hit-b\">If I know you, it\u2019ll be the pizza. That\u2019s what you usually have.</u>" },
        {
          speaker: "Woman",
          html:
            "Yes, <u class=\"mb1-l-hit mb1-l-hit-b\">this one with mushrooms and peppers</u> looks delicious. <u class=\"mb1-l-hit mb1-l-hit-c\">But then, well \u2013 this pasta with prawns looks really interesting, too. I don\u2019t often eat pasta.</u>",
        },
        { speaker: "Man", html: "<u class=\"mb1-l-hit mb1-l-hit-a\">What about the risotto? You like rice.</u>" },
        { speaker: "Woman", html: "It\u2019s true, but you know what? I think <u class=\"mb1-l-hit mb1-l-hit-b\">I\u2019ll have what I normally order.</u>" },
        {
          speaker: "Man",
          html: "Okay, and <u class=\"mb1-l-hit mb1-l-hit-c\">I think I\u2019ll have that pasta you mentioned.</u>",
        },
      ],
    },
  };
})(typeof window !== "undefined" ? window : this);