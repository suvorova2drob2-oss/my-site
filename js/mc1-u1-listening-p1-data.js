/**
 * Mastering C1 · Unit 1 · Listening Part 1 — Track 1.1 (questions 1–6).
 * Audio + answer key — add to this pack when ready.
 */
(function (W) {
  "use strict";

  W.MC1_U1_LISTENING_P1_PACK = {
    id: "mc1_u1_listen_p1_t11",
    trackLabel: "Track 1.1",
    audioSrc: "",
    instructionHtml:
      '<strong>1</strong> &middot; <span class="mc1-track-mark">Track 1.1</span> You will hear <strong>three different extracts</strong>. For questions <strong>1&ndash;6</strong>, choose the answer (<strong>A</strong>, <strong>B</strong> or <strong>C</strong>) which fits best according to what you hear. There are <strong>two questions for each extract</strong>.',
    extracts: [
      {
        id: "ext1",
        context:
          "You hear part of a radio discussion in which two people are talking about a sports team.",
        questions: [
          {
            num: 1,
            prompt: "The man says that the home team lost the last game because",
            choices: [
              { letter: "A", text: "some of their players were inexperienced." },
              { letter: "B", text: "their training had not been very effective." },
              { letter: "C", text: "they had underestimated their rivals&rsquo; ability." },
            ],
          },
          {
            num: 2,
            prompt: "Both the man and the woman disapprove of the way that two players",
            choices: [
              { letter: "A", text: "have been targeted by the media." },
              { letter: "B", text: "are behaving in a disloyal way." },
              { letter: "C", text: "have little to offer as role models." },
            ],
          },
        ],
      },
      {
        id: "ext2",
        context: "You hear part of an interview with a musician.",
        questions: [
          {
            num: 3,
            prompt: "According to the musician, why did his group not attend the awards ceremony?",
            choices: [
              { letter: "A", text: "They believed it would be hypocritical of them." },
              { letter: "B", text: "They felt obliged to perform at another event." },
              { letter: "C", text: "They were doubtful about their chances of winning." },
            ],
          },
          {
            num: 4,
            prompt: "When asked about the songs he writes, the musician reveals",
            choices: [
              { letter: "A", text: "his dislike of performers who are self-obsessed." },
              { letter: "B", text: "his dream of making a difference in the world." },
              { letter: "C", text: "his lack of interest in achieving celebrity status." },
            ],
          },
        ],
      },
      {
        id: "ext3",
        context:
          "You hear two students discussing a fund-raising event they took part in.",
        questions: [
          {
            num: 5,
            prompt: "How does the man feel now?",
            choices: [
              { letter: "A", text: "relieved that the experience is over" },
              { letter: "B", text: "determined to do better in the future" },
              { letter: "C", text: "disappointed he did not fulfil his aim" },
            ],
          },
          {
            num: 6,
            prompt: "The woman mentions the amount of money she raised in order to",
            choices: [
              { letter: "A", text: "respond to a criticism that the man has made." },
              { letter: "B", text: "emphasise the difficulty of reaching their target." },
              { letter: "C", text: "compare the level of challenge they both faced." },
            ],
          },
        ],
      },
    ],
  };
})(typeof window !== "undefined" ? window : globalThis);