/**
 * Prep hub — Level 4 · Writing (CPE).
 */
(function (W) {
  "use strict";

  var part2Letter = {
    id: "u4_writing_p2_formal_letter",
    title: "Part 2 · Formal letter — negotiation skills interview",
    subtitle: "Ex. 1–5 · Ms Smith model · 280–320 words",
    kind: "prep-link",
    href:
      "unit4-writing/cpe/part2-formal-letter/index.html?course=cpe&backLabel=" +
      encodeURIComponent("Writing — Level 4"),
  };

  W.PREP_HUB_U4_WRITING_SEEDS = {
    folderWriting: {
      title: "Writing",
      subtitle: "Unit 4 · Part 2 formal letter (CPE)",
    },
    seededTasks: [part2Letter],
    taskIdsOrdered: [part2Letter.id],
    part2FormalLetterTask: part2Letter,
  };
})(typeof window !== "undefined" ? window : globalThis);