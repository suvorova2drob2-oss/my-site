/**
 * Mastering C1 · Unit 2 · Workbook Writing Part 2 Review
 */
(function (D) {
  "use strict";

  var EX2_KEY = {
    a: ["1"],
    b: ["4"],
    c: ["4"],
    d: ["1"],
    e: ["1", "2", "3"],
    f: ["2"],
    g: ["3"],
  };

  var EX5_KEY = {
    "wb5-1": ["warm"],
    "wb5-2": ["surrounding"],
    "wb5-3": ["grudge"],
    "wb5-4": ["massive"],
    "wb5-5": ["progress"],
    "wb5-6": ["hard"],
    "wb5-7": ["cockroaches"],
    "wb5-8": ["guilt"],
    "wb5-9": ["perfectly"],
    "wb5-10": ["message"],
  };

  var EX6_KEY = {
    "wb6-1a": ["daunted"],
    "wb6-1b": ["prospect"],
    "wb6-2a": ["decision"],
    "wb6-2b": ["thrust"],
    "wb6-3a": ["face"],
    "wb6-3b": ["stark"],
    "wb6-4a": ["harmony"],
    "wb6-4b": ["nature"],
    "wb6-5": ["flourishes", "flourish"],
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

  function matches(inp, answers) {
    var n = norm(inp.value);
    if (!n) return false;
    return (answers || []).some(function (a) {
      return n === norm(a);
    });
  }

  function mountEx2() {
    var root = D.getElementById("mc1-u2-review-wb-ex2");
    var fb = D.getElementById("mc1-u2-review-wb-ex2-fb");
    var btn = root && root.querySelector('[data-act="check"]');
    if (!root || !btn) return;
    btn.addEventListener("click", function () {
      var ok = 0;
      var total = 0;
      root.querySelectorAll("[data-ex2]").forEach(function (row) {
        var code = row.getAttribute("data-ex2");
        var exp = EX2_KEY[code];
        if (!exp) return;
        total += 1;
        var picked = [].slice
          .call(row.querySelectorAll('input[type="checkbox"]:checked'))
          .map(function (c) {
            return c.value;
          })
          .sort();
        var need = exp.slice().sort();
        var good =
          picked.length === need.length &&
          need.every(function (v, i) {
            return picked[i] === v;
          });
        row.classList.toggle("is-ok", good);
        row.classList.toggle("is-bad", picked.length && !good);
        if (good) ok += 1;
      });
      if (fb) {
        fb.classList.add("show");
        fb.textContent =
          ok === total ? "All " + total + " mapping rows correct \u2713" : ok + " / " + total + " correct";
      }
    });
    root.querySelector('[data-act="reset"]').addEventListener("click", function () {
      root.querySelectorAll('input[type="checkbox"]').forEach(function (c) {
        c.checked = false;
      });
      root.querySelectorAll("[data-ex2]").forEach(function (row) {
        row.classList.remove("is-ok", "is-bad");
      });
      if (fb) {
        fb.textContent = "";
        fb.classList.remove("show");
      }
    });
  }

  function mountEx5() {
    var root = D.getElementById("mc1-u2-review-wb-ex5");
    var fb = D.getElementById("mc1-u2-review-wb-ex5-fb");
    if (!root) return;
    var inputs = [].slice.call(root.querySelectorAll("input.gap"));

    function check() {
      var ok = 0;
      var counts = {};
      inputs.forEach(function (inp) {
        var v = norm(inp.value);
        if (v) counts[v] = (counts[v] || 0) + 1;
      });
      var dup = Object.keys(counts).some(function (k) {
        return counts[k] > 1;
      });
      inputs.forEach(function (inp) {
        var id = inp.id;
        var answers = EX5_KEY[id] || [];
        var v = norm(inp.value);
        var good = v && matches(inp, answers) && (!v || counts[v] === 1);
        inp.classList.toggle("is-ok", good);
        inp.classList.toggle("is-bad", !good);
        if (good) ok += 1;
      });
      if (fb) {
        var line = ok + " / " + inputs.length + " correct" + (ok === inputs.length ? " \u2713" : "");
        if (dup) line += " \u2014 use each word from the box once only.";
        fb.classList.add("show");
        fb.textContent = line;
      }
    }

    root.querySelector('[data-act="check"]').addEventListener("click", check);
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

  function mountEx6() {
    var root = D.getElementById("mc1-u2-review-wb-ex6");
    var fb = D.getElementById("mc1-u2-review-wb-ex6-fb");
    if (!root) return;
    root.querySelector('[data-act="check"]').addEventListener("click", function () {
      var ok = 0;
      var total = 0;
      Object.keys(EX6_KEY).forEach(function (id) {
        var inp = D.getElementById(id);
        if (!inp) return;
        total += 1;
        var good = matches(inp, EX6_KEY[id]);
        inp.classList.toggle("is-ok", good);
        inp.classList.toggle("is-bad", inp.value.trim() && !good);
        if (good) ok += 1;
      });
      if (fb) {
        fb.classList.add("show");
        fb.textContent =
          ok === total ? "All " + total + " gaps correct \u2713" : ok + " / " + total + " correct";
      }
    });
    root.querySelector('[data-act="reset"]').addEventListener("click", function () {
      Object.keys(EX6_KEY).forEach(function (id) {
        var inp = D.getElementById(id);
        if (!inp) return;
        inp.value = "";
        inp.classList.remove("is-ok", "is-bad");
      });
      if (fb) {
        fb.textContent = "";
        fb.classList.remove("show");
      }
    });
  }

  function mountEx7Write() {
    var ta = D.getElementById("mc1-u2-review-wb-write");
    var line = D.getElementById("mc1-u2-review-wb-wc");
    var key = "mc1-u2-writing-review-wb-ex7";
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

  D.addEventListener("DOMContentLoaded", function () {
    mountEx2();
    mountEx5();
    mountEx6();
    mountEx7Write();
  });
})(document);