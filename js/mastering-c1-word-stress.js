(function (global) {
  "use strict";

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/"/g, "&quot;");
  }

  function buildSylWidget(wordId, syllables, opts) {
    opts = opts || {};
    var locked = !!opts.example;
    var stress = typeof opts.stress === "number" ? opts.stress : -1;
    var inner = syllables
      .map(function (syl, i) {
        var cls = "mc1-ws-syl";
        if (opts.example && i === stress) cls += " is-stressed";
        if (locked) cls += " is-locked";
        return (
          '<button type="button" class="' +
          cls +
          '" data-word="' +
          esc(wordId) +
          '" data-idx="' +
          i +
          '">' +
          esc(syl) +
          "</button>"
        );
      })
      .join("");
    return (
      '<span class="mc1-ws-inline-word' +
      (opts.bold ? " is-bold" : "") +
      '" data-stress-word="' +
      esc(wordId) +
      '" data-expected="' +
      stress +
      '">' +
      (opts.bold ? "<strong>" + esc(syllables.join("")) + "</strong>" : "") +
      '<span class="mc1-ws-syls" role="group">' +
      inner +
      "</span></span>"
    );
  }

  function wireSylClicks(root) {
    root.querySelectorAll(".mc1-ws-syl:not(.is-locked)").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var wordId = btn.getAttribute("data-word");
        var idx = Number(btn.getAttribute("data-idx"));
        root.querySelectorAll('.mc1-ws-syl[data-word="' + wordId + '"]').forEach(function (b) {
          b.classList.remove("is-stressed", "is-key-stress", "is-wrong-stress");
        });
        btn.classList.add("is-stressed");
        btn.setAttribute("data-picked", String(idx));
      });
    });
  }

  function getPicked(root, wordId) {
    var on = root.querySelector(
      '.mc1-ws-syl.is-stressed[data-word="' + wordId + '"]'
    );
    if (!on) return -1;
    return Number(on.getAttribute("data-idx"));
  }

  function clearMarkClasses(root) {
    root.querySelectorAll(".mc1-ws-syl").forEach(function (b) {
      b.classList.remove("is-key-stress", "is-wrong-stress");
    });
  }

  function mountEx1(cfg) {
    var root = document.getElementById(cfg.rootId);
    var items = cfg.items;
    if (!root || !items) return;

    var list = root.querySelector("[data-ws-ex1-list]");
    var fb = root.querySelector("[data-ws-feedback]");
    if (!list) return;

    list.innerHTML = items
      .map(function (item) {
        var body = item.parts
          .map(function (p) {
            if (p.t) return esc(p.t);
            var wid = p.id;
            return buildSylWidget(wid, p.syllables, {
              bold: p.bold,
              example: p.example,
              stress: p.stress,
            });
          })
          .join("");
        return (
          '<p class="mc1-ws-sent"><span class="mc1-ws-sent-num">' +
          item.n +
          "</span>" +
          body +
          "</p>"
        );
      })
      .join("");

    wireSylClicks(root);

    var btnCheck = root.querySelector("[data-ws-check]");
    var btnReset = root.querySelector("[data-ws-reset]");
    if (!btnCheck || !btnReset) return;

    function setFb(html, kind) {
      if (!fb) return;
      fb.className = "mc1-ws-feedback" + (kind ? " show " + kind : "");
      fb.innerHTML = html;
    }

    btnCheck.addEventListener("click", function () {
      clearMarkClasses(root);
      var need = [];
      var ok = 0;
      var total = 0;

      items.forEach(function (item) {
        item.parts.forEach(function (p) {
          if (!p.id || p.example) return;
          total++;
          var exp = p.stress;
          var got = getPicked(root, p.id);
          if (got < 0) {
            need.push(p.id);
            return;
          }
          var btn = root.querySelector(
            '.mc1-ws-syl.is-stressed[data-word="' + p.id + '"]'
          );
          if (got === exp) {
            ok++;
            if (btn) btn.classList.add("is-key-stress");
          } else if (btn) {
            btn.classList.add("is-wrong-stress");
            root
              .querySelector(
                '.mc1-ws-syl[data-word="' + p.id + '"][data-idx="' + exp + '"]'
              )
              .classList.add("is-key-stress");
          }
        });
      });

      if (need.length) {
        setFb("Mark stress on all bold words (items " + need.join(", ") + ").", "bad");
        return;
      }
      if (ok === total) {
        setFb("<strong>Exercise 1 — " + ok + " / " + total + " stress marks correct.</strong>", "ok");
      } else {
        setFb(
          "<strong>Exercise 1 — " + ok + " / " + total + ".</strong> Tap another syllable and check again.",
          "bad"
        );
      }
    });

    btnReset.addEventListener("click", function () {
      setFb("", "");
      clearMarkClasses(root);
      root.querySelectorAll(".mc1-ws-syl:not(.is-locked)").forEach(function (b) {
        b.classList.remove("is-stressed");
      });
    });
  }

  function mountEx4(cfg) {
    var root = document.getElementById(cfg.rootId);
    var rows = cfg.rows;
    if (!root || !rows) return;

    var tbody = root.querySelector("[data-ws-ex4-body]");
    if (!tbody) return;

    tbody.innerHTML = rows
      .map(function (row) {
        var baseW =
          '<div class="mc1-ws-cell-stack"><span>' +
          esc(row.base) +
          "</span>" +
          buildSylWidget("b" + row.n, row.baseSyllables, {
            example: row.example,
            stress: row.baseStress,
          }) +
          "</div>";
        var nounSide;
        if (row.example) {
          nounSide =
            '<div class="mc1-ws-cell-stack"><strong>' +
            esc(row.noun) +
            "</strong>" +
            buildSylWidget("n" + row.n, row.nounSyllables, {
              example: true,
              stress: row.nounStress,
            }) +
            "</div>";
        } else {
          nounSide =
            '<div class="mc1-ws-cell-stack">' +
            '<input class="mc1-ws-noun-in" data-noun-row="' +
            row.n +
            '" data-ans="' +
            esc(row.noun) +
            '" autocomplete="off" spellcheck="false" aria-label="Noun ' +
            row.n +
            '" />' +
            buildSylWidget("n" + row.n, row.nounSyllables, { bold: false, stress: -1 }) +
            "</div>";
        }
        return (
          "<tr>" +
          '<td class="mc1-ws-row-n">' +
          row.n +
          "</td>" +
          "<td>" +
          baseW +
          "</td>" +
          "<td>" +
          nounSide +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    wireSylClicks(root);

    var fb = root.querySelector("[data-ws-feedback]");
    var btnCheck = root.querySelector("[data-ws-check]");
    var btnReset = root.querySelector("[data-ws-reset]");

    function norm(s) {
      return String(s || "")
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");
    }

    function setFb(html, kind) {
      if (!fb) return;
      fb.className = "mc1-ws-feedback" + (kind ? " show " + kind : "");
      fb.innerHTML = html;
    }

    btnCheck.addEventListener("click", function () {
      clearMarkClasses(root);
      var spellOk = 0;
      var stressOk = 0;
      var needStress = [];
      var spellTotal = 0;

      rows.forEach(function (row) {
        if (row.example) return;
        spellTotal++;
        var inp = root.querySelector('[data-noun-row="' + row.n + '"]');
        var spellMatch = inp && norm(inp.value) === norm(row.noun);
        if (inp) {
          inp.classList.remove("is-ok", "is-bad");
          inp.classList.add(spellMatch ? "is-ok" : "is-bad");
        }
        if (spellMatch) spellOk++;

        var baseGot = getPicked(root, "b" + row.n);
        if (baseGot < 0) needStress.push(row.n + " (left)");
        else if (baseGot === row.baseStress) stressOk++;
        else {
          var wrongB = root.querySelector(
            '.mc1-ws-syl.is-stressed[data-word="b' + row.n + '"]'
          );
          if (wrongB) wrongB.classList.add("is-wrong-stress");
          root
            .querySelector(
              '.mc1-ws-syl[data-word="b' + row.n + '"][data-idx="' + row.baseStress + '"]'
            )
            .classList.add("is-key-stress");
        }

        var nGot = getPicked(root, "n" + row.n);
        if (nGot < 0) needStress.push(row.n + " (noun)");
        else if (nGot === row.nounStress) stressOk++;
        else {
          var wrongN = root.querySelector(
            '.mc1-ws-syl.is-stressed[data-word="n' + row.n + '"]'
          );
          if (wrongN) wrongN.classList.add("is-wrong-stress");
          root
            .querySelector(
              '.mc1-ws-syl[data-word="n' + row.n + '"][data-idx="' + row.nounStress + '"]'
            )
            .classList.add("is-key-stress");
        }
      });

      var stressTotal = spellTotal * 2;
      if (needStress.length) {
        setFb(
          "Complete nouns and mark stress (rows " + needStress.join("; ") + ").",
          "bad"
        );
        return;
      }

      var msg =
        "<strong>Spelling: " +
        spellOk +
        " / " +
        spellTotal +
        " · Stress marks: " +
        stressOk +
        " / " +
        stressTotal +
        ".</strong>";
      if (spellOk === spellTotal && stressOk === stressTotal) {
        setFb(msg, "ok");
      } else {
        setFb(msg + " Adjust and check again.", "bad");
      }
    });

    btnReset.addEventListener("click", function () {
      setFb("", "");
      clearMarkClasses(root);
      root.querySelectorAll(".mc1-ws-noun-in").forEach(function (inp) {
        inp.value = "";
        inp.classList.remove("is-ok", "is-bad");
      });
      root.querySelectorAll(".mc1-ws-syl:not(.is-locked)").forEach(function (b) {
        b.classList.remove("is-stressed");
      });
    });
  }

  global.MC1_WORD_STRESS = { mountEx1: mountEx1, mountEx4: mountEx4, buildSylWidget: buildSylWidget };
})(typeof window !== "undefined" ? window : globalThis);