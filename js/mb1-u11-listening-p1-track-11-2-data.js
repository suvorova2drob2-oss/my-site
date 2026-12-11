/**
 * Unit 11 · Listening Part 1 · Track 11.2 (picture MC).
 * Text verbatim from Students Book pp. 172–173 (PDF 177–178). Images: img/qN-x.jpg from PDF crop.
 */
(function (W) {
  function opt(n, letter, label) {
    return { letter: letter, label: label, img: "img/q" + n + "-" + letter.toLowerCase() + ".jpg" };
  }

  W.MB1_U11_LISTENING_P1 = {
    id: "mb1-u11-listen-p1-11-2",
    trackLabel: "Track 11.2",
    audioSrc: "",
    introHtml:
      "<strong>11.2</strong> You will hear people talking in seven different situations. For questions 1&ndash;7, choose the best answer (<strong>A</strong>, <strong>B</strong> or <strong>C</strong>).",
    examTipHtml:
      "<strong>Don&rsquo;t forget!</strong><ul class=\"mb1-oc-tip-list\" style=\"margin:8px 0 0;padding-left:1.1rem;\">" +
      "<li>There will be words to distract you, so listen carefully to the whole dialogue before you choose the answer.</li>" +
      "<li>You will hear each recording twice. The second time you listen, check your answers.</li>" +
      "</ul>",
    speakEx1Intro:
      "Work in pairs. Look at questions 1 and 2 below. <strong>Student A:</strong> describe the pictures in Question 1 to your partner. <strong>Student B:</strong> describe the pictures in Question 2.",
    speakAfter:
      "Work in pairs. Discuss: How often do you stay in a hotel? Do you like staying in hotels? Why/why not? What would you like to have in your room if you stayed in a hotel?",
    questions: [
      {
        num: 1,
        prompt: "Which hotel room does the woman choose?",
        key: null,
        options: [
          opt(1, "A", "Twin beds, bathroom visible from the door"),
          opt(1, "B", "Double bed and balcony with a sea view"),
          opt(1, "C", "Small room with a single bed and sofa bed"),
        ],
      },
      {
        num: 2,
        prompt: "What does the car need before the trip?",
        key: null,
        options: [
          opt(2, "A", "Washing the car"),
          opt(2, "B", "Pumping up a tyre"),
          opt(2, "C", "Checking under the bonnet"),
        ],
      },
      {
        num: 3,
        prompt: "Where is the saucepan?",
        key: null,
        options: [
          opt(3, "A", "On the cooker"),
          opt(3, "B", "In the dishwasher"),
          opt(3, "C", "In a wall cupboard with plates"),
        ],
      },
      {
        num: 4,
        prompt: "Where is the man&rsquo;s new flat located?",
        key: null,
        options: [
          opt(4, "A", "Between the railway and the park"),
          opt(4, "B", "On the far side of the park from the railway"),
          opt(4, "C", "Next to the building with an M sign"),
        ],
      },
      {
        num: 5,
        prompt: "How much does the company charge per hour?",
        key: null,
        options: [
          opt(5, "A", "&pound;10.50"),
          opt(5, "B", "&pound;12.50"),
          opt(5, "C", "&pound;15"),
        ],
      },
      {
        num: 6,
        prompt: "Where do they decide to put the lamp?",
        key: null,
        options: [
          opt(6, "A", "On a TV unit"),
          opt(6, "B", "On a shelf with books"),
          opt(6, "C", "On a side table by an armchair"),
        ],
      },
      {
        num: 7,
        prompt: "Who does the building belong to?",
        key: null,
        options: [
          opt(7, "A", "A rock musician on stage"),
          opt(7, "B", "A royal couple"),
          opt(7, "C", "Business people in suits"),
        ],
      },
    ],
    ready: true,
  };
})(typeof window !== "undefined" ? window : undefined);