/**
 * Unit 5 · WB Track 5 (Sara James) — Cool phrases + Word Bank.
 * window.FCE_U5_WB_TRACK5_LEXIS
 */
(function (W) {
  "use strict";

  var TRACK_AUDIO =
    "https://storage.yandexcloud.net/cpeaudio/fce/RfB2First_WB_Track%205.mp3";

  var PHRASE_ROWS = [
    {
      en: "on pain of death",
      ans: "on pain of death",
      sense:
        "Used humorously: nobody must break this rule — or else (exaggerated threat).",
      ru: "под страхом смерти! (шутливое преувеличение, когда запрещаешь кому-то что-то делать)",
      context:
        "during that time, no one interrupts me, on pain of death!",
      stickyHook: "on pain of death"
    },
    {
      en: "down to earth",
      ans: "quite down to earth",
      sense: "Practical and realistic — not dreamy or starry-eyed.",
      ru: "приземлённый, практичный, без звёздной болезни",
      context: "Authors are actually quite down to earth!",
      stickyHook: "down to earth"
    },
    {
      en: "don't be fooled into believing",
      ans: "don't be fooled into believing that it's a glamorous or romantic life",
      sense: "Don't let yourself be tricked into thinking something false.",
      ru: "не дайте себя обмануть, думая, что…",
      context:
        "don't be fooled into believing that it's a glamorous or romantic life",
      stickyHook: "fooled into believing"
    },
    {
      en: "put someone off",
      ans: "put some writers off",
      sense: "Discourage someone so they lose interest or give up.",
      ru: "отбить охоту, отпугнуть, расхолодить",
      context:
        "unless you have a lot of confidence in your book, it might put some writers off",
      stickyHook: "put some writers off"
    },
    {
      en: "with a touch of something",
      ans: "with a touch of romance",
      sense: "With a small hint or trace of another quality (genre, mood).",
      ru: "с ноткой / лёгким оттенком чего-либо",
      context:
        "was an adventure story, too – with a touch of romance!",
      stickyHook: "with a touch of romance"
    },
    {
      en: "be firm with oneself",
      ans: "be firm with myself",
      sense: "Be strict with yourself — don't give yourself easy excuses.",
      ru: "быть строгим / твёрдым с самим собой (не давать себе поблажек)",
      context:
        "when I'm feeling tired or want to go out with a friend, I have to be firm with myself",
      stickyHook: "be firm with myself"
    },
    {
      en: "writer's block",
      ans: "writer's block",
      sense: "A period when you cannot think of what to write.",
      ru: "творческий кризис (ступор, когда не знаешь, что писать)",
      context:
        "Something I'm often asked about is writer's block – whether sometimes I just run out of ideas",
      stickyHook: "writer's block"
    },
    {
      en: "type something up",
      ans: "type it up on the computer",
      sense: "Keyboard a handwritten draft into digital form.",
      ru: "перепечатать (набрать готовый текст с черновика на компьютере)",
      context: "Then, of course, I type it up on the computer and change things as I go",
      stickyHook: "type it up"
    }
  ];

  W.U5_WB_TRACK5_LISTENING_LEXIS_PLAIN =
    "OK, so you want to be a writer? Well, it's an interesting life – although not necessarily an easy one – and I can tell you that from experience! The most important thing a new writer needs is passion. You must really want to write. It's not something you think you might do if you've got some free time just to get a bit of extra money. In my case, I've wanted to be a writer all my life, ever since I read my first book, The Castle, when I was five years old. It was a simple kids' adventure story, but it gave me a love of storytelling and the first book of mine to be published, Rainbows, was an adventure story, too – with a touch of romance! However, I have to warn you that it can be really hard to get your first book accepted by a publisher. Some authors I know got as many as 20 rejection letters when they first started sending their manuscripts out. Fortunately, I was rejected only three times before finally finding a publisher. This whole process can be very depressing, and unless you have a lot of confidence in your book, it might put some writers off. The next thing I'd like to talk about is the life of a writer. Obviously, everyone is different and has their own way of doing things, but don't be fooled into believing that it's a glamorous or romantic life. Authors are actually quite down to earth! And they have to be organised. I have to stick to the same routine each day to be able to meet my deadlines. I can't just write when I feel like it; I have to write a set number of words a day – and when I'm feeling tired or want to go out with a friend, I have to be firm with myself. I set aside four hours every morning for writing – from 8 to 12 – and during that time, no one interrupts me, on pain of death! I don't work afternoons. Well, I do – in a way. Afternoons are for relaxing, going for walks, meeting friends – but it's also my thinking time. I get ideas when I'm out walking or even chatting in a café. Weekends are work-free, too. Occasionally, I might have a book-signing session at a shop or library somewhere, but I try to keep weekends as family time. Now, the writing itself. A lot of writers these days create directly onto the computer. It's quick and easy and you can edit with no problem. But personally, I find that I work better if I write out my first drafts the old-fashioned way, and I use a fountain pen that I was given by a famous author once! I have to keep filling it with ink when I'm writing, but I love it. Then, of course, I type it up on the computer and change things as I go. You may find you have a different system. There's one author I know who still uses an old typewriter! Something I'm often asked about is writer's block – whether sometimes I just run out of ideas. And oh yes, it does happen! It is so frustrating because I nearly always get it just before an important deadline! In a way, it's the deadline that causes it. The worry and panic of meeting the deadline can make my brain freeze! If that happens, I find that the best way to deal with it is to relax and not try to force the ideas. That just makes it worse. My advice to writers is to do something different for a while, like go for a walk or watch a film. I'm afraid I've run out of time today, but if you're interested in hearing more, a new documentary about different writers and their working lives will go out on Channel 3 next month. Originally, five of us were going to be taking part, but unfortunately, I had to pull out, so it'll be just four. However, I can highly recommend it. All the authors are good friends of mine and are exceptionally talented. And as always, you can contact me directly on my website. Thank you for listening today.";

  function stickyFromContext(ctx, gap) {
    var c = String(ctx || "").trim();
    var g = String(gap || "").trim();
    if (!c || !g) return null;
    var ix = c.toLowerCase().indexOf(g.toLowerCase());
    if (ix < 0) return null;
    return {
      stickyBefore: c.slice(0, ix),
      stickyAnswer: c.slice(ix, ix + g.length),
      stickyAfter: c.slice(ix + g.length)
    };
  }

  W.U5_WB_TRACK5_LISTENING_LEXIS_GAME_ROWS = PHRASE_ROWS.map(function (row) {
    var hw = String(row.en || "").trim();
    var ans = String(row.ans || hw).trim();
    var sense = String(row.sense || "").trim();
    var ctxSent = String(row.context || "").trim();
    var hook = String(row.stickyHook || "").trim();
    var st = hook ? stickyFromContext(ctxSent, hook) : null;
    var out = {
      headword: hw,
      ans: ans,
      hint: sense || String(row.ru || ""),
      glossRu: String(row.ru || ""),
      group: "WB Track 5",
      tap: ans,
      contextSentence: ctxSent
    };
    if (st && st.stickyAnswer) {
      out.stickyBefore = st.stickyBefore;
      out.stickyAnswer = st.stickyAnswer;
      out.stickyAfter = st.stickyAfter;
    }
    return out;
  });

  var TALK = {
    id: "wb5",
    letter: "1",
    label: "WB Track 5 · Sara James"
  };

  TALK.lines = W.U5_WB_TRACK5_LISTENING_LEXIS_GAME_ROWS.map(function (row) {
    return {
      coolWord: row.headword,
      phrase: row.ans,
      headword: row.headword,
      hint: row.hint,
      paraphraseHint: row.hint,
      contextSentence: row.contextSentence,
      stickyBefore: row.stickyBefore,
      stickyAnswer: row.stickyAnswer,
      stickyAfter: row.stickyAfter
    };
  });

  function drawerSpeakers() {
    return [
      {
        id: TALK.id,
        letter: TALK.letter,
        label: TALK.label,
        phrases: PHRASE_ROWS.map(function (r) {
          return {
            en: r.en,
            ru: r.ru,
            context: r.context,
            tip: r.sense
          };
        })
      }
    ];
  }

  function wbTrack5Theme() {
    var dropLines = [];
    var seen = Object.create(null);
    PHRASE_ROWS.forEach(function (r) {
      var c = String(r.context || "").trim();
      if (c && !seen[c]) {
        seen[c] = true;
        dropLines.push(c);
      }
    });
    return {
      id: "u5-wb-track5",
      label: "Listening · WB Track 5 (Sara James)",
      short: "WB 5",
      blurb:
        " Cool phrases from Workbook Track 5 — Sara James on writing life. Word Bank + trainers.",
      blocks: W.FCE_UNIT_LEX_STUBS
        ? W.FCE_UNIT_LEX_STUBS.packBlocks([
            { name: TALK.label, lines: TALK.lines }
          ])
        : [{ name: TALK.label, items: TALK.lines }],
      dropLines: dropLines
    };
  }

  W.u5WbTrack5ListeningLexPlainText = function () {
    return W.U5_WB_TRACK5_LISTENING_LEXIS_PLAIN || "";
  };

  W.FCE_U5_WB_TRACK5_LEXIS = {
    talk: TALK,
    drawerSpeakers: drawerSpeakers,
    wbTrack5Theme: wbTrack5Theme,
    trackAudio: TRACK_AUDIO,
    id: "u5-wb-track5",
    label: "WB Track 5 · Sara James"
  };
})(typeof window !== "undefined" ? window : globalThis);