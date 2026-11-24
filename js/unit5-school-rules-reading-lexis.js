/**
 * Unit 5 Reading · Part 7 — School rules (A–D) — Cool phrases + Word Bank.
 * window.FCE_U5_SCHOOL_RULES_LEXIS
 */
(function (W) {
  "use strict";

  var PHRASE_ROWS = [
    {
      parent: "A · Simon",
      en: "care to remember",
      ans: "I care to remember",
      sense: "Used to suggest something happened a very long time ago (often humorous).",
      ru: "мне и не хочется вспоминать (давным-давно)",
      context: "more years ago than I care to remember",
      stickyHook: "care to remember"
    },
    {
      parent: "A · Simon",
      en: "get in the way of learning",
      ans: "this got in the way of learning",
      sense: "Rules or habits stopped you from studying properly.",
      ru: "мешало учиться",
      context:
        "sometimes this got in the way of learning",
      stickyHook: "got in the way of learning"
    },
    {
      parent: "A · Simon",
      en: "in the height of summer",
      ans: "in the height of summer",
      sense: "In the hottest part of the summer.",
      ru: "в разгар лета",
      context:
        "I remember sitting there in the height of summer, sweating profusely",
      stickyHook: "in the height of summer"
    },
    {
      parent: "A · Simon",
      en: "sweating profusely",
      ans: "sweating profusely",
      sense: "Sweating heavily.",
      ru: "сильно потел(а)",
      context:
        "in the height of summer, sweating profusely as I battled with algebra",
      stickyHook: "sweating profusely"
    },
    {
      parent: "A · Simon",
      en: "battle with something",
      ans: "I battled with algebra",
      sense: "Struggle hard with a difficult task or subject.",
      ru: "боролся с (например, алгеброй)",
      context: "sweating profusely as I battled with algebra",
      stickyHook: "battled with algebra"
    },
    {
      parent: "A · Simon",
      en: "refillable bottle for water",
      ans: "a refillable bottle for water",
      sense: "A bottle pupils can fill again — now encouraged at school.",
      ru: "многоразовая бутылка для воды",
      context:
        "is expected to bring a refillable bottle for water, as it's recognized that it improves concentration",
      stickyHook: "refillable bottle for water"
    },
    {
      parent: "B · Jenny",
      en: "black and white",
      ans: "black and white",
      sense: "Clear and simple — no grey areas; rules were obvious.",
      ru: "чёрное и белое (всё однозначно, без полутонов)",
      context: "Everything was black and white in those days, just like our school tie.",
      stickyHook: "black and white"
    },
    {
      parent: "C · Lucy",
      en: "wear a nose stud",
      ans: "wear a nose stud",
      sense: "To have a small piercing in the nose at school.",
      ru: "носить серёжку/пирсинг в носу",
      context:
        "My sixteen-year-old daughter isn't allowed to wear a nose stud to school",
      stickyHook: "wear a nose stud"
    },
    {
      parent: "C · Lucy",
      en: "humiliate someone",
      ans: "they humiliated her",
      sense: "Made her feel ashamed in front of others.",
      ru: "унизили её",
      context:
        "they humiliated her in front of her classmates and there's no excuse for that",
      stickyHook: "humiliated her"
    },
    {
      parent: "D · Andrew",
      en: "go from one extreme to the other",
      ans: "It's gone from one extreme to the other",
      sense: "Shift from very strict rules to very lenient ones (or vice versa).",
      ru: "из одной крайности в другую",
      context: "It's gone from one extreme to the other.",
      stickyHook: "one extreme to the other"
    },
    {
      parent: "D · Andrew",
      en: "have shoulder-length hair",
      ans: "have shoulder-length hair",
      sense: "Hair long enough to reach the shoulders.",
      ru: "носить волосы до плеч",
      context: "we weren't allowed to have shoulder-length hair at school",
      stickyHook: "shoulder-length hair"
    },
    {
      parent: "D · Andrew",
      en: "tighten the rules up",
      ans: "tighten the rules up",
      sense: "Make school rules stricter.",
      ru: "ужесточить правила",
      context: "they should tighten the rules up a bit more at my son's place",
      stickyHook: "tighten the rules up"
    },
    {
      parent: "D · Andrew",
      en: "discipline has gone downhill",
      ans: "Discipline there has gone downhill",
      sense: "Standards of behaviour have got worse over time.",
      ru: "дисциплина пошла на спад / катится под гору",
      context:
        "Discipline there has gone downhill in the last few years and the kids seem to do what they want",
      stickyHook: "gone downhill"
    }
  ];

  W.U5_SCHOOL_RULES_LEXIS_PLAIN =
    "When I was at school – more years ago than I care to remember – far too much emphasis was placed on what we could and couldn't do, and sometimes this got in the way of learning. We had to wear our jacket and tie at all times, no matter what the temperature, and I remember sitting there in the height of summer, sweating profusely as I battled with algebra or struggled with French verb forms. Simon recalls that they weren't allowed to drink water in class, which would be unacceptable today. In contrast, his daughter, attending the same school, is expected to bring a refillable bottle for water, as it's recognized that it improves concentration. At my son David's school, rule number one of their two-page Mobile Phone Policy states that 'pupils are strongly advised not to bring mobile phones to school'; then there are sixteen more rules describing situations in which they can and cannot be used. It's very confusing – it would be much simpler just to ban them altogether. That's what my old school would have done if mobile phones had been around then. Everything was black and white in those days, just like our school tie. My sixteen-year-old daughter isn't allowed to wear a nose stud to school on health and safety grounds. Can you believe it? According to the headteacher, in a busy school piercings present 'a very real risk of accidents'. I can't see why – they're no more dangerous than carrying a sharpened pencil in your pocket, and there's no rule against that, as far as I know. I used to wear earrings to school and never had any problems. It seems I agreed to all this when I signed the school rules document at the beginning of last term, but I honestly wasn't aware of any ban on tiny metal objects in the nose. We were given a couple of warnings, but I was still furious when they made her take the stud out and sent her home for the day: they humiliated her in front of her classmates and there's no excuse for that. It's gone from one extreme to the other. When I was a lad, we weren't allowed to have shoulder-length hair at school. The headteacher cut it off in his office if we did, without so much as a phone call home. Now my boy mustn't have his hair cut too short, otherwise he'll be suspended until it grows back to 'a suitable length'. He thinks it's unfair, but ultimately all rules, whatever they are, help to maintain order and get children ready for the real world. As a lawyer, I don't need to be convinced of their importance – they're part of my daily life. If anything, they should tighten the rules up a bit more at my son's place. Discipline there has gone downhill in the last few years and the kids seem to do what they want.";

  function stickyFromContext(ctx, gap) {
    var c = String(ctx || "").trim();
    var g = String(gap || "").trim();
    if (!c || !g) return null;
    var ix = c.toLowerCase().indexOf(g.toLowerCase());
    if (ix < 0) return null;
    return {
      stickyBefore: c.slice(0, ix),
      stickyAnswer: c.slice(ix, ix + g.length),
      stickyAfter: c.slice(ix + g.length)
    };
  }

  W.U5_SCHOOL_RULES_LEXIS_GAME_ROWS = PHRASE_ROWS.map(function (row) {
    var hw = String(row.en || "").trim();
    var ans = String(row.ans || hw).trim();
    var sense = String(row.sense || "").trim();
    var ctxSent = String(row.context || "").trim();
    var hook = String(row.stickyHook || "").trim();
    var st = hook ? stickyFromContext(ctxSent, hook) : null;
    var out = {
      headword: hw,
      ans: ans,
      hint: sense || String(row.ru || ""),
      glossRu: String(row.ru || ""),
      group: String(row.parent || "School rules"),
      tap: ans,
      contextSentence: ctxSent
    };
    if (st && st.stickyAnswer) {
      out.stickyBefore = st.stickyBefore;
      out.stickyAnswer = st.stickyAnswer;
      out.stickyAfter = st.stickyAfter;
    }
    return out;
  });

  var PACK = {
    id: "school-rules",
    letter: "1",
    label: "School rules · Part 7"
  };

  PACK.lines = W.U5_SCHOOL_RULES_LEXIS_GAME_ROWS.map(function (row) {
    return {
      coolWord: row.headword,
      phrase: row.ans,
      headword: row.headword,
      hint: row.hint,
      paraphraseHint: row.hint,
      contextSentence: row.contextSentence,
      stickyBefore: row.stickyBefore,
      stickyAnswer: row.stickyAnswer,
      stickyAfter: row.stickyAfter
    };
  });

  function drawerSpeakers() {
    var byParent = Object.create(null);
    var order = [];
    PHRASE_ROWS.forEach(function (r) {
      var p = r.parent;
      if (!byParent[p]) {
        byParent[p] = [];
        order.push(p);
      }
      byParent[p].push({
        en: r.en,
        ru: r.ru,
        context: r.context,
        tip: r.sense,
        group: p
      });
    });
    return order.map(function (p, i) {
      return {
        id: "parent-" + String(i + 1),
        letter: String(p.charAt(0)),
        label: p,
        phrases: byParent[p]
      };
    });
  }

  function schoolRulesTheme() {
    var dropLines = [];
    var seen = Object.create(null);
    PHRASE_ROWS.forEach(function (r) {
      var c = String(r.context || "").trim();
      if (c && !seen[c]) {
        seen[c] = true;
        dropLines.push(c);
      }
    });
    return {
      id: "u5-school-rules",
      label: "Reading · School rules (Part 7)",
      short: "Rules",
      blurb: " Cool phrases from parents A–D. Word Bank + trainers.",
      blocks: W.FCE_UNIT_LEX_STUBS
        ? W.FCE_UNIT_LEX_STUBS.packBlocks([
            { name: PACK.label, lines: PACK.lines }
          ])
        : [{ name: PACK.label, items: PACK.lines }],
      dropLines: dropLines
    };
  }

  W.u5SchoolRulesLexPlainText = function () {
    return W.U5_SCHOOL_RULES_LEXIS_PLAIN || "";
  };

  W.FCE_U5_SCHOOL_RULES_LEXIS = {
    pack: PACK,
    drawerSpeakers: drawerSpeakers,
    schoolRulesTheme: schoolRulesTheme,
    id: "u5-school-rules",
    label: "School rules · Part 7"
  };
})(typeof window !== "undefined" ? window : globalThis);