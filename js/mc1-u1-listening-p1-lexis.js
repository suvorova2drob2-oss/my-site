/**
 * Mastering C1 · Unit 1 · Listening Part 1 · Track 1.1 — Cool phrases.
 * window.MC1_U1_LISTENING_P1_LEXIS
 */
(function (W) {
  "use strict";

  var TRACK_AUDIO =
    "https://storage.yandexcloud.net/cpeaudio/mastering%20c1/RfC1A_SB_Track%201.1.mp3";

  var PHRASE_ROWS = [
    {
      extract: "Extract 1",
      en: "be gutted",
      ru: "быть жутко расстроенным, убитым горем (разг., брит.)",
      context: "I was gutted that the home team didn\u2019t come out on top in the last game",
    },
    {
      extract: "Extract 1",
      en: "come out on top",
      ru: "одержать верх, победить, выйти победителем",
      context: "I was gutted that the home team didn\u2019t come out on top in the last game",
    },
    {
      extract: "Extract 1",
      en: "be overawed by the occasion",
      ru: "оробеть, растеряться от значимости события; не справиться с волнением",
      context: "you could tell they were overawed by the occasion",
    },
    {
      extract: "Extract 1",
      en: "backfire",
      ru: "обернуться против кого-либо, дать обратный эффект, выйти боком",
      context: "Giving the novices a chance was a very poor decision on the part of the manager, and it backfired",
    },
    {
      extract: "Extract 1",
      en: "be set on doing something",
      ru: "быть твёрдо настроенным сделать что-то, упереться рогом",
      context: "if it\u2019s true, they\u2019re set on offering their skills to the highest bidder",
    },
    {
      extract: "Extract 1",
      en: "to the highest bidder",
      ru: "тому, кто больше заплатит (на аукционе)",
      context: "they\u2019re set on offering their skills to the highest bidder",
    },
    {
      extract: "Extract 1",
      en: "have no regard for",
      ru: "совершенно не считаться с кем-то/чем-то, не проявлять уважения",
      context: "They\u2019ve got no regard for their fans, apparently",
    },
    {
      extract: "Extract 1",
      en: "stir things up",
      ru: "нагнетать обстановку, мутить воду, раздувать скандал/сплетни",
      context: "You have to wonder whether the newspapers are just stirring things up",
    },
    {
      extract: "Extract 1",
      en: "for the big bucks",
      ru: "ради больших денег / длинного рубля (разг.)",
      context: "if these players are quitting and going overseas for the big bucks",
    },
    {
      extract: "Extract 1",
      en: "go down that route",
      ru: "пойти по этому пути, выбрать такой вариант действий",
      context: "They wouldn\u2019t be the first go down that route",
    },
    {
      extract: "Extract 2",
      en: "get a kick out of something",
      ru: "получать кайф, огромное удовольствие или заряд адреналина (разг.)",
      context: "I guess we did get a kick out of it \u2026 that people had voted for us",
    },
    {
      extract: "Extract 2",
      en: "be up for an award",
      ru: "быть номинированным на награду, претендовать на приз",
      context: "we were up for the same award as some really big names",
    },
    {
      extract: "Extract 2",
      en: "big names",
      ru: "громкие имена, звёзды первой величины, знаменитости",
      context: "we were up for the same award as some really big names",
    },
    {
      extract: "Extract 2",
      en: "keep a low profile",
      ru: "не привлекать к себе внимания, держаться в тени, не светиться",
      context: "Seriously, I\u2019d rather we keep a low profile, and get on with making decent music people can connect with",
    },
    {
      extract: "Extract 2",
      en: "get on with (doing) something",
      ru: "продолжать заниматься своим делом, спокойно делать свою работу",
      context: "I\u2019d rather we keep a low profile, and get on with making decent music people can connect with",
    },
    {
      extract: "Extract 2",
      en: "a burning ambition",
      ru: "страстное, жгучее желание / амбиция",
      context: "Some groups might have a burning ambition to be on top \u2013 to get maximum publicity",
    },
    {
      extract: "Extract 3",
      en: "call it quits",
      ru: "завязать, сдаться, остановиться на достигнутом (разг.)",
      context: "I only made it to 35, and then I had to call it quits",
    },
    {
      extract: "Extract 3",
      en: "be absolutely starving",
      ru: "быть жутко голодным (усиление hungry)",
      context: "I was absolutely starving and I was about to pass out",
    },
    {
      extract: "Extract 3",
      en: "pass out",
      ru: "упасть в обморок, отключиться",
      context: "I was absolutely starving and I was about to pass out",
    },
    {
      extract: "Extract 3",
      en: "give someone a hard time (about something)",
      ru: "пилить кого-то, придираться, устраивать взбучку, осуждать",
      context: "But no-one\u2019s giving me a hard time about it",
    },
    {
      extract: "Extract 3",
      en: "pay up",
      ru: "раскошелиться, выплатить обещанное (часто с неохотой)",
      context: "And I think my sponsors might all pay up anyway",
    },
    {
      extract: "Extract 3",
      en: "take up the challenge",
      ru: "принять вызов",
      context: "Next year, I\u2019ll definitely take up the challenge again and see it through to the end",
    },
    {
      extract: "Extract 3",
      en: "see it through (to the end)",
      ru: "довести дело до самого конца (несмотря на трудности)",
      context: "I\u2019ll definitely take up the challenge again and see it through to the end",
    },
    {
      extract: "Extract 3",
      en: "hardly an ordeal",
      ru: "едва ли это можно назвать суровым испытанием",
      context: "Your phone? That\u2019s hardly an ordeal",
    },
    {
      extract: "Extract 3",
      en: "go the distance",
      ru: "дойти до конца, выдержать всю дистанцию",
      context: "at least I managed to go the distance",
    },
    {
      extract: "Extract 3",
      en: "that's beside the point",
      ru: "это не относится к делу, это не суть важно",
      context: "I suppose I did have access to my tablet \u2013 but that\u2019s beside the point",
    },
  ];

  var SPEAKERS = [
    {
      id: "ex1",
      letter: "1",
      label: "Extract 1 · Sports team",
      speaking: {
        groups: [
          {
            title: "Sports & Loyalty",
            kicker: "Pair discussion",
            questions: [
              "Have you ever been gutted when your favourite team or athlete didn't come out on top? (gutted = extremely disappointed; come out on top = win)",
              "Do you think athletes should stay loyal to their local clubs, or is it fine if they leave for the big bucks and sell their skills to the highest bidder? (for the big bucks = for a lot of money; to the highest bidder = to whoever pays the most)",
            ],
          },
        ],
      },
    },
    {
      id: "ex2",
      letter: "2",
      label: "Extract 2 · Musician",
      speaking: {
        groups: [
          {
            title: "Fame & Success",
            kicker: "Pair discussion",
            questions: [
              "If you were a famous musician or actor, would you prefer to keep a low profile or do you have a burning ambition to get maximum publicity? (keep a low profile = avoid attracting attention; burning ambition = a very strong desire to succeed)",
              "What is something simple in your daily life that you always get a kick out of? (get a kick out of = get a lot of pleasure or excitement from)",
            ],
          },
        ],
      },
    },
    {
      id: "ex3",
      letter: "3",
      label: "Extract 3 · Fundraising",
      speaking: {
        groups: [
          {
            title: "Challenges & Willpower",
            kicker: "Pair discussion",
            questions: [
              "Have you ever taken up a tough challenge (like a diet, a marathon, or a digital detox) and managed to see it through to the end, or did you have to call it quits halfway? (see it through = continue until it is finished; call it quits = stop doing something / give up)",
              "Would giving up your smartphone for 40 hours be a real ordeal for you, or would you easily go the distance? (ordeal = a very unpleasant or painful experience; go the distance = survive/complete the whole process)",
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
    var parts = ["Pair work \u2014 Listening Part 1 \u00b7 Track 1.1", ""];
    var i;
    for (i = 0; i < SPEAKERS.length; i++) {
      if (i > 0) parts.push("");
      parts.push(discussionBlockPlain(i));
    }
    return parts.join("\n");
  }

  function discussionPlainCurrent(speakerIndex) {
    var head = "Pair work \u2014 Listening Part 1 \u00b7 Track 1.1\n\n";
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

  W.MC1_U1_LISTENING_P1_LEXIS = {
    phrases: PHRASE_ROWS,
    speakers: SPEAKERS,
    drawerSpeakers: drawerSpeakers,
    discussionPlainAll: discussionPlainAll,
    discussionPlainCurrent: discussionPlainCurrent,
    trackAudio: TRACK_AUDIO,
    id: "mc1-u1-listen-p1",
    label: "Track 1.1 · Listening Part 1",
  };
})(typeof window !== "undefined" ? window : globalThis);