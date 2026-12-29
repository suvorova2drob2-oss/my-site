/**
 * CPE Unit 2 · Adverbs from brackets — Cool phrases FAB (contrast pairs).
 */
(function (W) {
  "use strict";

  function boot() {
    var path = W.location.pathname || "";
    if (
      !/\/use-of-english\/unit2\/adverbs-from-brackets\.html/i.test(path) &&
      !/\/use-of-english\/unit2\/word-formation-adverbs\.html/i.test(path)
    ) {
      return;
    }

    var api = W.U2_UOE_ADVERBS_BRACKETS_LEXIS;
    if (!api || !W.FCE_COOL_PHRASES_DRAWER || typeof api.drawerSpeakers !== "function") {
      return;
    }

    W.FCE_COOL_PHRASES_DRAWER.mount({
      id: "u2-uoe-adverbs-brackets",
      speakers: api.drawerSpeakers(),
      fabLine1: "Cool",
      fabLine2: "phrases",
      fabTitle: "Cool phrases \u00b7 contrasts",
      drawerTitle: "Confusable adverbs \u00b7 Unit 2",
      drawerAria: "CPE Unit 2 confusable adverbs and workbook chunks",
      speakerSelectLabel: "Set",
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(typeof window !== "undefined" ? window : globalThis);