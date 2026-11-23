/**
 * CPE Unit 1 · Listening Part 1 · Track 1.1 — Cool phrases + Word Bank rows.
 * window.CPE_U1_LISTENING_P1_LEXIS
 */
(function (W) {
  "use strict";

  W.LEX_U1_LISTENING_P1_LABEL =
    "Listening Part 1 · Track 1.1 · Unit 1 (CPE)";

  W.LEX_U1_LISTENING_P1_EXTRACT_SPEAKERS = {
    "Extract 1": "Listening Part 1 · Track 1.1 · Extract 1 · Clothing",
    "Extract 2": "Listening Part 1 · Track 1.1 · Extract 2 · Jobs",
    "Extract 3": "Listening Part 1 · Track 1.1 · Extract 3 · Oral history"
  };

  W.u1CpeListeningP1ExtractSpeaker = function (extract) {
    var key = String(extract || "").trim();
    return (
      (W.LEX_U1_LISTENING_P1_EXTRACT_SPEAKERS &&
        W.LEX_U1_LISTENING_P1_EXTRACT_SPEAKERS[key]) ||
      W.LEX_U1_LISTENING_P1_LABEL
    );
  };

  var PHRASE_ROWS = [
    {
      extract: "Extract 1",
      en: "wardrobe choices encompass all that",
      sense:
        "Modern clothing choices include tradition, culture, and personal style — not just basics.",
      ru: "выбор одежды охватывает всё это",
      context:
        "But these days our wardrobe choices encompass all that plus a sense of fashion and personal style.",
      stickyHook: "encompass"
    },
    {
      extract: "Extract 1",
      en: "not to stray too much into jargon",
      sense: "A hedge to keep the explanation from getting too technical.",
      ru: "чтобы не углубляться в профессиональный жаргон",
      context:
        "Not to stray too much into jargon, but this is why we behaviour theorists call clothing an 'artefact of extended self'.",
      stickyHook: "jargon"
    },
    {
      extract: "Extract 1",
      en: "brand-conscious consumer",
      sense: "A shopper who pays close attention to labels and branding.",
      ru: "потребитель, придающий большое значение брендам",
      context:
        "most of us, in our own way, are becoming brand conscious consumers.",
      stickyHook: "consumers"
    },
    {
      extract: "Extract 1",
      en: "splurge on certain clothing brands",
      sense: "Spend heavily on particular labels, often for status.",
      ru: "раскошелиться на определённые бренды одежды",
      context:
        "We splurge on certain clothing brands because of their association with celebrities, subcultures or leisure activities",
      stickyHook: "splurge"
    },
    {
      extract: "Extract 1",
      en: "more often than not",
      sense: "In most cases; usually.",
      ru: "чаще всего, в большинстве случаев",
      context:
        "or, more often than not, as much as we are loath to admit it, to project a sense of having arrived",
      stickyHook: "often"
    },
    {
      extract: "Extract 1",
      en: "as much as we are loath to admit it",
      sense: "Even though we would prefer not to say it out loud.",
      ru: "как бы нам ни было неприятно это признавать",
      context:
        "or, more often than not, as much as we are loath to admit it, to project a sense of having arrived",
      stickyHook: "loath"
    },
    {
      extract: "Extract 1",
      en: "project a sense of having arrived",
      sense: "Signal socially that you have made it in life.",
      ru: "транслировать ощущение, что ты «состоялся»",
      context:
        "to project a sense of having arrived, mixed with a certain vibe of aspiration.",
      stickyHook: "project"
    },
    {
      extract: "Extract 1",
      en: "a certain vibe of aspiration",
      sense: "An atmosphere of upward striving or ambition.",
      ru: "определённый флер амбиций / стремления к лучшему",
      context:
        "mixed with a certain vibe of aspiration.",
      stickyHook: "vibe"
    },
    {
      extract: "Extract 2",
      en: "I'm not sure I'd go that far, but…",
      sense: "Soft disagreement before a milder alternative view.",
      ru: "не уверен, что я бы зашёл так далеко, но…",
      context: "I'm not sure I'd go that far, but I would say that jobs in general",
      stickyHook: "far"
    },
    {
      extract: "Extract 2",
      en: "tend to reinforce certain traits",
      sense: "Work habits usually strengthen particular sides of personality.",
      ru: "имеют свойство усиливать определённые черты",
      context: "jobs in general tend to reinforce certain traits.",
      stickyHook: "reinforce"
    },
    {
      extract: "Extract 2",
      en: "that mindset spills over into the rest of my life",
      sense: "The professional attitude bleeds into everyday situations.",
      ru: "этот образ мышления перетекает на всю остальную жизнь",
      context:
        "And it's not hard to see how that mindset spills over into the rest of my life.",
      stickyHook: "spills"
    },
    {
      extract: "Extract 2",
      en: "be better at compartmentalising things",
      sense: "Keep work worries separate from home life.",
      ru: "лучше разделять сферы жизни / раскладывать всё по полочкам",
      context: "If only I were a bit better at compartmentalising things.",
      stickyHook: "compartmentalising"
    },
    {
      extract: "Extract 2",
      en: "decent and upstanding",
      sense: "Morally respectable in ordinary life.",
      ru: "порядочные и уважаемые",
      context:
        "people who are decent and upstanding in their everyday lives",
      stickyHook: "upstanding"
    },
    {
      extract: "Extract 2",
      en: "what do you know?",
      sense: "Ironic surprise — and guess what happened next.",
      ru: "и что бы вы думали? / представляете?",
      context:
        "And the next time I see them, what do you know? They've continued to neglect their teeth",
      stickyHook: "know"
    },
    {
      extract: "Extract 2",
      en: "instil particular habits of mind",
      sense: "Train you into fixed ways of thinking.",
      ru: "привить определённые ментальные привычки",
      context: "Instilled particular habits of mind.",
      stickyHook: "Instilled"
    },
    {
      extract: "Extract 3",
      en: "discover someone has sprouted up",
      sense: "Realise the child has grown taller — suddenly.",
      ru: "обнаружить, что кто-то резко вырос",
      context:
        "discovers I've sprouted up.",
      stickyHook: "sprouted"
    },
    {
      extract: "Extract 3",
      en: "only touch on major events",
      sense: "Mention big milestones briefly — without depth.",
      ru: "лишь поверхностно затрагивать крупные события",
      context:
        "Traditional history courses usually only touch on major events",
      stickyHook: "touch"
    },
    {
      extract: "Extract 3",
      en: "avoid the sort of sweeping generalisations",
      sense: "Stay clear of broad oversimplified claims about groups.",
      ru: "избежать своего рода огульных обобщений",
      context:
        "It helps avoid the sort of sweeping generalisations that reinforce prejudice",
      stickyHook: "sweeping"
    },
    {
      extract: "Extract 3",
      en: "reinforce prejudice",
      sense: "Strengthen existing biased assumptions.",
      ru: "подпитывать (усиливать) предрассудки",
      context:
        "sweeping generalisations that reinforce prejudice, stereotype people",
      stickyHook: "prejudice"
    },
    {
      extract: "Extract 3",
      en: "overlook key variables",
      sense: "Miss important factors that change the picture.",
      ru: "упускать из виду ключевые факторы",
      context:
        "stereotype people and overlook key variables in the historical context.",
      stickyHook: "overlook"
    }
  ];

  W.U1_CPE_LISTENING_P1_LEXIS_PLAIN =
    "It's true that clothing is a basic need, like food or water. But I think we can all agree it's become so much more than that. In today's world, the clothing we wear is a mirror that reflects who we think we are and who we want to be. But is that really new? Well, yes and no. Of course, clothing has always been meaningful. Traditionally, the clothes people wore symbolised cultural affiliations and values, age and ethnicity. But these days our wardrobe choices encompass all that plus a sense of fashion and personal style. Not to stray too much into jargon, but this is why we behaviour theorists call clothing an 'artefact of extended self'. And that's where brands come in, which I know is a particular focus of yours. Exactly. Thanks to globalisation and the internet, most of us, in our own way, are becoming brand conscious consumers. We splurge on certain clothing brands because of their association with celebrities, subcultures or leisure activities – or, more often than not, as much as we are loath to admit it, to project a sense of having arrived, mixed with a certain vibe of aspiration. Are you saying your job defines you? I'm not sure I'd go that far, but I would say that jobs in general tend to reinforce certain traits. For example, as a news editor, I'm being trained every day to prioritise what's happening right now. At this moment. And it's not hard to see how that mindset spills over into the rest of my life. If only I were a bit better at compartmentalising things. Yeah, same here. Being a dentist, I'm so much less trusting than I used to be. Day after day, people who are decent and upstanding in their everyday lives, well, they cancel their appointments, saying something just came up. Sure it did. And when they do show up, they sit down and start lying to me straightaway about how much they've flossed. And the next time I see them, what do you know? They've continued to neglect their teeth, despite their promises. Being in this particular psychological environment for years, well, it's definitely affected me. Instilled particular habits of mind. Let me just read you a quotation from an oral history interview. It's from a man who as a child worked in the circus during the 19th century: 'Most children, their parents are proud when their kids grow. Not mine. One day my dad's measuring me for a new costume and discovers I've sprouted up. Oh my, does he curse. You see he's hoping I stay small, so it's easy to throw and catch me.' Memorable, isn't it? You see, it's one thing to read facts and figures about the lives of working-class children a century ago; it's quite another to hear about it from someone first-hand. In their own voice. In their own words. You see, at the end of the day, history consists of stories, and what stories get told and who gets to tell them is important. Traditional history courses usually only touch on major events – on the whos, whens and whats. Oral history brings depth to our understanding of the past, giving apparently peripheral characters a starring role. Through the exploration of their identities, we are drawn closer to their reality. And this tends to complicate the story a bit. It helps avoid the sort of sweeping generalisations that reinforce prejudice, stereotype people and overlook key variables in the historical context.";

  function ansFromRow(row) {
    var ctx = String(row.context || "");
    var en = String(row.en || "").trim();
    if (!en) return ctx;
    var low = ctx.toLowerCase();
    var needle = en.replace(/…/g, "").toLowerCase();
    if (needle && low.indexOf(needle) >= 0) {
      var idx = low.indexOf(needle);
      return ctx.slice(idx);
    }
    return ctx;
  }

  /** Sticky gap = one lexical hook from the Word Bank headword (not a random word from the sentence tail). */
  function u1StickyFromContext(ctx, gap) {
    var c = String(ctx || "").trim();
    var g = String(gap || "").trim();
    if (!c) {
      return { stickyBefore: "", stickyAnswer: g || "…", stickyAfter: "" };
    }
    if (!g) {
      return { stickyBefore: c + " ", stickyAnswer: "…", stickyAfter: "" };
    }
    var ix = c.toLowerCase().indexOf(g.toLowerCase());
    if (ix < 0) {
      return { stickyBefore: c + " ", stickyAnswer: g, stickyAfter: "" };
    }
    return {
      stickyBefore: c.slice(0, ix),
      stickyAnswer: c.slice(ix, ix + g.length),
      stickyAfter: c.slice(ix + g.length)
    };
  }

  W.U1_CPE_LISTENING_P1_LEXIS_GAME_ROWS = PHRASE_ROWS.map(function (row) {
    var hw = String(row.en || "").trim();
    var ans = ansFromRow(row);
    var sense = String(row.sense != null ? row.sense : "").trim();
    var ctxSent = String(row.context || "").trim();
    var hook = String(row.stickyHook || "").trim();
    var st = hook ? u1StickyFromContext(ctxSent, hook) : null;
    var out = {
      headword: hw,
      ans: ans,
      hint: sense || String(row.ru || ""),
      glossRu: String(row.ru || ""),
      group: String(row.extract || ""),
      tap: ans,
      contextSentence: ctxSent
    };
    if (st && st.stickyAnswer) {
      out.stickyAnswer = st.stickyAnswer;
      out.stickyBefore = st.stickyBefore;
      out.stickyAfter = st.stickyAfter;
    }
    return out;
  });

  var SPEAKERS = [
    { id: "ex1", letter: "1", label: "Extract 1 · Clothing" },
    { id: "ex2", letter: "2", label: "Extract 2 · Jobs" },
    { id: "ex3", letter: "3", label: "Extract 3 · Oral history" }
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

  function drawerSpeakers() {
    return SPEAKERS.map(function (sp) {
      return {
        id: sp.id,
        letter: sp.letter,
        label: sp.label,
        phrases: (sp.phrases || []).map(function (p) {
          return {
            en: p.en,
            ru: p.ru,
            context: p.context,
            group: p.group
          };
        })
      };
    });
  }

  W.u1CpeListeningP1LexPlainText = function () {
    return W.U1_CPE_LISTENING_P1_LEXIS_PLAIN || "";
  };

  W.CPE_U1_LISTENING_P1_LEXIS = {
    speakers: SPEAKERS,
    drawerSpeakers: drawerSpeakers,
    trackAudio:
      "https://storage.yandexcloud.net/cpeaudio/cpe/1/RF_C2_SB_Track%201.1.mp3",
    id: "u1-cpe-listen-p1",
    label: "Track 1.1 · Listening Part 1"
  };
})(typeof window !== "undefined" ? window : globalThis);