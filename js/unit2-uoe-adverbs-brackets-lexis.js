/**
 * CPE Unit 2 · Word formation — confusable adverbs (Ex. 1 pairs + workbook chunks).
 */
(function (W) {
  "use strict";

  var PHRASE_ROWS = [
    {
      group: "Confusable adverbs",
      en: "admirably",
      ru: "восхитительно, на славу (о результате)",
      contrast: {
        en: "admiringly",
        ru: "с восхищением (взгляд / слух)",
      },
      context:
        "Our kitchen staff coped admirably with the high demand of the holiday weekend.",
      tip: "Admirably = похвально справились; admiringly = слушали/смотрели с восхищением (gap 11 в 14-gap set).",
    },
    {
      group: "Confusable adverbs",
      en: "considerably",
      ru: "значительно, намного",
      contrast: {
        en: "considerately",
        ru: "внимательно, тактично",
      },
      context: "The considerably increased workload caused by flu-related absences.",
      tip: "Considerably = степень (how much); considerately = манера к людям (gap 2: treat them considerately).",
    },
    {
      group: "Confusable adverbs",
      en: "purposefully",
      ru: "целенаправленно, осмысленно",
      contrast: {
        en: "purposely",
        ru: "нарочно, умышленно",
      },
      context: "She assured journalists she would never purposefully deceive anyone.",
      tip: "Purposefully = с ясной целью; purposely = deliberately / on purpose (чаще негатив). Ex. 1 key: purposefully.",
    },
    {
      group: "Confusable adverbs",
      en: "spatially",
      ru: "в пространстве, по расположению",
      contrast: {
        en: "spaciously",
        ru: "просторно",
      },
      context: "Footballers who are spatially aware can assess the position of other players.",
      tip: "Spatially = geometry of space; spaciously = много места между объектами (gap 6: cabins spaciously arranged).",
    },
    {
      group: "Confusable adverbs",
      en: "confidentially",
      ru: "конфиденциально, между нами",
      contrast: {
        en: "confidently",
        ru: "уверенно",
      },
      context: "Pass the ball confidently with pinpoint accuracy.",
      tip: "Confidently = уверенность в действии (Ex. 1); confidentially = секрет, не для других (gap 12).",
    },
    {
      group: "Useful chunks",
      en: "homeward bound",
      ru: "в путь домой",
      context:
        "By the end of August, I was back in Normandy and homeward bound.",
      tip: "Homeward + bound (Ex. 3) — fixed travel phrase, not *homewards bound*.",
    },
    {
      group: "Useful chunks",
      en: "hurriedly",
      ru: "в спешке, на скорую руку",
      context:
        "Nothing would be last-minute or hurriedly arranged; everything was planned well in advance.",
      tip: "Hurry \u2192 hurriedly; контраст с methodically / in advance.",
    },
    {
      group: "Useful chunks",
      en: "suspended indefinitely",
      ru: "дисквалифицированы на неопределённый срок",
      context:
        "Both players have been suspended indefinitely. It is not known when \u2014 or indeed, if \u2014 they will return.",
      tip: "Indefinitely = без конечной даты; collocate suspended + indefinitely (Ex. 5).",
    },
    {
      group: "Useful chunks",
      en: "wholeheartedly agree",
      ru: "полностью согласиться",
      context:
        "The mayor said he wholeheartedly agreed with my concerns and would look into my proposal.",
      tip: "Wholeheartedly + agree — сильная поддержка идеи (Ex. 5).",
    },
  ];

  var SECTION = {
    id: "adverbs-brackets",
    letter: "WF",
    label: "Word formation \u00b7 adverbs \u00b7 Unit 2",
  };

  SECTION.phrases = PHRASE_ROWS.map(function (r) {
    var row = {
      group: r.group,
      en: r.en,
      ru: r.ru,
      context: r.context,
      tip: r.tip,
    };
    if (r.contrast) row.contrast = r.contrast;
    return row;
  });

  function drawerSpeakers() {
    return [
      {
        id: SECTION.id,
        letter: SECTION.letter,
        label: SECTION.label,
        phrases: SECTION.phrases,
      },
    ];
  }

  W.U2_UOE_ADVERBS_BRACKETS_LEXIS = {
    phrases: PHRASE_ROWS,
    speakers: [SECTION],
    drawerSpeakers: drawerSpeakers,
    id: "u2-uoe-adverbs-brackets",
    label: "Confusable adverbs",
  };
})(typeof window !== "undefined" ? window : globalThis);