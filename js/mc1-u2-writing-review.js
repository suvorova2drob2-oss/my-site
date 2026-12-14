/**
 * Mastering C1 · Unit 2 · Writing Part 2 Review
 */
(function (D, W) {
  "use strict";

  var ADJ_KEY = {
    "action-packed": "+",
    clichéd: "-",
    compelling: "+",
    credible: "+",
    entertaining: "+",
    gripping: "+",
    implausible: "-",
    impressive: "+",
    moving: "+",
    overhyped: "-",
    predictable: "-",
    sentimental: "-",
    stunning: "+",
    tedious: "-"
  };

  var EX9_KEY = {
    a: ["1", "4"],
    b: ["2", "7"],
    c: ["5", "8"],
    d: ["3", "6"]
  };

  function norm(s) {
    return String(s || "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ");
  }

  function wc(text) {
    var t = String(text || "").trim();
    if (!t) return 0;
    return t.split(/\s+/).filter(Boolean).length;
  }

  function mountWordCount() {
    var ta = D.getElementById("mc1-u2-review-write");
    var line = D.getElementById("mc1-u2-review-wc");
    var key = "mc1-u2-writing-review-ex10";
    if (!ta || !line) return;
    try {
      var saved = localStorage.getItem(key);
      if (saved) ta.value = saved;
    } catch (e) {}
    function paint() {
      var n = wc(ta.value);
      line.innerHTML = "Words: <strong>" + n + "</strong> (target 220&ndash;260)";
      line.classList.toggle("in-range", n >= 220 && n <= 260);
      try {
        localStorage.setItem(key, ta.value);
      } catch (e2) {}
    }
    ta.addEventListener("input", paint);
    paint();
  }

  function mountEx2() {
    var fb = D.getElementById("mc1-u2-review-ex2-fb");
    var btn = D.getElementById("mc1-u2-review-ex2-check");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var pick = D.querySelector('input[name="review-tone"]:checked');
      var ok = pick && pick.value === "positive";
      if (fb) {
        fb.classList.add("show");
        fb.textContent = ok
          ? "Correct \u2014 the review is very positive, especially in paragraphs three and four."
          : pick
            ? "Not quite \u2014 look at paragraphs 3\u20134 and the recommendation."
            : "Choose an answer first.";
      }
    });
  }

  function mountEx7() {
    var root = D.getElementById("mc1-u2-review-ex7");
    var fb = D.getElementById("mc1-u2-review-ex7-fb");
    if (!root) return;
    root.querySelector('[data-act="check"]').addEventListener("click", function () {
      var ok = 0;
      var total = 0;
      root.querySelectorAll("[data-adj]").forEach(function (row) {
        var adj = row.getAttribute("data-adj");
        var inp = row.querySelector("input");
        if (!inp || !ADJ_KEY[adj]) return;
        total += 1;
        var val = inp.value.trim();
        var signed = val === "+" || val.toLowerCase() === "plus" || val.toLowerCase() === "positive"
          ? "+"
          : val === "-" || val === "\u2013" || val.toLowerCase() === "minus" || val.toLowerCase() === "negative"
            ? "-"
            : val;
        var good = signed === ADJ_KEY[adj];
        inp.classList.toggle("is-ok", good);
        inp.classList.toggle("is-bad", val && !good);
        if (good) ok += 1;
      });
      if (fb) {
        fb.classList.add("show");
        fb.textContent =
          ok === total ? "All " + total + " correct \u2713" : ok + " / " + total + " correct";
      }
    });
    root.querySelector('[data-act="reset"]').addEventListener("click", function () {
      root.querySelectorAll("input").forEach(function (inp) {
        inp.value = "";
        inp.classList.remove("is-ok", "is-bad");
      });
      if (fb) {
        fb.textContent = "";
        fb.classList.remove("show");
      }
    });
  }

  function mountEx9() {
    var fb = D.getElementById("mc1-u2-review-ex9-fb");
    var btn = D.getElementById("mc1-u2-review-ex9-check");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var ok = 0;
      Object.keys(EX9_KEY).forEach(function (letter) {
        var inp = D.getElementById("mc1-ex9-" + letter);
        if (!inp) return;
        var got = norm(inp.value).replace(/and/g, ",").split(/[,/]/).map(function (x) {
          return x.trim();
        }).filter(Boolean);
        var exp = EX9_KEY[letter];
        var good =
          got.length === exp.length &&
          exp.every(function (n) {
            return got.indexOf(n) !== -1;
          });
        inp.classList.toggle("is-ok", good);
        inp.classList.toggle("is-bad", inp.value.trim() && !good);
        if (good) ok += 1;
      });
      if (fb) {
        fb.classList.add("show");
        fb.textContent = ok === 4 ? "All 4 correct \u2713" : ok + " / 4 correct";
      }
    });
  }

  D.addEventListener("DOMContentLoaded", function () {
    mountWordCount();
    mountEx2();
    mountEx7();
    mountEx9();
  });
})(document, typeof window !== "undefined" ? window : this);