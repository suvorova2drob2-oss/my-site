/**
 * Mastering C1 — paint pack.transcriptParagraphs into a container.
 * MC1_LISTENING_AUDIOSCRIPT.paint({ rootId, pack, markClass? })
 */
(function (W) {
  "use strict";

  function stripMarks(html) {
    return String(html || "")
      .replace(/<mark[^>]*>/gi, "")
      .replace(/<\/mark>/gi, "");
  }

  function paint(opts) {
    var pack = opts && opts.pack;
    var root = document.getElementById(opts && opts.rootId);
    if (!root || !pack || !Array.isArray(pack.transcriptParagraphs)) return;

    var hitClass = (opts && opts.markClass) || "mc1-l2-hit";
    var qTagClass = (opts && opts.qTagClass) || "mc1-as-q";
    var studyMode = !!(opts && opts.studyMode);
    var pClass = (opts && opts.paragraphClass) || "mc1-as-p";
    root.innerHTML = pack.transcriptParagraphs
      .map(function (para) {
        var tag =
          !studyMode && para.q != null
            ? '<span class="' + qTagClass + '">Q' + String(para.q) + "</span>"
            : "";
        var html = String(para.html || "");
        if (studyMode) html = stripMarks(html);
        else if (hitClass !== "mc1-l2-hit") {
          html = html.replace(/mc1-l2-hit/g, hitClass);
        }
        return '<p class="' + pClass + '">' + tag + html + "</p>";
      })
      .join("");
  }

  W.MC1_LISTENING_AUDIOSCRIPT = { paint: paint };
})(typeof window !== "undefined" ? window : this);