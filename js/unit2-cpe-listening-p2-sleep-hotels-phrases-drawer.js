/**
 * CPE Unit 2 · Workbook Listening Part 2 (Sleep Hotels) — Cool phrases FAB.
 */
(function (W) {
  "use strict";

  function boot() {
    var api = W.CPE_U2_LISTENING_P2_SLEEP_HOTELS_LEXIS;
    if (!api || !W.FCE_COOL_PHRASES_DRAWER || typeof api.drawerSpeakers !== "function") {
      return;
    }

    W.FCE_COOL_PHRASES_DRAWER.mount({
      id: "u2-cpe-listen-p2-sleep-hotels",
      speakers: api.drawerSpeakers(),
      trackAudioSrc: api.trackAudio || "",
      fabLine1: "Cool",
      fabLine2: "phrases",
      fabTitle: "Cool phrases \u00b7 Workbook Track 2",
      drawerTitle: "Cool phrases \u00b7 Sleep Hotels",
      drawerAria: "CPE Unit 2 Workbook Listening Part 2 Cool phrases",
      speakerSelectLabel: "Track",
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(typeof window !== "undefined" ? window : globalThis);