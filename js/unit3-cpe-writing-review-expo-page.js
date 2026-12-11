/**
 * Mount Unit 3 CPE Writing Part 2 Review (Ex 1–7).
 */
(function () {
  var D = window.U3_CPE_WRITING_REVIEW_EXPO;
  if (!D) return;

  var LS_DRAFT1 = "u3-cpe-writing-review-expo-draft";
  var LS_DRAFT7 = "u3-cpe-writing-review-expo-ex7-draft";

  function norm(s) {
    return String(s || "")
      .trim()
      .toLowerCase()
      .replace(/\u2019/g, "'")
      .replace(/\s+/g, " ");
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function anyAccept(raw, list) {
    var u = norm(raw);
    if (!u) return false;
    for (var i = 0; i < list.length; i++) {
      if (norm(list[i]) === u) return true;
    }
    return false;
  }

  function modelMarkup() {
    if (D.modelPending || !D.modelParagraphs || !D.modelParagraphs.length) {
      return (
        "<h3>" +
        escapeHtml(D.modelTitle) +
        "</h3>" +
        '<p class="pending-box"><strong>Model on screen soon.</strong> Use your Student&rsquo;s Book for Exercises 3&ndash;6. Send a scan of the four paragraphs to transcribe here word-for-word.</p>'
      );
    }
    return (
      "<h3>" +
      escapeHtml(D.modelTitle) +
      "</h3>" +
      D.modelParagraphs
        .map(function (p, i) {
          return "<p><strong>(" + (i + 1) + ")</strong> " + escapeHtml(p) + "</p>";
        })
        .join("")
    );
  }

  function paintModels() {
    var html = modelMarkup();
    ["model-root", "model-rail-root"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.innerHTML = html;
    });
  }

  function bindEx1() {
    document.getElementById("task-prompt-box").textContent = D.taskPrompt;
    document.getElementById("ex1-questions").innerHTML = D.ex1Questions
      .map(function (t, i) {
        return "<li><strong>" + (i + 1) + ".</strong> " + escapeHtml(t) + "</li>";
      })
      .join("");
    document.getElementById("ex1-hints").innerHTML = D.ex1Hints
      .map(function (li) {
        return "<li>" + li + "</li>";
      })
      .join("");
  }

  function bindEx2() {
    document.getElementById("ex2-rows").innerHTML = D.ex2Items
      .map(function (item) {
        return (
          '<div class="gap-row"><span><strong>' +
          item.id +
          ".</strong> " +
          escapeHtml(item.text) +
          '</span><input type="text" class="ex2-in" data-id="' +
          item.id +
          '" placeholder="e.g. 2 and 3" /></div>'
        );
      })
      .join("");

    function ex2Match(id, raw) {
      var u = norm(raw);
      var opts = D.ex2Keys[id] || [];
      for (var i = 0; i < opts.length; i++) {
        if (norm(opts[i]) === u) return true;
      }
      return false;
    }

    document.getElementById("btn-ex2").addEventListener("click", function () {
      var ok = 0;
      var fb = document.getElementById("fb-ex2");
      D.ex2Items.forEach(function (item) {
        var inp = document.querySelector('.ex2-in[data-id="' + item.id + '"]');
        inp.classList.remove("is-ok", "is-bad");
        if (ex2Match(item.id, inp.value)) {
          ok++;
          inp.classList.add("is-ok");
        } else inp.classList.add("is-bad");
      });
      fb.className = "fb show " + (ok === D.ex2Items.length ? "ok" : "bad");
      fb.textContent =
        ok === D.ex2Items.length
          ? "All six match the provisional key (confirm with Teacher\u2019s Book)."
          : "Score: " + ok + " / " + D.ex2Items.length + ". Open the spoiler if you are stuck.";
    });
    document.getElementById("reset-ex2").addEventListener("click", function () {
      document.querySelectorAll(".ex2-in").forEach(function (inp) {
        inp.value = "";
        inp.classList.remove("is-ok", "is-bad");
      });
      document.getElementById("fb-ex2").className = "fb";
    });
    document.getElementById("ex2-key-hint").textContent =
      "a\u20131 \u00b7 b\u20131 \u00b7 c\u20132 \u00b7 d\u20132 \u00b7 e\u20132 and 3 \u00b7 f\u20134 \u2014 verify with SB / answer key.";
  }

  function bindHowTo() {
    document.getElementById("howto-root").innerHTML = D.howToGoAboutIt
      .map(function (li) {
        return "<li>" + li + "</li>";
      })
      .join("");
  }

  function bindEx3() {
    var host = document.getElementById("ex3-host");
    if (!host || !D.ex3Groups) return;
    host.innerHTML = D.ex3Groups
      .map(function (grp) {
        var rows = grp.items
          .map(function (it, idx) {
            return (
              '<div class="gap-row"><span>Paragraph ' +
              grp.para +
              " \u00b7 " +
              escapeHtml(it.gloss) +
              '</span><input type="text" class="ex3-in" data-p="' +
              grp.para +
              '" data-i="' +
              idx +
              '" /></div>'
            );
          })
          .join("");
        return '<p class="subpara">Paragraph ' + grp.para + "</p>" + rows;
      })
      .join("");

    document.getElementById("btn-ex3").addEventListener("click", function () {
      var ok = 0;
      var total = 0;
      D.ex3Groups.forEach(function (grp) {
        grp.items.forEach(function (it, idx) {
          total++;
          var inp = document.querySelector(
            '.ex3-in[data-p="' + grp.para + '"][data-i="' + idx + '"]'
          );
          inp.classList.remove("is-ok", "is-bad");
          if (anyAccept(inp.value, it.accept)) {
            ok++;
            inp.classList.add("is-ok");
          } else inp.classList.add("is-bad");
        });
      });
      var fb = document.getElementById("fb-ex3");
      fb.className = "fb show " + (ok === total ? "ok" : "bad");
      fb.textContent = "Score: " + ok + " / " + total + ". Check the model (SB or rail).";
    });
    document.getElementById("reset-ex3").addEventListener("click", function () {
      document.querySelectorAll(".ex3-in").forEach(function (inp) {
        inp.value = "";
        inp.classList.remove("is-ok", "is-bad");
      });
      document.getElementById("fb-ex3").className = "fb";
    });
  }

  function bindEx4() {
    var host = document.getElementById("ex4-host");
    host.innerHTML =
      "<p class=\"instr\">" +
      escapeHtml(D.ex4Hint) +
      '</p><div class="ex4-lines">' +
      [1, 2, 3, 4]
        .map(function (n) {
          return (
            '<input type="text" class="ex4-in" data-n="' +
            n +
            '" placeholder="Future phrase ' +
            n +
            '" />'
          );
        })
        .join("") +
      "</div>";

    document.getElementById("btn-ex4").addEventListener("click", function () {
      var used = [false, false, false, false];
      var ok = 0;
      for (var n = 1; n <= 4; n++) {
        var inp = document.querySelector('.ex4-in[data-n="' + n + '"]');
        var line = norm(inp.value);
        inp.classList.remove("is-ok", "is-bad");
        var matched = false;
        for (var b = 0; b < D.ex4Accept.length; b++) {
          if (used[b]) continue;
          var bank = D.ex4Accept[b];
          for (var j = 0; j < bank.length; j++) {
            if (line.indexOf(norm(bank[j])) !== -1) {
              used[b] = true;
              matched = true;
              break;
            }
          }
          if (matched) break;
        }
        if (matched) {
          ok++;
          inp.classList.add("is-ok");
        } else inp.classList.add("is-bad");
      }
      var fb = document.getElementById("fb-ex4");
      fb.className = "fb show " + (ok === 4 ? "ok" : "bad");
      fb.textContent =
        ok === 4
          ? "Four distinct future patterns spotted (teacher may accept other valid phrases)."
          : "Score: " + ok + " / 4. Find four different forms in the model.";
    });
    document.getElementById("reset-ex4").addEventListener("click", function () {
      document.querySelectorAll(".ex4-in").forEach(function (inp) {
        inp.value = "";
        inp.classList.remove("is-ok", "is-bad");
      });
      document.getElementById("fb-ex4").className = "fb";
    });
  }

  function bindEx5() {
    var host = document.getElementById("ex5-host");
    host.innerHTML =
      '<div class="useful-box">' +
      '<p class="useful-kicker">Useful language</p>' +
      D.ex5Useful.map(function (row) {
        return '<p class="useful-line"><strong>' + row.label + "</strong> " + row.html + "</p>";
      }).join("") +
      "</div>";

    document.getElementById("btn-ex5").addEventListener("click", function () {
      var ok = 0;
      var total = 0;
      D.ex5Useful.forEach(function (row) {
        Object.keys(row.keys).forEach(function (k) {
          total++;
          var inp = document.querySelector('.ul-gap[data-ul="' + k + '"]');
          if (!inp) return;
          inp.classList.remove("is-ok", "is-bad");
          if (anyAccept(inp.value, row.keys[k])) {
            ok++;
            inp.classList.add("is-ok");
          } else inp.classList.add("is-bad");
        });
      });
      var fb = document.getElementById("fb-ex5");
      fb.className = "fb show " + (ok === total ? "ok" : "bad");
      fb.textContent =
        "Score: " +
        ok +
        " / " +
        total +
        ". Provisional key \u2014 confirm with SB answer key when the model is on screen.";
    });
    document.getElementById("reset-ex5").addEventListener("click", function () {
      document.querySelectorAll(".ul-gap").forEach(function (inp) {
        inp.value = "";
        inp.classList.remove("is-ok", "is-bad");
      });
      document.getElementById("fb-ex5").className = "fb";
    });
  }

  function bindEx6() {
    var host = document.getElementById("ex6-host");
    host.innerHTML = D.ex6Collocations
      .map(function (row) {
        return (
          '<div class="gap-row"><span>' +
          row.n +
          ". " +
          escapeHtml(row.stem) +
          ' <input type="text" class="ex6-in" data-n="' +
          row.n +
          '" /> ' +
          escapeHtml(row.tail) +
          "</span></div>"
        );
      })
      .join("");

    document.getElementById("btn-ex6").addEventListener("click", function () {
      var ok = 0;
      D.ex6Collocations.forEach(function (row) {
        var inp = document.querySelector('.ex6-in[data-n="' + row.n + '"]');
        inp.classList.remove("is-ok", "is-bad");
        if (anyAccept(inp.value, row.accept)) {
          ok++;
          inp.classList.add("is-ok");
        } else inp.classList.add("is-bad");
      });
      var fb = document.getElementById("fb-ex6");
      fb.className = "fb show " + (ok === D.ex6Collocations.length ? "ok" : "bad");
      fb.textContent = "Score: " + ok + " / " + D.ex6Collocations.length + ".";
    });
    document.getElementById("reset-ex6").addEventListener("click", function () {
      document.querySelectorAll(".ex6-in").forEach(function (inp) {
        inp.value = "";
        inp.classList.remove("is-ok", "is-bad");
      });
      document.getElementById("fb-ex6").className = "fb";
    });
  }

  function wordCount(el, labelEl, min, max) {
    function update() {
      var t = el.value.trim();
      var n = t ? t.split(/\s+/).length : 0;
      labelEl.textContent = "Words: " + n + " (target " + min + "\u2013" + max + ")";
      labelEl.style.color = n >= min && n <= max ? "#4ade80" : n > 0 ? "#fcd34d" : "#9bb0d3";
    }
    el.addEventListener("input", update);
    update();
  }

  function bindDrafts() {
    var d1 = document.getElementById("draft");
    var d7 = document.getElementById("draft-ex7");
    try {
      if (d1) d1.value = localStorage.getItem(LS_DRAFT1) || "";
      if (d7) d7.value = localStorage.getItem(LS_DRAFT7) || "";
    } catch (e) {}
    if (d1) {
      wordCount(d1, document.getElementById("wc"), D.wordLimit.min, D.wordLimit.max);
      d1.addEventListener("input", function () {
        try {
          localStorage.setItem(LS_DRAFT1, d1.value);
        } catch (e2) {}
      });
    }
    if (d7) {
      wordCount(d7, document.getElementById("wc-ex7"), D.wordLimit.min, D.wordLimit.max);
      d7.addEventListener("input", function () {
        try {
          localStorage.setItem(LS_DRAFT7, d7.value);
        } catch (e3) {}
      });
    }
  }

  function bindEx7() {
    document.getElementById("exam-task-box").textContent = D.examTaskPrompt;
  }

  paintModels();
  bindEx1();
  bindEx2();
  bindHowTo();
  bindEx3();
  bindEx4();
  bindEx5();
  bindEx6();
  bindEx7();
  bindDrafts();
})();

