/**
 * CPE Unit 2 · Use of English Part 1 — Another world (Comic-Con) · Cool phrases.
 */
(function (W) {
  "use strict";

  var PHRASE_ROWS = [
    {
      en: "play host to",
      ru: "принимать у себя, быть площадкой для",
      context:
        "Comic-Cons frequently play host to the casts of popular films and TV shows.",
    },
    {
      en: "like gold dust",
      ru: "на вес золота, большая редкость",
      context:
        "Tickets to San Diego Comic-Con are like gold dust \u2014 many people miss out.",
    },
    {
      en: "beyond your wildest imagination",
      ru: "за пределами самого смелого воображения",
      context:
        "What you\u2019ll see in San Diego will be beyond your wildest imagination.",
    },
    {
      en: "by the sheer scale of",
      ru: "из-за огромного масштаба",
      context:
        "It would be easy to become overwhelmed by the sheer scale of the event.",
    },
    {
      en: "go (straight) out the window",
      ru: "пойти прахом (о планах)",
      context:
        "Often the best laid plans go straight out the window once inside.",
    },
    {
      en: "cut into any overambitious schedule plan",
      ru: "съедать (время) любого слишком плотного расписания",
      context:
        "Time in queues will most definitely cut into any overambitious schedule plan.",
    },
    {
      en: "die-hard fans",
      ru: "заядлые, преданные фанаты",
      context: "For both die-hard Comic-Con fans and newcomers alike.",
    },
    {
      en: "scratch the surface",
      ru: "лишь слегка коснуться темы, не углубляться",
      context:
        "You can only just scratch the surface of an event of this magnitude.",
    },
  ];

  /** Substrings as they appear in #elPassage after Part 1 render (gaps as (n)). */
  var PASSAGE_HIGHLIGHT_CHUNKS = [
    "plays host to",
    "tickets like gold",
    "beyond your <strong>(3)</strong> imagination",
    "overwhelmed by the <strong>(4)</strong> scale of the event",
    "go straight out the <strong>(5)</strong> once inside",
    "most definitely <strong>(6)</strong> into any overambitious schedule plan",
    "<strong>(7)</strong> Comic-Con fans",
    "only just <strong>(8)</strong> the surface",
  ];

  var SECTION = {
    id: "comiccon",
    letter: "1",
    label: "Another world \u00b7 Part 1 MC cloze",
  };

  SECTION.phrases = PHRASE_ROWS.map(function (r) {
    return { en: r.en, ru: r.ru, context: r.context };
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

  function highlightPassage(root) {
    var hl = W.U2_COOL_PHRASE_HIGHLIGHT;
    if (!hl || !root) return;
    root.innerHTML = hl.wrapChunks(root.innerHTML, PASSAGE_HIGHLIGHT_CHUNKS);
  }

  W.U2_UOE_ANOTHER_WORLD_LEXIS = {
    phrases: PHRASE_ROWS,
    speakers: [SECTION],
    drawerSpeakers: drawerSpeakers,
    highlightPassage: highlightPassage,
    id: "u2-uoe-p1-another-world",
    label: "Another world \u00b7 Comic-Con",
  };
})(typeof window !== "undefined" ? window : globalThis);