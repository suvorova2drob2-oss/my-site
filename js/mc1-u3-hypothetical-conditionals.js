/**
 * Mastering C1 · Unit 3 · Hypothetical situations — conditionals (Ex. 2).
 */
(function (D) {
  "use strict";

  var ROWS = {
    "hyc-1a": ["'d known", "had known", "i'd known", "i had known"],
    "hyc-1b": ["wouldn't have sent", "would not have sent", "wouldnt have sent"],
    "hyc-2a": ["needed"],
    "hyc-2b": ["had"],
    "hyc-3a": ["hadn't explained", "had not explained", "hadnt explained"],
    "hyc-3b": [
      "still wouldn't understand",
      "still would not understand",
      "still wouldnt understand",
    ],
    "hyc-4a": [
      "had you submitted",
      "if you had submitted",
      "if you'd submitted",
    ],
    "hyc-4b": [
      "would still be",
      "might still be",
      "could still be",
      "would still be eligible",
    ],
    "hyc-5": ["missed"],
    "hyc-6a": [
      "had it not been",
      "if it hadn't been",
      "if it had not been",
    ],
    "hyc-6b": [
      "would have stayed",
      "might have stayed",
      "could have stayed",
    ],
    "hyc-7a": ["were", "had been"],
    "hyc-7b": [
      "would have finished",
      "might have finished",
      "could have finished",
    ],
  };

  function norm(s) {
    return String(s || "")
      .trim()
      .toLowerCase()
      .replace(/\u2019/g, "'")
      .replace(/\s+/g, " ");
  }

  function good(id, val) {
    var list = ROWS[id];
    if (!list) return false;
    var v = norm(val);
    if (!v) return false;
    return list.some(function (a) {
      return v === norm(a);
    });
  }

  function mount() {
    var root = D.getElementById("mc1-u3-hyp-cond");
    if (!root) return;
    var inputs = [].slice.call(root.querySelectorAll("input.gap"));
    var fb = root.querySelector(".gap-feedback");

    root.querySelector('[data-act="check"]').addEventListener("click", function () {
      var ok = 0;
      inputs.forEach(function (inp) {
        var id = inp.id;
        var g = good(id, inp.value);
        inp.classList.toggle("is-ok", g);
        inp.classList.toggle("is-bad", !g);
        if (g) ok += 1;
      });
      if (fb) {
        fb.classList.add("show");
        fb.textContent =
          ok + " / " + inputs.length + " correct" + (ok === inputs.length ? " \u2713" : "");
      }
    });

    root.querySelector('[data-act="reset"]').addEventListener("click", function () {
      inputs.forEach(function (inp) {
        inp.value = "";
        inp.classList.remove("is-ok", "is-bad");
      });
      if (fb) {
        fb.textContent = "";
        fb.classList.remove("show");
      }
    });
  }

  if (D.readyState === "loading") {
    D.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})(document);