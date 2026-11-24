/**
 * Unit 5 · Reading School rules — Cool phrases FAB.
 */
(function (W) {
  "use strict";

  function boot() {
    var api = W.FCE_U5_SCHOOL_RULES_LEXIS;
    if (!api || !W.FCE_COOL_PHRASES_DRAWER || typeof api.drawerSpeakers !== "function") {
      return;
    }

    W.FCE_COOL_PHRASES_DRAWER.mount({
      id: "u5-school-rules",
      speakers: api.drawerSpeakers(),
      fabLine1: "Cool",
      fabLine2: "phrases",
      fabTitle: "Cool phrases · School rules",
      drawerTitle: "Cool phrases · Part 7",
      drawerAria: "Unit 5 School rules Cool phrases",
      speakerSelectLabel: "Parent"
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(typeof window !== "undefined" ? window : globalThis);