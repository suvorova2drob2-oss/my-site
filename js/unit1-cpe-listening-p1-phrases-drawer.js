/**
 * CPE Unit 1 · Listening Part 1 (Track 1.1) — Cool phrases FAB.
 */
(function (W) {
  "use strict";

  function boot() {
    var api = W.CPE_U1_LISTENING_P1_LEXIS;
    if (!api || !W.FCE_COOL_PHRASES_DRAWER || typeof api.drawerSpeakers !== "function") {
      return;
    }

    W.FCE_COOL_PHRASES_DRAWER.mount({
      id: "u1-cpe-listen-p1",
      speakers: api.drawerSpeakers(),
      trackAudioSrc: api.trackAudio || "",
      fabLine1: "Cool",
      fabLine2: "phrases",
      fabTitle: "Cool phrases · Track 1.1",
      drawerTitle: "Cool phrases · Track 1.1",
      drawerAria: "CPE Unit 1 Listening Part 1 Cool phrases",
      speakerSelectLabel: "Extract"
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(typeof window !== "undefined" ? window : globalThis);