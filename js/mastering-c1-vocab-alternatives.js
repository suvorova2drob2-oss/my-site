(function (global) {
  "use strict";

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/"/g, "&quot;");
  }

  function mount(cfg) {
    var pack = cfg.pack;
    if (!pack || !pack.items || !pack.key) return;

    var root = document.getElementById(cfg.rootId || "mc1-alt-root");
    if (!root) return;

    var itemsEl = root.querySelector("[data-alt-items]");
    var fb = root.querySelector("[data-alt-feedback]");
    var btnCheck = root.querySelector("[data-alt-check]");
    var btnReset = root.querySelector("[data-alt-reset]");
    var btnSol = root.querySelector("[data-alt-solution]");
    if (!itemsEl || !btnCheck || !btnReset) return;

    var KEY = pack.key;
    var ITEMS = pack.items;
    var TOTAL = ITEMS.length;
    var locked = false;

    function renderItems() {
      itemsEl.innerHTML = ITEMS.map(function (it) {
        var opts = it.options
          .map(function (opt, oi) {
            var id = "alt-" + it.n + "-" + oi;
            return (
              (oi > 0 ? '<span class="mc1-alt-sep">/</span>' : "") +
              '<label><input type="radio" name="altq' +
              it.n +
              '" value="' +
              esc(opt) +
              '" id="' +
              id +
              '" /> ' +
              esc(opt) +
              "</label>"
            );
          })
          .join("");
        return (
          '<article class="mc1-alt-item">' +
          '<div class="mc1-alt-n">' +
          it.n +
          "</div>" +
          '<p class="mc1-alt-sent">' +
          esc(it.before) +
          '<span class="mc1-alt-pick" data-n="' +
          it.n +
          '" role="group">' +
          opts +
          "</span>" +
          esc(it.after) +
          "</p></article>"
        );
      }).join("");
    }

    function getChoice(n) {
      var inp = root.querySelector('input[name="altq' + n + '"]:checked');
      return inp ? inp.value : "";
    }

    function clearStyles() {
      root.querySelectorAll(".mc1-alt-pick").forEach(function (p) {
        p.classList.remove("is-ok", "is-bad", "is-locked");
        p.querySelectorAll("label").forEach(function (lab) {
          lab.classList.remove("is-key", "is-your-wrong");
        });
      });
    }

    function markPick(n, got, isOk) {
      var wrap = root.querySelector('.mc1-alt-pick[data-n="' + n + '"]');
      if (!wrap) return;
      wrap.querySelectorAll("label").forEach(function (lab) {
        var val = lab.querySelector("input").value;
        if (val === KEY[n]) lab.classList.add("is-key");
        else if (got && val === got && !isOk) lab.classList.add("is-your-wrong");
      });
    }

    function setFb(text, kind) {
      if (!fb) return;
      fb.className = "mc1-alt-feedback" + (kind ? " show " + kind : "");
      fb.innerHTML = text;
    }

    btnCheck.addEventListener("click", function () {
      if (locked) return;
      clearStyles();
      setFb("", "");
      if (btnSol) btnSol.hidden = true;

      var missing = [];
      var ok = 0;

      for (var n = 1; n <= TOTAL; n++) {
        var got = getChoice(n);
        var wrap = root.querySelector('.mc1-alt-pick[data-n="' + n + '"]');
        if (!got) {
          missing.push(n);
          continue;
        }
        if (got === KEY[n]) {
          ok++;
          if (wrap) wrap.classList.add("is-ok");
          markPick(n, got, true);
        } else {
          if (wrap) wrap.classList.add("is-bad");
          markPick(n, got, false);
        }
      }

      if (missing.length) {
        setFb("Choose an option for item(s): " + missing.join(", ") + ".", "bad");
        return;
      }

      if (ok === TOTAL) {
        setFb("<strong>Excellent &mdash; " + TOTAL + " / " + TOTAL + ".</strong>", "ok");
        locked = true;
        root.querySelectorAll("input[type=radio]").forEach(function (inp) {
          inp.disabled = true;
        });
        root.querySelectorAll(".mc1-alt-pick").forEach(function (p) {
          p.classList.add("is-locked");
        });
      } else {
        setFb(
          "<strong>Score: " + ok + " / " + TOTAL + ".</strong> Change your answers and check again.",
          "bad"
        );
        if (btnSol) btnSol.hidden = false;
      }
    });

    if (btnSol) {
      btnSol.addEventListener("click", function () {
        ITEMS.forEach(function (it) {
          var inp = root.querySelector(
            'input[name="altq' + it.n + '"][value="' + KEY[it.n] + '"]'
          );
          if (inp) inp.checked = true;
        });
        locked = true;
        clearStyles();
        root.querySelectorAll(".mc1-alt-pick").forEach(function (p) {
          var num = Number(p.getAttribute("data-n"));
          p.classList.add("is-ok", "is-locked");
          markPick(num, KEY[num], true);
        });
        root.querySelectorAll("input[type=radio]").forEach(function (inp) {
          inp.disabled = true;
        });
        setFb("<strong>Solution shown.</strong>", "ok");
        btnSol.hidden = true;
      });
    }

    btnReset.addEventListener("click", function () {
      locked = false;
      setFb("", "");
      if (btnSol) btnSol.hidden = true;
      root.querySelectorAll("input[type=radio]").forEach(function (inp) {
        inp.checked = false;
        inp.disabled = false;
      });
      clearStyles();
    });

    renderItems();
  }

  global.MC1_VOCAB_ALTERNATIVES = { mount: mount };
})(typeof window !== "undefined" ? window : globalThis);