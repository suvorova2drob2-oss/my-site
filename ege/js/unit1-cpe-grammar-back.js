/**
 * CPE Unit 1 Grammar — back link → grammar folder or Level 1 in Prep hub.
 */
(function (W) {
    "use strict";

    function isCpeGrammarPage() {
        try {
            return /\/unit1-grammar\/cpe\//i.test(String(location.pathname || ""));
        } catch (e) {
            return false;
        }
    }

    function relUp(n) {
        var s = "";
        var i;
        for (i = 0; i < n; i++) s += "../";
        return s;
    }

    W.wireUnit1CpeGrammarBack = function (opts) {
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

        var lbl = params.get("backLabel");
        var hubDepth = opts.hubDepth != null ? Number(opts.hubDepth) : 3;
        var grammarFolderDepth =
            opts.grammarFolderDepth != null ? Number(opts.grammarFolderDepth) : 1;
        var folderId =
            typeof W.PREP_LEGACY_U1_GRAMMAR_FOLDER_ID !== "undefined"
                ? W.PREP_LEGACY_U1_GRAMMAR_FOLDER_ID
                : "prep_legacy_u1_grammar";

        var wantsLevel =
            lbl && /level\s*1\b/i.test(String(lbl)) && !/grammar\s*—/i.test(String(lbl));
        if (lbl && /grammar\s*—\s*level\s*1/i.test(String(lbl))) {
            wantsLevel = true;
        }

        if (params.get("prep_stay") === "1") {
            var hub = relUp(hubDepth) + "index.html";
            if (wantsLevel) {
                back.href = hub + "?prep_stay=1&screen=unit1";
                back.textContent = "\u2190 Level 1";
            } else {
                back.href =
                    hub +
                    "?prep_stay=1&screen=unit1&prep_open_folder=" +
                    encodeURIComponent(folderId);
                back.textContent = lbl
                    ? "\u2190 " + lbl.replace(/\s*—\s*Level\s*1\s*$/i, "").trim()
                    : opts.fallbackLabel || "\u2190 Grammar";
            }
            return;
        }

        back.href =
            relUp(grammarFolderDepth) +
            "index.html?course=cpe" +
            (wantsLevel ? "&backLabel=" + encodeURIComponent("Level 1") : "");
        back.textContent = lbl
            ? "\u2190 " + String(lbl).replace(/\s*—\s*Level\s*1\s*$/i, " ").trim()
            : opts.fallbackLabel || "\u2190 Grammar";
    };
})(typeof window !== "undefined" ? window : globalThis);