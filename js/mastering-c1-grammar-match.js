/**
 * Mastering C1 — grammar matching (one <select> per item, Check / Clear).
 * Mount: MC1_GRAMMAR_MATCH.mount({ rootId, keys: [] })
 */
(function (D, W) {
  "use strict";

  function norm(s) {
    return String(s || "").trim().toLowerCase();
  }

  function mount(opts) {
    var root = D.getElementById(opts.rootId);
    if (!root) return;
    var keys = opts.keys || [];
    var selects = Array.prototype.slice.call(root.querySelectorAll("select.match-gap"));
    var fb = root.querySelector(".gr-feedback");
    var btnCheck = root.querySelector('[data-act="check"]');
    var btnReset = root.querySelector('[data-act="reset"]');
    if (!btnCheck || !btnReset) return;

    function buildLive() {
      var items = [];
      var ok = 0;
      var filled = 0;
      selects.forEach(function (sel, i) {
        var val = String(sel.value || "").trim();
        var host = sel.closest("li");
        var prompt = host ? host.textContent.replace(/\s+/g, " ").trim().slice(0, 500) : "Item " + (i + 1);
        var exp = keys[i] || "";
        var good = val && norm(val) === norm(exp);
        if (val) filled += 1;
        if (good) ok += 1;
        items.push({
          id: String(i + 1),
          label: "Q " + (i + 1),
          prompt: prompt,
          answer: val,
          expected: exp,
          answerText: val || "—",
          expectedText: exp,
          correct: good,
          filled: !!val
        });
      });
      var n = items.length;
      return { items: items, filled: filled, correct: ok, total: n, score: n ? Math.round((ok / n) * 100) : 0 };
    }

    btnCheck.addEventListener("click", function () {
      var score = 0;
      selects.forEach(function (sel, i) {
        var good = norm(sel.value) === norm(keys[i]);
        sel.classList.toggle("is-ok", good);
        sel.classList.toggle("is-bad", !good);
        if (good) score += 1;
      });
      if (fb) {
        fb.classList.add("show");
        fb.textContent =
          score === selects.length
            ? "All " + selects.length + " correct \u2713"
            : score + " / " + selects.length + " correct";
      }
      if (W && W.FceLiveBoot && typeof W.FceLiveBoot.pushLiveProgress === "function") {
        W.FceLiveBoot.pushLiveProgress(false);
      }
    });

    btnReset.addEventListener("click", function () {
      selects.forEach(function (sel) {
        sel.value = "";
        sel.classList.remove("is-ok", "is-bad");
      });
      if (fb) {
        fb.textContent = "";
        fb.classList.remove("show");
      }
    });

    selects.forEach(function (sel) {
      sel.addEventListener("change", function () {
        sel.classList.remove("is-ok", "is-bad");
      });
    });

    if (W && !W.__FCE_LIVE_BUILD_ITEMS__) {
      W.__FCE_LIVE_BUILD_ITEMS__ = buildLive;
    }
  }

  W.MC1_GRAMMAR_MATCH = { mount: mount };
})(document, window);