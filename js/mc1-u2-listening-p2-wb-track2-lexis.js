/**
 * Mastering C1 · Unit 2 · Workbook Listening Part 2 · Track 2 — Cool phrases.
 * window.MC1_U2_LISTENING_P2_WB_TRACK2_LEXIS
 */
(function (W) {
  "use strict";

  var TRACK_AUDIO =
    "https://storage.yandexcloud.net/cpeaudio/mastering%20c1/RfC1A_WB_Track%202.mp3";

  var PHRASE_ROWS = [
    {
      en: "how we got to where we are today",
      ru: "как мы пришли к тому, что имеем сегодня",
      context:
        "That\u2019ll give us a better idea of how we got to where we are today.",
    },
    {
      en: "fall out of love with (something)",
      ru: "разлюбить что-то, охладеть к чему-то",
      context:
        "By the end of the 19th century, photographers had fallen out of love with this approach.",
    },
    {
      en: "in the aftermath of (the war)",
      ru: "в период после\u2026, по следам\u2026 (обычно о тяжёлых событиях)",
      context:
        "In Europe, in the aftermath of the First World War, the 1920s were a period of great change and social transition.",
    },
    {
      en: "turn one\u2019s back on (traditional values)",
      ru: "отвернуться от (традиционных ценностей), отказаться от чего-то",
      context:
        "Throughout the 1920s, European photographers were turning their backs on traditional values.",
    },
    {
      en: "come of age",
      ru: "достичь зрелости, стать признанным явлением (photography really came of age)",
      context:
        "Now, according to some writers, photography really came of age in the 1960s and 70s.",
    },
    {
      en: "get a powerful emotional response",
      ru: "вызвать сильный эмоциональный отклик",
      context:
        "This was because photographers tried to get a powerful emotional response to their images, which was what other kinds of artists wanted too.",
    },
  ];

  var SECTION = {
    id: "presentation",
    letter: "1",
    label: "Student presentation \u00b7 How photography has changed \u00b7 WB Track 2",
    speaking: {
      groups: [
        {
          title: "Photography and change",
          kicker: "Pair or small group \u00b7 Workbook Track 2",
          questions: [
            "Do you think photography has come of age as an art form, or is it still mainly a tool for everyday life?",
            "Have you ever fallen out of love with a hobby, app, or style that you used to enjoy?",
            "When you look at news photos, do they get a powerful emotional response from you, or do you feel desensitized?",
            "Can you think of a time when society turned its back on traditional values in art, fashion, or technology?",
            "How would you explain how we got to where we are today with smartphone photography?",
            "In the aftermath of a major event in your country\u2019s history, did attitudes to media or images change noticeably?",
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
      "Pair or small group \u2014 Workbook Listening Part 2 \u00b7 Track 2\n\n" +
      discussionBlockPlain()
    );
  }

  function discussionPlainCurrent() {
    var head = "Pair or small group \u2014 Workbook Listening Part 2 \u00b7 Track 2\n\n";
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

  W.MC1_U2_LISTENING_P2_WB_TRACK2_LEXIS = {
    phrases: PHRASE_ROWS,
    speakers: [SECTION],
    drawerSpeakers: drawerSpeakers,
    discussionPlainAll: discussionPlainAll,
    discussionPlainCurrent: discussionPlainCurrent,
    trackAudio: TRACK_AUDIO,
    id: "mc1-u2-listen-p2-wb-t2",
    label: "Workbook Track 2 \u00b7 How photography has changed",
  };
})(typeof window !== "undefined" ? window : globalThis);