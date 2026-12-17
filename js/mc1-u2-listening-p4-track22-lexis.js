/**
 * Mastering C1 · Unit 2 · Listening Part 4 · Track 2.2 — Difficult decisions — Cool phrases.
 * window.MC1_U2_LISTENING_P4_TRACK22_LEXIS
 */
(function (W) {
  "use strict";

  var TRACK_AUDIO =
    "https://storage.yandexcloud.net/cpeaudio/mastering%20c1/RfC1A_SB_Track%202.2.mp3";

  var PHRASE_ROWS = [
    {
      speaker: "Speaker 1",
      en: "take a more detached approach",
      ru: "взглянуть более отстранённо / с холодной головой",
      context:
        "Now I think that people with problems like ours should try and take a more detached approach.",
    },
    {
      speaker: "Speaker 1",
      en: "in the heat of the moment",
      ru: "сгоряча, на эмоциях",
      context:
        "You\u2019re going to regret it if you act in the heat of the moment.",
    },
    {
      speaker: "Speaker 2",
      en: "a no-hoper",
      ru: "безнадёжный человек, неудачник (разг.)",
      context: "I was a no-hoper at school, see.",
    },
    {
      speaker: "Speaker 2",
      en: "go with your gut feeling",
      ru: "довериться интуиции / внутреннему голосу",
      context:
        "if you\u2019re struggling to choose the right path for yourself, go with your gut feeling.",
    },
    {
      speaker: "Speaker 2",
      en: "do something out of spite",
      ru: "сделать что-то назло (вопреки)",
      context:
        "Choosing to go back into education wasn\u2019t easy, and I suspect I almost did it out of spite",
    },
    {
      speaker: "Speaker 4",
      en: "stuck in a rut",
      ru: "застрять в рутине / дне сурка",
      context:
        "I\u2019d felt stuck in a rut for a long time and I was looking for a way out.",
    },
    {
      speaker: "Speaker 4",
      en: "lay out a plan",
      ru: "подробно изложить, расписать план",
      context:
        "Once that plan had been laid out for us, I felt happier about going ahead with the café.",
    },
    {
      speaker: "Speaker 4",
      en: "go ahead with something",
      ru: "дать ход чему-то, решиться и начать делать",
      context:
        "Once that plan had been laid out for us, I felt happier about going ahead with the café.",
    },
    {
      speaker: "Speaker 5",
      en: "sift through a heap of\u2026",
      ru: "перелопатить кучу\u2026",
      context:
        "you\u2019ve got to sift through a heap of articles, find out what you need to know, and then make the right choice for yourself.",
    },
    {
      speaker: "Speaker 5",
      en: "be less than impressed",
      ru: "быть, мягко говоря, не в восторге (брит. understatement)",
      context:
        "Plus the senior partners will be less than impressed with your performance.",
    },
    {
      speaker: "Speaker 5",
      en: "opt to do something",
      ru: "сделать выбор в пользу чего-то, решить (чуть более формальный синоним choose)",
      context:
        "So, eventually, I opted to cut processed food out of my diet as a way of boosting my energy levels",
    },
    {
      speaker: "Speaker 5",
      en: "cut something out of my diet",
      ru: "исключить что-то из рациона",
      context:
        "I opted to cut processed food out of my diet as a way of boosting my energy levels",
    },
    {
      speaker: "Speaker 5",
      en: "quite the challenge",
      ru: "то ещё испытание, задачка не из лёгких",
      context:
        "even though I knew it would be quite the challenge!",
    },
  ];

  var SPEAK2 = {
    groups: [
      {
        title: "A time when something changed",
        kicker: "SPEAK 2 \u00b7 Pair work \u00b7 Track 2.2",
        questions: [
          "Talk to your partner about a time in your life when something changed.",
          "What were the reasons for the change?",
          "How easy or difficult was it?",
          "How did you feel before and afterwards?",
          "How did other people react?",
          "What were the consequences of the change?",
          "Did you act in the heat of the moment, or try to take a more detached approach?",
          "Did you go with your gut feeling, or sift through a heap of information first?",
        ],
      },
    ],
  };

  var SPEAKERS = [
    {
      id: "sp1",
      letter: "1",
      label: "Speaker 1 \u00b7 Difficult decisions",
      speaking: SPEAK2,
    },
    {
      id: "sp2",
      letter: "2",
      label: "Speaker 2 \u00b7 Difficult decisions",
    },
    {
      id: "sp3",
      letter: "3",
      label: "Speaker 3 \u00b7 Difficult decisions",
    },
    {
      id: "sp4",
      letter: "4",
      label: "Speaker 4 \u00b7 Difficult decisions",
    },
    {
      id: "sp5",
      letter: "5",
      label: "Speaker 5 \u00b7 Difficult decisions",
    },
  ];

  function phrasesForSpeaker(name) {
    return PHRASE_ROWS.filter(function (r) {
      return r.speaker === name;
    }).map(function (r) {
      return {
        en: r.en,
        ru: r.ru,
        context: r.context,
        group: name,
      };
    });
  }

  SPEAKERS[0].phrases = phrasesForSpeaker("Speaker 1");
  SPEAKERS[1].phrases = phrasesForSpeaker("Speaker 2");
  SPEAKERS[2].phrases = phrasesForSpeaker("Speaker 3");
  SPEAKERS[3].phrases = phrasesForSpeaker("Speaker 4");
  SPEAKERS[4].phrases = phrasesForSpeaker("Speaker 5");

  function discussionBlockPlain(speakerIndex) {
    var sp = SPEAKERS[speakerIndex];
    if (!sp || !sp.speaking || !sp.speaking.groups || !sp.speaking.groups.length) {
      return "No discussion prompts for this speaker \u2014 try Speaker 1 for SPEAK 2 pair work.";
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
    var parts = ["Pair work \u2014 Listening Part 4 \u00b7 Track 2.2", ""];
    parts.push(discussionBlockPlain(0));
    return parts.join("\n");
  }

  function discussionPlainCurrent(speakerIndex) {
    var head = "Pair work \u2014 Listening Part 4 \u00b7 Track 2.2\n\n";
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

  W.MC1_U2_LISTENING_P4_TRACK22_LEXIS = {
    phrases: PHRASE_ROWS,
    speakers: SPEAKERS,
    drawerSpeakers: drawerSpeakers,
    discussionPlainAll: discussionPlainAll,
    discussionPlainCurrent: discussionPlainCurrent,
    trackAudio: TRACK_AUDIO,
    id: "mc1-u2-listen-p4-22",
    label: "Track 2.2 \u00b7 Difficult decisions",
  };
})(typeof window !== "undefined" ? window : globalThis);