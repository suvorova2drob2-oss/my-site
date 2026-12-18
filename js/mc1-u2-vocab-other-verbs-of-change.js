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

    function syncPickedLabel(row) {
      row.querySelectorAll(".mc1-ov-pick label").forEach(function (lab) {
        lab.classList.remove("is-picked");
      });
      var r = row.querySelector('input[type="radio"]:checked');
      if (r && r.closest("label")) r.closest("label").classList.add("is-picked");
    }

    function keyHintEl(row) {
      var el = row.querySelector(".mc1-ov-key");
      if (!el) {
        el = D.createElement("span");
        el.className = "mc1-ov-key";
        el.setAttribute("aria-hidden", "true");
        var pick = row.querySelector(".mc1-ov-pick");
        if (pick && pick.parentNode) pick.parentNode.insertBefore(el, pick.nextSibling);
      }
      return el;
    }

    root.querySelector('[data-act="check"]').addEventListener("click", function () {
      var ok = 0;
      rows.forEach(function (row) {
        var key = norm(row.getAttribute("data-key"));
        var val = picked(row);
        var good = val && val === key;
        row.classList.toggle("is-ok", good);
        row.classList.toggle("is-bad", val && !good);
        var hint = keyHintEl(row);
        if (val && !good) {
          hint.textContent = row.getAttribute("data-key") || key;
          hint.classList.add("is-show");
        } else {
          hint.textContent = "";
          hint.classList.remove("is-show");
        }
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
        row.querySelectorAll(".mc1-ov-pick label").forEach(function (lab) {
          lab.classList.remove("is-picked");
        });
        var hint = row.querySelector(".mc1-ov-key");
        if (hint) {
          hint.textContent = "";
          hint.classList.remove("is-show");
        }
      });
      if (fb) {
        fb.textContent = "";
        fb.classList.remove("show");
      }
    });

    rows.forEach(function (row) {
      syncPickedLabel(row);
      row.querySelectorAll('input[type="radio"]').forEach(function (r) {
        r.addEventListener("change", function () {
          row.classList.remove("is-ok", "is-bad");
          syncPickedLabel(row);
          var hint = row.querySelector(".mc1-ov-key");
          if (hint) {
            hint.textContent = "";
            hint.classList.remove("is-show");
          }
        });
      });
      row.querySelectorAll(".mc1-ov-pick label").forEach(function (lab) {
        lab.addEventListener("click", function () {
          var inp = lab.querySelector('input[type="radio"]');
          if (inp) inp.checked = true;
          row.querySelectorAll(".mc1-ov-pick input").forEach(function (other) {
            if (other !== inp) other.checked = false;
          });
          syncPickedLabel(row);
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