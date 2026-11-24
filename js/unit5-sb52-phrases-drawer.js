/**
 * Unit 5 · SB 5.2 Listening — Cool phrases FAB.
 */
(function (W) {
  "use strict";

  function boot() {
    var api = W.FCE_U5_SB52_LEXIS;
    if (!api || !W.FCE_COOL_PHRASES_DRAWER || typeof api.drawerSpeakers !== "function") {
      return;
    }

    W.FCE_COOL_PHRASES_DRAWER.mount({
      id: "u5-sb52",
      speakers: api.drawerSpeakers(),
      trackAudioSrc: api.trackAudio || "",
      fabLine1: "Cool",
      fabLine2: "phrases",
      fabTitle: "Cool phrases · SB 5.2",
      drawerTitle: "Cool phrases · Deborah & housework",
      drawerAria: "Unit 5 Listening SB 5.2 Cool phrases",
      speakerSelectLabel: "Track"
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(typeof window !== "undefined" ? window : globalThis);