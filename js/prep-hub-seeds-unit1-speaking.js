/**
 * Prep hub — Level 1 Speaking folder (CPE).
 */
(function (W) {
  "use strict";

  var PART1_TASK = {
    id: "u1_speak_p1_interview",
    title: "Part 1 \u00b7 Interview",
    subtitle: "Five discussion questions \u00b7 partner practice",
    kind: "prep-link",
    href:
      "unit1-speaking/cpe/part1-interview/index.html?course=cpe&backLabel=" +
      encodeURIComponent("Speaking \u2014 Level 1"),
  };

  var PART3_TASK = {
    id: "u1_speak_p3_long_turn",
    title: "Part 3 \u00b7 Long turn",
    subtitle: "Signposting phrases \u00b7 values & citizenship \u00b7 ~2 min each",
    kind: "prep-link",
    href:
      "unit1-speaking/cpe/part3-long-turn/index.html?course=cpe&backLabel=" +
      encodeURIComponent("Speaking \u2014 Level 1"),
  };

  W.PREP_HUB_U1_SPEAKING_SEEDS = {
    folderSpeaking: {
      title: "Speaking",
      subtitle: "Unit 1 \u00b7 Part 1 interview & Part 3 long turn (CPE)",
    },
    seededTasks: [PART1_TASK, PART3_TASK],
    taskIdsOrdered: [PART1_TASK.id, PART3_TASK.id],
    part1Task: PART1_TASK,
    part3Task: PART3_TASK,
  };
})(typeof window !== "undefined" ? window : globalThis);