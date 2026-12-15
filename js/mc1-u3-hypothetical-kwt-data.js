/**
 * Mastering C1 · Unit 3 · Hypothetical situations — Key word transformation (Ex. 1).
 */
(function (W) {
  "use strict";

  W.MC1_U3_GRAMMAR_HYP_KWT = {
    instr:
      "Complete the second sentence so that it has a similar meaning to the first sentence, using the word given. Do not change the word given. Use between three and six words, including the word given.",
    tasks: [
      {
        n: 1,
        first: "I regret that I didn&rsquo;t listen carefully to the instructions.",
        keyword: "WISH",
        before: "I ",
        after: " more attention to the instructions.",
        accept: [
          "wish i had paid",
          "wish (that) i had paid",
          "wish i'd paid",
          "wish (that) i'd paid",
        ],
        revealGap: "wish (that) I&rsquo;d paid",
      },
      {
        n: 2,
        first: "Hannah wanted to stay at home, but she went to the party anyway.",
        keyword: "SOONER",
        before: "Hannah went to the party even ",
        after: " at home.",
        accept: [
          "though she'd sooner have stayed",
          "though she would sooner have stayed",
          "though she'd have sooner stayed",
          "though she would have sooner stayed",
        ],
        revealGap: "though she&rsquo;d sooner have stayed",
      },
      {
        n: 3,
        first: "We couldn&rsquo;t organise a proper party because we didn&rsquo;t have enough time.",
        keyword: "THERE",
        before: "Had ",
        after: " little more time, we could have organised a proper party.",
        accept: ["there been a"],
        revealGap: "there been a",
      },
      {
        n: 4,
        first:
          "It&rsquo;s a shame that nobody told me that the meeting had been called off.",
        keyword: "ONLY",
        before: "If only I ",
        after: " informed about the cancellation of the meeting.",
        accept: ["had been", "had been properly"],
        revealGap: "had been",
      },
      {
        n: 5,
        first: "It was a mistake for you to leave your revision to the last minute.",
        keyword: "SHOULD",
        before: "You ",
        after: " revising a lot earlier.",
        accept: [
          "should have started",
          "should have begun",
          "should've started",
          "should've begun",
        ],
        revealGap: "should have started",
      },
      {
        n: 6,
        first:
          "I wish I hadn&rsquo;t had to rush so much, but somehow I managed to finish on time.",
        keyword: "LIKED",
        before: "I met the deadline, although I ",
        after: " a bit more time on it.",
        accept: [
          "would have liked to spend",
          "would have liked to have spent",
          "'d have liked to spend",
          "would've liked to spend",
        ],
        revealGap: "would have liked to spend",
      },
    ],
  };
})(typeof window !== "undefined" ? window : this);