/**
 * Unit 3 Vocabulary · Containers — crossword clue check.
 */
(function (D, W) {
  "use strict";
  W = W || (typeof window !== "undefined" ? window : null);

  var CLUE_WORDS = {
    "1d": "jar",
    "2a": "bags",
    "3d": "spoonfuls|spoonful|tablespoon",
    "4a": "bottles|bottle",
    "4d": "bunches|bunch",
    "5d": "loaf",
    "6a": "bars|bar",
    "7a": "slices|slice",
    "8a": "heads|head",
  };

  function norm(s) {
    return String(s || "")
      .trim()
      .toLowerCase()
      .replace(/[\u2019']/g, "'")
      .replace(/\s+/g, " ");
  }

  function mount(rootId) {
    var root = D.getElementById(rootId);
    if (!root) return;

    var inputs = root.querySelectorAll("[data-cw-clue]");
    var fb = root.querySelector(".gap-feedback");

    function check() {
      var ok = 0;
      var total = inputs.length;
      inputs.forEach(function (inp) {
        var k = inp.getAttribute("data-cw-clue");
        var answers = String(CLUE_WORDS[k] || "")
          .split("|")
          .map(norm);
        var good = answers.indexOf(norm(inp.value)) !== -1;
        inp.classList.toggle("is-ok", good);
        inp.classList.toggle("is-bad", inp.value && !good);
        if (good) ok++;
      });
      if (fb) {
        fb.textContent = ok + " / " + total + " correct" + (ok === total ? " \u2713" : "");
        fb.classList.add("show");
      }
    }

    function reset() {
      inputs.forEach(function (inp) {
        inp.value = "";
        inp.classList.remove("is-ok", "is-bad");
      });
      if (fb) {
        fb.textContent = "";
        fb.classList.remove("show");
      }
    }

    inputs.forEach(function (inp) {
      inp.addEventListener("input", function () {
        inp.classList.remove("is-ok", "is-bad");
        if (fb) fb.classList.remove("show");
      });
    });

    var btnCheck = root.querySelector('[data-act="check-cw"]');
    var btnReset = root.querySelector('[data-act="reset-cw"]');
    if (btnCheck) btnCheck.addEventListener("click", check);
    if (btnReset) btnReset.addEventListener("click", reset);
  }

  W.MB1_U3_VOC_CONTAINERS_CW = { mount: mount, CLUE_WORDS: CLUE_WORDS };
})(document, typeof window !== "undefined" ? window : null);