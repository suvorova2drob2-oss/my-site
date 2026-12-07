/**
 * Mastering C1 · Unit 1 · Reading — A long way to the top · Cool phrases FAB.
 */
(function (W) {
  "use strict";

  function boot() {
    var api = W.MC1_U1_READING_LONG_WAY_LEXIS;
    if (!api || !W.FCE_COOL_PHRASES_DRAWER || typeof api.drawerSpeakers !== "function") {
      return;
    }

    W.FCE_COOL_PHRASES_DRAWER.mount({
      id: "mc1-u1-long-way",
      speakers: api.drawerSpeakers(),
      fabLine1: "Cool",
      fabLine2: "phrases",
      fabTitle: "Cool phrases · A long way to the top",
      drawerTitle: "Cool phrases · A long way to the top",
      drawerAria: "Mastering C1 Unit 1 Reading Part 5 Cool phrases",
      speakerSelectLabel: "Text",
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