/**
 * Mastering C1 — Part 4 KWT list page (all items visible).
 * MC1_PART4_KWT_LIST.mount({ rootId, pack? });
 */
(function (W, D) {
  "use strict";
  W = W || window;
  D = D || document;

  function norm(v) {
    return String(v || "")
      .trim()
      .toLowerCase()
      .replace(/[\u2018\u2019\u201B\u2032]/g, "'")
      .replace(/\s+/g, " ");
  }

  function taskFromArticle(article) {
    if (article._task) return article._task;
    var ds = article.dataset;
    if (!ds.n) return null;
    var accept = [];
    if (ds.accept) {
      accept = String(ds.accept)
        .split("|")
        .map(function (s) {
          return s.trim();
        })
        .filter(Boolean);
    }
    var firstEl = article.querySelector(".p4-kwt-first");
    var t = {
      n: parseInt(ds.n, 10) || 0,
      first: ds.first || (firstEl ? firstEl.textContent : ""),
      keyword: ds.keyword || "",
      before: ds.before != null ? ds.before : "",
      after: ds.after != null ? ds.after : "",
      accept: accept,
      revealGap: ds.revealGap || (accept[0] || ""),
    };
    article._task = t;
    return t;
  }

  function mount(opts) {
    var root = D.getElementById((opts && opts.rootId) || "");
    if (!root) return null;
    var pack = (opts && opts.pack) || W.MC1_U1_UOE_P4_KWT;
    var hasPack = pack && pack.tasks && pack.tasks.length;

    function esc(s) {
      return String(s || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/"/g, "&quot;");
    }

    var list = root.querySelector("[data-p4-items]");
    var instr = root.querySelector("[data-p4-instr]");
    if (instr && hasPack && pack.instr) instr.textContent = pack.instr;

    /* Populate from pack only when the page has no pre-rendered items (static HTML fallback). */
    if (list && hasPack && !list.querySelector(".p4-kwt-item")) {
      list.innerHTML = "";
      pack.tasks.forEach(function (t) {
        var article = D.createElement("article");
        article.className = "p4-kwt-item";
        article.setAttribute("data-n", String(t.n));
        article.innerHTML =
          '<p class="p4-kwt-num">' +
          t.n +
          ".</p>" +
          '<p class="p4-kwt-first">' +
          esc(t.first) +
          "</p>" +
          '<p class="p4-kwt-keyword">Key word: <strong>' +
          esc(t.keyword) +
          "</strong></p>" +
          '<p class="p4-kwt-line">' +
          esc(t.before) +
          '<input type="text" class="p4-kwt-input" autocomplete="off" spellcheck="false" aria-label="Gap ' +
          t.n +
          '" />' +
          esc(t.after) +
          "</p>" +
          (t.hint
            ? '<details class="mc1-p4-hint-fold"><summary>Question before the gap (not in the exam)</summary><div class="inner"><em>' +
              esc(t.hint) +
              "</em></div></details>"
            : "") +
          '<p class="p4-kwt-keyline" hidden><span class="p4-kwt-keylab">Key</span> <span data-reveal></span></p>";
        article._task = t;
        list.appendChild(article);
      });
    }

    var items = [].slice.call(root.querySelectorAll(".p4-kwt-item"));
    if (!items.length) return null;
    items.forEach(function (article) {
      if (!article._task) taskFromArticle(article);
    });
    var fb = root.querySelector(".gap-feedback");
    var btnCheck = root.querySelector('[data-act="check"]');
    var btnReset = root.querySelector('[data-act="reset"]');

    function isAccepted(t, value) {
      var n = norm(value);
      if (!n) return false;
      var list = t.accept || [];
      for (var i = 0; i < list.length; i++) {
        if (n === norm(list[i])) return true;
      }
      return false;
    }

    if (btnCheck) {
      btnCheck.addEventListener("click", function () {
        var ok = 0;
        items.forEach(function (article) {
          var t = article._task;
          var inp = article.querySelector(".p4-kwt-input");
          var keyline = article.querySelector(".p4-kwt-keyline");
          var reveal = article.querySelector("[data-reveal]");
          var good = isAccepted(t, inp.value);
          inp.classList.toggle("is-ok", good);
          inp.classList.toggle("is-bad", !good);
          if (good) {
            ok += 1;
            if (keyline) keyline.hidden = true;
          } else {
            if (keyline && reveal) {
              reveal.textContent = t.revealGap || (t.accept && t.accept[0]) || "";
              keyline.hidden = false;
            }
          }
        });
        if (fb) {
          fb.textContent =
            ok + " / " + items.length + " correct" + (ok === items.length ? " \u2713" : "");
          fb.classList.add("show");
        }
        if (W.FceLiveBoot && typeof W.FceLiveBoot.pushLiveProgress === "function") {
          W.FceLiveBoot.pushLiveProgress(false);
        }
      });
    }

    if (btnReset) {
      btnReset.addEventListener("click", function () {
        items.forEach(function (article) {
          var inp = article.querySelector(".p4-kwt-input");
          inp.value = "";
          inp.classList.remove("is-ok", "is-bad");
          var keyline = article.querySelector(".p4-kwt-keyline");
          if (keyline) keyline.hidden = true;
        });
        if (fb) {
          fb.textContent = "";
          fb.classList.remove("show");
        }
      });
    }

    items.forEach(function (article) {
      var inp = article.querySelector(".p4-kwt-input");
      inp.addEventListener("input", function () {
        inp.classList.remove("is-ok", "is-bad");
        var keyline = article.querySelector(".p4-kwt-keyline");
        if (keyline) keyline.hidden = true;
      });
    });

    return {
      buildLiveItems: function () {
        var out = [];
        var ok = 0;
        var filled = 0;
        items.forEach(function (article) {
          var t = article._task;
          var inp = article.querySelector(".p4-kwt-input");
          var val = String(inp.value || "").trim();
          var exp = (t.accept && t.accept[0]) || "";
          var good = isAccepted(t, val);
          if (val) filled += 1;
          if (good) ok += 1;
          out.push({
            id: "p4-" + t.n,
            label: "P4 " + t.n,
            prompt: t.first,
            answer: val,
            expected: exp,
            answerText: val || "\u2014",
            expectedText: exp,
            correct: good,
            filled: !!val,
          });
        });
        return { items: out, correct: ok, filled: filled, total: items.length };
      },
    };
  }

  W.MC1_PART4_KWT_LIST = { mount: mount };
})(window, document);