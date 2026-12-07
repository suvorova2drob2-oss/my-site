/**
 * Mastering C1 — adjective cloze in a passage (<select class="gap-select" data-ans="…">).
 * Mount: MC1_VOCAB_ADJ_STORY.mount({ rootId: "mc1-adj-cloze" });
 */
(function (W, D) {
  "use strict";
  W = W || window;
  D = D || document;

  function norm(s) {
    return String(s || "")
      .trim()
      .toLowerCase()
      .replace(/[\u2019']/g, "'")
      .replace(/\s+/g, " ");
  }

  function mount(opts) {
    var root = D.getElementById((opts && opts.rootId) || "");
    if (!root) return null;
    var selects = [].slice.call(root.querySelectorAll("select.gap-select[data-ans]"));
    var fb = root.querySelector(".gap-feedback");
    var btnCheck = root.querySelector('[data-act="check"]');
    var btnReset = root.querySelector('[data-act="reset"]');

    function answersFor(sel) {
      return String(sel.getAttribute("data-ans") || "")
        .split("|")
        .map(norm)
        .filter(Boolean);
    }

    function clearMarks() {
      selects.forEach(function (sel) {
        sel.classList.remove("is-ok", "is-bad");
      });
      if (fb) {
        fb.textContent = "";
        fb.classList.remove("show");
      }
    }

    if (btnCheck) {
      btnCheck.addEventListener("click", function () {
        var ok = 0;
        selects.forEach(function (sel) {
          var answers = answersFor(sel);
          var good = answers.indexOf(norm(sel.value)) !== -1;
          sel.classList.toggle("is-ok", good);
          sel.classList.toggle("is-bad", !good);
          if (good) ok += 1;
        });
        if (fb) {
          fb.textContent = ok + " / " + selects.length + " correct" + (ok === selects.length ? " \u2713" : "");
          fb.classList.add("show");
        }
        if (W.FceLiveBoot && typeof W.FceLiveBoot.pushLiveProgress === "function") {
          W.FceLiveBoot.pushLiveProgress(false);
        }
      });
    }

    if (btnReset) {
      btnReset.addEventListener("click", function () {
        selects.forEach(function (sel) {
          sel.value = "";
        });
        clearMarks();
      });
    }

    selects.forEach(function (sel) {
      sel.addEventListener("change", function () {
        sel.classList.remove("is-ok", "is-bad");
      });
    });

    return {
      buildLiveItems: function () {
        var items = [];
        var ok = 0;
        var filled = 0;
        selects.forEach(function (sel) {
          var answers = answersFor(sel);
          var val = String(sel.value || "").trim();
          var exp = answers[0] || "";
          var good = val && answers.indexOf(norm(val)) !== -1;
          if (val) filled += 1;
          if (good) ok += 1;
          var n = sel.getAttribute("data-n") || sel.getAttribute("aria-label") || "";
          items.push({
            id: "adj-" + n,
            label: "Adj " + n,
            prompt: "Grace under fire · gap " + n,
            answer: val,
            expected: exp,
            answerText: val || "\u2014",
            expectedText: exp,
            correct: good,
            filled: !!val
          });
        });
        return { items: items, correct: ok, filled: filled, total: selects.length };
      }
    };
  }

  W.MC1_VOCAB_ADJ_STORY = { mount: mount };
})(window, document);