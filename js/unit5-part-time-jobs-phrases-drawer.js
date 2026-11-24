/**
 * Unit 5 · Reading Part-time jobs — Cool phrases FAB.
 */
(function (W) {
  "use strict";

  function boot() {
    var api = W.FCE_U5_PART_TIME_JOBS_LEXIS;
    if (!api || !W.FCE_COOL_PHRASES_DRAWER || typeof api.drawerSpeakers !== "function") {
      return;
    }

    W.FCE_COOL_PHRASES_DRAWER.mount({
      id: "u5-part-time-jobs",
      speakers: api.drawerSpeakers(),
      fabLine1: "Cool",
      fabLine2: "phrases",
      fabTitle: "Cool phrases · Part-time jobs",
      drawerTitle: "Cool phrases · Part 7",
      drawerAria: "Unit 5 Reading Part-time jobs Cool phrases",
      speakerSelectLabel: "Teenager"
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(typeof window !== "undefined" ? window : globalThis);