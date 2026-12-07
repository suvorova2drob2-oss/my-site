/**
 * Mastering C1 · Unit 1 · Writing · Motivation essays — Ex. 3–4 check + word count.
 */
(function (D) {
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

  function parseList(raw) {
    return String(raw || "")
      .split(/[;,]+/)
      .map(norm)
      .filter(Boolean);
  }

  function initEx3() {
    var root = D.getElementById("mc1-wep-ex3");
    if (!root) return;
    var fb = root.querySelector(".wep-fb");
    var keys = {
      line1: ["obligations", "duties", "tasks", "goals"],
      line2: ["achieving", "accomplishing", "fulfilling"],
      line3: [
        "urgent",
        "essential",
        "critical",
        "necessary",
        "vital",
        "crucial",
        "key",
      ],
    };

    function scoreLine(inputId, keyList) {
      var ta = D.getElementById(inputId);
      if (!ta) return { ok: 0, need: keyList.length };
      var got = parseList(ta.value);
      var used = Object.create(null);
      var ok = 0;
      keyList.forEach(function (k) {
        if (got.indexOf(k) !== -1 && !used[k]) {
          used[k] = true;
          ok += 1;
        }
      });
      return { ok: ok, need: keyList.length, el: ta };
    }

    function check() {
      var a = scoreLine("mot-syn-1", keys.line1);
      var b = scoreLine("mot-syn-2", keys.line2);
      var c = scoreLine("mot-syn-3", keys.line3);
      [a.el, b.el, c.el].forEach(function (el, i) {
        if (!el) return;
        var sc = [a, b, c][i];
        var good = sc.ok === sc.need;
        el.classList.toggle("ok", good);
        el.classList.toggle("bad", !good && !!el.value.trim());
      });
      var ok = a.ok + b.ok + c.ok;
      var need = a.need + b.need + c.need;
      if (fb) {
        fb.textContent =
          ok === need
            ? "Ex. 3 \u2014 all " + need + " synonyms found \u2713"
            : "Ex. 3 \u2014 " + ok + " / " + need + " from the model (separate with ; or ,).";
        fb.classList.add("show");
      }
    }

    function reset() {
      ["mot-syn-1", "mot-syn-2", "mot-syn-3"].forEach(function (id) {
        var el = D.getElementById(id);
        if (el) {
          el.value = "";
          el.classList.remove("ok", "bad");
        }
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

  function initEx4() {
    var root = D.getElementById("mc1-wep-ex4formal");
    if (!root) return;
    var fb = root.querySelector(".wep-fb");
    var keys = ["alternative", "model", "model", "alternative", "alternative"];

    function check() {
      var ok = 0;
      keys.forEach(function (key, i) {
        var n = i + 1;
        var sel = D.getElementById("formal-" + n);
        if (!sel) return;
        var good = String(sel.value) === key;
        sel.classList.toggle("ok", good);
        sel.classList.toggle("bad", !!sel.value && !good);
        if (good) ok += 1;
      });
      if (fb) {
        fb.textContent =
          ok === keys.length
            ? "Ex. 4 \u2014 all " + keys.length + " correct \u2713"
            : "Ex. 4 \u2014 " + ok + " / " + keys.length + " correct.";
        fb.classList.add("show");
      }
    }

    function reset() {
      keys.forEach(function (_, i) {
        var sel = D.getElementById("formal-" + (i + 1));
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

    var btnC = root.querySelector('[data-act="check"]');
    var btnR = root.querySelector('[data-act="reset"]');
    if (btnC) btnC.addEventListener("click", check);
    if (btnR) btnR.addEventListener("click", reset);
  }

  function initWordCount(taId, wcId) {
    var ta = D.getElementById(taId);
    var wc = D.getElementById(wcId);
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
    initEx3();
    initEx4();
    initWordCount("mc1-wep-essay-others", "mc1-wep-wc-others");
  });
})(document);