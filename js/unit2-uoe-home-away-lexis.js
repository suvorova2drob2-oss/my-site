/**
 * CPE Unit 2 · Part 3 WF — Home away from home · Cool phrases.
 */
(function (W) {
  "use strict";

  var PHRASE_ROWS = [
    {
      en: "home away from home",
      ru: "второй дом, уют как дома (в поездке)",
      context: "HOME AWAY FROM HOME — home swapping for travellers.",
      tip: "Заголовок текста; идиома про комфорт чужого жилья.",
    },
    {
      en: "worth serious consideration",
      ru: "стоит серьёзно рассмотреть",
      context:
        "For some, home swapping may not be worth serious consideration, but there are many travellers who enjoy this type of budget holiday option every year.",
      tip: "Example (0): CONSIDER \u2192 consideration.",
    },
    {
      en: "budget holiday option",
      ru: "бюджетный вариант отдыха",
      context: "Many travellers enjoy this type of budget holiday option every year.",
      tip: "Полезно для Writing review / article.",
    },
    {
      en: "unprecedented growth",
      ru: "беспрецедентный рост",
      context: "Indeed, this trend is currently seeing unprecedented growth.",
      tip: "Gap 1: PRECEDENT \u2192 unprecedented (отрицательная приставка un-).",
    },
    {
      en: "home swapping",
      ru: "обмен домами",
      context:
        "Ideal for flexible travellers, home swapping circumvents the need to book hotels.",
      tip: "Ключевая тема текста; swapping = обмен без денег.",
    },
    {
      group: "Gap 2 · VENT",
      en: "circumvent the need to",
      ru: "обойти необходимость (что-то делать)",
      contrast: {
        en: "prevent the need to",
        ru: "не дать необходимости возникнуть",
      },
      context:
        "Ideal for flexible travellers, home swapping circumvents the need to book hotels.",
      tip: "Ответ gap 2: circumvents. Circumvent = найти обход, formal C2; prevent проще и нейтральнее.",
    },
    {
      en: "rave about",
      ru: "в восторгах расхваливать",
      context:
        "Avid home-swappers rave about the range of far-flung places they\u2019ve stayed in.",
      tip: "Rave about + object — сильнее than like / enjoy.",
    },
    {
      en: "far-flung places",
      ru: "далёкие уголки, отдалённые места",
      context: "They rave about the range of far-flung places they\u2019ve stayed in.",
      tip: "Gap 3: устойчивое прилагательное (через дефис).",
    },
    {
      en: "picturesque beachside villas",
      ru: "живописные виллы у моря",
      context:
        "People with picturesque beachside villas or swanky flats in the city centre invariably get first pick.",
      tip: "Gap 4: PICTURE \u2192 picturesque.",
    },
    {
      en: "swanky flats",
      ru: "шикарные / модные квартиры",
      context: "Picturesque beachside villas or swanky flats in the city centre.",
      tip: "Swanky = informal but C2-safe for stylish, expensive.",
    },
    {
      en: "get first pick of",
      ru: "первыми выбирать из",
      context: "They invariably get first pick of the available options.",
      tip: "First pick = приоритет при выборе обмена.",
    },
    {
      en: "compile a list",
      ru: "составить список",
      context:
        "To get started, compile a list of enticing details about your home to include on the house exchange site.",
      tip: "Gap 6: PILE \u2192 compile (не *pile a list* в этом значении).",
    },
    {
      en: "enticing details",
      ru: "заманчивые / привлекательные детали",
      context: "Compile a list of enticing details about your home.",
      tip: "Entice = склонить заинтересоваться.",
    },
    {
      en: "house exchange site",
      ru: "сайт обмена жильём",
      context: "Include enticing details on the house exchange site.",
      tip: "Синоним к home swapping platform.",
    },
    {
      en: "check the site periodically",
      ru: "регулярно проверять сайт",
      context: "After you have uploaded everything, check the site periodically for any new listings.",
      tip: "Gap 7: PERIOD \u2192 periodically.",
    },
    {
      en: "a potential swap",
      ru: "возможный вариант обмена",
      context: "Once you find a potential swap, be clear about your expectations.",
      tip: "Swap здесь = сделка обмена домами.",
    },
    {
      en: "pin down all the details",
      ru: "зафиксировать / прояснить все детали",
      context:
        "Agree on how to handle worst-case scenarios and pin down all the details before you leave.",
      tip: "Pin down = договориться чётко, без размытости.",
    },
    {
      en: "worst-case scenarios",
      ru: "сценарии «на худший случай»",
      context: "Agree on how to handle worst-case scenarios before you leave.",
      tip: "Gap 8: SCENE \u2192 scenarios; частая коллокация в деловом английском.",
    },
    {
      en: "hope for the best",
      ru: "надеяться на лучшее",
      context: "Then, all that is left is to hope for the best!",
      tip: "Финал текста; пара к worst-case scenarios.",
    },
  ];

  var SECTION = {
    id: "home-away",
    letter: "3",
    label: "Home away from home \u00b7 Part 3 WF",
  };

  SECTION.phrases = PHRASE_ROWS.map(function (r) {
    var row = {
      en: r.en,
      ru: r.ru,
      context: r.context,
      tip: r.tip,
    };
    if (r.group) row.group = r.group;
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

  W.U2_UOE_HOME_AWAY_LEXIS = {
    phrases: PHRASE_ROWS,
    speakers: [SECTION],
    drawerSpeakers: drawerSpeakers,
    id: "u2-uoe-p3-home-away",
    label: "Home away from home",
  };
})(typeof window !== "undefined" ? window : globalThis);