/**
 * Prep hub — Level 4 · Listening (CPE).
 */
(function (W) {
  "use strict";

  var part3Empathy = {
    id: "u4_listen_p3_empathy",
    title: "Part 3 · Multiple choice — Empathy in the workplace",
    subtitle: "Joanna & Duncan · 5× A–D · audio pending",
    kind: "prep-link",
    href:
      "unit4-listening/cpe/part3-empathy/index.html?course=cpe&backLabel=" +
      encodeURIComponent("Listening — Level 4"),
  };

  W.PREP_HUB_U4_LISTENING_SEEDS = {
    folderListening: {
      title: "Listening",
      subtitle: "Unit 4 · Part 3 multiple choice (CPE)",
    },
    seededTasks: [part3Empathy],
    taskIdsOrdered: [part3Empathy.id],
    part3EmpathyTask: part3Empathy,
  };
})(typeof window !== "undefined" ? window : globalThis);