/**
 * CPE Unit 2 · Part 3 Home away from home — Cool phrases FAB.
 */
(function (W) {
  "use strict";

  function boot() {
    if (!/\/use-of-english\/part3-word-formation\/unit2-home-away-from-home\.html/i.test(W.location.pathname || "")) {
      return;
    }

    var api = W.U2_UOE_HOME_AWAY_LEXIS;
    if (!api || !W.FCE_COOL_PHRASES_DRAWER || typeof api.drawerSpeakers !== "function") {
      return;
    }

    W.FCE_COOL_PHRASES_DRAWER.mount({
      id: "u2-uoe-p3-home-away",
      speakers: api.drawerSpeakers(),
      fabLine1: "Cool",
      fabLine2: "phrases",
      fabTitle: "Cool phrases \u00b7 Home away from home",
      drawerTitle: "Must-know phrases \u00b7 home swap",
      drawerAria: "CPE Unit 2 Part 3 Home away from home Cool phrases",
      speakerSelectLabel: "Text",
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(typeof window !== "undefined" ? window : globalThis);