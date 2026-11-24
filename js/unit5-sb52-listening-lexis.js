/**
 * Unit 5 · SB 5.2 Listening (Deborah · housework) — Cool phrases + Word Bank.
 * window.FCE_U5_SB52_LEXIS
 */
(function (W) {
  "use strict";

  var TRACK_AUDIO =
    "https://storage.yandexcloud.net/cpeaudio/unit%205/RfB2First_SB_Track%205.2.mp3";

  var PHRASE_ROWS = [
    {
      en: "do one's fair share",
      ans: "do their fair share",
      sense: "Do your own part of shared work or duties.",
      ru: "выполнять свою долю (обязанностей / работы)",
      context:
        "trying to ensure our teenage children do their fair share is no easy task",
      stickyHook: "fair share"
    },
    {
      en: "give a few pointers",
      ans: "give us a few pointers",
      sense: "Offer a few practical tips — more informal than give advice.",
      ru: "дать пару советов / подсказок",
      context:
        "is here to give us a few pointers",
      stickyHook: "pointers"
    },
    {
      en: "see something through",
      ans: "see their goals through",
      sense: "Carry something through to the end despite difficulty.",
      ru: "довести дело до конца, несмотря на трудности",
      context:
        "Knowing all this motivates and encourages parents to see their goals through.",
      stickyHook: "see their goals through"
    },
    {
      en: "have at least some say in the matter",
      ans: "have at least some say in the matter",
      sense: "Have at least a little voice in how something is decided.",
      ru: "иметь хоть какое-то право голоса в этом вопросе",
      context:
        "teenagers like to feel they have at least some say in the matter",
      stickyHook: "some say in the matter"
    },
    {
      en: "meet with a positive reaction",
      ans: "meet with a very positive reaction",
      sense: "Be received well; get an approving response.",
      ru: "встретить положительную реакцию",
      context:
        "let's just say it doesn't meet with a very positive reaction",
      stickyHook: "meet with a very positive reaction"
    },
    {
      en: "cause bad feeling and resentment",
      ans: "cause bad feeling and resentment",
      sense: "Create hurt and lasting bitterness between people.",
      ru: "вызывать обиду и неприязнь",
      context:
        "Punishments tend to cause bad feeling and resentment and can worsen the situation.",
      stickyHook: "bad feeling and resentment"
    },
    {
      en: "a welcome distraction",
      ans: "a welcome distraction",
      sense: "A pleasant break from worries or boring routine.",
      ru: "приятное отвлечение (от проблем или рутины)",
      context:
        "although domestic duties can be a pain, they can also be a welcome distraction",
      stickyHook: "welcome distraction"
    },
    {
      en: "take someone's mind off something",
      ans: "take a teenager's mind off his or her daily concerns",
      sense: "Help someone stop thinking about a problem for a while.",
      ru: "отвлечься от чего-либо",
      context:
        "provide an alternative focus and help take a teenager's mind off his or her daily concerns",
      stickyHook: "take a teenager's mind off"
    }
  ];

  W.U5_SB52_LISTENING_LEXIS_PLAIN =
    "Few of us would admit to actually enjoying doing the housework, so trying to ensure our teenage children do their fair share is no easy task. Deborah Chilton, the author of a new parenting book, The Stress-Free Guide to Bringing up Teenagers, is here to give us a few pointers. Deborah, where do we start? Well, as you say, it's not easy, but being aware of what we're trying to achieve and why, is key in all this. Getting teenagers to contribute to housework has so many benefits. It's an ideal way of teaching them what it means to belong to a family and a community. They also learn to take on more responsibility as they approach adulthood, and they pick up some useful skills on the way, too. Knowing all this motivates and encourages parents to see their goals through. Long before they reach adolescence. Teenagers are naturally resistant to being told what to do, and suddenly asking them at fourteen or fifteen to take on chores when they've never done anything to help before – well, let's just say it doesn't meet with a very positive reaction. Parents often fail to take advantage of the fact that young children are quite happy to make their bed, tidy their room, lay the table or wash the dishes. So get them started early and you'll find it easier later on. Cleaning, washing, ironing. Anything, really. Planning and cooking a meal each week is excellent training, and teaches teenagers how much time and effort goes into putting food on the table. Whatever they do, just be sure to explain to them carefully how to do it first. My son once almost tried to wash the toaster in the sink while it was still plugged in! Yes. Teenagers will make mistakes, and that's part of the learning process. But it's best to try and avoid them before they actually happen. Well, it's a good idea to make their contribution something that's important to them as well. That way, if it's not done, they're the ones to suffer. So for example, if they don't do the washing, they won't have clean clothes for a party; if they don't do the shopping, they can't eat. They'll get the idea eventually. Only as a last resort. Punishments tend to cause bad feeling and resentment and can worsen the situation. If things don't get better, sit down together and remind them of their duty to other family members and the need to work as a team. And for the same reasons, don't give financial rewards for completing chores. Housework is an obligation, rather than a choice, and no one gets paid for doing it. Yes, but there's still room for some negotiation. Understandably, teenagers like to feel they have at least some say in the matter. So whilst the chore itself is not negotiable, when it is carried out might be. In fact, rather than say to your teenage child 'could you load the dishwasher?' – to which they could answer 'no' – ask them instead 'would you like to load the dishwasher before or after the film?' That way there's an element of choice, and the job gets done sooner or later. Yes, and I would just like to say, that although domestic duties can be a pain, they can also be a welcome distraction. Teenagers generally have a lot on their minds, whether it's schoolwork, friendship problems or boyfriend/girlfriend issues. Vacuuming the carpet, cutting the grass and cleaning the car provide an alternative focus and help take a teenager's mind off his or her daily concerns.";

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

  W.U5_SB52_LISTENING_LEXIS_GAME_ROWS = PHRASE_ROWS.map(function (row) {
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
      group: "SB 5.2",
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

  var INTERVIEW = {
    id: "sb52",
    letter: "1",
    label: "SB 5.2 · Deborah & housework"
  };

  INTERVIEW.lines = W.U5_SB52_LISTENING_LEXIS_GAME_ROWS.map(function (row) {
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
        id: INTERVIEW.id,
        letter: INTERVIEW.letter,
        label: INTERVIEW.label,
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

  function sb52Theme() {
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
      id: "u5-sb52",
      label: "Listening · SB 5.2 (Deborah)",
      short: "SB 5.2",
      blurb:
        " Cool phrases from Track 5.2 — teenagers and housework. Word Bank + trainers.",
      blocks: W.FCE_UNIT_LEX_STUBS
        ? W.FCE_UNIT_LEX_STUBS.packBlocks([
            { name: INTERVIEW.label, lines: INTERVIEW.lines }
          ])
        : [{ name: INTERVIEW.label, items: INTERVIEW.lines }],
      dropLines: dropLines
    };
  }

  W.u5Sb52ListeningLexPlainText = function () {
    return W.U5_SB52_LISTENING_LEXIS_PLAIN || "";
  };

  W.FCE_U5_SB52_LEXIS = {
    interview: INTERVIEW,
    drawerSpeakers: drawerSpeakers,
    sb52Theme: sb52Theme,
    trackAudio: TRACK_AUDIO,
    id: "u5-sb52",
    label: "SB 5.2 · Deborah & housework"
  };
})(typeof window !== "undefined" ? window : globalThis);