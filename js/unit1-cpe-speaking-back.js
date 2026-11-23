/**
 * CPE Unit 1 Speaking — back link → Speaking folder hub (relative, no hub bounce).
 */
(function (W) {
  "use strict";

  W.wireUnit1CpeSpeakingBack = function (opts) {
    opts = opts || {};
    var back = document.getElementById(opts.id || "back-link");
    if (!back) return;

    var params = new URLSearchParams(location.search);
    var lbl = params.get("backLabel");
    var hubDepth = opts.folderHubDepth != null ? Number(opts.folderHubDepth) : 1;
    var rel = "";
    for (var i = 0; i < hubDepth; i++) rel += "../";

    back.href =
      rel +
      "index.html?course=cpe" +
      (lbl ? "&backLabel=" + encodeURIComponent(lbl) : "");
    back.textContent = lbl
      ? "\u2190 " + lbl
      : opts.fallbackLabel || "\u2190 Speaking \u00b7 Level 1";
  };
})(typeof window !== "undefined" ? window : globalThis);