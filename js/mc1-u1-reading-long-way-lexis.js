/**
 * Mastering C1 · Unit 1 · Reading Part 5 — "A long way to the top" · Cool phrases.
 * window.MC1_U1_READING_LONG_WAY_LEXIS
 */
(function (W) {
  "use strict";

  var PHRASE_ROWS = [
    {
      group: "Paragraph 1 · Mallory",
      en: "capture the public imagination",
      ru: "будоражить умы, захватывать воображение публики, вызывать живой интерес",
      context:
        "Mallory and his iconic words also continue to capture the public imagination because of the mystery surrounding his fate.",
    },
    {
      group: "Paragraph 1 · Mallory",
      en: "the evidence is inconclusive",
      ru: "доказательства неубедительны / не позволяют сделать однозначный вывод",
      context:
        "From here they may have pushed on and reached the summit, but the evidence is inconclusive.",
    },
    {
      group: "Paragraph 1 · Mallory",
      en: "be the subject of speculation",
      ru: "быть предметом домыслов, слухов и теорий",
      context: "his fate would no longer be the subject of speculation",
    },
    {
      group: "Paragraph 2 · Free Solo",
      en: "fleeting expression",
      ru: "мимолетное выражение лица",
      context: "Powerful lenses capture every fleeting expression on Honnold\u2019s face",
    },
    {
      group: "Paragraph 2 · Free Solo",
      en: "be left in no doubt (as to\u2026)",
      ru: "не оставлять никаких сомнений (относительно чего-либо)",
      context:
        "we are left in no doubt as to just how gruelling \u2013 and potentially fatal \u2013 the ascent is",
    },
    {
      group: "Paragraph 2 · Free Solo",
      en: "gruelling",
      ru: "изнурительный, выматывающий (C1)",
      context:
        "we are left in no doubt as to just how gruelling \u2013 and potentially fatal \u2013 the ascent is",
    },
    {
      group: "Paragraph 2 · Free Solo",
      en: "a fascinating glimpse into\u2026",
      ru: "захватывающий взгляд изнутри (на какой-то закрытый мир или профессию)",
      context:
        "Free Solo offers the viewer a fascinating glimpse into the world of a top athlete",
    },
    {
      group: "Paragraph 2 · Free Solo",
      en: "sheer determination",
      ru: "чистая / непоколебимая решимость (sheer = мощный усилитель)",
      context:
        "revealing the routines, incredible physical performance, and sheer determination required to achieve a goal",
    },
    {
      group: "Paragraph 3 · Esquire",
      en: "read too much into (something)",
      ru: "искать скрытый смысл там, где его нет; придавать слишком большое значение",
      context:
        "Honnold wonders whether people have possibly read too much into \u2018Because it is there\u2019",
    },
    {
      group: "Paragraph 3 · Esquire",
      en: "a throwaway remark",
      ru: "мимоходом брошенная фраза, случайное замечание (сказанное не всерьёз)",
      context:
        "suggests it may simply have been a throwaway remark made by a tired man at the end of a long press conference",
    },
    {
      group: "Paragraph 3 · Esquire",
      en: "be pressed about (something)",
      ru: "подвергаться настойчивым расспросам, когда из тебя «вытягивают» ответ",
      context: "Honnold is constantly being pressed about what drives him to attempt the seemingly impossible",
    },
    {
      group: "Paragraph 3 · Esquire",
      en: "throw a question back (at someone)",
      ru: "переадресовать вопрос обратно собеседнику; ответить вопросом на вопрос",
      context:
        "the question Honnold throws back to the interviewer querying the reason for doing anything challenging",
    },
    {
      group: "Paragraph 4 · Climbing",
      en: "thrill-seekers",
      ru: "искатели острых ощущений, адреналиновые наркоманы",
      context:
        "in a world where thrill-seekers often boast about terrifying experiences and near-accidents",
    },
    {
      group: "Paragraph 4 · Climbing",
      en: "near-accidents (near misses)",
      ru: "ситуации на волосок от беды / несчастного случая",
      context:
        "thrill-seekers often boast about terrifying experiences and near-accidents",
    },
    {
      group: "Paragraph 5 · Autobiography",
      en: "tease out (thoughts)",
      ru: "выуживать, аккуратно вытягивать (мысли или информацию в разговоре)",
      context:
        "Professional writers must interview, tease out, and reassemble an elite athlete\u2019s thoughts into text",
    },
    {
      group: "Paragraph 5 · Autobiography",
      en: "come naturally (to someone)",
      ru: "даваться легко, само собой, от природы",
      context:
        "you or I would have difficulty rationalising the process of breathing \u2013 simply because it comes naturally",
    },
    {
      group: "Paragraph 6 · Conclusion",
      en: "push the boundaries (of human achievement)",
      ru: "раздвигать границы (человеческих возможностей)",
      context:
        "athletes such as Honnold breaking new records and pushing the boundaries of human achievement",
    },
    {
      group: "Paragraph 6 · Conclusion",
      en: "not in the same league (as\u2026)",
      ru: "совсем другого уровня, несравнимо (досл. «не в той же лиге»)",
      context:
        "the goals you or I might set ourselves \u2026 are not in the same league as Honnold\u2019s",
    },
    {
      group: "Paragraph 6 · Conclusion",
      en: "a form of escapism",
      ru: "способ уйти от реальности, отвлечься от рутины",
      context:
        "Watching Free Solo should be a form of escapism, rather than a general lesson in how to live our lives",
    },
  ];

  var DISCUSSION_QUESTIONS = [
    "Do you agree with the author that watching extreme feats should just be a form of escapism, or can it genuinely inspire us to push our own boundaries?",
    "When you see people achieving the seemingly impossible, does it motivate you, or does it make you feel inadequate because your own goals are not in the same league?",
    "Where is the line between healthy dedication and practicing something to the point of obsession?",
    "Do you think thrill-seekers who risk their lives without safety gear are selfish towards their families, or is it their right to pursue a passion for its own sake?",
    "As a society, do we tend to read too much into the words and actions of famous people, turning throwaway remarks into deep philosophy?",
    "Have you ever done something purely for the sake of doing it (with no practical benefit, money, or praise), even if it didn't come naturally to you at first?",
  ];

  var SPEAKER = {
    id: "long-way",
    letter: "R",
    label: "A long way to the top · article",
    phrases: PHRASE_ROWS.map(function (r) {
      return {
        en: r.en,
        ru: r.ru,
        context: r.context,
        group: r.group,
      };
    }),
    speaking: {
      groups: [
        {
          title: "Extremes, obsession and motivation",
          kicker: "Pair discussion · Work in pairs",
          questions: DISCUSSION_QUESTIONS,
        },
      ],
    },
  };

  function discussionPlainAll() {
    var lines = ["Pair work \u2014 Reading Part 5 \u00b7 A long way to the top", ""];
    var i;
    for (i = 0; i < DISCUSSION_QUESTIONS.length; i++) {
      lines.push("\u2022 " + DISCUSSION_QUESTIONS[i]);
    }
    return lines.join("\n");
  }

  function discussionPlainCurrent() {
    return discussionPlainAll();
  }

  function drawerSpeakers() {
    return [
      {
        id: SPEAKER.id,
        letter: SPEAKER.letter,
        label: SPEAKER.label,
        phrases: SPEAKER.phrases,
        speaking: SPEAKER.speaking,
      },
    ];
  }

  W.MC1_U1_READING_LONG_WAY_LEXIS = {
    phrases: PHRASE_ROWS,
    discussionQuestions: DISCUSSION_QUESTIONS,
    discussionPlainAll: discussionPlainAll,
    discussionPlainCurrent: discussionPlainCurrent,
    drawerSpeakers: drawerSpeakers,
    id: "mc1-u1-long-way",
    label: "A long way to the top",
  };
})(typeof window !== "undefined" ? window : globalThis);