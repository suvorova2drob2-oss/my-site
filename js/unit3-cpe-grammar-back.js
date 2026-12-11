/**
 * CPE Unit 3 Grammar — back link → Prep hub folder.
 */
(function (W) {
    "use strict";

    function isCpeGrammarPage() {
        try {
            return /\/unit3-grammar\/cpe\//i.test(String(location.pathname || ""));
        } catch (e) {
            return false;
        }
    }

    W.wireUnit3CpeGrammarBack = function (opts) {
        opts = opts || {};
        var back = document.getElementById(opts.id || "back-link");
        if (!back) return;

        var params = new URLSearchParams(location.search);
        if (
            !isCpeGrammarPage() &&
            params.get("course") !== "cpe" &&
            params.get("prep_stay") !== "1"
        ) {
            return;
        }

        var folderId =
            typeof W.PREP_LEGACY_U3_GRAMMAR_FOLDER_ID !== "undefined"
                ? W.PREP_LEGACY_U3_GRAMMAR_FOLDER_ID
                : "prep_legacy_u3_grammar";

        var depth = opts.hubDepth != null ? Number(opts.hubDepth) : 3;
        var hub = "";
        for (var i = 0; i < depth; i++) hub += "../";
        hub += "index.html";

        back.href =
            hub +
            "?prep_stay=1&screen=unit3&prep_open_folder=" +
            encodeURIComponent(folderId);

        var lbl = params.get("backLabel");
        if (lbl) {
            try {
                back.textContent =
                    "\u2190 " + decodeURIComponent(String(lbl).replace(/\+/g, " "));
            } catch (eLbl) {}
        }
    };
})(typeof window !== "undefined" ? window : globalThis);