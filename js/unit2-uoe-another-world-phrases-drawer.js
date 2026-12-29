/**
 * CPE Unit 2 · Part 1 Another world — Cool phrases FAB + passage highlight.
 */
(function (W) {
  "use strict";

  function boot() {
    var sp = new URLSearchParams(W.location.search);
    if (String(sp.get("context") || "").trim() !== "unit2-uoe-another-world") return;

    var api = W.U2_UOE_ANOTHER_WORLD_LEXIS;
    if (!api || !W.FCE_COOL_PHRASES_DRAWER || typeof api.drawerSpeakers !== "function") {
      return;
    }

    W.FCE_COOL_PHRASES_DRAWER.mount({
      id: "u2-uoe-p1-another-world",
      speakers: api.drawerSpeakers(),
      fabLine1: "Cool",
      fabLine2: "phrases",
      fabTitle: "Cool phrases \u00b7 Another world",
      drawerTitle: "Cool phrases \u00b7 Comic-Con",
      drawerAria: "CPE Unit 2 Part 1 Another world Cool phrases",
      speakerSelectLabel: "Text",
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(typeof window !== "undefined" ? window : globalThis);