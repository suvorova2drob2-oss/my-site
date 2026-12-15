/**
 * FCE / CPE Speaking Part 1 — partner interview (one question per step, dots, Done).
 * FCE_SPEAKING_INTERVIEW.mount({ questions, ids?, progress?, onDone? })
 */
(function (W, D) {
  "use strict";

  function mount(opts) {
    opts = opts || {};
    var questions = Array.isArray(opts.questions) ? opts.questions : [];
    if (!questions.length) return;

    var ids = opts.ids || {};
    var progress = D.getElementById(ids.progress || "qProgress");
    var num = D.getElementById(ids.num || "qNum");
    var text = D.getElementById(ids.text || "qText");
    var dots = D.getElementById(ids.dots || "qDots");
    var btnPrev = D.getElementById(ids.btnPrev || "btnPrev");
    var btnNext = D.getElementById(ids.btnNext || "btnNext");

    var idx = 0;
    var awardedDone = false;

    if (dots && !dots.childElementCount) {
      dots.innerHTML = questions
        .map(function (_, i) {
          return '<span class="q-dot" data-i="' + i + '"></span>';
        })
        .join("");
    }

    function saveProgressDone() {
      var rec = opts.recordProgress;
      if (rec && W.MasteringB2Progress && !awardedDone) {
        var res = W.MasteringB2Progress.record({
          unit: rec.unit,
          skill: rec.skill || "speaking",
          exerciseId: rec.exerciseId,
          percent: 100,
        });
        if (res && res.updated && res.percent >= 100) {
          awardedDone = true;
          try {
            var k = "masteringB2Score";
            var s = Math.max(0, Math.floor(Number(localStorage.getItem(k)) || 0));
            localStorage.setItem(k, String(s + 10));
          } catch (e0) {}
          if (W.MasteringB2Daily) W.MasteringB2Daily.addPoints(10);
        }
      }
      if (typeof opts.onDone === "function") opts.onDone();
    }

    function render() {
      var last = idx >= questions.length - 1;
      var progressLabel = opts.progressLabel || "Question";
      if (progress) {
        progress.textContent =
          progressLabel + " " + (idx + 1) + " / " + questions.length;
      }
      if (num) num.textContent = String(idx + 1);
      if (text) text.textContent = questions[idx];
      if (btnPrev) btnPrev.disabled = idx <= 0;
      if (btnNext) {
        btnNext.disabled = false;
        btnNext.textContent = last ? "Done" : "Next \u2192";
        btnNext.classList.toggle("is-done", last);
      }
      if (dots) {
        dots.querySelectorAll(".q-dot").forEach(function (d, i) {
          d.classList.toggle("is-on", i === idx);
        });
      }
      if (typeof opts.onStep === "function") opts.onStep(idx);
    }

    if (btnPrev) {
      btnPrev.addEventListener("click", function () {
        if (idx > 0) {
          idx -= 1;
          render();
        }
      });
    }
    if (btnNext) {
      btnNext.addEventListener("click", function () {
        if (idx >= questions.length - 1) {
          saveProgressDone();
          return;
        }
        idx += 1;
        render();
      });
    }
    if (dots) {
      dots.addEventListener("click", function (e) {
        var t = e.target.closest(".q-dot");
        if (!t) return;
        idx = parseInt(t.getAttribute("data-i"), 10) || 0;
        render();
      });
    }

    D.addEventListener("keydown", function (e) {
      if (!btnPrev || !btnNext) return;
      if (e.key === "ArrowLeft") btnPrev.click();
      if (e.key === "ArrowRight" && idx < questions.length - 1) btnNext.click();
    });

    render();
  }

  W.FCE_SPEAKING_INTERVIEW = { mount: mount };
})(typeof window !== "undefined" ? window : globalThis, typeof document !== "undefined" ? document : null);