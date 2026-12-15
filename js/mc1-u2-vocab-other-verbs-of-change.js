/**
 * Mastering C1 · Unit 2 · Workbook-style other verbs of change (11 × triple choice).
 */
(function (D) {
  "use strict";

  function norm(s) {
    return String(s || "")
      .trim()
      .toLowerCase();
  }

  function mount() {
    var root = D.getElementById("mc1-u2-other-verbs");
    var fb = D.getElementById("mc1-u2-other-verbs-fb");
    if (!root) return;

    var rows = [].slice.call(root.querySelectorAll(".mc1-ov-item[data-key]"));

    function picked(row) {
      var r = row.querySelector('input[type="radio"]:checked');
      return r ? norm(r.value) : "";
    }

    root.querySelector('[data-act="check"]').addEventListener("click", function () {
      var ok = 0;
      rows.forEach(function (row) {
        var key = norm(row.getAttribute("data-key"));
        var val = picked(row);
        var good = val && val === key;
        row.classList.toggle("is-ok", good);
        row.classList.toggle("is-bad", val && !good);
        if (good) ok += 1;
      });
      if (fb) {
        fb.classList.add("show");
        fb.textContent =
          ok === rows.length
            ? "All " + rows.length + " correct \u2713"
            : ok + " / " + rows.length + " correct";
      }
    });

    root.querySelector('[data-act="reset"]').addEventListener("click", function () {
      rows.forEach(function (row) {
        row.classList.remove("is-ok", "is-bad");
        [].slice.call(row.querySelectorAll('input[type="radio"]')).forEach(function (r) {
          r.checked = false;
        });
      });
      if (fb) {
        fb.textContent = "";
        fb.classList.remove("show");
      }
    });

    rows.forEach(function (row) {
      row.querySelectorAll('input[type="radio"]').forEach(function (r) {
        r.addEventListener("change", function () {
          row.classList.remove("is-ok", "is-bad");
        });
      });
    });
  }

  if (D.readyState === "loading") {
    D.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})(document);