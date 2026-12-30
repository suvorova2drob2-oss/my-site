/**
 * Meme deck registry for embedded Memes on Vocabulary Games pages.
 * window.FCE_UNIT_MEMES.forUnit(n)
 */
(function (W) {
  "use strict";

  function prefixMedia(cards, base) {
    if (!base) return cards;
    return cards.map(function (c) {
      var copy = Object.assign({}, c);
      ["img", "video"].forEach(function (field) {
        var val = copy[field];
        if (
          val &&
          val.indexOf("/") !== 0 &&
          val.indexOf("http") !== 0 &&
          val.indexOf("https://") !== 0
        ) {
          copy[field] = base + val;
        }
      });
      return copy;
    });
  }

  /** @deprecated alias */
  function prefixImg(cards, base) {
    return prefixMedia(cards, base);
  }

  function unit1Decks() {
    var decks = [];
    if (W.UNIT1_GET_MEME_CARDS && W.UNIT1_GET_MEME_CARDS.length) {
      decks.push({
        id: "get",
        label: "Get",
        mode: "flip",
        cards: prefixImg(W.UNIT1_GET_MEME_CARDS, "unit1-vocabulary/get/memes/")
      });
    }
    if (W.UNIT1_RUN_MEME_CARDS && W.UNIT1_RUN_MEME_CARDS.length) {
      decks.push({
        id: "run",
        label: "Run",
        mode: "flip",
        cards: prefixImg(W.UNIT1_RUN_MEME_CARDS, "unit1-vocabulary/run-expressions/memes/")
      });
    }
    if (W.UNIT1_CLOTHES_MEME_PARTS && W.UNIT1_CLOTHES_MEME_PARTS.length) {
      decks.push({
        id: "clothes",
        label: "Clothes",
        mode: "parts",
        parts: W.UNIT1_CLOTHES_MEME_PARTS.map(function (p) {
          return {
            part: p.part,
            label: p.label,
            cards: prefixImg(p.cards || [], "unit1-vocabulary/clothes/memes/")
          };
        }),
        comics: (W.UNIT1_CLOTHES_MEME_COMICS || []).slice()
      });
    }
    if (W.UNIT1_LIFESTYLE_MEME_PARTS && W.UNIT1_LIFESTYLE_MEME_PARTS.length) {
      decks.push({
        id: "lifestyle",
        label: "Lifestyle",
        mode: "parts",
        parts: W.UNIT1_LIFESTYLE_MEME_PARTS.map(function (p) {
          return {
            part: p.part,
            label: p.label,
            cards: prefixImg(p.cards || [], "unit1-vocabulary/lifestyle/memes/")
          };
        }),
        comics: (W.UNIT1_LIFESTYLE_MEME_COMICS || []).slice()
      });
    }
    if (W.UNIT1_SB12_MEME_PARTS && W.UNIT1_SB12_MEME_PARTS.length) {
      decks.push({
        id: "sb12",
        label: "8 short extracts",
        mode: "parts",
        parts: W.UNIT1_SB12_MEME_PARTS.map(function (p) {
          return {
            part: p.part,
            label: p.label,
            cards: prefixImg(
              p.cards || [],
              "unit1-listening/sb-1-2/memes/"
            )
          };
        }),
        comics: (W.UNIT1_SB12_MEME_COMICS || []).slice()
      });
    }
    return decks;
  }

  function stubDecksFromThemes(themes) {
    return (themes || []).slice(0, 3).map(function (th, i) {
      var cards = [];
      var blocks = th.blocks || [];
      blocks.forEach(function (b) {
        (b.items || []).forEach(function (it) {
          var phrase = String(it.phrase || it.hint || "").trim();
          if (!phrase || /^PLACEHOLDER/i.test(phrase)) return;
          cards.push({
            id: "stub-" + i + "-" + cards.length,
            headword: phrase,
            img: "",
            example: String(it.contextSentence || phrase).trim(),
            highlight: String(it.answer || "").trim() || phrase,
            hints: [String(it.hint || "").trim()].filter(Boolean)
          });
        });
      });
      return {
        id: th.id || "t" + i,
        label: th.short || th.label || "Theme " + (i + 1),
        mode: "flip",
        cards: cards,
        stub: true
      };
    });
  }

  function unit7Decks() {
    if (W.UNIT7_BLACK_FRIDAY_MEME_CARDS && W.UNIT7_BLACK_FRIDAY_MEME_CARDS.length) {
      return [
        {
          id: "u7-black-friday",
          label: "Black Friday",
          mode: "flip",
          cards: prefixImg(
            W.UNIT7_BLACK_FRIDAY_MEME_CARDS,
            "unit7-reading-black-friday/memes/"
          )
        }
      ];
    }
    return [];
  }

  function unit10Decks() {
    var decks = [];
    if (W.UNIT10_PHRASAL_OUT_MEME_CARDS && W.UNIT10_PHRASAL_OUT_MEME_CARDS.length) {
      decks.push({
        id: "phrasal-out",
        label: "Phrasal out",
        mode: "flip",
        cards: prefixImg(
          W.UNIT10_PHRASAL_OUT_MEME_CARDS,
          "unit10-vocabulary/phrasal-out-exercise-1/memes/"
        )
      });
    }
    if (W.UNIT10_THOMAS_BARKER_MEME_CARDS && W.UNIT10_THOMAS_BARKER_MEME_CARDS.length) {
      decks.push({
        id: "thomas-barker",
        label: "Thomas Barker",
        mode: "flip",
        cards: prefixImg(
          W.UNIT10_THOMAS_BARKER_MEME_CARDS,
          "listening/unit10/fce/thomas-barker-ex-criminal/memes/"
        )
      });
    }
    return decks;
  }

  function unit12Decks() {
    var decks = [];
    if (W.UNIT12_ON_IDIOMS_MEME_CARDS && W.UNIT12_ON_IDIOMS_MEME_CARDS.length) {
      decks.push({
        id: "on-idioms",
        label: 'Idioms with "on"',
        mode: "flip",
        cards: prefixImg(
          W.UNIT12_ON_IDIOMS_MEME_CARDS,
          "unit12-vocabulary/on-idioms-gap-fill/memes/"
        )
      });
    }
    if (W.UNIT12_GOING_VEGAN_MEME_PARTS && W.UNIT12_GOING_VEGAN_MEME_PARTS.length) {
      decks.push({
        id: "going-vegan",
        label: "Going vegan",
        mode: "parts",
        flipHintText:
          "Tap card to flip · check the line from the reading",
        parts: W.UNIT12_GOING_VEGAN_MEME_PARTS.map(function (p) {
          return {
            part: p.part,
            label: p.label,
            cards: prefixImg(p.cards || [], "unit12-vocabulary/going-vegan-memes/")
          };
        })
      });
    }
    if (W.UNIT12_RESTAURANTS_MEME_PARTS && W.UNIT12_RESTAURANTS_MEME_PARTS.length) {
      decks.push({
        id: "restaurants",
        label: "Restaurants",
        mode: "parts",
        parts: W.UNIT12_RESTAURANTS_MEME_PARTS.map(function (p) {
          return {
            part: p.part,
            label: p.label,
            cards: prefixImg(p.cards || [], "unit12-vocabulary/restaurants/memes/")
          };
        })
      });
    }
    return decks;
  }

  function forUnit(unit) {
    unit = Number(unit) || 0;
    if (unit === 1) {
      var u1 = unit1Decks();
      if (u1.length) return { decks: u1 };
    }
    if (unit === 7) {
      var u7 = unit7Decks();
      if (u7.length) return { decks: u7 };
    }
    if (unit === 10) {
      var u10 = unit10Decks();
      if (u10.length) return { decks: u10 };
    }
    if (unit === 12) {
      var u12 = unit12Decks();
      if (u12.length) return { decks: u12 };
    }
    if (W.FCE_UNIT_LEX_STUBS && typeof W.FCE_UNIT_LEX_STUBS.forUnit === "function") {
      var cfg = W.FCE_UNIT_LEX_STUBS.forUnit(unit);
      return { decks: stubDecksFromThemes(cfg.themes) };
    }
    return { decks: [] };
  }

  function flatCardsFromDeck(deck) {
    if (!deck) return [];
    if (deck.mode === "parts") {
      var out = [];
      (deck.parts || []).forEach(function (p) {
        (p.cards || []).forEach(function (c) {
          out.push(c);
        });
      });
      return out;
    }
    return deck.cards || [];
  }

  function normKey(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/[\u2019\u2018`´]/g, "'")
      .replace(/[^a-z0-9\s'-]/gi, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function memeCacheForUnit(unit) {
    unit = Number(unit) || 0;
    var cacheKey = "u" + unit;
    if (!W.__FCE_MEME_IMG_CACHE) W.__FCE_MEME_IMG_CACHE = Object.create(null);
    if (W.__FCE_MEME_IMG_CACHE[cacheKey]) return W.__FCE_MEME_IMG_CACHE[cacheKey];
    var byTheme = Object.create(null);
    var api = forUnit(unit);
    (api.decks || []).forEach(function (d) {
      byTheme[d.id] = flatCardsFromDeck(d);
    });
    W.__FCE_MEME_IMG_CACHE[cacheKey] = byTheme;
    return byTheme;
  }

  function findMemeImg(unit, themeId, ans, match) {
    var byTheme = memeCacheForUnit(unit);
    var cards = [];
    if (themeId && byTheme[themeId]) {
      cards = byTheme[themeId];
    } else {
      var k;
      for (k in byTheme) {
        if (Object.prototype.hasOwnProperty.call(byTheme, k)) {
          cards = cards.concat(byTheme[k]);
        }
      }
    }
    if (!cards.length) return "";
    var keys = [match, ans].map(normKey).filter(Boolean);
    var ci;
    for (ci = 0; ci < cards.length; ci++) {
      var card = cards[ci];
      if (!card || !card.img) continue;
      var probes = [card.headword, card.highlight, card.sentence]
        .concat(card.hints || [])
        .map(normKey)
        .filter(Boolean);
      var ki;
      var pi;
      for (ki = 0; ki < keys.length; ki++) {
        if (!keys[ki]) continue;
        for (pi = 0; pi < probes.length; pi++) {
          if (!probes[pi]) continue;
          if (
            keys[ki] === probes[pi] ||
            keys[ki].indexOf(probes[pi]) >= 0 ||
            probes[pi].indexOf(keys[ki]) >= 0
          ) {
            return String(card.img).trim();
          }
        }
        /* loose: 2+ shared tokens */
        var keyTokens = keys[ki].split(/\s+/).filter(function (t) {
          return t.length > 3;
        });
        if (keyTokens.length >= 2) {
          for (pi = 0; pi < probes.length; pi++) {
            if (!probes[pi]) continue;
            var hit = 0;
            var ti;
            for (ti = 0; ti < keyTokens.length; ti++) {
              if (probes[pi].indexOf(keyTokens[ti]) >= 0) hit++;
            }
            if (hit >= 2) return String(card.img).trim();
          }
        }
      }
    }
    return "";
  }

  function bingoRowsForTheme(unit, themeId) {
    unit = Number(unit) || 0;
    var combinedId =
      (W.FCE_SB_COMBINED_THEME_ID && W.FCE_SB_COMBINED_THEME_ID) || "all-themes";
    var api = forUnit(unit);
    var decks = api.decks || [];
    var rows = [];
    var seen = Object.create(null);

    function pushCard(card) {
      if (!card) return;
      var line = String(card.example || card.sentence || "").trim();
      if (!line) return;
      if (seen[line]) return;
      seen[line] = true;
      var head = String(card.headword || card.highlight || "").trim();
      rows.push({
        ans: line,
        match: line,
        hint: head || line,
        headword: head,
        img: String(card.img || "").trim(),
        memeId: String(card.id || "").trim(),
        bingoMode: "meme"
      });
    }

    function addDeck(deck) {
      if (!deck) return;
      flatCardsFromDeck(deck).forEach(pushCard);
    }

    if (themeId === combinedId) {
      decks.forEach(addDeck);
      return rows;
    }
    var i;
    for (i = 0; i < decks.length; i++) {
      if (decks[i].id === themeId) {
        addDeck(decks[i]);
        break;
      }
    }
    return rows;
  }

  W.FCE_UNIT_MEMES = {
    forUnit: forUnit,
    prefixImg: prefixImg,
    findMemeImg: findMemeImg,
    flatCardsFromDeck: flatCardsFromDeck,
    bingoRowsForTheme: bingoRowsForTheme
  };
})(typeof window !== "undefined" ? window : globalThis);
