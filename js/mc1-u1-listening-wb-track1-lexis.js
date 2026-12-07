/**
 * Mastering C1 · Unit 1 · Workbook · Listening Part 1 · Track 1 — Cool phrases.
 * window.MC1_U1_LISTENING_WB_TRACK1_LEXIS
 */
(function (W) {
  "use strict";

  var TRACK_AUDIO =
    "https://storage.yandexcloud.net/cpeaudio/mastering%20c1/RfC1A_WB_Track%201.mp3";

  var PHRASE_ROWS = [
    {
      extract: "Extract 1",
      en: "apprehensive",
      ru: "испытывающий тревогу, опасение перед будущим событием (C1; более точный синоним nervous/worried)",
      context: "before I started applying, I was pretty apprehensive",
    },
    {
      extract: "Extract 1",
      en: "come across well on paper",
      ru: "производить хорошее впечатление по документам / в резюме (в противовес личному общению на собеседовании)",
      context: "once I got all my details and qualifications down, I reckon I come across quite well on paper",
    },
    {
      extract: "Extract 1",
      en: "my heart wasn\u2019t in it",
      ru: "душа не лежала к этому, не было искреннего интереса",
      context: "I visited lots of websites and saw a few positions that I was qualified for but realised my heart just wasn\u2019t in it",
    },
    {
      extract: "Extract 1",
      en: "take (something) to the next level",
      ru: "вывести на новый уровень",
      context: "What I really want to do is carry on with this, you know, take it to the next level, do a postgrad or something",
    },
    {
      extract: "Extract 1",
      en: "be bought out (of a firm)",
      ru: "получить выкуп за свою долю в компании (когда партнёры выкупают долю совладельца, и он выходит из бизнеса)",
      context: "And now Dad\u2019s been bought out of the firm, I really think it\u2019s my best option",
    },
    {
      extract: "Extract 2",
      en: "hordes of people",
      ru: "толпы, полчища людей (разговорный усилитель)",
      context: "you go to some of these things and there are just hordes of people, all the best presentations are full",
    },
    {
      extract: "Extract 2",
      en: "draw someone out (on something)",
      ru: "разговорить кого-либо, вытянуть из человека более подробные мысли или пояснения",
      context: "I\u2019d have loved more time to probe the speakers, to draw them out on some of the ideas they\u2019d put forward",
    },
    {
      extract: "Extract 2",
      en: "a no-show",
      ru: "человек, который не явился (не пришёл на встречу, рейс или выступление без предупреждения)",
      context: "quite often with conferences, a number of speakers pull out as the event approaches, but there wasn\u2019t a single no-show this time",
    },
    {
      extract: "Extract 3",
      en: "out of keeping with (something)",
      ru: "не гармонирующий с чем-то, выбивающийся из общего стиля/характера (C1\u2013C2)",
      context: "The emphasis on apartment blocks is questionable, though \u2013 it\u2019s out of keeping with the city\u2019s character",
    },
    {
      extract: "Extract 3",
      en: "water down (something)",
      ru: "размыть, ослабить, сделать менее выраженным (изначально \u2014 \u00abразбавить водой\u00bb)",
      context: "But within the city itself I think it might water down our sense of who we are",
    },
  ];

  var SPEAKERS = [
    {
      id: "ex1",
      letter: "1",
      label: "Extract 1 · Applying for jobs",
      speaking: {
        groups: [
          {
            title: "\u041a\u0430\u0440\u044c\u0435\u0440\u0430 \u0438 \u043f\u043e\u0438\u0441\u043a \u0441\u0435\u0431\u044f",
            kicker: "Extract 1 \u00b7 Pair discussion",
            questions: [
              "Do you think you come across better on paper (in a CV or cover letter) or in person during an interview? Why?",
              "Have you ever put off making an important decision or applying for something simply because your heart wasn\u2019t in it?",
              "Do you believe in the idea of an overnight success, or is it always a myth hiding years of invisible work?",
            ],
          },
        ],
      },
    },
    {
      id: "ex2",
      letter: "2",
      label: "Extract 2 · Conference",
      speaking: {
        groups: [
          {
            title: "\u041e\u0431\u0443\u0447\u0435\u043d\u0438\u0435, \u043a\u043e\u043d\u0444\u0435\u0440\u0435\u043d\u0446\u0438\u0438 \u0438 \u043d\u0435\u0442\u0432\u043e\u0440\u043a\u0438\u043d\u0433",
            kicker: "Extract 2 \u00b7 Pair discussion",
            questions: [
              "When you attend a lecture, workshop, or webinar, do you prefer to sit back and listen, or do you like to probe the speakers and ask tough questions?",
              "Have you ever signed up for an event or a course and ended up giving it a miss because you realized they were overdoing it with the schedule or theory?",
              "How frustrating do you find no-shows in your work or personal life (e.g., when someone pulls out of a meeting or plans at the last minute)?",
            ],
          },
        ],
      },
    },
    {
      id: "ex3",
      letter: "3",
      label: "Extract 3 · City expansion",
      speaking: {
        groups: [
          {
            title: "\u0420\u0430\u0437\u0432\u0438\u0442\u0438\u0435 \u0433\u043e\u0440\u043e\u0434\u043e\u0432 \u0438 \u0441\u043e\u0445\u0440\u0430\u043d\u0435\u043d\u0438\u0435 \u0438\u0434\u0435\u043d\u0442\u0438\u0447\u043d\u043e\u0441\u0442\u0438",
            kicker: "Extract 3 \u00b7 Pair discussion",
            questions: [
              "In your hometown or current city, are there any new buildings or modern projects that feel completely out of keeping with the city\u2019s character?",
              "Do you agree that rapid urban expansion and tourism inevitably water down a city\u2019s sense of identity, or can a city grow without losing its soul?",
            ],
          },
        ],
      },
    },
  ];

  function phrasesForExtract(name) {
    return PHRASE_ROWS.filter(function (r) {
      return r.extract === name;
    }).map(function (r) {
      return { en: r.en, ru: r.ru, context: r.context, group: name };
    });
  }

  SPEAKERS[0].phrases = phrasesForExtract("Extract 1");
  SPEAKERS[1].phrases = phrasesForExtract("Extract 2");
  SPEAKERS[2].phrases = phrasesForExtract("Extract 3");

  function discussionBlockPlain(speakerIndex) {
    var sp = SPEAKERS[speakerIndex];
    if (!sp || !sp.speaking || !sp.speaking.groups || !sp.speaking.groups.length) {
      return "";
    }
    var g = sp.speaking.groups[0];
    var lines = [speakerIndex + 1 + ". " + g.title + " (Extract " + sp.letter + ")"];
    var qs = g.questions || [];
    var i;
    for (i = 0; i < qs.length; i++) {
      lines.push("\u2022 " + qs[i]);
    }
    return lines.join("\n");
  }

  function discussionPlainAll() {
    var parts = ["Pair work \u2014 Workbook Listening Part 1 \u00b7 Track 1", ""];
    var i;
    for (i = 0; i < SPEAKERS.length; i++) {
      if (i > 0) parts.push("");
      parts.push(discussionBlockPlain(i));
    }
    return parts.join("\n");
  }

  function discussionPlainCurrent(speakerIndex) {
    var head = "Pair work \u2014 Workbook Listening Part 1 \u00b7 Track 1\n\n";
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

  W.MC1_U1_LISTENING_WB_TRACK1_LEXIS = {
    phrases: PHRASE_ROWS,
    speakers: SPEAKERS,
    drawerSpeakers: drawerSpeakers,
    discussionPlainAll: discussionPlainAll,
    discussionPlainCurrent: discussionPlainCurrent,
    trackAudio: TRACK_AUDIO,
    id: "mc1-u1-listen-wb-t1",
    label: "Workbook Track 1 · Listening Part 1",
  };
})(typeof window !== "undefined" ? window : globalThis);