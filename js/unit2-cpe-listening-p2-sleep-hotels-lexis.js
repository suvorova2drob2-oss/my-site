/**
 * CPE Unit 2 · Workbook Listening Part 2 · Track 2 — Sleep Hotels · Cool phrases.
 */
(function (W) {
  "use strict";

  var TRACK_AUDIO =
    "https://storage.yandexcloud.net/cpeaudio/cpe/RF_C2_WB_Track%202.mp3";

  var PHRASE_ROWS = [
    {
      en: "nod off quickly",
      ru: "быстро заснуть",
      context:
        "Hotels prioritise a decent night\u2019s sleep, with innovative techniques to help you to nod off quickly and snooze soundly till morning.",
    },
    {
      en: "snooze soundly",
      ru: "крепко проспать / спать без пробуждений",
      context:
        "Innovative techniques to help you to nod off quickly and snooze soundly till morning.",
    },
    {
      en: "drift off",
      ru: "постепенно заснуть, уйти в сон",
      context:
        "The hotel must offer a wide range of additional services to help its guests to drift off, from foot massages to herbal tea.",
    },
    {
      en: "kip",
      ru: "вздремнуть, поспать (разг.)",
      context:
        "That\u2019ll be a welcome change for anyone who\u2019s tried to kip in a regular hotel.",
    },
    {
      en: "needless luxury",
      ru: "ненужная роскошь, пустая прихоть",
      context:
        "Sleep was scorned by high-achievers as a needless luxury when they should be working or networking.",
    },
    {
      en: "be scorned by high-achievers",
      ru: "презираться / обесцениваться успешными людьми",
      context:
        "After decades of being scorned by high-achievers as a needless luxury when they should be working or networking.",
    },
    {
      en: "in a nutshell",
      ru: "короче говоря, если в двух словах",
      context:
        "In a nutshell, if you\u2019re not getting enough sleep, you\u2019re making yourself ill.",
    },
    {
      en: "get away with it for a while",
      ru: "какое-то время сходить с рук / обойтись без последствий",
      context:
        "You might get away with it for a while, but you\u2019ll pay the price in the end.",
    },
    {
      en: "not to put too fine a point on it",
      ru: "прямо скажем, говоря без обиняков",
      context:
        "Not to put too fine a point on it, the longer you sleep, the longer you\u2019ll live, all other things being equal.",
    },
    {
      en: "communal areas",
      ru: "общие зоны отеля (лобби, коридоры и т.д.)",
      context:
        "High-tech soundproofing to keep the noises from the street \u2013 and from the hotel\u2019s communal areas \u2013 out of your ears.",
    },
    {
      en: "soundproofed walls, top-notch double-glazing and solid, tight-sealing doors",
      ru: "звукоизолированные стены, отличное стеклопакетное остекление и плотно закрывающиеся двери",
      context:
        "We\u2019re talking about soundproofed walls, top-notch double-glazing and solid, tight-sealing doors.",
    },
    {
      en: "fluffy duvet",
      ru: "пушистое одеяло",
      context: "Do you prefer a light and fluffy duvet?",
    },
    {
      en: "weighted blanket",
      ru: "утяжелённое одеяло",
      context: "Do you need to be constrained by a weighted blanket?",
    },
    {
      en: "scented pillow mist",
      ru: "ароматический спрей для подушки",
      context:
        "From foot massages to herbal tea, and from whale music to scented pillow mist.",
    },
    {
      en: "sleep inducements",
      ru: "средства / ритуалы, помогающие заснуть",
      context:
        "If, in spite of all these sleep inducements you\u2019re still unable to nod off, it could well be a sign of an underlying medical condition.",
    },
    {
      en: "underlying medical condition",
      ru: "скрытое / не диагностированное заболевание",
      context:
        "It could well be a sign of an underlying medical condition, be it severe stress, insomnia, sleep apnoea or restless leg syndrome.",
    },
    {
      en: "restless leg syndrome",
      ru: "синдром беспокойных ног",
      context:
        "An underlying medical condition, be it severe stress, insomnia, sleep apnoea or restless leg syndrome.",
    },
    {
      en: "pamper their guests",
      ru: "баловать гостей, устраивать им «спа-уход»",
      context:
        "It\u2019s vital for sleep hotels to provide medical consultations beyond simply pampering their guests.",
    },
    {
      en: "don\u2019t dismiss sleep tourism",
      ru: "не списывайте со счетов sleep tourism",
      context:
        "In other words, don\u2019t dismiss sleep tourism as the latest fad designed to extract as much cash as possible out of affluent tourists.",
    },
    {
      en: "extract as much cash as possible out of affluent tourists",
      ru: "выжать как можно больше денег из состоятельных туристов",
      context:
        "Don\u2019t dismiss sleep tourism as the latest fad designed to extract as much cash as possible out of affluent tourists.",
    },
  ];

  var SECTION = {
    id: "podcast",
    letter: "1",
    label: "Sleep Hotels \u00b7 Workbook Track 2",
  };

  SECTION.phrases = PHRASE_ROWS.map(function (r) {
    return {
      en: r.en,
      ru: r.ru,
      context: r.context,
      group: SECTION.label,
    };
  });

  /** Verbatim fragments from transcriptParagraphs HTML (entities). */
  var TRANSCRIPT_HIGHLIGHT_CHUNKS = [
    "nod off quickly",
    "snooze soundly till morning",
    "being scorned by high-achievers as a needless luxury",
    "needless luxury",
    "In a nutshell",
    "get away with it for a while",
    "Not to put too fine a point on it",
    "communal areas",
    "tried to kip",
    "soundproofed walls",
    "top-notch",
    "double-glazing",
    "tight-sealing doors",
    "fluffy duvet",
    "weighted blanket",
    "help its guests to drift off",
    "whale music",
    "scented pillow mist",
    "sleep inducements",
    "underlying medical condition",
    "restless leg syndrome",
    "pampering their guests",
    "don&rsquo;t dismiss sleep tourism",
    "extract as much cash as possible out of affluent tourists",
    "life-changing",
    "experience for those who are struggling",
  ];

  function highlightTranscriptHtml(html) {
    var hl = W.U2_COOL_PHRASE_HIGHLIGHT;
    if (!hl) return html;
    return hl.wrapChunks(html, TRANSCRIPT_HIGHLIGHT_CHUNKS);
  }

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

  W.CPE_U2_LISTENING_P2_SLEEP_HOTELS_LEXIS = {
    speakers: [SECTION],
    drawerSpeakers: drawerSpeakers,
    highlightTranscriptHtml: highlightTranscriptHtml,
    trackAudio: TRACK_AUDIO,
    id: "u2-cpe-listen-p2-sleep-hotels",
    label: "Workbook Track 2 \u00b7 Sleep Hotels",
  };
})(typeof window !== "undefined" ? window : globalThis);