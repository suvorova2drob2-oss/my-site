/**
 * The Gathering — phrase → meme cards (L1 + L2 · click 🃏).
 */
(function (global) {
  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/[\u2018\u2019\u02bc\u0060]/g, "'")
      .replace(/[^\w\s']/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  var ROWS = [
    {
      keys: ["cocky and entitled"],
      img: "memes/01-cocky-and-entitled-meme.jpg",
      gloss: "самодовольный и с правами — как будто мир им должен",
    },
    {
      keys: ["you are dribbling"],
      img: "memes/02-you-are-dribbling-meme.jpg",
      gloss: "ты несёшь чушь / тупишь (грубое брит. бантер)",
    },
    {
      keys: ["she's all bark", "shes all bark", "all bark"],
      img: "memes/03-shes-all-bark-meme.jpg",
      gloss: "всё лает, не кусает — много шума, мало дела",
    },
    {
      keys: ["they're pretty solid", "theyre pretty solid", "pretty solid"],
      img: "memes/04-theyre-pretty-solid-meme.jpg",
      gloss: "надёжные, крепкие — можно на них положиться",
    },
    {
      keys: [
        "toeing and froing into the gym",
        "toeing and froing",
        "cuts into my work day",
      ],
      img: "memes/05-gym-toeing-froing-meme.jpg",
      gloss: "маяться туда-сюда в зал — съедает рабочий день",
    },
    {
      keys: [
        "crack on with your audition pieces",
        "crack on with",
      ],
      img: "memes/06-crack-on-audition-meme.jpg",
      gloss: "давай уже займись репетицией (BrE crack on = берись за дело)",
    },
    {
      keys: ["with a teenager in tow", "teenager in tow"],
      img: "memes/07-teenager-in-tow-meme.jpg?v=2",
      gloss: "с подростком на «буксире» — ведёшь за собой / присматриваешь",
    },
    {
      keys: [
        "give politics a wide berth",
        "wide berth",
      ],
      img: "memes/08-wide-berth-politics-meme.jpg",
      gloss: "обходить политику стороной — не лезть в тему",
    },
    {
      keys: ["shoot the breeze"],
      img: "memes/09-shoot-the-breeze-meme.jpg",
      gloss: "болтать ни о чём — пустой разговор",
    },
    {
      keys: [
        "refuse to shell out on a phone",
        "shell out on a phone",
        "shell out",
      ],
      img: "memes/10-shell-out-phone-meme.jpg?v=3",
      gloss: "платить (неохотно) большие деньги за телефон",
    },
    {
      keys: [
        "can't even be bothered to pick up a phone",
        "cant even be bothered to pick up a phone",
        "be bothered to pick up a phone",
      ],
      img: "memes/11-bothered-pick-up-phone-meme.jpg",
      gloss: "лень/неохота даже взять трубку (can't be bothered)",
    },
    {
      keys: ["i've had it on silent", "ive had it on silent", "had it on silent"],
      img: "memes/12-had-it-on-silent-meme.jpg",
      gloss: "телефон на беззвучном — пропущенные звонки",
    },
    {
      keys: [
        "we've put in so many hours",
        "weve put in so many hours",
        "put in so many hours",
      ],
      img: "memes/13-put-in-so-many-hours-meme.jpg",
      gloss: "вбухали кучу часов — пахали долго",
    },
    {
      keys: ["you're just kicking back", "youre just kicking back", "kicking back"],
      img: "memes/14-kicking-back-meme.jpg?v=2",
      gloss: "расслабляешься / бездельничаешь, пока другие работают",
    },
    {
      keys: ["that scheming little cow", "scheming little cow"],
      img: "memes/15-scheming-little-cow-meme.jpg",
      gloss: "редкая грубая BrE ругань: интриганка (cow — оскорбление)",
    },
  /* —— Lesson 2 —— */
    {
      keys: ["it's full of toffs", "its full of toffs", "full of toffs"],
      img: "memes/37-full-of-toffs-meme.jpg",
      gloss: "кишит снобами / богатеями (toff = «тори», posh, BrE сленг)",
    },
    {
      keys: ["smash it out of the park"],
      img: "memes/16-smash-out-of-the-park-meme.jpg",
      gloss: "выбил из парка — сделал блестяще (идиома)",
    },
    {
      keys: ["that's me done for", "thats me done for"],
      img: "memes/17-thats-me-done-for-meme.jpg",
      gloss: "на сегодня хватит · я закончил (BrE)",
    },
    {
      keys: ["he had a pop at me", "had a pop at me"],
      img: "memes/18-had-a-pop-at-me-meme.jpg",
      gloss: "наезжал / прицепился — дрался словами (BrE)",
    },
    {
      keys: ["he had my kids in bits", "had my kids in bits"],
      img: "memes/19-had-my-kids-in-bits-meme.jpg",
      gloss: "довёл детей до слёз / расстроил",
    },
    {
      keys: ["he went for me", "went for me"],
      img: "memes/20-he-went-for-me-meme.jpg",
      gloss: "бросился на меня — в атаку",
    },
    {
      keys: ["he threw the first punch", "threw the first punch"],
      img: "memes/21-he-threw-the-first-punch-meme.jpg",
      gloss: "нанёс первый удар — начал драку",
    },
    {
      keys: [
        "he's not going to believe me over him",
        "hes not going to believe me over him",
        "believe me over him",
      ],
      img: "memes/22-not-believe-me-over-him-meme.jpg",
      gloss: "поверят ему, а не мне",
    },
    {
      keys: ["she's got nothing on you", "shes got nothing on you"],
      img: "memes/23-shes-got-nothing-on-you-meme.jpg",
      gloss: "она тебе не ровня — ты круче",
    },
    {
      keys: ["who's got a glow-up here", "whos got a glow-up here", "glow-up here"],
      img: "memes/24-whos-got-a-glow-up-meme.jpg",
      gloss: "у кого тут glow-up — преображение",
    },
    {
      keys: ["fill your boots"],
      img: "memes/25-fill-your-boots-meme.jpg",
      gloss: "навали(ся) — бери сколько хочешь (BrE)",
    },
    {
      keys: ["they're giving you loads", "theyre giving you loads", "giving you loads"],
      img: "memes/26-giving-you-loads-meme.jpg",
      gloss: "вручают/нагрузили вагоном (BrE loads)",
    },
    {
      keys: ["get your head in the game", "head in the game"],
      img: "memes/27-get-head-in-the-game-meme.jpg",
      gloss: "включи голову — сосредоточься",
    },
    {
      keys: ["dig you out", "dug you out"],
      img: "memes/28-dig-you-out-meme.jpg",
      gloss: "публично наехал / отчитал при всех (BrE dig you out)",
    },
    {
      keys: [
        "come with their tail between their legs",
        "tail between their legs",
      ],
      img: "memes/29-tail-between-legs-meme.jpg",
      gloss: "с поджатым хвостом — униженно вернулся",
    },
    {
      keys: [
        "only a handful of gymnasts have got what it takes to make it",
        "what it takes to make it",
        "handful of gymnasts",
      ],
      img: "memes/30-handful-what-it-takes-meme.jpg",
      gloss: "лишь единицам хватает таланта «дойти»",
    },
    {
      keys: ["i'm gonna speak plainly", "im gonna speak plainly", "speak plainly"],
      img: "memes/31-speak-plainly-meme.jpg",
      gloss: "скажу прямо — без обиняков",
    },
    {
      keys: [
        "this is gonna blow up pretty quickly",
        "gonna blow up pretty quickly",
      ],
      img: "memes/32-blow-up-quickly-meme.jpg",
      gloss: "сейчас быстро взорвётся — скандал разрастётся",
    },
    {
      keys: ["she was spiked", "was spiked"],
      img: "memes/33-she-was-spiked-meme.jpg",
      gloss: "подсыпали в напиток — серьёзно, обсуждаем осторожно",
    },
    {
      keys: ["over-invested parents", "over invested parents"],
      img: "memes/34-over-invested-parents-meme.jpg",
      gloss: "родители перегибают — живут через ребёнка",
    },
    {
      keys: ["the natural pecking order", "natural pecking order", "pecking order"],
      img: "memes/35-pecking-order-meme.jpg",
      gloss: "естественная иерархия — кто над кем",
    },
    {
      keys: ["roly-poly"],
      img: "memes/36-roly-poly-meme.jpg",
      gloss: "неваляшка — roly-poly doll",
    },
  ];

  function resolve(phrase) {
    var key = norm(phrase);
    if (!key) return null;
    for (var i = 0; i < ROWS.length; i++) {
      var row = ROWS[i];
      for (var j = 0; j < row.keys.length; j++) {
        var k = norm(row.keys[j]);
        if (!k) continue;
        if (key === k || key.indexOf(k) !== -1 || k.indexOf(key) !== -1) {
          return {
            img: row.img,
            gloss: row.gloss || "",
            phrase: phrase,
          };
        }
      }
    }
    return null;
  }

  var SESSION_SLIDE_IMGS = {
    s01e01: ROWS.slice(0, 15).map(function (r) {
      return r.img;
    }),
    s01e02: [
      "memes/37-full-of-toffs-meme.jpg",
      "memes/16-smash-out-of-the-park-meme.jpg",
      "memes/17-thats-me-done-for-meme.jpg",
      "memes/18-had-a-pop-at-me-meme.jpg",
      "memes/19-had-my-kids-in-bits-meme.jpg",
      "memes/20-he-went-for-me-meme.jpg",
      "memes/21-he-threw-the-first-punch-meme.jpg",
      "memes/22-not-believe-me-over-him-meme.jpg",
      "memes/23-shes-got-nothing-on-you-meme.jpg",
      "memes/24-whos-got-a-glow-up-meme.jpg",
      "memes/08-wide-berth-politics-meme.jpg",
      "memes/25-fill-your-boots-meme.jpg",
      "memes/26-giving-you-loads-meme.jpg",
      "memes/27-get-head-in-the-game-meme.jpg",
      "memes/28-dig-you-out-meme.jpg",
      "memes/29-tail-between-legs-meme.jpg",
      "memes/30-handful-what-it-takes-meme.jpg",
      "memes/31-speak-plainly-meme.jpg",
      "memes/32-blow-up-quickly-meme.jpg",
      "memes/33-she-was-spiked-meme.jpg",
      "memes/34-over-invested-parents-meme.jpg",
      "memes/35-pecking-order-meme.jpg",
      "memes/36-roly-poly-meme.jpg",
    ],
  };

  function buildCarousel(sessionId) {
    var sid = String(sessionId || "").trim();
    var slides = SESSION_SLIDE_IMGS[sid] || [];
    return slides.map(function (img) {
      var gloss = "";
      ROWS.forEach(function (row) {
        if (row.img === img) gloss = row.gloss || row.keys[0];
      });
      return {
        img: img,
        label: "",
        gloss: gloss,
        kind: "phrase",
      };
    });
  }

  global.THE_GATHERING_PHRASE_MEMES = {
    resolve: resolve,
    buildCarousel: buildCarousel,
    rows: ROWS,
  };
})(typeof window !== "undefined" ? window : globalThis);