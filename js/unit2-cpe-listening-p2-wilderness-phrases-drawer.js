/**
 * CPE Unit 2 · Listening Part 2 (Into the wilderness) — Cool phrases FAB.
 */
(function (W) {
  "use strict";

  function boot() {
    var api = W.CPE_U2_LISTENING_P2_WILDERNESS_LEXIS;
    if (!api || !W.FCE_COOL_PHRASES_DRAWER || typeof api.drawerSpeakers !== "function") {
      return;
    }

    W.FCE_COOL_PHRASES_DRAWER.mount({
      id: "u2-cpe-listen-p2-wild",
      speakers: api.drawerSpeakers(),
      trackAudioSrc: api.trackAudio || "",
      fabLine1: "Cool",
      fabLine2: "phrases",
      fabTitle: "Cool phrases · Track 2.1",
      drawerTitle: "Cool phrases · Into the wilderness",
      drawerAria: "CPE Unit 2 Listening Part 2 Cool phrases",
      speakerSelectLabel: "Section"
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(typeof window !== "undefined" ? window : globalThis);