/**
 * Mastering C1 · Unit 2 · Listening Part 2 · Track 2.1 — Childhood Museum — Cool phrases.
 * window.MC1_U2_LISTENING_P2_TRACK21_LEXIS
 */
(function (W) {
  "use strict";

  var TRACK_AUDIO =
    "https://storage.yandexcloud.net/cpeaudio/mastering%20c1/RfC1A_SB_Track%202.1.mp3";

  var PHRASE_ROWS = [
    {
      en: "give you some idea",
      ru: "дать представление, дать понять (о чём-то)",
      context:
        "I hope I can give you some idea about what it\u2019s like to work as a volunteer at the Childhood Museum.",
    },
    {
      en: "follow dress regulations",
      ru: "соблюдать правила / требования к одежде",
      context:
        "what dress regulations they think teachers from that period had to follow",
    },
    {
      en: "wear ankle-length skirts, that sort of thing",
      ru: "носить юбки до щиколоток и тому подобное",
      context:
        "female teachers had to wear ankle-length skirts, no bright colours, that sort of thing",
    },
    {
      en: "but we avoid going into that kind of thing",
      ru: "не углубляться в такие темы",
      context: "but we avoid going into that kind of thing",
    },
    {
      en: "it\u2019s becoming more obsolete",
      ru: "всё больше устаревать, выходить из употребления",
      context:
        "it\u2019s becoming more obsolete and many kids may be trying it for the first time",
    },
    {
      en: "rough handling",
      ru: "небрежное, грубое обращение (с вещами/игрушками)",
      context: "will survive a bit of rough handling",
    },
    {
      en: "they\u2019re nowhere near as loud",
      ru: "далеко не такие громкие",
      context:
        "There\u2019s a load of 1980s video games in the next room along \u2013 and they\u2019re nowhere near as loud.",
    },
    {
      en: "come in handy",
      ru: "пригодиться, оказаться полезным",
      context:
        "A bit of technical knowledge might come in handy later on, for maintaining the museum\u2019s audio-visual equipment",
    },
    {
      en: "reminisce about",
      ru: "с ностальгией вспоминать, рассказывать о прошлом",
      context: "two of the older ladies were happy to reminisce about their experience",
    },
    {
      en: "nothing too offensive",
      ru: "ничего слишком вызывающего / неприличного",
      context:
        "just black and white, nothing too offensive",
    },
    {
      en: "if you want to stand out",
      ru: "если хотите выделиться",
      context:
        "show off your communication skills if you want to stand out",
    },
  ];

  var SECTION = {
    id: "lewis",
    letter: "1",
    label: "Lewis Rowe · Childhood Museum · Track 2.1",
    speaking: {
      groups: [
        {
          title: "Discussion",
          kicker: "Pair or small group · Track 2.1",
          questions: [
            "Would you ever choose to wear ankle-length skirts or formal vintage clothes in everyday life, or only for special occasions?",
            "When you\u2019re on holiday, do you prefer relaxing on the beach, or visiting museums, historical sites, that sort of thing?",
            "What everyday object or technology do you use less and less because it\u2019s becoming more obsolete?",
            "Have you ever had a phone, bag, or piece of equipment that survived a lot of rough handling without breaking?",
            "Do you prefer quiet places like libraries and parks where they\u2019re nowhere near as loud as busy city centres?",
            "What is a favourite childhood memory or school story that you love to reminisce about with old friends?",
            "When you\u2019re buying a gift or choosing an outfit for a formal event, how do you make sure it\u2019s nothing too offensive?",
            "What advice would you give to someone preparing for a job interview if you want to stand out?",
          ],
        },
      ],
    },
  };

  SECTION.phrases = PHRASE_ROWS.map(function (r) {
    return {
      en: r.en,
      ru: r.ru,
      context: r.context,
    };
  });

  function discussionBlockPlain() {
    if (!SECTION.speaking || !SECTION.speaking.groups || !SECTION.speaking.groups.length) {
      return "";
    }
    var g = SECTION.speaking.groups[0];
    var lines = [g.title + " \u00b7 Childhood Museum"];
    var qs = g.questions || [];
    var i;
    for (i = 0; i < qs.length; i++) {
      lines.push("\u2022 " + qs[i]);
    }
    return lines.join("\n");
  }

  function discussionPlainAll() {
    return (
      "Pair or small group \u2014 Listening Part 2 \u00b7 Track 2.1\n\n" + discussionBlockPlain()
    );
  }

  function discussionPlainCurrent() {
    var head = "Pair or small group \u2014 Listening Part 2 \u00b7 Track 2.1\n\n";
    return head + discussionBlockPlain();
  }

  function drawerSpeakers() {
    return [
      {
        id: SECTION.id,
        letter: SECTION.letter,
        label: SECTION.label,
        speaking: SECTION.speaking,
        phrases: SECTION.phrases,
      },
    ];
  }

  W.MC1_U2_LISTENING_P2_TRACK21_LEXIS = {
    phrases: PHRASE_ROWS,
    speakers: [SECTION],
    drawerSpeakers: drawerSpeakers,
    discussionPlainAll: discussionPlainAll,
    discussionPlainCurrent: discussionPlainCurrent,
    trackAudio: TRACK_AUDIO,
    id: "mc1-u2-listen-p2-21",
    label: "Track 2.1 · Childhood Museum",
  };
})(typeof window !== "undefined" ? window : globalThis);