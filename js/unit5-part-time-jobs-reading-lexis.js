/**
 * Unit 5 Reading · WB Part 7 — Part-time jobs (A–D) — Cool phrases + Word Bank.
 * window.FCE_U5_PART_TIME_JOBS_LEXIS
 */
(function (W) {
  "use strict";

  var PHRASE_ROWS = [
    {
      teen: "A · Finn",
      en: "time drags",
      ans: "time drags",
      sense: "Time passes very slowly when nothing is happening.",
      ru: "время тянется (идёт невыносимо медленно)",
      context:
        "I'm not keen on that though because time drags when that happens.",
      stickyHook: "time drags"
    },
    {
      teen: "A · Finn",
      en: "have a rota",
      ans: "We have a rota",
      sense: "A fixed schedule that rotates who does which shift.",
      ru: "график смен / ротация (кто когда дежурит)",
      context:
        "We have a rota, so it's not like we get the early shift all the time.",
      stickyHook: "We have a rota"
    },
    {
      teen: "C · Lauren",
      en: "at the back of one's mind",
      ans: "it's always at the back of my mind",
      sense: "You keep worrying about it, even when you are doing other things.",
      ru: "всё время на задворках сознания / не выходит из головы",
      context:
        "It hasn't yet, but it's always at the back of my mind",
      stickyHook: "at the back of my mind"
    },
    {
      teen: "D · Tara",
      en: "a big wake-up call",
      ans: "a big wake-up call",
      sense: "A sharp lesson that makes you change your attitude or habits.",
      ru: "серьёзный «звоночек», отрезвление",
      context:
        "Having a part-time job has been a big wake-up call for me.",
      stickyHook: "big wake-up call"
    }
  ];

  W.U5_PART_TIME_JOBS_LEXIS_PLAIN =
    "Well, unlike a lot of people my age, I like my part-time job. It could be a lot worse. I don't have to work that hard and can relax when we're quiet. I'm not keen on that though because time drags when that happens. It's much better to be busy. I work in a gym and the only thing I'm not really into is doing the 6am shifts. It's so hard to get out of bed then, especially when it's cold and wet outside. We have a rota, so it's not like we get the early shift all the time. The best thing is I get on with the other guys there. We've become pretty close over the past year and hang out when we're not there. But, I must admit, it's not exactly the kind of thing I'd want to be doing when I leave school. I want to get into something more corporate. Maybe go into business like my parents. I'm a dog walker. I gave up my last job at a restaurant because it was so stressful and tiring. We weren't even allowed to take a break at busy times. This is much more me. It's just around the corner, so I don't even have to take the bus. I can just walk in. Then there's the fact that I don't have the boss constantly telling me what to do. I can do my own thing. I mean, obviously they need to have a good walk, but I can choose the route and time really. I like that. Even when I have a lot on at school, it's just nice to take an hour off and get outside. Mum and Dad have their own business and are away a lot. I keep asking them to get a dog of our own. They reckon their lives are too busy right now, but I just think they don't want to get up super early before work to take it out. My job is OK. To be honest, I didn't go out looking for one. I'm perfectly happy relying on the bank of Mum and Dad! I'm not exactly in a rush to work a nine-to-five job. Mum just said they needed a hand with the gardening jobs. They have their own company and it was expanding, so I agreed to it for a short time. The stuff I do is outside the city mainly, so a lot of the time is spent going to and from places with Dad, which can be time-consuming. Mum mainly does the accounts and bookings in an office at the end of our garden. It's challenging because I don't want my schoolwork to suffer. It hasn't yet, but it's always at the back of my mind. And actually, my parents have such a good work ethic. They've always paid their way, even as teens, so I guess I ought to take their example. Having a part-time job has been a big wake-up call for me. Before I worked weekends, I would lie in until midday surfing the internet or just sleeping. Looking back, it was such a waste of time. Now, I work at the bakery. It's a bit monotonous and the wages really could be better. On the other hand, the cakes and bread that they give away at the end of the day are so worth it. My parents would rather I focus on schoolwork but, you know, that's probably because my grandparents didn't let them have a job until they finished uni. I'm not planning on that and being in the kitchen every weekend is just a great way to learn things for when I go to catering college. The other people there are mainly full-time. They're OK, but I wouldn't say they're people I'd make plans with in my free time.";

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

  W.U5_PART_TIME_JOBS_LEXIS_GAME_ROWS = PHRASE_ROWS.map(function (row) {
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
      group: String(row.teen || "Part-time jobs"),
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
    id: "part7-jobs",
    letter: "1",
    label: "Part-time jobs · WB Part 7"
  };

  PACK.lines = W.U5_PART_TIME_JOBS_LEXIS_GAME_ROWS.map(function (row) {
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
    var byTeen = Object.create(null);
    var order = [];
    PHRASE_ROWS.forEach(function (r) {
      var t = r.teen;
      if (!byTeen[t]) {
        byTeen[t] = [];
        order.push(t);
      }
      byTeen[t].push({
        en: r.en,
        ru: r.ru,
        context: r.context,
        tip: r.sense,
        group: t
      });
    });
    return order.map(function (t, i) {
      return {
        id: "teen-" + String(i + 1),
        letter: String(t.charAt(0)),
        label: t,
        phrases: byTeen[t]
      };
    });
  }

  function partTimeJobsTheme() {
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
      id: "u5-part-time-jobs",
      label: "Reading · Part-time jobs (WB Part 7)",
      short: "Jobs",
      blurb:
        " Cool phrases from four teenagers A–D. Word Bank + trainers.",
      blocks: W.FCE_UNIT_LEX_STUBS
        ? W.FCE_UNIT_LEX_STUBS.packBlocks([
            { name: PACK.label, lines: PACK.lines }
          ])
        : [{ name: PACK.label, items: PACK.lines }],
      dropLines: dropLines
    };
  }

  W.u5PartTimeJobsLexPlainText = function () {
    return W.U5_PART_TIME_JOBS_LEXIS_PLAIN || "";
  };

  W.FCE_U5_PART_TIME_JOBS_LEXIS = {
    pack: PACK,
    drawerSpeakers: drawerSpeakers,
    partTimeJobsTheme: partTimeJobsTheme,
    id: "u5-part-time-jobs",
    label: "Part-time jobs · Part 7"
  };
})(typeof window !== "undefined" ? window : globalThis);