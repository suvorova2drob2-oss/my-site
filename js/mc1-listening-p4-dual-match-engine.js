/**
 * Mastering C1 — Listening Part 4 dual multiple matching (Task ONE + Task TWO).
 * MC1_LISTENING_P4_DUAL.mount({ pack, rootId: "mc1-p4-root" })
 */
(function (W) {
  "use strict";

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  function mount(opts) {
    var pack = opts && opts.pack;
    if (!pack) return;
    if (!document.getElementById("mc1-p4-rows")) return;

    var instr = document.getElementById("page-instr");
    if (instr && pack.instructionHtml) instr.innerHTML = pack.instructionHtml;

    var trackLabel = document.getElementById("track-label");
    if (trackLabel && pack.trackLabel) trackLabel.textContent = pack.trackLabel;

    var audio = document.getElementById("track-audio");
    if (audio && pack.audioSrc) audio.src = pack.audioSrc;

    var selects = [];
    var answerHints = [];
    var key = pack.answerKey || {};

    function paintBank(panelId, title, options) {
      var panel = document.getElementById(panelId);
      if (!panel) return;
      panel.innerHTML = "<h3>" + title + "</h3>";
      (options || []).forEach(function (o) {
        panel.appendChild(
          el(
            "div",
            "fce-p3-opt",
            '<span class="letter">' +
              o.letter +
              "</span><span>" +
              o.text +
              "</span>"
          )
        );
      });
    }

    paintBank("mc1-p4-bank-one", pack.taskOneTitle || "Task ONE", pack.taskOneOptions);
    paintBank("mc1-p4-bank-two", pack.taskTwoTitle || "Task TWO", pack.taskTwoOptions);

    var rowsRoot = document.getElementById("mc1-p4-rows");
    if (!rowsRoot) return;
    rowsRoot.innerHTML = "";

    var speakers = pack.speakerCount || 5;
    for (var s = 1; s <= speakers; s++) {
      var q1 = s;
      var q2 = s + speakers;
      var row = el("div", "fce-p4-dual-row");
      row.appendChild(
        el("div", "fce-p4-dual-spk", "<strong>Speaker " + s + "</strong>")
      );

      function addSelect(qNum) {
        var wrap = el("div", "fce-p4-dual-q");
        wrap.appendChild(el("span", "fce-p4-dual-qnum", String(qNum)));
        var sel = document.createElement("select");
        sel.className = "fce-p4-dual-sel";
        sel.setAttribute("data-q", String(qNum));
        sel.innerHTML = '<option value="">—</option>';
        (pack.letters || ["A", "B", "C", "D", "E", "F"]).forEach(function (L) {
          var opt = document.createElement("option");
          opt.value = L;
          opt.textContent = L;
          sel.appendChild(opt);
        });
        var hint = el("span", "fce-p4-dual-ans-key");
        hint.setAttribute("aria-hidden", "true");
        hint.hidden = true;
        selects.push(sel);
        answerHints.push(hint);
        wrap.appendChild(sel);
        wrap.appendChild(hint);
        row.appendChild(wrap);
      }

      addSelect(q1);
      addSelect(q2);
      rowsRoot.appendChild(row);
    }

    function clearMarks() {
      selects.forEach(function (sel) {
        sel.classList.remove("is-ok", "is-bad");
      });
      answerHints.forEach(function (hint) {
        hint.textContent = "";
        hint.hidden = true;
      });
      var fb = document.getElementById("mc1-p4-feedback");
      if (fb) fb.textContent = "";
      var kp = document.getElementById("key-panel");
      if (kp) kp.classList.remove("show");
    }

    var btnCheck = document.getElementById("btn-check");
    if (btnCheck) {
      btnCheck.addEventListener("click", function () {
        var ok = 0;
        var lines = [];
        selects.forEach(function (sel, idx) {
          var q = sel.getAttribute("data-q");
          var ans = String(sel.value || "").trim().toUpperCase();
          var expected = String(key[q] || key["q" + q] || "").toUpperCase();
          var good = ans && ans === expected;
          sel.classList.toggle("is-ok", good);
          sel.classList.toggle("is-bad", !good);
          var hint = answerHints[idx];
          if (hint) {
            if (good || !expected) {
              hint.textContent = "";
              hint.hidden = true;
            } else {
              hint.textContent = expected;
              hint.hidden = false;
              hint.setAttribute("title", "Correct answer");
            }
          }
          if (good) ok++;
          if (pack.answerKeyDisplay && pack.answerKeyDisplay[q]) {
            lines.push("Q" + q + ": " + pack.answerKeyDisplay[q]);
          } else if (expected) {
            lines.push("Q" + q + ": " + expected);
          }
        });
        var fb = document.getElementById("mc1-p4-feedback");
        if (fb) {
          fb.textContent =
            ok +
            " / " +
            selects.length +
            " correct" +
            (ok === selects.length ? " ✓" : "");
        }
        var keyList = document.getElementById("key-list");
        var kp = document.getElementById("key-panel");
        if (keyList && kp && lines.length) {
          keyList.innerHTML = lines.map(function (l) {
            return "<li>" + l + "</li>";
          }).join("");
          kp.classList.add("show");
        }
      });
    }

    var btnReset = document.getElementById("btn-reset");
    if (btnReset) {
      btnReset.addEventListener("click", function () {
        selects.forEach(function (sel) {
          sel.value = "";
        });
        clearMarks();
      });
    }

    selects.forEach(function (sel, idx) {
      sel.addEventListener("change", function () {
        sel.classList.remove("is-ok", "is-bad");
        var hint = answerHints[idx];
        if (hint) {
          hint.textContent = "";
          hint.hidden = true;
        }
      });
    });
  }

  W.MC1_LISTENING_P4_DUAL = { mount: mount };
})(typeof window !== "undefined" ? window : this);