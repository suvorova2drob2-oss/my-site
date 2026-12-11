/**
 * Mount Unit 4 CPE Writing Part 2 · Formal letter (Ex 1–5).
 */
(function () {
  var D = window.U4_CPE_WRITING_FORMAL_LETTER;
  if (!D) return;

  var LS_DRAFT = "u4-cpe-writing-formal-letter-draft";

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
    var parts = [];
    if (D.modelSalutation) parts.push("<p><em>" + escapeHtml(D.modelSalutation) + "</em></p>");
    D.modelParagraphs.forEach(function (p, i) {
      parts.push("<p><strong>" + (i + 1) + ".</strong> " + escapeHtml(p) + "</p>");
    });
    if (D.modelClosing) parts.push("<p><em>" + escapeHtml(D.modelClosing) + "</em></p>");
    return parts.join("");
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
          '" placeholder="e.g. 3" /></div>'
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
      D.ex2Items.forEach(function (item) {
        var inp = document.querySelector('.ex2-in[data-id="' + item.id + '"]');
        inp.classList.remove("is-ok", "is-bad");
        if (ex2Match(item.id, inp.value)) {
          ok++;
          inp.classList.add("is-ok");
        } else inp.classList.add("is-bad");
      });
      var fb = document.getElementById("fb-ex2");
      fb.className = "fb show " + (ok === D.ex2Items.length ? "ok" : "bad");
      fb.textContent =
        ok === D.ex2Items.length
          ? "All seven match the provisional key (confirm with Teacher\u2019s Book)."
          : "Score: " + ok + " / " + D.ex2Items.length + ".";
    });
    document.getElementById("reset-ex2").addEventListener("click", function () {
      document.querySelectorAll(".ex2-in").forEach(function (inp) {
        inp.value = "";
        inp.classList.remove("is-ok", "is-bad");
      });
      document.getElementById("fb-ex2").className = "fb";
    });
    document.getElementById("ex2-key-hint").textContent =
      "a\u20133 \u00b7 b\u20132 \u00b7 c\u20135 \u00b7 d\u20131 (also 4) \u00b7 e\u20132 and 3 \u00b7 f\u20134 \u00b7 g\u20133 \u2014 verify with SB / answer key.";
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
              '<div class="gap-row"><span>' +
              escapeHtml(grp.para) +
              " \u00b7 " +
              escapeHtml(it.gloss) +
              '</span><input type="text" class="ex3-in" data-g="' +
              grp.para.replace(/\s/g, "_") +
              '" data-i="' +
              idx +
              '" /></div>'
            );
          })
          .join("");
        return '<p class="subpara">' + escapeHtml(grp.para) + "</p>" + rows;
      })
      .join("");

    document.getElementById("btn-ex3").addEventListener("click", function () {
      var ok = 0;
      var total = 0;
      D.ex3Groups.forEach(function (grp) {
        var gkey = grp.para.replace(/\s/g, "_");
        grp.items.forEach(function (it, idx) {
          total++;
          var inp = document.querySelector('.ex3-in[data-g="' + gkey + '"][data-i="' + idx + '"]');
          inp.classList.remove("is-ok", "is-bad");
          if (anyAccept(inp.value, it.accept)) {
            ok++;
            inp.classList.add("is-ok");
          } else inp.classList.add("is-bad");
        });
      });
      var fb = document.getElementById("fb-ex3");
      fb.className = "fb show " + (ok === total ? "ok" : "bad");
      fb.textContent = "Score: " + ok + " / " + total + ". Compare with the model on the right.";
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
      '<p class="instr">In which paragraph does the writer make regular use of <em>will</em> (rather than <em>would</em>) to make a vision for the future feel more real?</p>' +
      '<div class="gap-row" style="margin-top:10px;"><span>Paragraph</span><input type="text" class="ex4-in" id="ex4-para" placeholder="1\u20135" /></div>';

    document.getElementById("btn-ex4").addEventListener("click", function () {
      var inp = document.getElementById("ex4-para");
      inp.classList.remove("is-ok", "is-bad");
      if (anyAccept(inp.value, D.ex4Accept)) {
        inp.classList.add("is-ok");
        document.getElementById("fb-ex4").className = "fb show ok";
        document.getElementById("fb-ex4").textContent =
          "Paragraph 4 \u2014 notice *you will cement*, *your company will be*, *you will gain*.";
      } else {
        inp.classList.add("is-bad");
        document.getElementById("fb-ex4").className = "fb show bad";
        document.getElementById("fb-ex4").textContent = "Try again \u2014 hunt for chains of *will* about future benefits.";
      }
    });
    document.getElementById("reset-ex4").addEventListener("click", function () {
      var inp = document.getElementById("ex4-para");
      inp.value = "";
      inp.classList.remove("is-ok", "is-bad");
      document.getElementById("fb-ex4").className = "fb";
    });
  }

  function bindEx5() {
    document.getElementById("ex5-host").innerHTML =
      '<div class="useful-box">' +
      '<p class="useful-kicker">Useful language</p>' +
      '<p class="subpara">Explaining your purpose of writing</p>' +
      D.ex5Useful.slice(0, 2)
        .map(function (row) {
          return '<p class="useful-line">' + row.label + " " + row.html + "</p>";
        })
        .join("") +
      '<p class="subpara" style="margin-top:14px;">Explaining the next steps</p>' +
      D.ex5Useful.slice(2)
        .map(function (row) {
          return '<p class="useful-line">' + row.label + " " + row.html + "</p>";
        })
        .join("") +
      '<p class="useful-line" style="margin-top:12px;"><em>I look forward to hearing from you.</em></p>' +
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
      fb.textContent = "Score: " + ok + " / " + total + ".";
    });
    document.getElementById("reset-ex5").addEventListener("click", function () {
      document.querySelectorAll(".ul-gap").forEach(function (inp) {
        inp.value = "";
        inp.classList.remove("is-ok", "is-bad");
      });
      document.getElementById("fb-ex5").className = "fb";
    });
  }

  function bindDraft() {
    var d = document.getElementById("draft");
    var wc = document.getElementById("wc");
  if (!d || !wc) return;
    try {
      d.value = localStorage.getItem(LS_DRAFT) || "";
    } catch (e) {}
    function update() {
      var n = d.value.trim() ? d.value.trim().split(/\s+/).length : 0;
      wc.textContent = "Words: " + n + " (target " + D.wordLimit.min + "\u2013" + D.wordLimit.max + ")";
      wc.style.color = n >= D.wordLimit.min && n <= D.wordLimit.max ? "#4ade80" : n > 0 ? "#fcd34d" : "#9bb0d3";
    }
    d.addEventListener("input", function () {
      try {
        localStorage.setItem(LS_DRAFT, d.value);
      } catch (e2) {}
      update();
    });
    update();
  }

  paintModels();
  bindEx1();
  bindEx2();
  bindHowTo();
  bindEx3();
  bindEx4();
  bindEx5();
  bindDraft();
})();