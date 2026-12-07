/**
 * Mastering C1 U1 — SB Language focus Ex. 1 (modal cross-out).
 * Mount: MC1_U1_MODALS_SB_XOUT.mount({ rootId: "gr-sb-ex1" });
 */
(function (W) {
  "use strict";
  W = W || window;

  function norm(s) {
    return String(s || "").trim().toLowerCase();
  }

  function mount(opts) {
    var root = document.getElementById(opts && opts.rootId);
    if (!root) return null;
    var rows = [].slice.call(root.querySelectorAll(".gr-xout-row[data-answer]"));
    var fb = root.querySelector(".gr-feedback");
    var btnCheck = root.querySelector('[data-act="check"]');
    var btnReset = root.querySelector('[data-act="reset"]');

    function pick(row, btn) {
      row.querySelectorAll(".gr-xout-chip").forEach(function (b) {
        b.classList.remove("is-picked", "is-key-out", "is-wrong-pick");
      });
      if (btn) btn.classList.add("is-picked");
    }

    rows.forEach(function (row) {
      row.querySelectorAll(".gr-xout-chip").forEach(function (btn) {
        btn.addEventListener("click", function () {
          pick(row, btn);
        });
      });
    });

    function scoreRows() {
      var ok = 0;
      var missing = [];
      rows.forEach(function (row) {
        var want = norm(row.getAttribute("data-answer"));
        var picked = row.querySelector(".gr-xout-chip.is-picked");
        var got = picked ? norm(picked.getAttribute("data-word")) : "";
        if (!got) {
          missing.push(row.getAttribute("data-q") || "?");
          return;
        }
        row.classList.remove("is-row-ok", "is-row-bad");
        row.querySelectorAll(".gr-xout-chip").forEach(function (btn) {
          btn.classList.remove("is-key-out", "is-wrong-pick");
        });
        if (got === want) {
          ok += 1;
          row.classList.add("is-row-ok");
        } else {
          row.classList.add("is-row-bad");
          if (picked) picked.classList.add("is-wrong-pick");
          row.querySelectorAll(".gr-xout-chip").forEach(function (btn) {
            if (norm(btn.getAttribute("data-word")) === want) btn.classList.add("is-key-out");
          });
        }
      });
      return { ok: ok, missing: missing, total: rows.length };
    }

    if (btnCheck) {
      btnCheck.addEventListener("click", function () {
        var r = scoreRows();
        if (fb) {
          fb.classList.add("show");
          if (r.missing.length) {
            fb.textContent = "Cross out one option in item(s): " + r.missing.join(", ") + ".";
            return;
          }
          fb.textContent =
            r.ok === r.total
              ? "All " + r.total + " correct \u2713"
              : r.ok + " / " + r.total + " correct. Green strike = correct cross-out.";
        }
        if (typeof W.FceLiveBoot !== "undefined") W.FceLiveBoot.pushLiveProgress(false);
      });
    }

    if (btnReset) {
      btnReset.addEventListener("click", function () {
        rows.forEach(function (row) {
          row.classList.remove("is-row-ok", "is-row-bad");
          row.querySelectorAll(".gr-xout-chip").forEach(function (btn) {
            btn.classList.remove("is-picked", "is-key-out", "is-wrong-pick");
          });
        });
        if (fb) {
          fb.textContent = "";
          fb.classList.remove("show");
        }
      });
    }

    return {
      buildLiveItems: function () {
        var items = [];
        var ok = 0;
        var filled = 0;
        rows.forEach(function (row) {
          var num = row.getAttribute("data-q") || "";
          var want = row.getAttribute("data-answer") || "";
          var picked = row.querySelector(".gr-xout-chip.is-picked");
          var got = picked ? picked.getAttribute("data-word") : "";
          var body = row.querySelector(".gr-modal-xout-body");
          var prompt = body ? body.textContent.replace(/\s+/g, " ").trim().slice(0, 400) : "Item " + num;
          var good = got && norm(got) === norm(want);
          if (got) filled += 1;
          if (good) ok += 1;
          items.push({
            id: "sb1-" + num,
            label: "SB1 " + num,
            prompt: prompt,
            answer: got,
            expected: want,
            answerText: got || "\u2014",
            expectedText: want,
            correct: good,
            filled: !!got
          });
        });
        return { items: items, correct: ok, filled: filled, total: rows.length };
      }
    };
  }

  W.MC1_U1_MODALS_SB_XOUT = { mount: mount };
})(window);