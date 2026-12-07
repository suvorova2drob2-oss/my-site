/**
 * Cross-out one chip per row — mounts from data pack or opts.items.
 * MC1_WF_SUFFIX_CROSSOUT.mount({ rootId, items? });
 */
(function (W, D) {
  "use strict";
  W = W || window;
  D = D || document;

  function norm(s) {
    return String(s || "").trim().toLowerCase();
  }

  function esc(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }

  function mount(opts) {
    var root = D.getElementById((opts && opts.rootId) || "");
    if (!root) return null;
    var pack = opts && opts.items;
    if (!pack && W.MC1_U1_WF_NOUNS_CROSSOUT) pack = W.MC1_U1_WF_NOUNS_CROSSOUT;
    if (!pack || !pack.length) return null;

    var list = root.querySelector(".gr-xout-list") || root;
    if (root.querySelector(".gr-xout-list")) {
      list.innerHTML = "";
      pack.forEach(function (it) {
        var li = D.createElement("li");
        li.className = "gr-xout-row";
        li.setAttribute("data-answer", it.key);
        li.setAttribute("data-q", String(it.q));
        var html = '<span class="gr-xout-num">' + it.q + "</span><div class=\"gr-xout-chips\" role=\"group\" aria-label=\"Item " + it.q + '">';
        it.options.forEach(function (word) {
          html +=
            '<button type="button" class="gr-xout-chip" data-word="' +
            esc(word) +
            '">' +
            esc(word) +
            "</button>";
        });
        html += '</div><p class="gr-xout-hint" hidden></p>';
        li.innerHTML = html;
        list.appendChild(li);
      });
    }

    var rows = [].slice.call(root.querySelectorAll(".gr-xout-row[data-answer]"));
    var fb = root.querySelector(".gr-feedback");
    var btnCheck = root.querySelector('[data-act="check"]');
    var btnReset = root.querySelector('[data-act="reset"]');

    function pick(row, btn) {
      row.classList.remove("is-row-ok", "is-row-bad");
      var hintEl = row.querySelector(".gr-xout-hint");
      if (hintEl) {
        hintEl.hidden = true;
        hintEl.innerHTML = "";
      }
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

    function hintFor(q) {
      for (var i = 0; i < pack.length; i++) {
        if (String(pack[i].q) === String(q)) return pack[i].hint || "";
      }
      return "";
    }

    if (btnCheck) {
      btnCheck.addEventListener("click", function () {
        var ok = 0;
        var missing = [];
        rows.forEach(function (row) {
          var want = norm(row.getAttribute("data-answer"));
          var picked = row.querySelector(".gr-xout-chip.is-picked");
          var got = picked ? norm(picked.getAttribute("data-word")) : "";
          var hintEl = row.querySelector(".gr-xout-hint");
          row.classList.remove("is-row-ok", "is-row-bad");
          row.querySelectorAll(".gr-xout-chip").forEach(function (btn) {
            btn.classList.remove("is-key-out", "is-wrong-pick");
          });
          if (!got) {
            missing.push(row.getAttribute("data-q"));
            return;
          }
          if (got === want) {
            ok += 1;
            row.classList.add("is-row-ok");
            if (hintEl) hintEl.hidden = true;
          } else {
            row.classList.add("is-row-bad");
            if (picked) picked.classList.add("is-wrong-pick");
            row.querySelectorAll(".gr-xout-chip").forEach(function (btn) {
              if (norm(btn.getAttribute("data-word")) === want) btn.classList.add("is-key-out");
            });
            if (hintEl) {
              hintEl.innerHTML = hintFor(row.getAttribute("data-q"));
              hintEl.hidden = !hintEl.innerHTML;
            }
          }
        });
        if (fb) {
          fb.classList.add("show");
          if (missing.length) {
            fb.textContent = "Cross out one word in row(s): " + missing.join(", ") + ".";
            return;
          }
          fb.textContent =
            ok === rows.length
              ? "All " + rows.length + " correct \u2713"
              : ok + " / " + rows.length + " correct. Green strike = correct cross-out.";
        }
        if (W.FceLiveBoot && typeof W.FceLiveBoot.pushLiveProgress === "function") {
          W.FceLiveBoot.pushLiveProgress(false);
        }
      });
    }

    if (btnReset) {
      btnReset.addEventListener("click", function () {
        rows.forEach(function (row) {
          row.classList.remove("is-row-ok", "is-row-bad");
          var hintEl = row.querySelector(".gr-xout-hint");
          if (hintEl) {
            hintEl.hidden = true;
            hintEl.innerHTML = "";
          }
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
          var good = got && norm(got) === norm(want);
          if (got) filled += 1;
          if (good) ok += 1;
          items.push({
            id: "wf1-" + num,
            label: "WF1 " + num,
            prompt: "Suffix cross-out row " + num,
            answer: got,
            expected: want,
            answerText: got || "\u2014",
            expectedText: want,
            correct: good,
            filled: !!got,
          });
        });
        return { items: items, correct: ok, filled: filled, total: rows.length };
      },
    };
  }

  W.MC1_WF_SUFFIX_CROSSOUT = { mount: mount };
})(window, document);