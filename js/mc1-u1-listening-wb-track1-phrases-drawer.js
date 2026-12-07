/**
 * Mastering C1 · Unit 1 · Workbook · Listening Part 1 (Track 1) — Cool phrases FAB.
 */
(function (W) {
  "use strict";

  function boot() {
    var api = W.MC1_U1_LISTENING_WB_TRACK1_LEXIS;
    if (!api || !W.FCE_COOL_PHRASES_DRAWER || typeof api.drawerSpeakers !== "function") {
      return;
    }

    W.FCE_COOL_PHRASES_DRAWER.mount({
      id: "mc1-u1-listen-wb-t1",
      speakers: api.drawerSpeakers(),
      trackAudioSrc: api.trackAudio || "",
      fabLine1: "Cool",
      fabLine2: "phrases",
      fabTitle: "Cool phrases · Workbook Track 1",
      drawerTitle: "Cool phrases · Workbook Track 1",
      drawerAria: "Mastering C1 Unit 1 Workbook Listening Part 1 Cool phrases",
      speakerSelectLabel: "Extract",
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