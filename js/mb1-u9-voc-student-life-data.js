/**
 * Mastering B1 Exams · Unit 9 · Vocabulary · Student life.
 */
(function (W) {
  W.MB1_U9_VOC_STUDENT = {
    ex1Instr:
      "Look at the questionnaire below. Complete the questions with the words in the box.",
    wordBox: ["essays", "exam", "homework", "instructions", "marks", "projects"],
    questionnaireTitle: "WHEN YOU WERE AT SCHOOL&hellip;",
    matchInstr:
      "Match the sentence beginnings 1&ndash;8 to the endings <strong>a</strong>&ndash;<strong>h</strong> to make complete sentences.",
    matchBeginnings: [
      "1. I always find it easy to <strong>follow</strong> &hellip;",
      "2. I&rsquo;m sorry I couldn&rsquo;t <strong>hand in</strong> &hellip;",
      "3. Do you mind if I <strong>borrow</strong> &hellip;",
      "4. We need to <strong>do a group</strong> &hellip;",
      "5. If you want to <strong>get good</strong> &hellip;",
      "6. Jim&rsquo;s dad is very clever, he&rsquo;s <strong>got</strong> &hellip;",
      "7. Can I <strong>do my</strong> &hellip;",
      "8. Remember to <strong>take</strong> &hellip;",
    ],
    matchEndings: [
      {
        letter: "a",
        html:
          "<strong>a</strong> <strong>project</strong> this week. Let&rsquo;s work together!",
      },
      {
        letter: "b",
        html:
          "<strong>b</strong> <strong>notes</strong> during the class. You can look at them at home.",
      },
      {
        letter: "c",
        html:
          "<strong>c</strong> <strong>your book</strong> please? I left mine at home this morning.",
      },
      {
        letter: "d",
        html:
          "<strong>d</strong> <strong>instructions</strong> because I listen carefully to the teacher.",
      },
      {
        letter: "e",
        html:
          "<strong>e</strong> two master&rsquo;s <strong>degrees</strong> from a top university!",
      },
      {
        letter: "f",
        html:
          "<strong>f</strong> <strong>my work</strong> on time. I&rsquo;ve been ill this week.",
      },
      {
        letter: "g",
        html: "<strong>g</strong> <strong>homework</strong> after dinner, please?",
      },
      {
        letter: "h",
        html: "<strong>h</strong> <strong>marks,</strong> you need to study hard!",
      },
    ],
    matchKey: { 1: "d", 2: "f", 3: "c", 4: "a", 5: "h", 6: "e", 7: "g", 8: "b" },
    questionnaire: [
      {
        num: 1,
        html:
          "Did you <strong>do</strong> <input class=\"gap\" data-ans=\"homework\" autocomplete=\"off\" spellcheck=\"false\" aria-label=\"Gap 1\" size=\"12\" /> after school? Did you often <strong>hand</strong> it <strong>in</strong> late? If yes, why?",
      },
      {
        num: 2,
        html:
          "Did you ever <strong>get</strong> top <input class=\"gap\" data-ans=\"marks\" autocomplete=\"off\" spellcheck=\"false\" aria-label=\"Gap 2\" size=\"10\" /> in a test? How did you feel?",
      },
      {
        num: 3,
        html:
          "What subjects did you have to <strong>write</strong> <input class=\"gap\" data-ans=\"essays\" autocomplete=\"off\" spellcheck=\"false\" aria-label=\"Gap 3\" size=\"10\" /> for? Did you find it easy or difficult to write them?",
      },
      {
        num: 4,
        html:
          "What was the most difficult <input class=\"gap\" data-ans=\"exam\" autocomplete=\"off\" spellcheck=\"false\" aria-label=\"Gap 4\" size=\"10\" /> you <strong>took</strong>? Why was it so difficult?",
      },
      {
        num: 5,
        html:
          "Did you always <strong>follow</strong> the teacher&rsquo;s <input class=\"gap\" data-ans=\"instructions\" autocomplete=\"off\" spellcheck=\"false\" aria-label=\"Gap 5\" size=\"14\" />? If not, why not?",
      },
      {
        num: 6,
        html:
          "Did you prefer to <strong>do</strong> group <input class=\"gap\" data-ans=\"projects\" autocomplete=\"off\" spellcheck=\"false\" aria-label=\"Gap 6\" size=\"12\" /> or work alone? Why?",
      },
    ],
    ex2Speak: "Work in pairs. Do the questionnaire in Exercise 1.",
    ex3Instr:
      "Look at the people talking about education. Choose the correct verbs to complete the speech bubbles.",
    ex3Bubbles: [
      {
        num: 1,
        options: ["took", "did"],
        key: "took",
        html:
          'I always listened to the teacher and <span class="gap-slot" data-n="1"></span> notes in class. It helped me remember what I learnt.',
      },
      {
        num: 2,
        options: ["failed", "tested"],
        key: "failed",
        html:
          'I&rsquo;ve only <span class="gap-slot" data-n="2"></span> one exam in my life, and that was a maths exam. It was too hard!',
      },
      {
        num: 3,
        options: ["get", "make"],
        key: "get",
        html:
          'I want to <span class="gap-slot" data-n="3"></span> a master&rsquo;s degree in chemistry, so I can work as a scientist.',
      },
      {
        num: 4,
        options: ["lend", "borrow"],
        key: "borrow",
        html:
          'I always forgot to bring my pencil case, and I had to <span class="gap-slot" data-n="4"></span> a pen from someone.',
      },
      {
        num: 5,
        options: ["study", "have"],
        key: "have",
        full: true,
        html:
          'I always <span class="gap-slot" data-n="5"></span> English lessons in the evenings, because I work during the day.',
      },
    ],
    ex4Speak: "Work in pairs. Compare your answers in Exercise 3. Who had a similar experience at school?",
  };
})(typeof window !== "undefined" ? window : {});