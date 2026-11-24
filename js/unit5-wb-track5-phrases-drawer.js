/**
 * Unit 5 · WB Track 5 — Cool phrases FAB.
 */
(function (W) {
  "use strict";

  function boot() {
    var api = W.FCE_U5_WB_TRACK5_LEXIS;
    if (!api || !W.FCE_COOL_PHRASES_DRAWER || typeof api.drawerSpeakers !== "function") {
      return;
    }

    W.FCE_COOL_PHRASES_DRAWER.mount({
      id: "u5-wb-track5",
      speakers: api.drawerSpeakers(),
      trackAudioSrc: api.trackAudio || "",
      fabLine1: "Cool",
      fabLine2: "phrases",
      fabTitle: "Cool phrases · WB Track 5",
      drawerTitle: "Cool phrases · Sara James",
      drawerAria: "Unit 5 Workbook Track 5 Cool phrases",
      speakerSelectLabel: "Track"
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(typeof window !== "undefined" ? window : globalThis);