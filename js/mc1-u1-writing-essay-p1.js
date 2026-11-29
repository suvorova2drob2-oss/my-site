/**
 * Mastering C1 · Unit 1 · Writing Part 1 — Ex. 4–5 check + essay word count.
 */
(function (D, W) {
  "use strict";

  function norm(s) {
    return String(s || "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ");
  }

  function wordsIn(text) {
    var t = String(text || "").trim();
    if (!t) return 0;
    return t.split(/\s+/).filter(Boolean).length;
  }

  function answerOk(inp) {
    var n = norm(inp.value);
    if (!n) return false;
    var allowed = String(inp.getAttribute("data-ans") || "")
      .split("|")
      .map(norm);
    return allowed.indexOf(n) !== -1;
  }

  function initEx4() {
    var root = D.getElementById("mc1-wep-ex4");
    if (!root) return;
    var fb = root.querySelector(".wep-fb");
    var inputs = root.querySelectorAll("input[data-ans]");

    function check() {
      var ok = 0;
      inputs.forEach(function (inp) {
        var good = answerOk(inp);
        inp.classList.toggle("ok", good);
        inp.classList.toggle("bad", !good);
        if (good) ok += 1;
      });
      if (fb) {
        fb.textContent =
          ok === inputs.length
            ? "Ex. 4 — all " + inputs.length + " paraphrases matched \u2713"
            : "Ex. 4 — " + ok + " / " + inputs.length + " correct.";
        fb.classList.add("show");
      }
    }

    function reset() {
      inputs.forEach(function (inp) {
        inp.value = "";
        inp.classList.remove("ok", "bad");
      });
      if (fb) {
        fb.textContent = "";
        fb.classList.remove("show");
      }
    }

    var btnC = root.querySelector('[data-act="check"]');
    var btnR = root.querySelector('[data-act="reset"]');
    if (btnC) btnC.addEventListener("click", check);
    if (btnR) btnR.addEventListener("click", reset);
  }

  function initEx5() {
    var root = D.getElementById("mc1-wep-ex5");
    if (!root) return;
    var fb = root.querySelector(".wep-fb");
    var keys = { sig1: "d", sig2: "a", sig3: "e", sig4: "b", sig5: "c" };
    var btnC = root.querySelector('[data-act="check"]');
    var btnR = root.querySelector('[data-act="reset"]');

    function check() {
      var ok = 0;
      var total = 0;
      Object.keys(keys).forEach(function (id) {
        var sel = D.getElementById(id);
        if (!sel) return;
        total += 1;
        var good = String(sel.value).toLowerCase() === keys[id];
        sel.classList.toggle("ok", good);
        sel.classList.toggle("bad", !!sel.value && !good);
        if (good) ok += 1;
      });
      if (fb) {
        fb.textContent =
          ok === total
            ? "Ex. 5 — all signposts matched \u2713"
            : "Ex. 5 — " + ok + " / " + total + " correct.";
        fb.classList.add("show");
      }
    }

    function reset() {
      Object.keys(keys).forEach(function (id) {
        var sel = D.getElementById(id);
        if (sel) {
          sel.value = "";
          sel.classList.remove("ok", "bad");
        }
      });
      if (fb) {
        fb.textContent = "";
        fb.classList.remove("show");
      }
    }

    if (btnC) btnC.addEventListener("click", check);
    if (btnR) btnR.addEventListener("click", reset);
  }

  function initWordCount() {
    var ta = D.getElementById("mc1-wep-essay");
    var wc = D.getElementById("mc1-wep-wc");
    if (!ta || !wc) return;
    function paint() {
      var n = wordsIn(ta.value);
      var el = wc.querySelector("strong");
      if (el) el.textContent = String(n);
      wc.classList.toggle("in-range", n >= 220 && n <= 260);
      wc.classList.toggle("over", n > 260);
    }
    ta.addEventListener("input", paint);
    paint();
  }

  D.addEventListener("DOMContentLoaded", function () {
    initEx4();
    initEx5();
    initWordCount();
  });
})(document, typeof window !== "undefined" ? window : null);