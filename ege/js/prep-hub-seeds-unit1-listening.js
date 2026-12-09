/**
 * Prep hub — Level 1 Listening folder (CPE).
 */
(function (W) {
  "use strict";

  var PART1_SB_TASK = {
    id: "u1_listen_p1_set1",
    title: "Part 1 · SB Track 1.1 — three extracts",
    subtitle: "Questions 1–6 · clothing, jobs, oral history",
    kind: "prep-link",
    href:
      "unit1-listening/cpe/part1/index.html?course=cpe&backLabel=" +
      encodeURIComponent("Listening — Level 1"),
  };

  var PART1_WB_TASK = {
    id: "u1_listen_p1_wb_track1",
    title: "Part 1 · Workbook Track 1 — three extracts",
    subtitle: "Questions 1–6 · dolls, promotion, hospital fraud",
    kind: "prep-link",
    href:
      "unit1-listening/cpe/part1-wb-track1/index.html?course=cpe&backLabel=" +
      encodeURIComponent("Listening — Level 1"),
  };

  W.PREP_HUB_U1_LISTENING_SEEDS = {
    folderListening: {
      title: "Listening",
      subtitle: "Unit 1 · Part 1 · SB Track 1.1 & Workbook Track 1",
    },
    seededTasks: [PART1_SB_TASK, PART1_WB_TASK],
    taskIdsOrdered: [PART1_SB_TASK.id, PART1_WB_TASK.id],
    part1SbTask: PART1_SB_TASK,
    part1WbTrack1Task: PART1_WB_TASK,
    part1Task: PART1_SB_TASK,
  };
})(typeof window !== "undefined" ? window : globalThis);
