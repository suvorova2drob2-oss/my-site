/**
 * Mastering C1 · Unit 1 · UoE · Key word transformation (Ex. 2 — 3–6 words incl. keyword).
 */
(function (W) {
  "use strict";

  W.MC1_U1_UOE_P4_KWT = {
    instr:
      "Complete the second sentence so that it has a similar meaning to the first sentence, using between three and six words, including the word given.",
    tasks: [
      {
        n: 1,
        first: "We made limited progress because Rebecca wasn't willing to cooperate.",
        keyword: "DUE",
        before: "",
        after: " cooperate, we hardly made any progress.",
        accept: [
          "due to rebecca's unwillingness to",
          "due to rebecca's not being willing to",
          "due to rebecca not being willing to",
        ],
        revealGap: "Due to Rebecca's unwillingness to",
        fullSecond:
          "Due to Rebecca's unwillingness to cooperate, we hardly made any progress.",
      },
      {
        n: 2,
        first: "Richard said he wasn't pleased with the way we had performed.",
        keyword: "EXPRESSED",
        before: "Richard ",
        after: " with the way we had performed.",
        accept: [
          "expressed his displeasure",
          "expressed his dissatisfaction",
          "expressed his disappointment",
        ],
        revealGap: "expressed his displeasure",
        fullSecond: "Richard expressed his displeasure with the way we had performed.",
      },
      {
        n: 3,
        first: "I don't see how my age is relevant to whether I'm suitable for the job or not.",
        keyword: "FAIL",
        before: "I ",
        after: " my age to my suitability for the job.",
        accept: [
          "fail to see the relevance of",
          "fail to see how relevant",
          "fail to see the connection between",
        ],
        revealGap: "fail to see the relevance of",
        fullSecond:
          "I fail to see the relevance of my age to my suitability for the job.",
      },
      {
        n: 4,
        first: "Annoyingly, Fiona tends to underestimate how much work I do for her.",
        keyword: "AN",
        before: "Fiona ",
        after: " to underestimate how much work I do for her.",
        accept: [
          "has an annoying tendency",
          "has an annoying habit",
        ],
        revealGap: "has an annoying tendency",
        fullSecond:
          "Fiona has an annoying tendency to underestimate how much work I do for her.",
      },
      {
        n: 5,
        first:
          "It wasn't convenient to have to go by bus, but I became accustomed to it eventually.",
        keyword: "USED",
        before: "It took me a long time to ",
        after: " of having to go by bus.",
        accept: [
          "get used to the inconvenience",
          "become used to the inconvenience",
        ],
        revealGap: "get used to the inconvenience",
        fullSecond:
          "It took me a long time to get used to the inconvenience of having to go by bus.",
      },
    ],
  };
})(window);