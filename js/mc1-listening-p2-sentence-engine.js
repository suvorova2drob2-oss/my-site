/**
 * Mastering C1 — Listening Part 2 sentence completion (inline gaps in pack.items).
 * MC1_LISTENING_P2_SENTENCE.mount({ pack })
 */
(function (W) {
  "use strict";

  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .replace(/[""«»]/g, '"')
      .replace(/['']/g, "'")
      .replace(/[.?!]+$/g, "")
      .replace(/^a\s+/i, "")
      .replace(/^the\s+/i, "")
      .trim();
  }

  function matchesGap(val, answers) {
    var n = norm(val);
    if (!n) return false;
    var list = answers || [];
    for (var i = 0; i < list.length; i++) {
      if (n === norm(list[i])) return true;
    }
    return false;
  }

  function mount(opts) {
    var pack = opts && opts.pack;
    if (!pack) return;

    var instr = document.getElementById("page-instr");
    if (instr && pack.instructionHtml) instr.innerHTML = pack.instructionHtml;

    var trackLabel = document.getElementById("track-label");
    if (trackLabel && pack.trackLabel) trackLabel.textContent = pack.trackLabel;

    var audioSection = document.getElementById("audio-section");
    var audio = document.getElementById("track-audio");
    if (pack.audioSrc && audio) {
      audio.src = pack.audioSrc;
      if (audioSection) audioSection.style.borderStyle = "solid";
    }

    var keyList = document.getElementById("key-list");
    var keyPanel = document.getElementById("key-panel");
    if (keyList && pack.answerKeyDisplay && pack.gapIds) {
      keyList.innerHTML = pack.gapIds
        .map(function (id, idx) {
          var n = idx + 1;
          return "<li>" + n + ". " + (pack.answerKeyDisplay[id] || "") + "</li>";
        })
        .join("");
    }

    var elItems = document.getElementById("items");
    if (elItems && Array.isArray(pack.items)) {
      elItems.innerHTML = pack.items
        .map(function (it) {
          return (
            '<article class="item">' +
            '<div class="item__n">' +
            it.n +
            "</div>" +
            '<p class="item__sent">' +
            it.html +
            "</p>" +
            "</article>"
          );
        })
        .join("");
    }

    var fb = document.getElementById("feedback");
    var gapIds = pack.gapIds || [];
    var answerKey = pack.answerKey || {};

    var btnCheck = document.getElementById("btn-check");
    if (btnCheck) {
      btnCheck.addEventListener("click", function () {
        var ok = 0;
        gapIds.forEach(function (id) {
          var el = document.getElementById(id);
          if (!el) return;
          el.classList.remove("ok", "bad");
          var v = el.value;
          if (matchesGap(v, answerKey[id])) {
            el.classList.add("ok");
            ok++;
          } else if (norm(v)) {
            el.classList.add("bad");
          }
        });
        if (keyPanel) {
          keyPanel.classList.add("show");
          keyPanel.setAttribute("aria-hidden", "false");
        }
        if (fb) {
          fb.innerHTML =
            ok === gapIds.length
              ? "<strong style='color:#34d399'>All gaps match the key.</strong>"
              : "Score: <strong>" +
                String(ok) +
                "</strong> / " +
                String(gapIds.length) +
                ". See the list below to compare.";
        }
      });
    }

    var btnReset = document.getElementById("btn-reset");
    if (btnReset) {
      btnReset.addEventListener("click", function () {
        gapIds.forEach(function (id) {
          var el = document.getElementById(id);
          if (el) {
            el.value = "";
            el.classList.remove("ok", "bad");
          }
        });
        if (keyPanel) {
          keyPanel.classList.remove("show");
          keyPanel.setAttribute("aria-hidden", "true");
        }
        if (fb) fb.textContent = "";
      });
    }

    var btnClear = document.getElementById("btn-clear-mark");
    if (btnClear) {
      btnClear.addEventListener("click", function () {
        gapIds.forEach(function (id) {
          var el = document.getElementById(id);
          if (el) el.classList.remove("ok", "bad");
        });
        if (fb) fb.textContent = "";
      });
    }
  }

  W.MC1_LISTENING_P2_SENTENCE = { mount: mount, norm: norm, matchesGap: matchesGap };
})(typeof window !== "undefined" ? window : this);