/**
 * Mastering C1 · Unit 1 · Reading Part 5 — Ambition article · Cool phrases.
 * window.MC1_U1_READING_AMBITION_LEXIS
 */
(function (W) {
  "use strict";

  var PHRASE_ROWS = [
    {
      group: "Paragraph 1 · Barriers",
      en: "hold someone back",
      ru: "сдерживать кого-либо, мешать развиваться или двигаться вперёд",
      context:
        "in many cases, it\u2019s because cultural and psychological barriers are holding us back",
    },
    {
      group: "Paragraph 1 · Barriers",
      en: "a rags-to-riches start-up",
      ru: "стартап, выросший «из грязи в князи» (стремительный успех с нуля)",
      context:
        "for every feature about a rags-to-riches start-up or Instagram-endorsed vision of a glamorous entrepreneurial lifestyle",
    },
    {
      group: "Paragraph 1 · Barriers",
      en: "burning inside someone",
      ru: "пылать внутри, страстно желать (об амбициях)",
      context:
        "the story of someone who hasn\u2019t achieved the ambition burning inside them",
    },
    {
      group: "Paragraph 2 · Research",
      en: "greatest asset",
      ru: "главный козырь, самое ценное качество или преимущество",
      context: "only 6% say that ambition is their greatest asset",
    },
    {
      group: "Paragraph 2 · Research",
      en: "aspire to (ambitions / something)",
      ru: "стремиться к чему-либо, мечтать о чём-то высоком",
      context: "people who aspire to their ambitions but lack the mindset and resources",
    },
    {
      group: "Paragraph 2 · Research",
      en: "bring (something) to light",
      ru: "воплотить в жизнь, реализовать (в тексте); досл. «пролить свет на что-то»",
      context: "lack the mindset and resources that could bring them to light",
    },
    {
      group: "Paragraph 3 · Dr Kladnitski",
      en: "be well versed in (something)",
      ru: "отлично разбираться в чём-либо, быть знатоком (C2)",
      context: "Dr Natalie Kladnitski is well versed in this dilemma",
    },
    {
      group: "Paragraph 3 · Dr Kladnitski",
      en: "musings (on something)",
      ru: "размышления, заметки (изысканнее thoughts)",
      context: "Her Healthy Business blog is filled with musings on the confidence, resilience and mindset needed in solo business",
    },
    {
      group: "Paragraph 3 · Dr Kladnitski",
      en: "emerge from nowhere",
      ru: "возникнуть на пустом месте, появиться из ниоткуда",
      context: "this feeling doesn\u2019t emerge from nowhere",
    },
    {
      group: "Paragraph 3 · Dr Kladnitski",
      en: "defy cultural and social norms",
      ru: "бросать вызов культурным и социальным нормам, идти против правил общества",
      context: "it\u2019s part of the fear of defying cultural and social norms",
    },
    {
      group: "Paragraph 4 · Confidence",
      en: "stem from",
      ru: "проистекать из, брать начало в чём-либо",
      context: "this lack of confidence stems from trying to break away from what might be the norm in your family",
    },
    {
      group: "Paragraph 4 · Confidence",
      en: "break away from (the norm)",
      ru: "отойти от привычного, порвать с устоявшимися правилами",
      context: "stems from trying to break away from what might be the norm in your family",
    },
    {
      group: "Paragraph 4 · Confidence",
      en: "pursue a particular path",
      ru: "идти по определённому пути, развиваться в выбранном направлении",
      context: "finding your own reasons for pursuing a particular path",
    },
    {
      group: "Paragraph 5 · Failure",
      en: "be lined with failure",
      ru: "быть усыпанным неудачами (как paved with gold)",
      context: "the path to success is often lined with failure",
    },
    {
      group: "Paragraph 5 · Failure",
      en: "ill-fated",
      ru: "злополучный, обречённый на провал (C1)",
      context: "Thomas Edison built ill-fated concrete houses before inventing the light bulb",
    },
    {
      group: "Paragraph 5 · Failure",
      en: "be ousted from (a company)",
      ru: "быть выдворенным, смещённым с должности",
      context: "Steve Jobs was famously ousted from Apple",
    },
    {
      group: "Paragraph 7 · Tall poppy",
      en: "tall poppy syndrome",
      ru: "«синдром высокого мака»: критикуют успешных, стараясь «срезать» до общего уровня",
      context:
        "there\u2019s also the issue of tall poppy syndrome, a cultural phenomenon in which people try to cut down others who might be focused on achievement",
    },
    {
      group: "Paragraph 7 · Tall poppy",
      en: "cut someone down",
      ru: "осадить, принизить, «подрезать крылья»",
      context: "people try to cut down others who might be focused on achievement",
    },
    {
      group: "Paragraph 8 · DOMUTS",
      en: "thwart (instincts / plans)",
      ru: "расстроить планы, помешать осуществлению, задушить на корню (C2)",
      context: "entrepreneurial instincts can be thwarted by financial considerations",
    },
    {
      group: "Paragraph 8 · DOMUTS",
      en: "resilience and grit",
      ru: "психологическая устойчивость и упорство (C1–C2)",
      context: "entrepreneurs need a combination of resilience and grit",
    },
    {
      group: "Paragraph 8 · DOMUTS",
      en: "juggle (a business alongside a day job)",
      ru: "жонглировать делами, совмещать несколько сложных задач",
      context:
        "Thea Mendes is an entrepreneur who juggles her small business, DOMUTS (doughnuts for dogs), alongside a day job and family",
    },
    {
      group: "Paragraph 8 · DOMUTS",
      en: "draw up a business plan",
      ru: "составить бизнес-план",
      context: "Stefanoff recently helped draw up a business plan to transform DOMUTS",
    },
    {
      group: "Paragraph 8 · DOMUTS",
      en: "map out scenarios",
      ru: "продумать / расписать возможные сценарии развития событий",
      context: "help Mendes map out scenarios before they unfolded",
    },
    {
      group: "Paragraph 8 · DOMUTS",
      en: "on the verge of (giving up)",
      ru: "на грани (того, чтобы сдаться)",
      context: "Mendes had been on the verge of giving up her fledgling business",
    },
    {
      group: "Paragraph 8 · DOMUTS",
      en: "fledgling business",
      ru: "молодой, только встающий на ноги бизнес (C2)",
      context: "on the verge of giving up her fledgling business",
    },
    {
      group: "Paragraph 8 · DOMUTS",
      en: "turn one\u2019s mindset around",
      ru: "полностью перестроить мышление, изменить настрой",
      context: "Crucially, it turned her mindset around",
    },
    {
      group: "Paragraph 9 · Self-efficacy",
      en: "come down to (a quality)",
      ru: "сводиться к (одному главному качеству)",
      context: "a success mindset comes down to a quality called self-efficacy",
    },
    {
      group: "Paragraph 9 · Self-efficacy",
      en: "self-efficacy",
      ru: "самоэффективность: вера в способность справляться с трудными задачами",
      context:
        "Self-efficacy is the belief in the capability you have to achieve something",
    },
  ];

  var DISCUSSION_QUESTIONS = [
    "Do you consider yourself more of a \"dreamer\" or a \"doer\"? What usually holds you back from turning an idea burning inside you into reality?",
    "Why do you think rags-to-riches stories on Instagram can sometimes thwart people's real ambitions rather than inspire them?",
    "Have you ever experienced or witnessed tall poppy syndrome in your culture, workplace, or school, where successful people get criticized and cut down just for standing out?",
    "Why is it so scary to break away from the norm in your family or friend group and pursue a particular path that nobody around you has tried before?",
    "Looking back, can you think of an ill-fated project or a mistake that initially felt like a disaster, but eventually helped turn your mindset around?",
    "Do you agree with Dr Kladnitski that confidence isn't an emotion, but a practical skill of knowing you can manage when you step into the unknown?",
    "When you are on the verge of giving up on a difficult task, does mapping out worst-case scenarios calm you down or make you more anxious?",
    "How realistic is it today to juggle a demanding day job alongside a fledgling side project without burning out?",
  ];

  var SPEAKER = {
    id: "ambition-article",
    letter: "R",
    label: "Ambition is not a dirty word · article",
    phrases: PHRASE_ROWS.map(function (r) {
      return {
        en: r.en,
        ru: r.ru,
        context: r.context,
        group: r.group,
      };
    }),
    speaking: {
      groups: [
        {
          title: "Dreamers, norms and self-efficacy",
          kicker: "Pair discussion · Work in pairs",
          questions: DISCUSSION_QUESTIONS,
        },
      ],
    },
  };

  function discussionPlainAll() {
    var lines = [
      "Pair work \u2014 Reading Part 5 \u00b7 Ambition is not a dirty word",
      "",
    ];
    var i;
    for (i = 0; i < DISCUSSION_QUESTIONS.length; i++) {
      lines.push("\u2022 " + DISCUSSION_QUESTIONS[i]);
    }
    return lines.join("\n");
  }

  function discussionPlainCurrent() {
    return discussionPlainAll();
  }

  function drawerSpeakers() {
    return [
      {
        id: SPEAKER.id,
        letter: SPEAKER.letter,
        label: SPEAKER.label,
        phrases: SPEAKER.phrases,
        speaking: SPEAKER.speaking,
      },
    ];
  }

  W.MC1_U1_READING_AMBITION_LEXIS = {
    phrases: PHRASE_ROWS,
    discussionQuestions: DISCUSSION_QUESTIONS,
    discussionPlainAll: discussionPlainAll,
    discussionPlainCurrent: discussionPlainCurrent,
    drawerSpeakers: drawerSpeakers,
    id: "mc1-u1-ambition",
    label: "Ambition is not a dirty word",
  };
})(typeof window !== "undefined" ? window : globalThis);