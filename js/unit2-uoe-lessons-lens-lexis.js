/**
 * CPE Unit 2 · Use of English Part 2 — Lessons from behind the lens · Cool phrases.
 */
(function (W) {
  "use strict";

  var PHRASE_ROWS = [
    {
      en: "fall short of",
      ru: "не дотянуть до, не достичь (цели, стандарта)",
      context:
        "Although wildlife photographer Robin Moore\u2019s 2017 photograph of some of the world\u2019s rarest iguanas (0) FELL short of winning him the Wildlife Photographer of the Year, its influence was extremely wide reaching.",
      tip: "Часто перед существительным или -ing: fell short of winning / fall short of expectations.",
    },
    {
      en: "wide-reaching",
      ru: "далеко идущий, широкий (о влиянии)",
      context: "Its influence was extremely wide reaching.",
      tip: "Можно и через дефис (wide-reaching), и раздельно, как в тексте.",
    },
    {
      en: "little did he know",
      ru: "и он не подозревал, что\u2026",
      context:
        "When Robin set off to photograph the iguanas, little did he know the power the image would come to have.",
      tip: "Инверсия после Little: Little did + подлежащее + глагол (как в gap 1).",
    },
    {
      en: "the future looked bleak",
      ru: "перспективы выглядели мрачно",
      context:
        "Threatened by government plans to allow construction in their forest habitat on Great Goat Island off Jamaica\u2019s southern coast, the iguanas\u2019 future looked bleak.",
      tip: "Bleak = безрадостный; типичная оценка ситуации в академическом стиле.",
    },
    {
      en: "a change of heart",
      ru: "передумать, сменить решение / позицию",
      context:
        "This remarkable change of heart came largely thanks to the exposure the photograph received online.",
      tip: "Не только про эмоции \u2014 часто про отмену планов или новую политику.",
    },
    {
      en: "thanks to",
      ru: "благодаря",
      context:
        "This remarkable change of heart came largely thanks to the exposure the photograph received online.",
      tip: "В gap 4 подойдут largely / mainly / chiefly \u2014 усилители перед thanks to.",
    },
    {
      en: "the plight of",
      ru: "бедственное положение (кого-то)",
      context:
        "A short film highlighting the plight of the endangered reptiles contributed to the campaign, too.",
      tip: "Устойчиво: the plight of + существительное (gap 5 \u2014 of).",
    },
    {
      en: "a fund-raising tool",
      ru: "средство для сбора средств",
      context:
        "This was used as a fund-raising tool by charities to have the islands designated as a nature reserve.",
      tip: "Fund-raising (BrE) = fundraising; tool здесь = инструмент кампании.",
    },
    {
      en: "have something designated as",
      ru: "добиться официального статуса (заповедник и т.п.)",
      context:
        "Charities used the film as a fund-raising tool to have the islands designated as a nature reserve.",
      tip: "Causative have/get + object + past participle (gap 6: have / get).",
    },
    {
      en: "not surprisingly",
      ru: "неудивительно, что",
      context:
        "Not surprisingly, there was great relief at the news across all sections of the community.",
      tip: "В начале предложения с запятой; в gap 7 \u2014 Not.",
    },
    {
      en: "thrive again",
      ru: "снова процветать, хорошо прижиться",
      context:
        "Conservationists are optimistic that these creatures will thrive again now that they are left alone in their new home.",
      tip: "Thrive сильнее survive \u2014 не просто выжить, а расцвести.",
    },
    {
      en: "provided that / now that",
      ru: "при условии что / теперь, когда",
      context:
        "Conservationists are optimistic that these creatures will thrive again provided that they are left alone in their new home.",
      tip: "Gap 8: now that / provided that / assuming that + clause.",
    },
  ];

  var SECTION = {
    id: "lessons-lens",
    letter: "2",
    label: "Lessons from behind the lens \u00b7 Part 2 open cloze",
  };

  SECTION.phrases = PHRASE_ROWS.map(function (r) {
    return {
      en: r.en,
      ru: r.ru,
      context: r.context,
      tip: r.tip,
    };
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

  W.U2_UOE_LESSONS_LENS_LEXIS = {
    phrases: PHRASE_ROWS,
    speakers: [SECTION],
    drawerSpeakers: drawerSpeakers,
    id: "u2-uoe-p2-lessons-lens",
    label: "Lessons from behind the lens",
  };
})(typeof window !== "undefined" ? window : globalThis);