/**
 * Mastering B1 Exams · Unit 9 · Grammar · Past perfect simple and continuous.
 * Text verbatim from coursebook (see unit9/grammar/past-perfect/img/*.png).
 */
(function (W) {
  W.MB1_U9_GRAMMAR_PP = {
    ex1Instr: "Read the sentences and circle the action that happened first.",
    example: {
      text:
        "The rain <strong>had stopped</strong> by the time I <strong>left</strong> the house.",
      key: "had stopped",
    },
    ex1Items: [
      {
        num: 1,
        text:
          "By the time we <strong>arrived</strong>, he <strong>had</strong> already <strong>prepared</strong> the dinner.",
        a: "arrived",
        b: "had prepared",
        key: "had prepared",
      },
      {
        num: 2,
        text:
          "We <strong>hadn&rsquo;t studied</strong> all of the topics before we <strong>took</strong> the exam.",
        a: "hadn't studied",
        b: "took",
        key: "hadn't studied",
      },
      {
        num: 3,
        text:
          "I <strong>went</strong> back to visit my old school and it <strong>had changed</strong> a lot.",
        a: "went",
        b: "had changed",
        key: "had changed",
      },
      {
        num: 4,
        text:
          "<strong>Had</strong> you <strong>studied</strong> any English before you <strong>started</strong> this course?",
        a: "studied",
        b: "started",
        key: "studied",
      },
      {
        num: 5,
        text:
          "Miss Greene <strong>gave</strong> the best lecture I&rsquo;<strong>d</strong> ever <strong>attended</strong>.",
        a: "gave",
        b: "attended",
        key: "attended",
      },
    ],
    ex2Instr:
      "Complete the following rule about the past perfect. Use the example sentence in Exercise 1 to help you.",
    ex2Rule:
      "We use the past perfect to talk about an action that happened",
    ex3Instr:
      "Read the blog text below and complete it using the past simple or past perfect simple form of the verbs in brackets.",
    ex3BlogTitle: "THE WORLD&rsquo;S TOUGHEST COURSE?",
    ex3BlogHtml:
      "<p>Most people choose to study a language or cookery course when they are older, but not me. I wanted to learn how to survive in the wild!</p>" +
      "<p>I " +
      '<input class="gap" data-ans="had been thinking|\'d been thinking" autocomplete="off" spellcheck="false" aria-label="Gap 1" size="18" /> ' +
      '<span class="gr-bracket">(think)</span> about doing a survival course for ages and I had some free time, so I ' +
      '<input class="gap" data-ans="decided" autocomplete="off" spellcheck="false" aria-label="Gap 2" size="10" /> ' +
      '<span class="gr-bracket">(decide)</span> to book one in the jungle. I thought it was perfect for me as as I loved watching survival programmes on TV. When I ' +
      '<input class="gap" data-ans="arrived" autocomplete="off" spellcheck="false" aria-label="Gap 3" size="10" /> ' +
      '<span class="gr-bracket">(arrive)</span> in the jungle, the trainer ' +
      '<input class="gap" data-ans="had already set up|\'d already set up" autocomplete="off" spellcheck="false" aria-label="Gap 4" size="20" /> ' +
      '<span class="gr-bracket">(already / set up)</span> lots of different tasks to do. We had to build a place to sleep, start a fire and learn to collect water and food. Unfortunately, I ' +
      '<input class="gap" data-ans="hadn\'t managed|had not managed|hadn\'t manage" autocomplete="off" spellcheck="false" aria-label="Gap 5" size="16" /> ' +
      '<span class="gr-bracket">(not / manage)</span> to light a fire by the time it ' +
      '<input class="gap" data-ans="got" autocomplete="off" spellcheck="false" aria-label="Gap 6" size="8" /> ' +
      '<span class="gr-bracket">(get)</span> dark. It was far more difficult than I thought. But I loved the course! Now, I can definitely survive in the wild &ndash; for a few days at least!</p>',
    ex5Instr:
      "Complete the following sentences using the past simple and past perfect simple or past perfect continuous.",
    ex5ExampleLines: [
      "<em>Event 1: get the job offer</em> / <em>Event 2: finish my degree</em>",
      "<em>I had got the job offer before I finished my degree.</em>",
    ],
    ex5Items: [
      {
        num: 1,
        events:
          "<em>Event 1: buy a car</em> / <em>Event 2: pass her driving test</em>",
        html:
          "She " +
          '<input class="gap" data-ans="had passed her driving test|\'d passed her driving test" autocomplete="off" spellcheck="false" aria-label="Item 1 gap 1" size="26" /> ' +
          "before " +
          '<input class="gap" data-ans="she bought a car|bought a car" autocomplete="off" spellcheck="false" aria-label="Item 1 gap 2" size="18" />' +
          ".",
      },
      {
        num: 2,
        events:
          "<em>Event 1: practise the piano</em> / <em>Event 2: decide to take a break</em>",
        html:
          "He " +
          '<input class="gap" data-ans="had been practising the piano all day|had been practicing the piano all day|\'d been practising the piano all day" autocomplete="off" spellcheck="false" aria-label="Item 2 gap 1" size="32" /> ' +
          ", so " +
          '<input class="gap" data-ans="he decided to take a break|decided to take a break" autocomplete="off" spellcheck="false" aria-label="Item 2 gap 2" size="22" />' +
          ".",
      },
      {
        num: 3,
        events:
          "<em>Event 1: not arrive at the bus stop</em> / <em>Event 2: bus come</em>",
        html:
          "She " +
          '<input class="gap" data-ans="hadn\'t arrived at the bus stop|had not arrived at the bus stop" autocomplete="off" spellcheck="false" aria-label="Item 3 gap 1" size="28" /> ' +
          "by the time " +
          '<input class="gap" data-ans="the bus came|the bus had come" autocomplete="off" spellcheck="false" aria-label="Item 3 gap 2" size="14" />' +
          ".",
      },
      {
        num: 4,
        events:
          "<em>Event 1: try to fix his PC</em> / <em>Event 2: start working</em>",
        html:
          "He " +
          '<input class="gap" data-ans="had been trying to fix his pc all day|had been trying to fix his PC all day" autocomplete="off" spellcheck="false" aria-label="Item 4 gap 1" size="32" /> ' +
          ", when suddenly it " +
          '<input class="gap" data-ans="started working" autocomplete="off" spellcheck="false" aria-label="Item 4 gap 2" size="18" />' +
          ".",
      },
    ],
    ex6Speak:
      "Work in groups. Tell your group all the things you had done before 9 am this morning. Who did the most?",
    ex6Model:
      "By 9 am, I&rsquo;d already gone shopping / cleaned my teeth / got dressed / called my best friend &hellip;",
  };
})(typeof window !== "undefined" ? window : undefined);
