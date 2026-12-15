/**
 * Mastering C1 · Unit 3 · Word formation — Adjectives (Workbook Ex. 1–2).
 */
(function (D) {
  "use strict";

  var EX1 = [
    {
      n: 1,
      odd: "occasion",
      forms: { chill: ["chilly"], fat: ["fatty"], occasion: ["occasional"], storm: ["stormy"] },
    },
    {
      n: 2,
      odd: "renew",
      forms: {
        home: ["homeless"],
        renew: ["renewable"],
        rest: ["restless"],
        worth: ["worthless"],
      },
    },
    {
      n: 3,
      odd: "innovation",
      forms: {
        conscience: ["conscientious", "conscious"],
        courage: ["courageous"],
        innovation: ["innovative"],
        rebel: ["rebellious"],
      },
    },
    {
      n: 4,
      odd: "sport",
      forms: {
        chaos: ["chaotic"],
        problem: ["problematic"],
        specify: ["specific"],
        sport: ["sporty"],
      },
    },
    {
      n: 5,
      odd: "benefit",
      forms: {
        benefit: ["beneficial"],
        consist: ["consistent"],
        neglect: ["negligent"],
        suffice: ["sufficient"],
      },
    },
    {
      n: 6,
      odd: "urge",
      forms: {
        accept: ["acceptable"],
        profit: ["profitable"],
        urge: ["urgent"],
        vary: ["variable"],
      },
    },
    {
      n: 7,
      odd: "hero",
      forms: {
        analyse: ["analytical"],
        hero: ["heroic"],
        horizon: ["horizontal"],
        minimum: ["minimal"],
      },
    },
    {
      n: 8,
      odd: "speech",
      forms: {
        administration: ["administrative"],
        compare: ["comparative"],
        speech: ["speechless"],
        talk: ["talkative"],
      },
    },
    {
      n: 9,
      odd: "prestige",
      forms: {
        compel: ["compulsory"],
        explore: ["exploratory"],
        mandate: ["mandatory"],
        prestige: ["prestigious"],
      },
    },
    {
      n: 10,
      odd: "oblige",
      forms: {
        confidence: ["confidential"],
        controversy: ["controversial"],
        oblige: ["obligatory"],
        torrent: ["torrential"],
      },
    },
  ];

  var EX2 = [
    { id: "u3-adj-1", accept: ["invaluable"] },
    { id: "u3-adj-2", accept: ["undeniable"] },
    { id: "u3-adj-3", accept: ["self-explanatory", "self explanatory"] },
    { id: "u3-adj-4", accept: ["indifferent"] },
    { id: "u3-adj-5", accept: ["non-existent", "nonexistent", "non existent"] },
    { id: "u3-adj-6", accept: ["unthinkable"] },
    { id: "u3-adj-7", accept: ["impersonal"] },
    { id: "u3-adj-8", accept: ["unavoidable"] },
  ];

  function norm(s) {
    return String(s || "")
      .trim()
      .toLowerCase()
      .replace(/\u2019/g, "'")
      .replace(/\s+/g, " ");
  }

  function goodForm(word, val, forms) {
    var list = forms[word] || [];
    var v = norm(val);
    if (!v) return false;
    return list.some(function (a) {
      return v === norm(a);
    });
  }

  function mountEx1(root) {
    var fb = root.querySelector(".gap-feedback");
    root.querySelector('[data-act="check"]').addEventListener("click", function () {
      var ok = 0;
      var total = 0;
      EX1.forEach(function (set) {
        var row = root.querySelector('[data-wf-row="' + set.n + '"]');
        if (!row) return;
        var wordKeys = Object.keys(set.forms);
        var formsOk = true;
        wordKeys.forEach(function (w) {
          total += 1;
          var inp = row.querySelector('input[data-word="' + w + '"]');
          var g = goodForm(w, inp && inp.value, set.forms);
          if (inp) {
            inp.classList.toggle("is-ok", g);
            inp.classList.toggle("is-bad", !g && norm(inp.value));
          }
          if (g) ok += 1;
          else formsOk = false;
        });
        var picked = row.querySelector('input[name="odd-' + set.n + '"]:checked');
        total += 1;
        var oddGood = picked && picked.value === set.odd;
        row.classList.toggle("is-row-ok", formsOk && oddGood);
        row.classList.toggle("is-row-bad", (picked || !formsOk) && !(formsOk && oddGood));
        if (oddGood) ok += 1;
      });
      if (fb) {
        fb.classList.add("show");
        fb.textContent =
          ok + " / " + total + " correct" + (ok === total ? " \u2713" : "");
      }
    });
    root.querySelector('[data-act="reset"]').addEventListener("click", function () {
      root.querySelectorAll("input.gap, input[type=radio]").forEach(function (el) {
        if (el.type === "radio") el.checked = false;
        else el.value = "";
        el.classList.remove("is-ok", "is-bad");
      });
      root.querySelectorAll("[data-wf-row]").forEach(function (r) {
        r.classList.remove("is-row-ok", "is-row-bad");
      });
      if (fb) {
        fb.textContent = "";
        fb.classList.remove("show");
      }
    });
  }

  function mountEx2(root) {
    var fb = root.querySelector(".gap-feedback");
    var inputs = [].slice.call(root.querySelectorAll("input.gap"));
    root.querySelector('[data-act="check"]').addEventListener("click", function () {
      var ok = 0;
      inputs.forEach(function (inp) {
        var spec = EX2.find(function (x) {
          return x.id === inp.id;
        });
        var list = (spec && spec.accept) || [];
        var g =
          list.length &&
          list.some(function (a) {
            return norm(inp.value) === norm(a);
          });
        inp.classList.toggle("is-ok", g);
        inp.classList.toggle("is-bad", !g);
        if (g) ok += 1;
      });
      if (fb) {
        fb.classList.add("show");
        fb.textContent =
          ok + " / " + inputs.length + " correct" + (ok === inputs.length ? " \u2713" : "");
      }
    });
    root.querySelector('[data-act="reset"]').addEventListener("click", function () {
      inputs.forEach(function (inp) {
        inp.value = "";
        inp.classList.remove("is-ok", "is-bad");
      });
      if (fb) {
        fb.textContent = "";
        fb.classList.remove("show");
      }
    });
  }

  function buildEx1Rows(container) {
    container.innerHTML = EX1.map(function (set) {
      var words = Object.keys(set.forms);
      var cells = words
        .map(function (w) {
          return (
            '<div class="mc1-wf-adj-cell">' +
            "<label><span class=\"mc1-wf-base\">" +
            w +
            '</span> <input type="text" class="gap mc1-wf-adj-in" data-word="' +
            w +
            '" autocomplete="off" spellcheck="false" aria-label="Row ' +
            set.n +
            " " +
            w +
            '" /></label></div>'
          );
        })
        .join("");
      var radios = words
        .map(function (w) {
          return (
            '<label class="mc1-wf-odd-pick">' +
            '<input type="radio" name="odd-' +
            set.n +
            '" value="' +
            w +
            '" /> ' +
            "<span>" +
            w +
            "</span></label>"
          );
        })
        .join("");
      return (
        '<div class="mc1-wf-adj-row" data-wf-row="' +
        set.n +
        '">' +
        '<div class="mc1-wf-adj-num">' +
        set.n +
        "</div>" +
        '<div class="mc1-wf-adj-cells">' +
        cells +
        "</div>" +
        '<div class="mc1-wf-odd"><span class="mc1-wf-odd-lab">Different ending</span>' +
        radios +
        "</div></div>"
      );
    }).join("");
  }

  function mount() {
    var ex1 = D.getElementById("mc1-u3-wf-adj-ex1");
    if (ex1) {
      var host = ex1.querySelector("[data-wf-rows]");
      if (host) buildEx1Rows(host);
      mountEx1(ex1);
    }
    var ex2 = D.getElementById("mc1-u3-wf-adj-ex2");
    if (ex2) mountEx2(ex2);
  }

  if (D.readyState === "loading") {
    D.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})(document);