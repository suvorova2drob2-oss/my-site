/**
 * Mastering C1 · Unit 2 · SB Grammar Ex. 2 — slash alternatives (toggle chips)
 * Keys from Ready for C1 Advanced 4th ed. Teacher's Book (Times change · Talking about the past)
 */
(function (D) {
  "use strict";

  var ROWS = [
    { valid: ["used to know", "knew"], invalid: ["would know"], note: "used to know / knew" },
    { valid: ["i've ridden", "i rode"], invalid: ["i haven't ridden"], note: "I've ridden / I rode" },
    {
      valid: ["like to have travelled", "have liked to travel", "have liked to have travelled"],
      invalid: [],
      note: "all three possible",
    },
    { valid: ["i'd seen"], invalid: ["i've seen", "i was seeing"], note: "I'd seen" },
    {
      valid: ["hadn't made"],
      invalid: ["didn't make", "wouldn't have made"],
      note: "hadn't made",
    },
    {
      valid: ["going to work", "to have worked"],
      invalid: ["thinking to work"],
      note: "going to work / to have worked",
    },
    {
      valid: ["he'd done", "having done"],
      invalid: ["being done"],
      note: "After he'd done / Having done",
    },
    {
      valid: ["i've been here", "i got here", "my arrival"],
      invalid: [],
      note: "all three possible",
    },
  ];

  function norm(s) {
    return String(s || "")
      .trim()
      .toLowerCase()
      .replace(/[\u2019']/g, "'")
      .replace(/\s+/g, " ");
  }

  function mountRow(li, spec) {
    var pick = li.querySelector(".gr-alt-pick");
    if (!pick) return;
    var chips = [];
    var validNorm = spec.valid.map(norm);
    var invalidNorm = spec.invalid.map(norm);
    pick.querySelectorAll(".gr-alt-chip").forEach(function (btn) {
      var id = norm(btn.getAttribute("data-alt") || btn.textContent);
      chips.push({ btn: btn, id: id });
      btn.addEventListener("click", function () {
        btn.classList.toggle("is-on");
        btn.classList.remove("is-ok", "is-bad");
      });
    });

    li._mc1PastAlt = {
      spec: spec,
      chips: chips,
      check: function () {
        var selected = chips.filter(function (c) {
          return c.btn.classList.contains("is-on");
        });
        chips.forEach(function (c) {
          c.btn.classList.remove("is-ok", "is-bad");
        });
        if (!selected.length) {
          chips.forEach(function (c) {
            c.btn.classList.add("is-bad");
          });
          return false;
        }
        var ok = true;
        selected.forEach(function (c) {
          if (invalidNorm.indexOf(c.id) !== -1) ok = false;
          if (validNorm.indexOf(c.id) === -1) ok = false;
        });
        selected.forEach(function (c) {
          c.btn.classList.add(ok ? "is-ok" : "is-bad");
        });
        return ok;
      },
      reset: function () {
        chips.forEach(function (c) {
          c.btn.classList.remove("is-on", "is-ok", "is-bad");
        });
      },
      reveal: function () {
        chips.forEach(function (c) {
          c.btn.classList.remove("is-on", "is-ok", "is-bad");
          if (validNorm.indexOf(c.id) !== -1) c.btn.classList.add("is-on", "is-ok");
        });
      },
    };
  }

  function mount(block) {
    var fb = block.querySelector(".gap-feedback");
    var rows = [];
    block.querySelectorAll("ol.gr-past-alt > li").forEach(function (li, i) {
      if (ROWS[i]) mountRow(li, ROWS[i]);
      if (li._mc1PastAlt) rows.push(li._mc1PastAlt);
    });

    block.querySelector('[data-act="check"]').addEventListener("click", function () {
      var ok = 0;
      rows.forEach(function (r) {
        if (r.check()) ok++;
      });
      if (fb) {
        fb.textContent =
          ok + " / " + rows.length + " correct" + (ok === rows.length ? " \u2713" : "");
        fb.classList.add("show");
      }
    });

    block.querySelector('[data-act="reset"]').addEventListener("click", function () {
      rows.forEach(function (r) {
        r.reset();
      });
      if (fb) {
        fb.textContent = "";
        fb.classList.remove("show");
      }
    });

    var sol = block.querySelector('[data-act="solution"]');
    if (sol) {
      sol.addEventListener("click", function () {
        rows.forEach(function (r) {
          r.reveal();
        });
        if (fb) {
          fb.textContent = "Key from Teacher\u2019s Book shown (tap chips highlight valid options).";
          fb.classList.add("show");
        }
      });
    }
  }

  var root = D.getElementById("mc1-u2-past-ex2");
  if (root) mount(root);
})(document);