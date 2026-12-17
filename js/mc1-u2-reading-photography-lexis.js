/**
 * Mastering C1 · Unit 2 · Reading Part 8 — The power of photography · Cool phrases.
 * window.MC1_U2_READING_PHOTOGRAPHY_LEXIS
 */
(function (W) {
  "use strict";

  var PHRASE_ROWS = [
    {
      person: "A",
      en: "shut someone out (from something)",
      ru: "не впускать в свой мир, отгородиться",
      context:
        "I felt shut out from her past, and the lack of pictures was part of the reason.",
    },
    {
      person: "B",
      en: "have the eye (for something)",
      ru: "иметь намётанный глаз / художественное чутьё",
      context: "Now, I realise not everyone has the eye.",
    },
    {
      person: "B",
      en: "evocative",
      ru: "вызывающий яркие воспоминания, образы и эмоции",
      context:
        "I look at those rather than writing a diary: they\u2019re very evocative and textural.",
    },
    {
      person: "C",
      en: "I wish it had been otherwise",
      ru: "жаль, что всё сложилось иначе / хотел бы я, чтобы было по-другому",
      context: "The idea it could be taken out, loaded up with film and used to record my everyday life never occurred to me. I wish it had been otherwise.",
    },
    {
      person: "C",
      en: "That\u2019s a tall order",
      ru: "это сложная задачка / высокие требования / непросто выполнить",
      context:
        "I think photographs should be simultaneously intimate and everyday. That\u2019s a tall order, but the best photographers pull it off.",
    },
    {
      person: "C",
      en: "pull something off",
      ru: "справиться со сложным, провернуть, блестяще реализовать",
      context:
        "That\u2019s a tall order, but the best photographers pull it off.",
    },
    {
      person: "D",
      en: "insurmountable",
      ru: "непреодолимый (о проблеме или объёме работы)",
      context:
        "the sheer volume has made it impossible even to begin to organise or access this collection. It is insurmountable.",
    },
    {
      person: "D",
      en: "meticulously",
      ru: "скрупулёзно, дотошно, с предельной аккуратностью",
      context:
        "Would each be meticulously stored, labelled, backed up and printed out in beautiful frames?",
    },
    {
      person: "D",
      en: "hallowed objects",
      ru: "почти священные предметы, реликвии",
      context:
        "In the past, family cameras were precious, hallowed objects.",
    },
  ];

  var DISCUSSION_QUESTIONS = [
    "Do you agree that not everyone has the eye for photography, or can anyone learn with practice?",
    "What photos do you find most evocative \u2014 family prints, travel shots, or everyday phone snaps?",
    "Have you ever felt shut out from someone\u2019s past because there were few pictures or stories?",
    "Is keeping thousands of digital photos on a hard drive an insurmountable problem for you too?",
    "Do you wish it had been otherwise about how much you photographed when you were younger?",
    "Is making a photo both intimate and everyday a tall order \u2014 can amateurs pull it off?",
    "Which opinions from writers A\u2013D do you relate to most (SPEAK 3)?",
    "Do you worry that you might lose the digital photos you have taken?",
  ];

  var SPEAKERS = [
    { id: "writer-a", letter: "A", label: "A \u00b7 Blake Morrison" },
    { id: "writer-b", letter: "B", label: "B \u00b7 Mary McCartney" },
    { id: "writer-c", letter: "C", label: "C \u00b7 Sean O\u2019Hagan" },
    { id: "writer-d", letter: "D", label: "D \u00b7 Jemima Kiss" },
  ];

  function phrasesForPerson(letter) {
    return PHRASE_ROWS.filter(function (r) {
      return r.person === letter;
    }).map(function (r) {
      return {
        en: r.en,
        ru: r.ru,
        context: r.context,
        group: "Writer " + letter,
      };
    });
  }

  SPEAKERS[0].phrases = phrasesForPerson("A");
  SPEAKERS[1].phrases = phrasesForPerson("B");
  SPEAKERS[2].phrases = phrasesForPerson("C");
  SPEAKERS[3].phrases = phrasesForPerson("D");

  SPEAKERS[0].speaking = {
    groups: [
      {
        title: "Photography, memory and SPEAK 3",
        kicker: "Pair discussion \u00b7 Part 8",
        questions: DISCUSSION_QUESTIONS,
      },
    ],
  };

  function discussionBlockPlain(speakerIndex) {
    var sp = SPEAKERS[speakerIndex];
    if (!sp || !sp.speaking || !sp.speaking.groups || !sp.speaking.groups.length) {
      return "Open Writer A for discussion prompts about the article.";
    }
    var g = sp.speaking.groups[0];
    var lines = [g.title + " \u00b7 " + g.kicker];
    var qs = g.questions || [];
    var i;
    for (i = 0; i < qs.length; i++) {
      lines.push("\u2022 " + qs[i]);
    }
    return lines.join("\n");
  }

  function discussionPlainAll() {
    return (
      "Pair work \u2014 Reading Part 8 \u00b7 The power of photography\n\n" +
      discussionBlockPlain(0)
    );
  }

  function discussionPlainCurrent(speakerIndex) {
    var head =
      "Pair work \u2014 Reading Part 8 \u00b7 The power of photography\n\n";
    return head + discussionBlockPlain(speakerIndex);
  }

  function drawerSpeakers() {
    return SPEAKERS.map(function (sp) {
      return {
        id: sp.id,
        letter: sp.letter,
        label: sp.label,
        speaking: sp.speaking,
        phrases: (sp.phrases || []).map(function (p) {
          return {
            en: p.en,
            ru: p.ru,
            context: p.context,
            group: p.group,
          };
        }),
      };
    });
  }

  W.MC1_U2_READING_PHOTOGRAPHY_LEXIS = {
    phrases: PHRASE_ROWS,
    speakers: SPEAKERS,
    discussionQuestions: DISCUSSION_QUESTIONS,
    discussionPlainAll: discussionPlainAll,
    discussionPlainCurrent: discussionPlainCurrent,
    drawerSpeakers: drawerSpeakers,
    id: "mc1-u2-photography",
    label: "The power of photography",
  };
})(typeof window !== "undefined" ? window : globalThis);