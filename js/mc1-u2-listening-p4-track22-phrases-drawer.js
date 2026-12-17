/**
 * Mastering C1 · Unit 2 · Listening Part 4 (Track 2.2) — Cool phrases FAB.
 */
(function (W) {
  "use strict";

  function boot() {
    var api = W.MC1_U2_LISTENING_P4_TRACK22_LEXIS;
    if (!api || !W.FCE_COOL_PHRASES_DRAWER || typeof api.drawerSpeakers !== "function") {
      return;
    }

    W.FCE_COOL_PHRASES_DRAWER.mount({
      id: "mc1-u2-listen-p4-22",
      speakers: api.drawerSpeakers(),
      trackAudioSrc: api.trackAudio || "",
      fabLine1: "Cool",
      fabLine2: "phrases",
      fabTitle: "Cool phrases · Track 2.2",
      drawerTitle: "Cool phrases · Difficult decisions",
      drawerAria: "Mastering C1 Unit 2 Listening Part 4 Cool phrases",
      speakerSelectLabel: "Speaker",
      speakingTabLabel: "Discussion",
      speakingCopyAll:
        typeof api.discussionPlainAll === "function" ? api.discussionPlainAll : null,
      speakingCopyCurrent:
        typeof api.discussionPlainCurrent === "function"
          ? api.discussionPlainCurrent
          : null,
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(typeof window !== "undefined" ? window : globalThis);