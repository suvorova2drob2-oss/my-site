/**
 * Mastering C1 · Unit 2 · Reading Part 8 — How to make life-changing decisions · Cool phrases.
 * window.MC1_U2_READING_LIFE_CHANGING_LEXIS
 */
(function (W) {
  "use strict";

  var PHRASE_ROWS = [
    {
      person: "A",
      en: "a weight was lifted off my shoulders",
      ru: "гора с плеч свалилась",
      context:
        "Afterwards, it felt like a weight was lifted off my shoulders. I didn\u2019t regret it.",
    },
    {
      person: "A",
      en: "hold someone back",
      ru: "сдерживать, тянуть назад, мешать двигаться вперёд",
      context:
        "One thing that had been holding Offord back was a feeling of failure for not completing her PhD",
    },
    {
      person: "A",
      en: "see something through",
      ru: "довести дело до конца (for the sake of it — ради галочки / из принципа)",
      context:
        "her happiness was more important than seeing something through for the sake of it",
    },
    {
      person: "A",
      en: "cut your losses",
      ru: "вовремя остановиться, чтобы не потерять ещё больше",
      context: "Sometimes, you have to cut your losses.",
    },
    {
      person: "A",
      en: "break something down into manageable steps",
      ru: "разбить (большую задачу) на посильные шаги",
      context: "It helped to break down the decision into manageable steps.",
    },
    {
      person: "B",
      en: "life was going into reverse",
      ru: "жизнь покатилась назад / пошла на спад",
      context: "When my wife died, it felt like my life was going into reverse.",
    },
    {
      person: "B",
      en: "If you don\u2019t use it, you lose it",
      ru: "что не используешь, то теряешь (о навыках и таланте)",
      context:
        "\u2018If you don\u2019t use it, you lose it,\u2019 he retorted.",
    },
    {
      person: "B",
      en: "dare someone to (do something)",
      ru: "взять на слабо, подбить кого-то сделать что-то",
      context: "And then he dared me to, so I printed the form and sent it off.",
    },
    {
      person: "B",
      en: "turn one\u2019s life upside down",
      ru: "перевернуть жизнь с ног на голову",
      context: "My whole life has been turned upside down again, although I\u2019m not complaining.",
    },
    {
      person: "C",
      en: "do someone a power of good",
      ru: "пойти кому-то на огромную пользу (брит.)",
      context:
        "It\u2019s done me a power of good to do something totally different with my life",
    },
    {
      person: "C",
      en: "take a leap of faith",
      ru: "прыгнуть в неизвестность, решиться без гарантий",
      context:
        "if you are unhappy with your life, you have to take a leap of faith",
    },
    {
      person: "C",
      en: "have a good cry",
      ru: "как следует выплакаться (с облегчением)",
      context:
        "When you\u2019re overwhelmed, it\u2019s tempting to hide yourself away and have a good cry.",
    },
    {
      person: "C",
      en: "throw yourself into (something)",
      ru: "с головой уйти во что-то, погрузиться с энтузиазмом",
      context:
        "Throw yourself into whatever you\u2019re doing that\u2019s new.",
    },
  ];

  var DISCUSSION_QUESTIONS = [
    "Have you ever had to cut your losses on a course, job, or relationship? How did it feel afterwards?",
    "What big decision felt overwhelming until you broke it down into manageable steps?",
    "Would you take a leap of faith and retrain in a new career, like Victoria Bryan?",
    "When you\u2019re stressed, do you hide away and have a good cry, or throw yourself into meeting people?",
    "Do you agree that if you don\u2019t use a skill, you lose it? What talents have you let slide?",
    "Has anyone ever dared you to do something that turned your life upside down?",
    "What usually holds you back from making a positive change?",
    "Can unpleasant experiences sometimes lead to better life-changing decisions, as in Dwayne Fields\u2019 story?",
  ];

  var SPEAKERS = [
    {
      id: "person-a",
      letter: "A",
      label: "A \u00b7 Catherine Offord",
    },
    {
      id: "person-b",
      letter: "B",
      label: "B \u00b7 Colin Thackery",
    },
    {
      id: "person-c",
      letter: "C",
      label: "C \u00b7 Victoria Bryan",
    },
    {
      id: "person-d",
      letter: "D",
      label: "D \u00b7 Dwayne Fields",
    },
  ];

  function phrasesForPerson(letter) {
    return PHRASE_ROWS.filter(function (r) {
      return r.person === letter;
    }).map(function (r) {
      return {
        en: r.en,
        ru: r.ru,
        context: r.context,
        group: "Person " + letter,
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
        title: "Life-changing decisions",
        kicker: "Pair discussion \u00b7 Part 8",
        questions: DISCUSSION_QUESTIONS,
      },
    ],
  };

  function discussionBlockPlain(speakerIndex) {
    var sp = SPEAKERS[speakerIndex];
    if (!sp || !sp.speaking || !sp.speaking.groups || !sp.speaking.groups.length) {
      return "Open Person A for discussion prompts about the whole article.";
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
    var parts = [
      "Pair work \u2014 Reading Part 8 \u00b7 How to make life-changing decisions",
      "",
    ];
    parts.push(discussionBlockPlain(0));
    return parts.join("\n");
  }

  function discussionPlainCurrent(speakerIndex) {
    var head =
      "Pair work \u2014 Reading Part 8 \u00b7 How to make life-changing decisions\n\n";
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

  W.MC1_U2_READING_LIFE_CHANGING_LEXIS = {
    phrases: PHRASE_ROWS,
    speakers: SPEAKERS,
    discussionQuestions: DISCUSSION_QUESTIONS,
    discussionPlainAll: discussionPlainAll,
    discussionPlainCurrent: discussionPlainCurrent,
    drawerSpeakers: drawerSpeakers,
    id: "mc1-u2-life-changing",
    label: "How to make life-changing decisions",
  };
})(typeof window !== "undefined" ? window : globalThis);