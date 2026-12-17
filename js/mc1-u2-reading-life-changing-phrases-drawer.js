/**
 * Mastering C1 · Unit 2 · Reading — Life-changing decisions · Cool phrases FAB.
 */
(function (W) {
  "use strict";

  function boot() {
    var api = W.MC1_U2_READING_LIFE_CHANGING_LEXIS;
    if (!api || !W.FCE_COOL_PHRASES_DRAWER || typeof api.drawerSpeakers !== "function") {
      return;
    }

    W.FCE_COOL_PHRASES_DRAWER.mount({
      id: "mc1-u2-life-changing",
      speakers: api.drawerSpeakers(),
      fabLine1: "Cool",
      fabLine2: "phrases",
      fabTitle: "Cool phrases · Life-changing decisions",
      drawerTitle: "Cool phrases · How to make life-changing decisions",
      drawerAria: "Mastering C1 Unit 2 Reading Part 8 Cool phrases",
      speakerSelectLabel: "Person",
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