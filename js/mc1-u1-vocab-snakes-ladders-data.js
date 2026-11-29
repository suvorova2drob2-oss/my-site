(function (global) {
  "use strict";

  /** Unit 1 pronunciation/vocab board — coursebook snakes & ladders (words verbatim). */
  global.MC1_U1_SNAKES_LADDERS = {
    rules: [
      "Roll the dice and move that many squares along the path.",
      "Use the word you land on in a sentence and pronounce it correctly. If you fail, miss your next turn.",
      "If you land on a snake\u2019s head, go down to the tail square.",
      "If you land on the bottom of a ladder, climb to the top square.",
    ],
  /** head → tail */
    snakes: { 23: 17, 13: 12, 10: 2 },
    /** foot → top */
    ladders: { 19: 22, 15: 16, 9: 12, 5: 7 },
    words: {
      1: "supervision",
      2: "contamination",
      3: "sensitivity",
      4: "generosity",
      5: "resignation",
      6: "anxiety",
      7: "similarity",
      8: "conclusion",
      9: "variety",
      10: "ability",
      11: "motivation",
      12: "popularity",
      13: "curiosity",
      14: "repetition",
      15: "publication",
      16: "resolution",
      17: "invasion",
      18: "recognition",
      19: "erosion",
      20: "satisfaction",
      21: "reliability",
      22: "familiarity",
      23: "society",
      24: "originality",
    },
    /** 5 rows — bottom row includes START; top row includes FINISH */
    rows: [
      { cells: [{ id: "start", label: "START" }, 1, 2, 3, 4, 5] },
      { cells: [10, 9, 8, 7, 6], rtl: true },
      { cells: [11, 12, 13, 14, 15] },
      { cells: [20, 19, 18, 17, 16], rtl: true },
      { cells: [21, 22, 23, 24, { id: "finish", label: "FINISH" }] },
    ],
  };
})(typeof window !== "undefined" ? window : globalThis);