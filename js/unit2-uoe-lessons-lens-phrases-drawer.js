/**
 * CPE Unit 2 · Part 2 Lessons from behind the lens — Cool phrases FAB (no passage highlight).
 */
(function (W) {
  "use strict";

  function boot() {
    var sp = new URLSearchParams(W.location.search);
    if (String(sp.get("context") || "").trim() !== "unit2-p2-lessons-lens") return;

    var api = W.U2_UOE_LESSONS_LENS_LEXIS;
    if (!api || !W.FCE_COOL_PHRASES_DRAWER || typeof api.drawerSpeakers !== "function") {
      return;
    }

    W.FCE_COOL_PHRASES_DRAWER.mount({
      id: "u2-uoe-p2-lessons-lens",
      speakers: api.drawerSpeakers(),
      fabLine1: "Cool",
      fabLine2: "phrases",
      fabTitle: "Cool phrases \u00b7 Lessons from behind the lens",
      drawerTitle: "Cool phrases \u00b7 iguanas & conservation",
      drawerAria: "CPE Unit 2 Part 2 Lessons from behind the lens Cool phrases",
      speakerSelectLabel: "Text",
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(typeof window !== "undefined" ? window : globalThis);