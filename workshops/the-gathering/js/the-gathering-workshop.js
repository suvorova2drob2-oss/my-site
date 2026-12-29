/**
 * The Gathering — Fleabag-style beat workshop (shell until clips land).
 */
(function (global) {
  var BLOCK_META = {
    watch: {
      title: "Watch the moment",
      hint: "Your clip / timecode · 30–90 s",
    },
    phrases: {
      title: "Notice these lines",
      hint: "Cool chunks on the tape",
    },
    context: {
      title: "Meaning & lexis",
      hint: "Patterns · how natives use it",
    },
    speak: {
      title: "Talk about it",
      hint: "Discussion · steal tape phrases",
    },
  };

  function defaultBeats(n) {
    n = n || 6;
    var out = [];
    for (var i = 1; i <= n; i++) {
      out.push({
        id: "beat-" + i,
        label: "Beat " + i,
        teacher:
          "Clip → cool words → talk. Pack for Beat " +
          i +
          " lands next — same rail as Fleabag.",
        blocks: ["watch", "phrases", "speak"],
        phrases: [],
        watch: {
          note: "The Gathering · clip / timecode TBD for Beat " + i + ".",
        },
        speak: {
          mission: "60–90 s · personal English · steal themes when phrases land.",
          questions: [
            {
              q: "What would you notice in this moment — secrets, ritual, or group pressure?",
              examples: [
                "Name the behaviour without plot spoilers.",
                "One personal parallel — keep it light.",
              ],
            },
          ],
        },
      });
    }
    return out;
  }

  var SESSIONS = [
    {
      id: "s01e01",
      season: 1,
      num: 1,
      title: "Lesson 1",
      icon: "🕯️",
      tagline: "Attitude · gym vs work · politics · phones & graft",
      synopsis:
        "Five beats · cool phrases on the tape. Clip → lexis → talk. Bring your own timecodes.",
      beats: [
        {
          id: "beat-1-attitude",
          label: "Beat 1 · People around you",
          teacher:
            "Beat 1 · club pair talk. One discussion task · 4 tape phrases · 60–90 s each, then swap.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "cocky and entitled",
            "You are dribbling.",
            "She's all bark",
            "They're pretty solid",
          ],
          watch: {
            note:
              "Clip TBD · attitude / put-down energy. Tape: cocky and entitled · You are dribbling.",
          },
          context: {
            tone: "Insults & character labels",
            meanings: [
              "cocky and entitled = overconfident and acting like you deserve special treatment.",
              "You are dribbling. = (informal insult) you're being stupid / you're talking nonsense — context-dependent slang.",
            ],
          },
          speak: {
            mission:
              "Partner A · 60–90 s → Partner B · same task. No real names · banter only on You are dribbling.",
            starters: [
              "Honestly, … is cocky and entitled because…",
              "She's all bark — …",
              "They're pretty solid when…",
            ],
            questions: [
              {
                q: "Talk about two people: one annoys you (cocky and entitled / all bark / You are dribbling — banter only), one you trust (pretty solid). Use at least 3 phrases from the list.",
                examples: [],
              },
              {
                q: "One heavy day: what cuts into your work day (gym, travel, with a teenager in tow), what you keep putting off (crack on with…), where you give politics a wide berth. At least 3 phrases.",
                examples: [],
              },
              {
                q: "Complain without real names: calls (on silent / can't be bothered to pick up), money (refuse to shell out), who put in so many hours vs kicking back; shoot the breeze or that scheming little cow only as joke tone, not at a real person. At least 4 phrases.",
                examples: [],
              },
              {
                q: "Best & worst day of the week. A: a day you smashed it out of the park, then That's me done for. B: a day someone had a pop at you (words, not fists) or had my kids in bits — and when someone wouldn't believe me over him. Close with Who's got a glow-up here? — you or a friend.",
                examples: [],
              },
            ],
          },
        },
        {
          id: "beat-2-bark-solid",
          label: "Beat 2 · All bark · solid",
          teacher:
            "Beat 2 · threats vs substance. Tape: She's all bark · They're pretty solid. Talk: empty noise vs people you trust.",
          blocks: ["watch", "context", "speak"],
          phrases: ["She's all bark", "They're pretty solid"],
          watch: {
            note: "Clip TBD · She's all bark · They're pretty solid.",
          },
          context: {
            tone: "Bark vs bite · reliability",
            meanings: [
              "all bark (and no bite) = makes threats or noise but doesn't follow through — She's all bark = she talks tough but won't act.",
              "pretty solid = genuinely reliable / dependable / good quality.",
            ],
          },
          speak: {
            mission: "Pair swap · A: all bark · B: pretty solid — examples from your life.",
            questions: [
              {
                q: "Who's all bark in your world — school, family, politics online?",
                examples: ["She's all bark — lots of drama, no action."],
              },
              {
                q: "Who are pretty solid when things get stressful?",
                examples: ["They're pretty solid — they show up."],
              },
            ],
          },
        },
        {
          id: "beat-3-gym-audition",
          label: "Beat 3 · Gym · audition",
          teacher:
            "Beat 3 · time & priorities. Tape: to-ing and fro-ing to the gym · crack on with audition pieces.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "All this toeing and froing into the gym cuts into my work day",
            "You should crack on with your audition pieces.",
          ],
          watch: {
            note:
              "Clip TBD · commuting / gym habit vs work · push to practise auditions.",
          },
          context: {
            tone: "Time pressure · British push",
            meanings: [
              "toeing and froing (to-ing and fro-ing) = going back and forth repeatedly — here: constant trips to the gym.",
              "cuts into my work day = reduces the time I have for work.",
              "crack on with (sth) = start properly / get on with it / stop delaying (BrE).",
              "audition pieces = the material you prepare for an audition.",
            ],
          },
          speak: {
            mission: "Steal both stems · your routine vs someone pushing you to practise.",
            starters: [
              "All this … cuts into my work day because…",
              "You should crack on with…",
            ],
            questions: [
              {
                q: "What habit cuts into your work day — gym, scrolling, travel?",
                examples: [
                  "All this toeing and froing … cuts into my work day.",
                ],
              },
              {
                q: "What should you crack on with that you've been putting off?",
                examples: ["Audition pieces · revision · a side project."],
              },
            ],
          },
        },
        {
          id: "beat-4-tow-berth",
          label: "Beat 4 · In tow · wide berth",
          teacher:
            "Beat 4 · baggage & boundaries. Tape: teenager in tow · give politics a wide berth.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "With a teenager in tow",
            "Give politics a wide berth",
          ],
          watch: {
            note: "Clip TBD · responsibility tag-along · avoiding political fights.",
          },
          context: {
            tone: "Companion phrase · distance idiom",
            meanings: [
              "with … in tow = with someone following you / under your care (often literal teenager).",
              "give (sth) a wide berth = deliberately keep your distance — avoid it (originally ships; here politics).",
            ],
          },
          speak: {
            mission: "60 s · one in tow story + one topic you give a wide berth.",
            questions: [
              {
                q: "When have you had someone in tow — sibling, cousin, workmate?",
                examples: ["With a teenager in tow, everything takes longer."],
              },
              {
                q: "What do you give a wide berth — politics, gossip, certain relatives?",
                examples: ["Give politics a wide berth at family dinner."],
              },
            ],
          },
        },
        {
          id: "beat-5-phones-graft",
          label: "Beat 5 · Phones · graft · kick back",
          teacher:
            "Beat 5 · money, phones, hours, resentment. Heavy tape — pick 4–5 for improv, rest in context.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "Shoot the breeze",
            "I refuse to shell out on a phone",
            "You can't even be bothered to pick up a phone",
            "I've had it on silent",
            "We've put in so many hours",
            "You're just kicking back",
            "That scheming little cow",
          ],
          watch: {
            note:
              "Clip TBD · phone etiquette · work hours vs relaxing · sharp insult.",
          },
          context: {
            tone: "Casual chat · sting",
            meanings: [
              "shoot the breeze = chat idly; pass time talking (AmE/BrE informal).",
              "shell out on (sth) = pay (often reluctantly) for something expensive.",
              "can't be bothered to = too lazy / unwilling to make the effort (BrE).",
              "had it on silent = phone was on silent mode.",
              "put in (so many) hours = work hard for a long time.",
              "kicking back = relaxing; taking it easy (while others graft).",
              "scheming little cow = harsh insult — manipulative + contempt (cow = rude BrE).",
            ],
          },
          speak: {
            mission:
              "Round A · lexis: shell out / bothered / silent / hours / kicking back. Round B · improv argument using ≥4 tape lines.",
            starters: [
              "I refuse to shell out on…",
              "We've put in so many hours…",
              "You're just kicking back while…",
            ],
            questions: [
              {
                q: "Phones: shoot the breeze vs bothered to pick up vs on silent — your rules?",
                examples: [
                  "I've had it on silent when…",
                  "You can't even be bothered to pick up a phone.",
                ],
              },
              {
                q: "Money & graft: when do you refuse to shell out — and when is someone just kicking back?",
                examples: [
                  "We've put in so many hours — you're just kicking back.",
                ],
              },
              {
                q: "Hot seat · say the conflict without plot spoilers — steal one sharp line (e.g. scheming little cow) as tone, not attack on a real person.",
                examples: ["That scheming little cow — role-play tone only."],
              },
            ],
          },
        },
      ],
      finale: {
        prompt:
          "Improv · 90 s · phones, graft, attitude. Use ≥6 phrases from Lesson 1 (both lessons if you remember them).",
      },
      homework: {
        note:
          "Pick Beat 3 + Beat 5. Shadow 4 tape lines × 3 takes (audio). Write 3 sentences: one cocky/entitled, one pretty solid, one crack on with….",
      },
    },
    {
      id: "s01e02",
      season: 1,
      num: 2,
      title: "Lesson 2",
      icon: "⚡",
      tagline: "Knock it out of the park · scraps · glow-up · politics",
      synopsis:
        "Six beats · scraps & glow-up · gym culture · banter & confidence. Clip → tape → talk.",
      beats: [
        {
          id: "beat-1-smash-done",
          label: "Beat 1 · Smash it · done for",
          teacher:
            "Beat 1 · win big, then clock off. Tape: smash it out of the park · That's me done for.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "it's full of toffs",
            "Smash it out of the park",
            "That's me done for",
          ],
          watch: {
            videoUrl: "media/lesson2/01-full-of-toffs.mp4",
            note: "Beat 1 clip · it's full of toffs.",
          },
          context: {
            tone: "Class · posh · success · clock off",
            meanings: [
              "it's full of toffs = it's full of posh / upper-class people (toff = snobbish rich type, BrE slang).",
              "smash it out of the park = do something brilliantly — huge success (from baseball imagery).",
              "That's me done (for) = I'm finished / that's me finished for now (BrE colloquial).",
            ],
          },
          speak: {
            mission: "60 s · one thing you smashed · one That's me done for moment.",
            starters: [
              "I smashed it out of the park when…",
              "That's me done for — I'm off to…",
            ],
            questions: [
              {
                q: "When did you (or someone) smash it out of the park — exam, pitch, performance?",
                examples: [
                  "Smash it out of the park = ace it completely.",
                ],
              },
              {
                q: "What does That's me done for mean in your routine — work, study, parenting?",
                examples: [
                  "That's me done for today — no more emails.",
                ],
              },
            ],
          },
        },
        {
          id: "beat-2-fight-scrap",
          label: "Beat 2 · Had a pop · scraps",
          teacher:
            "Beat 2 · conflict & kids upset · full lines on tape. Steal whole sentences for speak, not chopped chunks.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "He had a pop at me",
            "He had my kids in bits",
            "He went for me",
            "He threw the first punch",
            "He's not going to believe me over him",
          ],
          watch: {
            videoUrl: "media/lesson2/02-he-threw-the-first-punch.mp4",
            note: "Beat 2 clip · fight / he threw the first punch.",
          },
          context: {
            tone: "Fight & fallout · BrE punches",
            meanings: [
              "have a pop at (someone) = have a go at them — attack verbally or start a fight (BrE informal).",
              "have someone in bits = leave them very upset / in pieces (often kids crying).",
              "go for (someone) = attack them physically or verbally.",
              "throw the first punch = start the physical fight.",
              "not believe me over him = sides with him, not with me — trust / credibility lost.",
            ],
          },
          speak: {
            mission:
              "Role-play lightly · use ≥3 tape lines · no real violence — tone only.",
            starters: [
              "He had a pop at me because…",
              "He had my kids in bits when…",
              "He's not going to believe me over him.",
            ],
            questions: [
              {
                q: "Lex drill: pair A had a pop at B · B had kids in bits — invent context (school gate, online, family).",
                examples: [
                  "He had a pop at me in front of everyone.",
                  "He had my kids in bits — they were crying.",
                ],
              },
              {
                q: "Who threw the first punch in the story — and when is went for me only verbal?",
                examples: [
                  "He went for me / He threw the first punch — clarify literal vs metaphor.",
                ],
              },
              {
                q: "When has someone not believed you over another person?",
                examples: [
                  "He's not going to believe me over him.",
                ],
              },
            ],
          },
        },
        {
          id: "beat-3-glow-politics",
          label: "Beat 3 · Glow-up · wide berth",
          teacher:
            "Beat 3 · comparison & boundaries. Tape: nothing on you · glow-up · give politics a wide berth (repeat from L1 — new scene).",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "She's got nothing on you",
            "Who's got a glow-up here",
            "Give politics a wide berth",
          ],
          watch: {
            videoUrl: "media/lesson2/03-shes-got-nothing-on-you.mp4",
            note: "Beat 3 clip · she's got nothing on you.",
          },
          context: {
            tone: "Put-down vs praise · distance",
            meanings: [
              "have nothing on (someone) = is not as good as you — She's got nothing on you = you're better.",
              "glow-up = obvious positive transformation (looks / vibe / confidence).",
              "Who's got a glow-up here? = who improved the most? — playful comparison.",
              "give politics a wide berth = stay away from political argument (same idiom as Lesson 1).",
            ],
          },
          speak: {
            mission: "90 s · glow-up story + one topic you give a wide berth.",
            starters: [
              "She's got nothing on you when…",
              "Who's got a glow-up here — definitely…",
              "Give politics a wide berth at…",
            ],
            questions: [
              {
                q: "When would you say She's got nothing on you — friend, rival, ex?",
                examples: ["Supportive banter · not mean girl energy."],
              },
              {
                q: "Who's got a glow-up here — you, a friend, a city? Steal the question frame.",
                examples: ["Who's got a glow-up here? Honestly, …"],
              },
              {
                q: "Where do you give politics a wide berth — table, group chat, work?",
                examples: ["Give politics a wide berth — change the subject."],
              },
            ],
          },
        },
        {
          id: "beat-4-boots-game",
          label: "Beat 4 · Fill your boots · head in the game",
          teacher:
            "Beat 4 · go for it / overload / focus · public dig. Tape: fill your boots · they're giving you loads · get your head in the game · dig you out.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "Fill your boots",
            "They're giving you loads",
            "Get your head in the game",
            "Dig you out",
          ],
          watch: {
            videoUrl: "media/lesson2/04-hes-slaying-him.mp4",
            note: "Beat 4 clip · he's slaying him.",
          },
          context: {
            tone: "BrE push · overload · public call-out",
            meanings: [
              "fill your boots = help yourself / take as much as you want — often permission (BrE informal).",
              "they're giving you loads = they're giving you a lot (work, hassle, material, opportunity — context decides).",
              "get your head in the game = concentrate; stop drifting; engage properly.",
              "dig you out = tear into you publicly — criticise or attack you in front of others (BrE informal, show sense).",
            ],
          },
          speak: {
            mission:
              "Pair or small group · use the cool words · 60–90 s per speaker, then swap.",
            discussionBody:
              "Does competitive sport actually build character, or does it just encourage bullying and toxic toughness? How do you tell the difference between harmless banter among teammates and genuine bullying? When should parents step in to \"dig their kids out\" of trouble, and when should they let them fail on their own? What helps you \"get your head in the game\" when you feel overwhelmed or criticized in public?",
            questions: [],
          },
        },
        {
          id: "beat-5-gym-fallout",
          label: "Beat 5 · Gym culture · fallout",
          teacher:
            "Beat 5 · hierarchy, honesty, scandal tone. Sensitive line: she was spiked — context only, no victim-blaming.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "come with their tail between their legs",
            "only a handful of gymnasts have got what it takes to make it",
            "I'm gonna speak plainly",
            "this is gonna blow up pretty quickly",
            "she was spiked",
            "over-invested parents",
            "the natural pecking order",
            "roly-poly",
            "without so much as a wag of the finger",
          ],
          watch: {
            videoUrl: "media/lesson2/05-toxically-ambitious-parents.mp4",
            note: "Beat 5 clip · toxically ambitious parents · steal tape from context.",
          },
          context: {
            tone: "Pecking order · parents · serious reveal",
            meanings: [
              "come with their tail between their legs = return ashamed, defeated, humbled.",
              "only a handful … have got what it takes to make it = very few have the talent and grit to succeed at the top level.",
              "I'm gonna speak plainly = I'll be direct / no sugar-coating.",
              "this is gonna blow up pretty quickly = scandal / anger will explode soon (informal).",
              "she was spiked = someone put drugs in her drink (serious — discuss safely in class).",
              "over-invested parents = parents who push too hard / live through the child.",
              "the natural pecking order = who ranks above whom — social hierarchy.",
              "roly-poly = неваляшка — wobble doll that rights itself; in the show: nickname / group label.",
              "without so much as a wag of the finger = without even a tiny warning or reaction — no discipline, no “don’t do that” (wag of the finger = mild scolding gesture).",
            ],
          },
          speak: {
            mission:
              "Pair or small group · ≥4 cool words · no real names · spike = facts + safety only.",
            discussionBody:
              "At what point does a supportive parent become an \"over-invested\" one, and how does that affect a child's motivation? Is brutal honesty from a coach or mentor helpful for growth, or does it just destroy confidence? Do you think a \"natural pecking order\" is inevitable in competitive teams or workplaces, or can leaders prevent it? Why do institutions or families sometimes let serious incidents slide \"without so much as a wag of the finger\" to protect their reputation?",
            questions: [],
          },
        },
        {
          id: "beat-6-on-the-plate",
          label: "Beat 6 · On the plate · banter",
          teacher:
            "Beat 6 · confidence, old rows, banter vs real hurt. Tape: knocked your confidence · still banging on about that · just banter · took a punt on me.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "it knocked your confidence",
            "you still banging on about that?",
            "move schools",
            "it was just banter",
            "i wasn't that fussed",
            "took a punt on me",
            "you're nowhere near close to",
          ],
          watch: {
            videoUrl: "media/lesson2/06-on-the-plate.mp4",
            note: "Beat 6 clip · on the plate · steal tape from context.",
          },
          context: {
            tone: "Confidence · old argument · banter · chance",
            meanings: [
              "it knocked your confidence = it shook / damaged how sure you felt about yourself.",
              "you still banging on about that? = are you still going on / complaining about that? (BrE informal, impatient).",
              "move schools = change to a different school.",
              "it was just banter = it was only joking / teasing — not meant as a real attack.",
              "I wasn't that fussed = I wasn't that bothered / I didn't care much (BrE).",
              "took a punt on me = took a chance / gambled on me (BrE informal punt = risky bet).",
              "you're nowhere near close to = you're not even close to (doing / reaching something).",
            ],
          },
          speak: {
            mission:
              "Pair or small group · steal the cool words · 60–90 s per speaker, then swap.",
            discussionQuestions: [
              "Have you ever received harsh feedback that really knocked your confidence and made you feel like you were nowhere near close to your goal? How did you bounce back?",
              "When something goes wrong, are you the type of person who genuinely isn't that fussed, or do your friends sometimes tell you, \"You still banging on about that?\"",
              "If a teenager or an adult is unhappy in a toxic environment, is it better to stay and fight, or simply walk away and start fresh — like having to move schools or change jobs?",
              "Can you remember a time when a mentor, boss, or friend took a punt on you even though you didn't have much experience yet?",
              "Do you agree that handing kids everything on a silver platter is a massive parenting mistake, or is giving your child an easy head start the whole point of working hard?",
              "How realistic is it to expect young people to have their whole life mapped out right after school? Did you have a clear plan at that age, or did you figure it out along the way?",
              "Why do some parents use harsh comparisons — like telling a son he's nowhere near close to being a real man — thinking it will motivate him, when it usually just knocks his confidence?",
              "How can parents strike a balance between supporting their children and doing them a disservice by solving all their problems for them?",
            ],
            questions: [],
          },
        },
      ],
      finale: {
        prompt:
          "Improv · 90 s · Lesson 2 tape. Mix beats 1–6 · aim for 6+ phrases.",
      },
      homework: {
        note:
          "Beat 2: shadow 3 full lines (had a pop / in bits / believe me over him) × 3 takes. Beat 6: shadow you still banging on about that? / it was just banter / took a punt on me × 3 takes.",
      },
    },
  ];

  function getSession(id) {
    for (var i = 0; i < SESSIONS.length; i++) {
      if (SESSIONS[i].id === id) return SESSIONS[i];
    }
    return null;
  }

  function getSessionsBySeason(season) {
    var n = Number(season) || 1;
    return SESSIONS.filter(function (s) {
      return (s.season || 1) === n;
    });
  }

  function buildFlow(session) {
    var beats = (session && session.beats) || defaultBeats(6);
    var screens = beats.map(function (b, i) {
      return {
        kind: "beat",
        id: b.id || "beat-" + (i + 1),
        label: b.label || "Beat " + (i + 1),
        short: String(i + 1),
        teacher: b.teacher || "",
        blocks: b.blocks || ["watch", "phrases", "speak"],
        phrases: b.phrases || [],
        watch: b.watch || null,
        context: b.context || null,
        speak: b.speak || null,
        optional: !!b.optional,
        time: b.time || "5–8 min",
      };
    });
    screens.push({
      kind: "finale",
      id: "finale",
      label: "Improv",
      short: "★",
      teacher:
        "Cool words stay on screen. Improvise — use as many tape phrases as you can.",
      prompt:
        (session && session.finale && session.finale.prompt) ||
        "Improvise with the tape phrases.",
      time: "10–15 min",
    });
    screens.push({
      kind: "homework",
      id: "homework",
      label: "Homework",
      short: "HW",
      teacher: "Shadowing at home — audio only when clips land.",
      note:
        (session && session.homework && session.homework.note) ||
        "Shadow 3–5 lines × 3 takes when clips are ready.",
      time: "20–30 min",
    });
    return screens;
  }

  global.FLEABAG_BLOCK_META = BLOCK_META;
  global.FLEABAG_WORKSHOP_SESSIONS = SESSIONS;
  global.FLEABAG_WORKSHOP_getSession = getSession;
  global.FLEABAG_WORKSHOP_getSessionsBySeason = getSessionsBySeason;
  global.FLEABAG_WORKSHOP_buildFlow = buildFlow;
  global.FLEABAG_WORKSHOP_STEPS = [];
})(typeof window !== "undefined" ? window : globalThis);