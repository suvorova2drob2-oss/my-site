/**
 * Mastering C1 · Unit 3 · Writing Part 2 Report (workbook).
 */
(function (D) {
  "use strict";

  var HEADINGS = {
    "u3-h-1": ["logistics"],
    "u3-h-2": ["course content", "content"],
    "u3-h-3": ["benefits", "additional benefits", "benefits / additional benefits"],
    "u3-h-4": ["drawbacks"],
    "u3-h-5": ["recommendations", "recommendation", "conclusion"],
  };

  var EX1_REFLECT = [
    {
      question:
        "What information from the box do you think the target reader would be most interested in?",
      answer:
        "Benefits, drawbacks, duration (absence from work/study), location (cost), objectives, potential improvements, price and other costs, relevance.",
    },
    {
      question: "What information is already provided in the task?",
      answer:
        "Duration and objectives; you were \u2018sent\u2019 (suggesting away from your usual place).",
    },
    {
      question: "What information from the box would you need to invent?",
      answer:
        "Benefits, drawbacks, potential improvements, price and other costs, relevance.",
    },
    {
      question:
        "What information from the box could you include if you like, but isn\u2019t really necessary?",
      answer: "Content, course name, dates, location (specific details), trainers.",
    },
  ];

  var EX4 = {
    "u3-r4-1": ["determine"],
    "u3-r4-2": ["further"],
    "u3-r4-3": ["well informed", "well-informed"],
    "u3-r4-4a": ["practical ideas"],
    "u3-r4-4b": ["employ"],
    "u3-r4-5a": ["necessitated"],
    "u3-r4-5b": ["inconvenient"],
    "u3-r4-6a": ["substantial"],
    "u3-r4-6b": ["immeasurable"],
  };

  function norm(s) {
    return String(s || "")
      .trim()
      .toLowerCase()
      .replace(/\u2019/g, "'")
      .replace(/\s+/g, " ");
  }

  function good(id, val) {
    var list = HEADINGS[id] || EX4[id];
    if (!list) return false;
    var v = norm(val);
    if (!v) return false;
    return list.some(function (a) {
      return v === norm(a);
    });
  }

  function wc(text) {
    var t = String(text || "").trim();
    if (!t) return 0;
    return t.split(/\s+/).filter(Boolean).length;
  }

  function reflectCard(item, i, total, esc) {
    return {
      ariaLabel: "Question " + (i + 1) + " of " + total + ". Flip for Teacher\u2019s Book notes.",
      frontHtml:
        '<div class="mb2-flip-kicker">Question ' +
        (i + 1) +
        " / " +
        total +
        "</div>" +
        '<p class="mb2-flip-body">' +
        esc(item.question) +
        "</p>" +
        '<div class="mb2-flip-tap">Think, then tap to flip</div>',
      backHtml:
        '<div class="mb2-flip-kicker">Teacher\u2019s Book</div>' +
        '<p class="mb2-flip-body">' +
        esc(item.answer) +
        "</p>" +
        '<p class="mb2-flip-note">Your ideas may differ slightly \u2014 compare with the categories in the box.</p>',
    };
  }

  function mountEx1() {
    var root = D.getElementById("mc1-u3-report-ex1-deck");
    var Deck = window.MasteringB2FlipDeck;
    if (!root || !Deck) return;
    var cards = EX1_REFLECT.map(function (item, i) {
      return reflectCard(item, i, EX1_REFLECT.length, Deck.esc);
    });
    Deck.mount(root, cards, { progressLabel: "Question" });
  }

  function mountHeadings() {
    var root = D.getElementById("mc1-u3-report-ex2");
    var fb = D.getElementById("mc1-u3-report-ex2-fb");
    if (!root) return;
    root.querySelector('[data-act="check"]').addEventListener("click", function () {
      var ok = 0;
      var total = 0;
      Object.keys(HEADINGS).forEach(function (id) {
        total += 1;
        var inp = D.getElementById(id);
        var g = inp && good(id, inp.value);
        if (inp) {
          inp.classList.toggle("is-ok", g);
          inp.classList.toggle("is-bad", !g && norm(inp.value));
        }
        if (g) ok += 1;
      });
      if (fb) {
        fb.classList.add("show");
        fb.textContent =
          ok + " / " + total + " headings OK" + (ok === total ? " \u2713" : "");
      }
    });
    root.querySelector('[data-act="reset"]').addEventListener("click", function () {
      Object.keys(HEADINGS).forEach(function (id) {
        var inp = D.getElementById(id);
        if (inp) {
          inp.value = "";
          inp.classList.remove("is-ok", "is-bad");
        }
      });
      if (fb) {
        fb.textContent = "";
        fb.classList.remove("show");
      }
    });
  }

  function mountEx4() {
    var root = D.getElementById("mc1-u3-report-ex4");
    var fb = D.getElementById("mc1-u3-report-ex4-fb");
    if (!root) return;
    root.querySelector('[data-act="check"]').addEventListener("click", function () {
      var ok = 0;
      var total = 0;
      Object.keys(EX4).forEach(function (id) {
        total += 1;
        var inp = D.getElementById(id);
        var g = inp && good(id, inp.value);
        if (inp) {
          inp.classList.toggle("is-ok", g);
          inp.classList.toggle("is-bad", !g && norm(inp.value));
        }
        if (g) ok += 1;
      });
      if (fb) {
        fb.classList.add("show");
        fb.textContent = ok + " / " + total + " correct" + (ok === total ? " \u2713" : "");
      }
    });
    root.querySelector('[data-act="reset"]').addEventListener("click", function () {
      Object.keys(EX4).forEach(function (id) {
        var inp = D.getElementById(id);
        if (inp) {
          inp.value = "";
          inp.classList.remove("is-ok", "is-bad");
        }
      });
      if (fb) {
        fb.textContent = "";
        fb.classList.remove("show");
      }
    });
  }

  function mountWrite() {
    var ta = D.getElementById("mc1-u3-report-write");
    var wcEl = D.getElementById("mc1-u3-report-wc");
    if (!ta || !wcEl) return;
    function paint() {
      var n = wc(ta.value);
      wcEl.textContent = n + " words (target 220\u2013260)";
      wcEl.classList.toggle("in-range", n >= 220 && n <= 260);
    }
    ta.addEventListener("input", paint);
    paint();
  }

  function mount() {
    mountEx1();
    mountHeadings();
    mountEx4();
    mountWrite();
  }

  if (D.readyState === "loading") {
    D.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})(document);