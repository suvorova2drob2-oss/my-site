/**
 * CPE Unit 4 Vocabulary — back link → Prep hub folder.
 */
(function (W) {
    "use strict";

    W.wireUnit4CpeVocabBack = function (opts) {
        opts = opts || {};
        var back = document.getElementById(opts.id || "back-link");
        if (!back) return;

        var params = new URLSearchParams(location.search);
        if (params.get("course") !== "cpe" && params.get("prep_stay") !== "1") return;

        var folderId =
            typeof W.PREP_LEGACY_U4_VOCAB_FOLDER_ID !== "undefined"
                ? W.PREP_LEGACY_U4_VOCAB_FOLDER_ID
                : "prep_legacy_u4_vocab";

        var depth = opts.hubDepth != null ? Number(opts.hubDepth) : 3;
        var hub = "";
        for (var i = 0; i < depth; i++) hub += "../";
        hub += "index.html";

        back.href =
            hub +
            "?prep_stay=1&screen=unit4&prep_open_folder=" +
            encodeURIComponent(folderId);
        var lbl = params.get("backLabel");
        if (lbl) back.textContent = "\u2190 " + lbl;
        else if (opts.fallbackLabel) back.textContent = "\u2190 " + opts.fallbackLabel;
    };
})(typeof window !== "undefined" ? window : globalThis);