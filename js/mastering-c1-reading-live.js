/**
 * Mastering C1 — Live items for Part 5 reading (MCQ) when pack is on window.
 */
(function (W, D) {
  "use strict";

  function trim(s, max) {
    s = String(s || "").replace(/\s+/g, " ").trim();
    return max && s.length > max ? s.slice(0, max - 1) + "\u2026" : s;
  }

  function register(packGlobal) {
    var pack = W[packGlobal];
    if (!pack || !pack.mcq || !pack.correct) return;

    W.__FCE_LIVE_BUILD_ITEMS__ = function () {
      var items = [];
      var ok = 0;
      var filled = 0;
      var n = pack.mcq.length;
      for (var i = 0; i < n; i++) {
        var item = pack.mcq[i];
        var expected = pack.correct[i];
        var checked = D.querySelector('input[name="q' + i + '"]:checked');
        var val = checked ? String(checked.value || "").trim() : "";
        var isFilled = !!val;
        var isOk = isFilled && val === expected;
        if (isFilled) filled += 1;
        if (isOk) ok += 1;
        var answerText = "\u2014";
        if (checked && item.options) {
          answerText = val + ") " + trim(item.options[val] || "", 500);
        }
        var expectedText = expected + ") " + trim((item.options && item.options[expected]) || "", 500);
        items.push({
          id: String(i + 1),
          label: "Q " + (i + 1),
          prompt: trim(item.q, 700),
          answer: val,
          expected: expected,
          answerText: answerText,
          expectedText: expectedText,
          correct: isOk,
          filled: isFilled
        });
      }
      return {
        items: items,
        filled: filled,
        correct: ok,
        total: n,
        score: n ? Math.round((ok / n) * 100) : 0
      };
    };
  }

  W.MC1_READING_LIVE = { register: register };
})(window, document);