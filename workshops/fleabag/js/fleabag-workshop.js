/**
 * Fleabag Workshop — beat-based club sessions.
 * Each episode = N discussion beats (clip → phrases → speak / shadow) + finale improv + HW.
 */
(function (global) {
  /** Shared block labels for beat screens */
  var BLOCK_META = {
    watch: {
      title: "Watch the moment",
      hint: "Your clip / timecode · 30–90 s",
    },
    phrases: {
      title: "Notice these lines",
      hint: "1–3 cool chunks from this beat · add to the tape",
    },
    context: {
      title: "Meaning & lexis",
      hint: "Patterns · collocations · how natives use it",
    },
    shadow: {
      title: "Shadow (optional here)",
      hint: "1–2 lines · echo once in class",
    },
    speak: {
      title: "Talk about it",
      hint: "Fullscreen discussion · 2–3 questions",
    },
  };

  /** Default skeleton if a session has no custom beats yet */
  function defaultBeats(n) {
    n = n || 8;
    var out = [];
    for (var i = 1; i <= n; i++) {
      out.push({
        id: "beat-" + i,
        label: "Beat " + i,
        teacher: "Clip → notice phrases → short talk. Mix blocks per beat as needed.",
        blocks: ["watch", "phrases", "speak"],
        phrases: [],
      });
    }
    return out;
  }

  var SESSIONS = [
    {
      id: "s01e01",
      season: 1,
      num: 1,
      title: "Episode 1 · Head above water",
      icon: "💥",
      tagline: "Fourth wall · chaos · grasping at anything",
      synopsis:
        "Angry, pervy, outrageous and hilarious, Fleabag arrives with a bang, as she spins through the city grasping at anyone and anything that might keep her head above water.",
      beats: [
        {
          id: "part-dickhead",
          label: "Part dickhead",
          teacher:
            "Opening beat · ‘perfect boyfriend’ list → punchline. Cool phrases from the clip. Discussion: why ‘nice’ can feel wrong / boring / dangerous.",
          blocks: ["watch", "context"],
          phrases: [
            "run baths",
            "hoover",
            "kind and supportive",
            "laugh at all of my jokes",
            "really fucking affectionate",
            "Sounds like a dickhead",
          ],
          watch: {
            videoUrl: "media/s01e01/01-part-dickhead.mp4",
            note:
              "~40 s · He’d cook all the time, run baths, hoover… kind and supportive… laugh at all of my jokes… really fucking affectionate. — Sounds like a dickhead.",
          },
          context: {
            tone: "Lexical · domestic care + soft-partner labels + the punchline",
            meanings: [
              "run a bath / run baths = fill the tub with water for someone (caring, intimate chore).",
              "hoover (BrE verb) = vacuum-clean (from the brand Hoover) — He’d hoover = he’d do the housework.",
              "kind and supportive = warm + emotionally on your side (praise… or a flat ‘nice guy’ label).",
              "laugh at all of my jokes = always find you funny — love, or people-pleasing?",
              "really fucking affectionate (18+) = very physically / emotionally loving (show energy; in class you can soften to really affectionate).",
              "Sounds like a dickhead = punchline: after a perfect list, she / we reject the ‘too good’ type — comic, cruel, or honest?",
            ],
            examples: [
              "RUN A BATH — run a bath · run baths · run someone a bath · I’ve run you a bath.",
              "He’d cook all the time, run baths, hoover.",
              "She ran me a bath after a brutal day.",
              "HOOVER — hoover the flat / the stairs / after dinner · give the place a quick hoover · (AmE: vacuum).",
              "He’d hoover without being asked.",
              "Can you hoover before they arrive?",
              "KIND AND SUPPORTIVE — kind and supportive · emotionally supportive · supportive of my choices / career.",
              "He was kind and supportive — and somehow I still felt bored.",
              "LAUGH AT … JOKE(S) — laugh at my jokes · laugh at everything I say · never laughs at my jokes.",
              "He’d laugh at all of my jokes.",
              "If they laugh at absolutely everything, is it love — or no real opinion?",
              "AFFECTIONATE — really / fucking affectionate · physically affectionate · not very affectionate · affectionate with strangers (awkward).",
              "Plus, he was really fucking affectionate.",
              "SOUNDS LIKE A… — Sounds like a dickhead. · Sounds like a catch. · Sounds like a red flag. · Sounds like my ex.",
              "Sounds like a dickhead.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit (don’t force every line).",
            starters: [
              "He’d cook / run baths / hoover — and somehow…",
              "Kind and supportive is great, but…",
              "He’d laugh at all of my jokes, which made me wonder…",
              "Too affectionate can feel like…",
              "Sounds like a dickhead — because…",
            ],
            questions: [
              {
                q: "The “Dickhead” Paradox: Why does a partner who is kind, supportive, and cooks / hoovers make some people feel uncomfortable? Is there a fine line between being supportive and being boring?",
                examples: [
                  "They’re perfect on paper — zero spark.",
                  "You feel guilty for wanting more drama / edge.",
                  "Supportive starts to feel like a parent, not a partner.",
                  "You sabotage ‘nice’ because it feels safer than being happy.",
                ],
              },
              {
                q: "Gender roles: In your culture, is a man who does all the cooking and cleaning viewed as the perfect catch, or is he subtly judged? Should chores be split 50/50?",
                examples: [
                  "Perfect catch — finally, emotional labour shared.",
                  "Judged as ‘not masculine’ by family / friends.",
                  "50/50 sounds fair — real life is messier (shifts, kids, energy).",
                  "Who notices the invisible chores (planning, remembering)?",
                ],
              },
              {
                q: "Too affectionate: How can you tell the difference between genuine affection and love bombing at the beginning? Why does someone being “too nice” sometimes trigger our alarm bells?",
                examples: [
                  "Genuine: steady, consistent, respects no.",
                  "Love bombing: too much too fast · future talk on date two.",
                  "Alarm bells: you’re being rushed past your usual pace.",
                  "Past hurt: ‘nice’ feels like a mask you’ve seen before.",
                ],
              },
              {
                q: "The Humor Test: He’d laugh at all of my jokes. If a partner laughs at absolutely everything you say, does it show deep love — or that they’re just trying to please you and lack their own opinion?",
                examples: [
                  "Deep love: they delight in you, not every punchline.",
                  "People-pleasing: they never disagree, even on bad jokes.",
                  "You start testing them with worse jokes on purpose.",
                  "Best: they laugh when it’s funny — and gently roast you when it isn’t.",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission:
              "Warm-up · practise the patterns out loud. Short turns. Then open Discussion for the deep talk.",
            drills: [
              {
                label: "RUN A BATH / HOOVER",
                bank: "run a bath · run someone a bath · hoover the flat / the stairs · cook all the time",
                task: "Two lines: “He’d ___ without being asked” and “The kindest domestic thing someone did for me was…”",
              },
              {
                label: "KIND AND SUPPORTIVE",
                bank: "kind and supportive · emotionally supportive · supportive of my choices",
                task: "Say when ‘kind and supportive’ is exactly what you need — and when it feels flat / boring.",
              },
              {
                label: "LAUGH AT MY JOKES",
                bank: "laugh at all of my jokes · never laughs at my jokes · laugh along",
                task: "Finish: “If they laugh at absolutely everything I say, I feel ___ because…”",
              },
              {
                label: "AFFECTIONATE / DICKHEAD",
                bank: "really affectionate · too affectionate · Sounds like a dickhead / a catch / a red flag",
                task: "Describe a ‘perfect on paper’ partner in 2 sentences — then land the punchline: “Sounds like a ___.”",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "Models first · then a real micro-story with the cool phrases.",
            items: [
              {
                label: "DOMESTIC CARE",
                bank: "run baths · hoover · cook all the time",
                models: [
                  "He’d cook all the time, run baths, hoover.",
                  "She ran me a bath after a brutal day.",
                  "He’d hoover without being asked.",
                ],
                say: "Your turn (30–40 s): a real moment of domestic care — cooking, baths, hoovering — that felt loving… or strangely empty. What happened?",
              },
              {
                label: "NICE → PUNCHLINE",
                bank: "kind and supportive · laugh at all of my jokes · really affectionate · Sounds like a dickhead",
                models: [
                  "He was kind and supportive — and somehow I still felt bored.",
                  "He’d laugh at all of my jokes.",
                  "Plus, he was really fucking affectionate.",
                  "Sounds like a dickhead.",
                ],
                say: "Your turn: list someone’s ‘perfect partner’ qualities — then land your honest punchline: Sounds like a ___ (dickhead / catch / red flag / my ex).",
              },
            ],
          },
        },
        {
          id: "startup-loan",
          label: "Startup loan",
          teacher:
            "Bank pitch + wardrobe fail. Cool BrE chunks first (iron out / bits and pieces / get you far). Discussion: awkward recoveries → calculated risk vs madness.",
          blocks: ["watch", "context"],
          phrases: [
            "iron out (the) details",
            "bits and pieces",
            "won't get you very far",
            "considering a loan",
            "a top on underneath",
          ],
          watch: {
            videoUrl: "media/s01e01/02-startup-loan.mp4",
            note:
              "~1.5 min · We really appreciate you considering us for a startup loan… details to iron out… bits and pieces… won’t get you very far… I thought I had a top on underneath.",
          },
          context: {
            tone: "Lexical · soft bank English + the wardrobe punchline",
            meanings: [
              "iron out (the) details = smooth away small problems / disagreements before a deal (literally: press with an iron).",
              "bits and pieces = various small things / leftover odds and ends / minor points still unclear.",
              "get someone far / won’t get you very far = help you succeed — or the opposite: that approach won’t take you far here.",
              "considering a loan / considering us for a startup loan = reviewing / weighing up a loan application (polite bank speak).",
              "a top on underneath = a top (T-shirt / vest) under the outer layer — Fleabag’s failed cover story when she’s… not dressed for a bank.",
            ],
            examples: [
              "IRON OUT — iron out the details / a few issues / our differences · We’ve still got a couple of things to iron out.",
              "There are a couple of details that we need to iron out.",
              "Let’s iron out the contract before we sign.",
              "BITS AND PIECES — bits and pieces of evidence / information · one or two bits and pieces · pack up your bits and pieces.",
              "One or two bits and pieces I’m going to need to see some more on.",
              "I still need a few bits and pieces for the application.",
              "GET … FAR — hard work will get you far · that kind of thing won’t get you very far · charm only gets you so far.",
              "I’m sorry, that kind of thing won’t get you very far here any more.",
              "Politeness gets you far — until they need the paperwork.",
              "CONSIDERING A LOAN — considering a loan · considering us for a startup loan · We’re still considering your application.",
              "We really appreciate you considering us for a startup loan.",
              "Would you ever consider a loan for a dream project?",
              "A TOP ON UNDERNEATH — I thought I had a top on underneath · nothing on underneath · wear something underneath.",
              "Oh, no, sorry. I thought I had a top on underneath.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit.",
            starters: [
              "We still need to iron out…",
              "There are a few bits and pieces…",
              "That kind of thing won’t get you very far when…",
              "When I was considering a loan…",
              "I thought I had a top on underneath — classic me when…",
            ],
            questions: [
              {
                q: "Fleabag made a ridiculous mistake because she forgot what she was wearing. What is the most awkward or embarrassing thing that has ever happened to you during an important meeting, exam, or job interview?",
                examples: [
                  "Wrong clothes / zipper / coffee spill / wrong name.",
                  "Tech fail: shared the wrong screen / mute for 10 minutes.",
                  "Blank mind: forgot your own CV story.",
                  "Said the quiet part out loud — then froze.",
                ],
              },
              {
                q: "How do you recover after a complete disaster in a conversation? Do you try to laugh it off, or do you run away in panic?",
                examples: [
                  "Laugh it off + one clean apology.",
                  "Name it fast: ‘That was awkward — can we restart?’",
                  "Panic exit / change the subject / hide in the bathroom.",
                  "Send a follow-up message later — safer than live repair.",
                ],
              },
              {
                q: "When considering a loan to start a business, where is the line between a “calculated risk” and “pure madness”? Would you ever risk your own savings for a dream project like Fleabag did?",
                examples: [
                  "Calculated: numbers, plan B, money you can lose.",
                  "Madness: rent money, no plan, vibes only.",
                  "Yes — once, for something that mattered more than safety.",
                  "Never — I’d rather bootstrap slowly / find a partner.",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission:
              "Warm-up · practise the bank English out loud. Short turns. Then Discussion.",
            drills: [
              {
                label: "IRON OUT / BITS AND PIECES",
                bank: "iron out the details / a few issues · one or two bits and pieces · see some more on…",
                task: "Bank voice (20 s): “We really appreciate you considering us… There are a couple of details we need to iron out, and one or two bits and pieces…” — finish the sentence.",
              },
              {
                label: "WON’T GET YOU VERY FAR",
                bank: "won’t get you very far · gets you far · only gets you so far",
                task: "Two lines: “___ will get you far in life” and “___ won’t get you very far in a bank / exam / first date.”",
              },
              {
                label: "CONSIDERING A LOAN",
                bank: "considering a loan · considering us for a startup loan · still considering your application",
                task: "30 s: Would you consider a loan for a café / app / course? What’s the one detail you’d need to iron out first?",
              },
              {
                label: "TOP ON UNDERNEATH",
                bank: "I thought I had a top on underneath · nothing on underneath · wear something underneath",
                task: "One awkward recovery line after a wardrobe / appearance fail — laugh it off in English.",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "Models first · then a real micro-story with the cool phrases.",
            items: [
              {
                label: "SOFT BANK ENGLISH",
                bank: "iron out (the) details · bits and pieces · won’t get you very far · considering a loan",
                models: [
                  "We really appreciate you considering us for a startup loan.",
                  "There are a couple of details that we need to iron out.",
                  "One or two bits and pieces I’m going to need to see some more on.",
                  "I’m sorry, that kind of thing won’t get you very far here any more.",
                ],
                say: "Your turn (30–40 s): a real ‘almost yes’ moment — job, visa, bank, landlord — where they still needed to iron out details / bits and pieces. What happened?",
              },
              {
                label: "AWKWARD RECOVERY",
                bank: "a top on underneath · laugh it off · won’t get you very far",
                models: [
                  "Oh, no, sorry. I thought I had a top on underneath.",
                  "Charm won’t get you very far once the paperwork starts.",
                ],
                say: "Your turn: an embarrassing meeting / exam / interview moment — and how you recovered (or didn’t).",
              },
            ],
          },
        },
        {
          id: "sister",
          label: "Sister",
          teacher:
            "Claire + café + pride + nuclear sibling ammo. Cool phrases: bail out / bringing that up / ‘really well’. Discussion: family money → dirty secrets used as weapons.",
          blocks: ["watch", "context"],
          phrases: [
            "doing really well",
            "the top that she lost years ago",
            "super-high-powered",
            "bail someone out",
            "The only thing harder than… is…",
            "When are you going to stop bringing that up?",
          ],
          watch: {
            videoUrl: "media/s01e01/03-sister.mp4",
            note:
              "~1.5 min · lecture-hall sister energy · café check-in · top she lost… bail you out… When are you going to stop bringing that up? · sink nuclear option.",
          },
          context: {
            tone: "Lexical · façade English + money/pride + weaponised past",
            meanings: [
              "doing really well = the ‘I’m fine’ mask — often said when you’re exhausted or breaking inside.",
              "the top that she lost years ago = Fleabag’s quiet jab / theft as sibling score-keeping (I’m wearing what you ‘lost’).",
              "super-high-powered = very successful, high-status, intimidatingly competent (job / sister / boss energy).",
              "bail someone out = rescue them from trouble — especially money / debt / a mess they can’t fix alone.",
              "The only thing harder than A is B = set up two painful options; B is worse (here: confess failure < ask for money).",
              "bring something up = mention an old topic again — often a wound. When are you going to stop bringing that up? = stop dragging that shame into every fight.",
            ],
            examples: [
              "DOING REALLY WELL — I’m doing really well · We’re doing really well, thanks · (said through gritted teeth).",
              "How’s the café? — Oh, doing really well.",
              "People say they’re doing really well when they can’t admit they’re tired.",
              "THE TOP SHE LOST — I’m wearing the top that she lost years ago · the one you ‘lost’ · still wearing your jumper.",
              "I’m wearing the top that she lost years ago, so…",
              "SUPER-HIGH-POWERED — a super-high-powered sister / job / lawyer · high-powered career · high-flyer.",
              "Having to tell your super-high-powered sister you’ve failed…",
              "BAIL … OUT — bail someone out · ask her to bail you out · bail me out financially · I can’t keep bailing you out.",
              "The only thing harder… is having to ask her to bail you out.",
              "Would you rather take a bank loan or ask a relative to bail you out?",
              "THE ONLY THING HARDER THAN… IS… — The only thing harder than failing is asking for help. · The only thing harder than saying no is feeling used.",
              "The only thing harder than having to tell your super-high-powered sister… is having to ask her to bail you out.",
              "BRING THAT UP — bring something up · stop bringing that up · Why are you bringing that up now? · Don’t bring that up in front of people.",
              "When are you going to stop bringing that up?",
              "She brings up the sink every time Claire gets moral.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit.",
            starters: [
              "I’m doing really well — which usually means…",
              "She asked in public so that…",
              "The only thing harder than ___ is…",
              "I’d rather take a bank loan than ask family to bail me out because…",
              "I hide failures from loved ones when…",
              "I’ll bail you out once — but the line is…",
              "When are you going to stop bringing that up?",
              "I only bring up old mistakes when…",
            ],
            questions: [
              {
                q: "Why do people often try to look perfectly fine and say they are doing “really well” even when they are exhausted or broken inside? Is it hard for you to admit you’re tired or struggling — and in your culture, is complaining acceptable, or are you expected to always be positive?",
                examples: [
                  "Pride / don’t want pity / don’t want to be a burden.",
                  "Work culture: ‘I’m fine’ is the default.",
                  "Family expects strength — soft feelings stay private.",
                  "You can complain a little — but not look ‘weak’.",
                ],
              },
              {
                q: "Fleabag and Claire are in a quiet lecture hall. Why does Claire choose this public place to ask about the failing café — genuine interest, or so Fleabag won’t make a scene? Why is “How is it going with the café?” so hard to hear in front of other people?",
                examples: [
                  "Public = safer for Claire; Fleabag can’t explode.",
                  "Genuine worry wrapped in control.",
                  "Shame: failure becomes a performance for strangers.",
                  "Defensive fast = the question hits the wound she was hiding.",
                ],
              },
              {
                q: "Fleabag says the only thing harder than admitting failure to her super-high-powered sister is asking her to bail her out. Why is family money so humiliating? Would you rather take a high-interest bank loan — or ask a relative to bail you out? Why?",
                examples: [
                  "Bank = cold, but no lifelong scoreboard.",
                  "Family help = love… and leverage / lectures forever.",
                  "Humiliation: they already think you’re chaotic.",
                  "I’d ask once, with a clear repayment plan.",
                ],
              },
              {
                q: "Have you ever hidden failures or problems from loved ones so they wouldn’t worry — or look down on you? Is total independence always worth that stress?",
                examples: [
                  "Hid debt / a breakup / a failed exam / a job loss.",
                  "Independence felt like dignity — until it became loneliness.",
                  "Telling one safe person helped more than ‘handling it alone’.",
                  "Some secrets protect others; some just protect your ego.",
                ],
              },
              {
                q: "If someone constantly asks you to help or bail them out, where is the line between being supportive and being used? How do you say “no” without drowning in guilt?",
                examples: [
                  "Once = support. Pattern + no change = being used.",
                  "Soft no: ‘I can’t do money — I can help you look at a plan.’",
                  "Hard no: ‘I can’t bail you out this time.’",
                  "Guilt is normal — resentment is the warning light.",
                ],
              },
              {
                q: "When Claire goes superior / moral, Fleabag fires the nuclear line about the sink. Why that weapon — can’t she handle being looked down on, so she has to drag Claire down to her level? In your arguments, do you ever bring up someone’s embarrassing past just to defend yourself — cheap tactic, or fair when they’re too judgmental?",
                examples: [
                  "Nuclear option: equalise the shame fast.",
                  "If you look down on me, I burn your façade.",
                  "Cheap: old dirt that isn’t about this fight.",
                  "Fair-ish: they started the morality lecture — you refuse the pedestal.",
                ],
              },
              {
                q: "Claire has degrees, career, husband, Burberry — and Fleabag reduces her to the sink. How does that line crack the perfect façade vs the shamed past? Why are ‘flawless’ people so sensitive to old mistakes — and why do we find it so satisfying when an ‘ideal’ person turns out messy?",
                examples: [
                  "One dirty secret can outweigh the whole résumé in a fight.",
                  "Perfect image = fragile; one stain feels fatal.",
                  "Schadenfreude: relief that they’re human too.",
                  "We hate judgment more than we love honesty — until the mask slips.",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission:
              "Warm-up · patterns out loud. Short turns. Then Discussion.",
            drills: [
              {
                label: "DOING REALLY WELL",
                bank: "doing really well · I’m fine · hanging in there · surviving",
                task: "Say a ‘mask’ answer and then the honest one: “I’m doing really well” → “Actually…”",
              },
              {
                label: "BAIL SOMEONE OUT",
                bank: "bail someone out · bail me out financially · I can’t keep bailing you out",
                task: "Two lines: “I’d bail them out if…” and “I won’t bail them out when…”",
              },
              {
                label: "SUPER-HIGH-POWERED",
                bank: "super-high-powered sister / job / lawyer · high-flyer · intimidatingly successful",
                task: "Describe a ‘Claire type’ in one sentence — no names needed.",
              },
              {
                label: "THE ONLY THING HARDER THAN… IS…",
                bank: "The only thing harder than A is B",
                task: "Fire three finishes about pride, money, or family. One funny, one honest, one dark.",
              },
              {
                label: "BRING THAT UP",
                bank: "bring that up · stop bringing that up · Why are you bringing that up now?",
                task: "Two lines: “When are you going to stop bringing that up?” and “I only bring it up when…”",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "Models first · then a real micro-story with the cool phrases.",
            items: [
              {
                label: "FAÇADE",
                bank: "doing really well · How’s it going with…?",
                models: [
                  "How’s the café? — Oh, doing really well.",
                  "People say they’re doing really well when they can’t admit they’re tired.",
                ],
                say: "Your turn (30–40 s): a time you said you were doing really well — what was actually going on underneath?",
              },
              {
                label: "PRIDE & BAIL-OUT",
                bank: "super-high-powered · bail someone out · The only thing harder than… is…",
                models: [
                  "The only thing harder than having to tell your super-high-powered sister… is having to ask her to bail you out.",
                  "I’d rather take a bank loan than ask family to bail me out.",
                  "I’m wearing the top that she lost years ago, so…",
                ],
                say: "Your turn: asking family for money/help — or being the one who bails others out. What happened, and where was the line?",
              },
              {
                label: "WEAPONISED PAST",
                bank: "When are you going to stop bringing that up? · bring that up · perfect façade",
                models: [
                  "When are you going to stop bringing that up?",
                  "She brings up the sink every time Claire gets moral.",
                  "Don’t bring that up in front of people.",
                ],
                say: "Your turn: a fight where someone dragged up an old embarrassing mistake — or you did. Cheap shot, or fair defence?",
              },
            ],
          },
        },
        {
          id: "shopping",
          label: "Shopping",
          teacher:
            "Cheap clothes joke with Boo. One nuclear cool chunk: they give me the thrush (+ fanny breathe). Discussion: comfort vs look vs budget — keep it light, laugh allowed.",
          blocks: ["watch", "context"],
          phrases: [
            "they give me the thrush",
            "They don’t let your fanny breathe",
          ],
          watch: {
            videoUrl: "media/s01e01/04-shopping.mp4",
            note:
              "~50 s · cheap trousers joke with Boo · they give me the thrush · They don’t let your fanny breathe.",
          },
          context: {
            tone: "Lexical · body + clothes humour (18+ BrE · classroom-safe paraphrase OK)",
            meanings: [
              "give someone the thrush = (joke) cheap / synthetic trousers so unbreathable they cause thrush — comic exaggeration of ‘these clothes are bad for your body’.",
              "They don’t let your fanny breathe (BrE, 18+) = the fabric traps heat / moisture; nothing ‘breathes’. Softer classroom version: They don’t let anything breathe / the fabric isn’t breathable.",
            ],
            examples: [
              "THRUSH / TROUSERS — they give me the thrush · these trousers give you the thrush · cheap synthetics = no air.",
              "We buy the cheap ones even though they give me the thrush.",
              "DON’T LET … BREATHE — They don’t let your fanny breathe · the fabric doesn’t breathe · nothing breathable about them.",
              "They look great — they just don’t let your fanny breathe.",
              "BREATHABLE — breathable fabric / cotton · nothing breathable · completely unbreathable.",
              "Claire wants breathable quality; Fleabag and Boo want the bargain and the joke.",
            ],
          },
          speak: {
            mission:
              "Personal English · 45–60 s · steal the joke energy, not every rude word if that feels safer.",
            starters: [
              "They looked amazing, but they give me the thrush…",
              "They don’t let your fanny breathe — classic when…",
              "I bought it because it was cheap / stunning, and then…",
              "My priority is price / look / comfort because…",
            ],
            questions: [
              {
                q: "Fleabag and Boo joke about buying cheap clothes they know aren’t comfortable — they’d rather laugh than stress about the budget. Have you ever bought something that looked amazing or was incredibly cheap, but turned out completely unwearable or terribly uncomfortable? Worth it, or instant regret?",
                examples: [
                  "Sale heels you wore once and cried.",
                  "Skinny jeans that cut off circulation.",
                  "Synthetic top that looked chic and felt like a plastic bag.",
                  "Worth it for one photo — never again.",
                ],
              },
              {
                q: "For Claire, expensive breathable clothes are basic; for Fleabag and Boo, cheap is reality turned into a joke. When you buy clothes, what’s the main priority — price, look, or how comfortable / “breathable” the material is? Have you ever bought something synthetic and awful just because it looked stunning or was on a massive sale?",
                examples: [
                  "Price first — student / survival mode.",
                  "Look first — comfort is tomorrow’s problem.",
                  "Breathable fabric or I won’t wear it twice.",
                  "Sale brain: 70% off overrides common sense.",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission: "Warm-up · short & cheeky. Then Discussion.",
            drills: [
              {
                label: "GIVE ME THE THRUSH",
                bank: "they give me the thrush · these ___ give you the thrush · cheap synthetics",
                task: "Finish: “I still buy them even though they give me the thrush because…”",
              },
              {
                label: "DON’T LET … BREATHE",
                bank: "They don’t let your fanny breathe · the fabric doesn’t breathe · nothing breathable",
                task: "Describe one unwearable item in one comic line — use breathe / breathable / thrush if you dare.",
              },
              {
                label: "PRICE / LOOK / COMFORT",
                bank: "on a massive sale · looked stunning · completely unwearable · breathable fabric",
                task: "Rank your triad out loud: price · look · comfort — then defend #1 in 15 seconds.",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "Models first · then a real micro-story with the cool phrases.",
            items: [
              {
                label: "CHEAP JOKE",
                bank: "they give me the thrush · They don’t let your fanny breathe",
                models: [
                  "We buy the cheap ones even though they give me the thrush.",
                  "They look great — they just don’t let your fanny breathe.",
                ],
                say: "Your turn (30–40 s): a clothing fail — cheap or gorgeous — that was unwearable. Was it worth the joke / the photo / the regret?",
              },
            ],
          },
        },
        {
          id: "bad-feminists",
          label: "Bad feminists",
          teacher:
            "Lecture-hall hands up · shared insecurity. Cool chunks: trade 5 years… / hairy nipples. Discussion: automatic honesty → toxic perfection → would you press the button?",
          blocks: ["watch", "context"],
          phrases: [
            "trade 5 years of your life for the perfect body",
            "Raise your hand if…",
            "I’ve got really hairy nipples",
          ],
          watch: {
            videoUrl: "media/s01e01/05-bad-feminists.mp4",
            note:
              "~45 s · Raise your hand if you’d trade 5 years… · both hands up · I’ve got really hairy nipples.",
          },
          context: {
            tone: "Lexical · body honesty + the ‘deal with the devil’ question",
            meanings: [
              "Raise your hand if… = public poll / confession format — your body answers before your filter does.",
              "trade X for Y = give up something valuable to get something else (here: years of life ↔ perfect body).",
              "I’ve got really hairy nipples = blunt body confession / punchline honesty — break the solemn mood with something raw and human.",
            ],
            examples: [
              "RAISE YOUR HAND IF… — Raise your hand if you’ve ever… · Raise your hand if you’d… · Keep your hand up if…",
              "Raise your hand if you’d trade 5 years of your life for the perfect body.",
              "TRADE … FOR… — trade 5 years for the perfect body · trade freedom for security · I wouldn’t trade that for anything.",
              "Would you trade five years of your life for ___?",
              "They raise their hands before the brain can negotiate.",
              "HAIRY NIPPLES / BODY HONESTY — I’ve got really hairy nipples · nobody’s perfect · the unfiltered detail.",
              "I’ve got really hairy nipples.",
              "Sometimes the funniest line is just an ugly truth said out loud.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · be as honest as the room allows.",
            starters: [
              "Raise your hand if… — my body answered before my brain…",
              "I’d trade 5 years for ___ because…",
              "I wouldn’t press that button because…",
              "We’re so different, but we both…",
              "I’ve got really hairy nipples energy = I’d rather say the ugly truth than…",
            ],
            questions: [
              {
                q: "When the speaker asks about trading 5 years for the perfect body, Fleabag and Claire both raise their hands instantly — sisters who disagree on everything else. Why the same automatic reaction? What does that say about a hidden, shared insecurity? Have you ever blurted an answer or made a gesture in public before your brain could filter it — and was it scary when your body revealed a truth you wanted to keep secret?",
                examples: [
                  "Twin instinct: same wound, different lives.",
                  "Hand up = desire they pretend they don’t have.",
                  "Blurted a crush / salary / insecurity in a room.",
                  "Scary: everyone saw it; also freeing.",
                ],
              },
              {
                q: "They realise they’re the only ones in the hall with hands up — and feel ashamed. Why so deep? Be Fleabag-honest: if a magical button gave you your dream appearance, career, or skill for exactly 5 years of your life, would you press it? Why or why not?",
                examples: [
                  "Shame: ‘bad feminist’ / vain / weak in public.",
                  "Yes — for health, face, voice, a skill I’d kill for.",
                  "No — time is the only non-refundable currency.",
                  "Maybe for someone I love — not for Instagram.",
                ],
              },
              {
                q: "Claire has career and money; Fleabag is free and chaotic — yet both would sacrifice years for physical perfection. Why does changing the outside so often feel like it will magically fix the inside? Does modern society put too much pressure on women (and men) to look flawless — and how do you handle beauty standards when scrolling social media?",
                examples: [
                  "If I look ‘done’, maybe I’ll finally feel enough.",
                  "Outside fix = temporary anaesthetic for inside noise.",
                  "Mute / unfollow / reality-check the lighting.",
                  "I feel the pressure — and I still catch myself comparing.",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission: "Warm-up · patterns out loud. Then Discussion.",
            drills: [
              {
                label: "RAISE YOUR HAND IF…",
                bank: "Raise your hand if you’ve ever… / you’d… / you’d trade…",
                task: "Invent two poll questions for this room — one silly, one dangerously honest.",
              },
              {
                label: "TRADE … FOR…",
                bank: "trade 5 years for the perfect body · trade X for Y · I wouldn’t trade that for anything",
                task: "Three deals: one you’d take, one you’d refuse, one you’d only take at 3 a.m.",
              },
              {
                label: "UGLY TRUTH LINE",
                bank: "I’ve got really hairy nipples · nobody’s perfect · the unfiltered detail",
                task: "One comic ‘I’ve got ___’ body-or-life confession (keep it classroom-OK if you need to).",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "Models first · then a real micro-story with the cool phrases.",
            items: [
              {
                label: "THE DEAL",
                bank: "Raise your hand if… · trade 5 years… for the perfect body",
                models: [
                  "Raise your hand if you’d trade 5 years of your life for the perfect body.",
                  "Would you trade five years of your life for ___?",
                  "They raise their hands before the brain can negotiate.",
                ],
                say: "Your turn (30–40 s): your automatic reaction to that question — and whether you’d press the 5-year button for looks, career, or a skill.",
              },
              {
                label: "RAW HONESTY",
                bank: "I’ve got really hairy nipples · unfiltered truth",
                models: [
                  "I’ve got really hairy nipples.",
                  "Sometimes the funniest line is just an ugly truth said out loud.",
                ],
                say: "Your turn: a time your body / mouth told the truth in public before you could filter it — what slipped out?",
              },
            ],
          },
        },
        {
          id: "hugs",
          label: "Hugs",
          teacher:
            "Grateful hug → panic. Cool punchline: That’s terrifying. Never do that again. Discussion: intimacy fear → joke as shield → hugger vs personal space.",
          blocks: ["watch", "context"],
          phrases: [
            "That’s terrifying",
            "Never do that again",
          ],
          watch: {
            videoUrl: "media/s01e01/06-hugs.mp4",
            note:
              "~30 s · Claire hugs Fleabag (gratitude) → That’s terrifying. Never do that again.",
          },
          context: {
            tone: "Lexical · shutting down warmth after a rare soft moment",
            meanings: [
              "That’s terrifying = the closeness itself feels dangerous — not the hug as violence, but intimacy as threat.",
              "Never do that again = comic hard boundary after a soft moment: kill the warmth before it becomes a habit / a need.",
            ],
            examples: [
              "TERRIFYING — That’s terrifying · It was terrifying how easy that felt · terrifyingly honest.",
              "That’s terrifying.",
              "The hug wasn’t scary — needing it was.",
              "NEVER DO THAT AGAIN — Never do that again · Don’t ever do that again · Let’s never speak of this.",
              "Never do that again.",
              "Thank you… and also never do that again.",
              "SOFT → HARD — gratitude / love → joke / sarcasm / shutdown.",
              "Instead of ‘I love you’, she ruins the moment on purpose.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit.",
            starters: [
              "That’s terrifying — because…",
              "Never do that again — I say that when…",
              "Hugging family feels harder than hugging friends because…",
              "When someone gets soft with me, I usually…",
              "I’m a hugger / I protect my space — so I say…",
            ],
            questions: [
              {
                q: "Claire hugs Fleabag because she’s secretly grateful — then panics: “That’s terrifying. Never do that again.” Why are both sisters so uncomfortable with physical affection and genuine warmth? Do you find it hard to hug certain family members even if you love them — and why can hugging a parent or sibling feel more awkward or “terrifying” than hugging a friend or partner?",
                examples: [
                  "Family history = touch was rare / tense / loaded.",
                  "Partner/friend hugs are chosen; family hugs feel obligatory.",
                  "Warmth opens a door you’re not ready to walk through.",
                  "Love is there — the body just doesn’t know the choreography.",
                ],
              },
              {
                q: "Claire can’t say “Thank you for saving me, I love you” — she kills the moment with a harsh joke. How do you usually react when someone suddenly becomes very emotional, vulnerable, or sweet with you? Do you embrace it — or instantly ruin the tension with a joke / sarcasm because you feel too unprotected?",
                examples: [
                  "Joke = armour; softness feels naked.",
                  "I freeze, then change the subject.",
                  "I can receive it — if it’s private, not public.",
                  "I match their softness… then overthink it for three days.",
                ],
              },
              {
                q: "Fleabag looks shocked / paralyzed by Claire’s sudden touch — the hug broke their usual boundaries. Are you a “hugger” who loves physical contact, or do you closely protect your personal space? How do you politely signal “please don’t touch / hug me” without offending people or making a scene?",
                examples: [
                  "Hugger with friends; fortress with family.",
                  "Side-hug / handshake / wave from afar.",
                  "Soft no: ‘I’m not much of a hugger — no offence.’",
                  "Step back + smile + change subject before arms open.",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission: "Warm-up · short patterns. Then Discussion.",
            drills: [
              {
                label: "THAT’S TERRIFYING",
                bank: "That’s terrifying · terrifyingly honest · It was terrifying how…",
                task: "Finish two lines: “That’s terrifying when someone…” and “That’s terrifying because it means…”",
              },
              {
                label: "NEVER DO THAT AGAIN",
                bank: "Never do that again · Don’t ever do that again · Let’s never speak of this",
                task: "Say a soft moment + the hard shutdown after it (grateful → joke / boundary).",
              },
              {
                label: "HUGGER VS SPACE",
                bank: "I’m not much of a hugger · I need my space · no offence · personal space",
                task: "Practise one polite refusal of a hug — warm tone, clear boundary.",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "Models first · then a real micro-story with the cool phrases.",
            items: [
              {
                label: "SOFT → SHUTDOWN",
                bank: "That’s terrifying · Never do that again",
                models: [
                  "That’s terrifying.",
                  "Never do that again.",
                  "Thank you… and also never do that again.",
                ],
                say: "Your turn (30–40 s): a rare warm moment with family — hug, thanks, ‘I love you’ — and how someone (or you) killed it with a joke or panic.",
              },
            ],
          },
        },
        {
          id: "dating",
          label: "Dating",
          teacher:
            "Bus Rodent small talk. Cool idiom: jump down someone’s throat. Discussion: anxious over-explaining → temper → dating as distraction.",
          blocks: ["watch", "context"],
          phrases: [
            "jump down someone’s throat",
            "I wouldn’t jump down the throat of someone…",
          ],
          watch: {
            videoUrl: "media/s01e01/07-dating.mp4",
            note:
              "~30 s · Bus Rodent date · I wouldn’t jump down the throat of someone… (over colour / clothes) · Fleabag checked out.",
          },
          context: {
            tone: "Lexical · anger idiom + awkward-date energy",
            meanings: [
              "jump down someone’s throat = attack them with criticism / snap at them aggressively (literally: leap into their throat).",
              "I wouldn’t jump down the throat of someone… = ‘I’m not the type to judge / snap’ — often said by someone already over-anxious and defensive.",
            ],
            examples: [
              "JUMP DOWN SOMEONE’S THROAT — jump down my / his / her throat · don’t jump down my throat · ready to jump down someone’s throat.",
              "Don’t jump down my throat — I was only asking.",
              "She jumped down his throat over a tiny mistake.",
              "I WOULDN’T… — I wouldn’t jump down the throat of someone for wearing ___ / liking ___ / saying ___.",
              "I wouldn’t jump down the throat of someone just because they chose a weird colour.",
              "He treats clothing colour like a topic you could get attacked for — classic over-anxious defence.",
              "HOT-TEMPERED — hot-tempered · quick to snap · stay quiet and patient · emotionally checked out.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal the idiom when it fits.",
            starters: [
              "I wouldn’t jump down the throat of someone who…",
              "He was so nervous he over-explained…",
              "I can jump down someone’s throat when…",
              "I stay quiet even when the date is weird because…",
              "I went out just to fill a void when…",
            ],
            questions: [
              {
                q: "The “Bus Rodent” guy treats choosing a clothing colour like something you could “jump down his throat” over. How does that line show an over-anxious, slightly defensive personality? Have you been on a date or in a conversation with someone so nervous they over-explained unimportant things (a colour, a food)? How do you make a socially awkward person comfortable without exhausting yourself?",
                examples: [
                  "He pre-defends against judgment that isn’t coming.",
                  "Tiny topics balloon into ‘please don’t attack me’.",
                  "Soft questions + smile + don’t fix them.",
                  "Kind for 20 minutes — then protect your energy / exit.",
                ],
              },
              {
                q: "While he’s trying to sound polite and non-judgmental, Fleabag is just hunting an emotional distraction. Are you hot-tempered — easy to jump down someone’s throat when they say something foolish — or do you stay quiet and patient even when the conversation is boring or weird?",
                examples: [
                  "Hot temper: snap first, apologise later.",
                  "Quiet patience: endure, then ghost.",
                  "I only jump down throats with people I love / feel safe with.",
                  "Boredom ≠ anger — I just check out like Fleabag.",
                ],
              },
              {
                q: "Fleabag looks indifferent and emotionally checked out — she didn’t choose him for his personality; she’s filling a loneliness void. Have you ever gone out with someone just because you were bored, lonely, or needed a distraction? Is it fair to use “random” people as a coping mechanism — or does it always end in an awkward disaster?",
                examples: [
                  "Fair-ish if both are honest about low stakes.",
                  "Not fair: they think it’s a real date; you’re using a body as anaesthetic.",
                  "Sometimes it stays light; sometimes someone gets hurt.",
                  "Better distraction: friend, walk, hobby — not a human placeholder.",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission: "Warm-up · idiom muscle. Then Discussion.",
            drills: [
              {
                label: "JUMP DOWN SOMEONE’S THROAT",
                bank: "jump down my throat · don’t jump down my throat · ready to jump down someone’s throat",
                task: "Two lines: “Don’t jump down my throat — I only…” and “I jumped down their throat when…”",
              },
              {
                label: "I WOULDN’T…",
                bank: "I wouldn’t jump down the throat of someone for… / just because…",
                task: "Bus-Rodent voice (20 s): over-explain a tiny preference and add the ‘I wouldn’t jump down…’ defence.",
              },
              {
                label: "CHECKED OUT",
                bank: "emotionally checked out · hot-tempered · stay quiet and patient",
                task: "Describe your date style in one sentence: jumper / patient / checked out.",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "Models first · then a real micro-story with the cool phrases.",
            items: [
              {
                label: "THE IDIOM",
                bank: "jump down someone’s throat · I wouldn’t jump down the throat of someone…",
                models: [
                  "Don’t jump down my throat — I was only asking.",
                  "I wouldn’t jump down the throat of someone just because they chose a weird colour.",
                  "She jumped down his throat over a tiny mistake.",
                ],
                say: "Your turn (30–40 s): a nervous over-explanation on a date / chat — or a time you (almost) jumped down someone’s throat.",
              },
              {
                label: "DATING AS DISTRACTION",
                bank: "emotionally checked out · fill the void · awkward disaster",
                models: [
                  "She didn’t choose him for his personality — she needed a distraction.",
                  "Using random people as a coping mechanism usually gets messy.",
                ],
                say: "Your turn: a bored / lonely / distraction date — fair, or awkward disaster?",
              },
            ],
          },
        },
        {
          id: "dad",
          label: "Dad",
          teacher:
            "2 a.m. confession · dad frozen. Cool words: pathetic / apathetic / cynical / depraved. Discussion: parental awkwardness → imposter guilt → how you handle a breakdown.",
          blocks: ["watch", "context"],
          phrases: [
            "You’re pathetic",
            "apathetic",
            "cynical",
            "depraved",
          ],
          watch: {
            videoUrl: "media/s01e01/08-dad.mp4",
            note:
              "~1.5 min · 2 a.m. at Dad’s · You’re pathetic… apathetic, cynical, depraved… feminist guilt · he freezes.",
          },
          context: {
            tone: "Lexical · self-attack adjectives + parental freeze",
            meanings: [
              "pathetic = pitiful / contemptibly weak (harsh self-insult or insult to someone else).",
              "apathetic = showing no interest, enthusiasm, or concern — emotionally flat.",
              "cynical = believing people are selfish; bitter / distrustful of sincerity.",
              "depraved = morally corrupt / wicked (heavy, almost theatrical self-condemnation).",
            ],
            examples: [
              "PATHETIC — You’re pathetic · I feel pathetic · a pathetic attempt / excuse.",
              "You’re pathetic.",
              "She called herself pathetic before anyone else could.",
              "APATHETIC — apathetic · total apathy · reacted with apathy · emotionally flat.",
              "His awkward small talk felt like apathy when she needed a hug.",
              "CYNICAL — cynical · bitterly cynical · a cynical take on love / feminism / family.",
              "DEPRAVED — depraved · morally bankrupt · morally depraved (show-scale self-attack).",
              "Apathetic, cynical, depraved — she stacks the insults like a courtroom verdict on herself.",
              "MORALLY BANKRUPT — feel morally bankrupt · can’t even call myself a feminist…",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal the adjectives when they fit (carefully).",
            starters: [
              "You’re pathetic — I’d only say that when…",
              "Apathetic / cynical / depraved — the one that hits me is…",
              "It’s harder to get support from parents because…",
              "I felt like an imposter when…",
              "When someone breaks down in front of me, I…",
            ],
            questions: [
              {
                q: "Dad is paralyzed by Fleabag at 2 a.m. — he loves her but is trapped in social anxiety and fear of making a scene. Why is emotional support sometimes harder from parents than from strangers or friends? How do you react when someone you love meets your pain with apathy or awkward small talk instead of a hug?",
                examples: [
                  "Parents freeze in the role they never practised.",
                  "Friends chose you; parents carry history and shame.",
                  "I get angry — then lonely.",
                  "I translate their awkwardness as love with no tools.",
                ],
              },
              {
                q: "Fleabag cries she’s morally bankrupt — can’t call herself a feminist because she’d trade years for a perfect body. Too hard on herself, or hypocritical to support a movement while secretly wanting something that contradicts its values? Have you felt like an “imposter” in your beliefs, lifestyle, or job — high values in public, failure in private? How do you live with that conflict?",
                examples: [
                  "Human: ideals ≠ 24/7 purity.",
                  "Hypocrisy only if you shame others for what you hide.",
                  "Imposter at work / in activism / in ‘having it together’.",
                  "Deal: name the gap without destroying yourself.",
                ],
              },
              {
                q: "When Fleabag opens her heart, Dad stands frozen — he can’t hug her or find words. Why is it often so hard for parents to handle adult children’s breakdowns? If a close friend or relative suddenly sobs that they feel lost, broken, or morally bankrupt — what’s your automatic reaction: hug, practical advice, or freeze because you don’t know what to say?",
                examples: [
                  "Parents fear saying the wrong thing forever.",
                  "Adult child + tears = their failure movie starts playing.",
                  "I hug first, words later.",
                  "I solve / advise — and miss the feeling.",
                  "I freeze — then send a message at 3 a.m.",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission: "Warm-up · adjective muscle. Then Discussion.",
            drills: [
              {
                label: "PATHETIC",
                bank: "You’re pathetic · I feel pathetic · a pathetic excuse",
                task: "One self-attack line and one kinder rewrite of the same feeling.",
              },
              {
                label: "APATHETIC / CYNICAL / DEPRAVED",
                bank: "apathetic · cynical · depraved · morally bankrupt",
                task: "Pick TWO and finish: “People call me ___ when…” / “I feel ___ when…”",
              },
              {
                label: "FREEZE VS HUG",
                bank: "freeze up · awkward small talk · give someone a hug · I don’t know what to say",
                task: "30 s: your default when someone cries — freeze, fix, or hold.",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "Models first · then a real micro-story with the cool phrases.",
            items: [
              {
                label: "SELF-VERDICT",
                bank: "You’re pathetic · apathetic · cynical · depraved",
                models: [
                  "You’re pathetic.",
                  "Apathetic, cynical, depraved.",
                  "She stacks the insults like a courtroom verdict on herself.",
                ],
                say: "Your turn (30–40 s): a time you (or someone) was brutally hard on yourself — too harsh, or honest?",
              },
              {
                label: "PARENTAL FREEZE",
                bank: "apathetic · awkward small talk · freeze up · hug",
                models: [
                  "His awkward small talk felt like apathy when she needed a hug.",
                  "He loves her — he just has no tools for the collapse.",
                ],
                say: "Your turn: needing support from a parent — or handling someone’s breakdown. Hug, advice, or freeze?",
              },
            ],
          },
        },
        {
          id: "step-mother",
          label: "Step-mother",
          teacher:
            "Godmother / step-mother energy. Cool phrases only this beat — swing by · ghastly, darling.",
          blocks: ["watch", "context"],
          phrases: [
            "I just thought I’d swing by",
            "step-mother",
            "You really do look ghastly, darling",
          ],
          watch: {
            videoUrl: "media/s01e01/09-step-mother.mp4",
            note:
              "~2 min · Yeah, I just thought I’d swing by… · step-mother… You really do look ghastly, darling.",
          },
          context: {
            tone: "Lexical · soft entrance + velvet insult",
            meanings: [
              "swing by = drop in casually / visit briefly without a big plan (Yeah, I just thought I’d swing by).",
              "step-mother = father’s new partner (here: the godmother figure Fleabag refuses to soften).",
              "ghastly = awful / terrible-looking (old-fashioned, cutting) — You really do look ghastly, darling = sugar-coated cruelty.",
            ],
            examples: [
              "SWING BY — swing by · swing by later · I thought I’d swing by · just swinging by.",
              "Yeah, I just thought I’d swing by.",
              "I’ll swing by after work — only ten minutes.",
              "STEP-MOTHER — step-mother · stepmother · my dad’s wife · don’t call her Mum.",
              "GHASTLY — look ghastly · a ghastly colour / idea / evening · You really do look ghastly, darling.",
              "You really do look ghastly, darling.",
            ],
          },
          speak: { themes: [], questions: [] },
        },
        {
          id: "taxi",
          label: "Taxi",
          teacher: "Clip 10 · closing beat.",
          blocks: ["watch", "phrases", "speak"],
          phrases: [],
          watch: {
            videoUrl: "media/s01e01/10-taxi.mp4",
            note: "~1 min",
          },
          speak: { themes: [], questions: [] },
        },
      ],
      finale: {
        prompt:
          "Tell the camera one moment you grasped at anything to keep your head above water — use at least 4 phrases from the tape.",
      },
      homework: {
        note: "Play tonight’s clips in order (audio only) · shadow 3–5 lines × 3 takes each.",
      },
    },
    {
      id: "s01e02",
      season: 1,
      num: 2,
      title: "Episode 2 · Stolen goods",
      icon: "💔",
      tagline: "Grief · breakup · distraction romance",
      synopsis:
        "Haunted by memories of her dead best friend, dumped by her emotionally-fragile boyfriend, and now desperately trying to sell her stolen goods, Fleabag attempts to rekindle romantic fires to distract her from the mayhem of her life.",
      beats: [
        {
          id: "period-coming",
          label: "Period coming",
          teacher: "Clip 1 · cool phrase only.",
          blocks: ["watch", "context"],
          phrases: ["I think my period is coming"],
          watch: {
            videoUrl: "media/s01e02/01-my-period-is-coming.mp4",
            note: "~35 s · I think my period is coming.",
          },
          context: {
            tone: "Lexical · body excuse / aside",
            meanings: [
              "I think my period is coming = soft prediction / excuse energy — something’s about to hit (literal PMS, or comic cover).",
            ],
            examples: [
              "PERIOD COMING — I think my period is coming · my period’s coming · I’ve got my period.",
              "I think my period is coming.",
            ],
          },
          speak: { themes: [], questions: [] },
        },
        {
          id: "keep-up",
          label: "Keep up",
          teacher: "Clip 2 · cool phrases only.",
          blocks: ["watch", "context"],
          phrases: ["you can keep up", "patch things up with Harry"],
          watch: {
            videoUrl: "media/s01e02/02-you-can-keep-up.mp4",
            note: "~30 s · you can keep up · patch things up with Harry.",
          },
          context: {
            tone: "Lexical · pace + repair a relationship",
            meanings: [
              "you can keep up = you’re able to stay at the same pace / level (conversation, life, banter) — not fall behind.",
              "patch things up (with someone) = make peace after a fight / try to repair the relationship (here: with Harry).",
            ],
            examples: [
              "KEEP UP — keep up · you can keep up · keep up with someone / something · can’t keep up.",
              "You can keep up.",
              "I can’t keep up with her.",
              "PATCH THINGS UP — patch things up · patch things up with someone · try to patch things up · we patched it up.",
              "I should patch things up with Harry.",
              "They’re trying to patch things up after the breakup.",
            ],
          },
          speak: { themes: [], questions: [] },
        },
        {
          id: "commit-breakups",
          label: "Commit to break-ups",
          teacher: "Clip 3 · cool phrase only.",
          blocks: ["watch", "context"],
          phrases: ["commit to a break-up"],
          watch: {
            videoUrl: "media/s01e02/03-commit-to-break-ups.mp4",
            note: "~55 s · commit to a break-up.",
          },
          context: {
            tone: "Lexical · follow through on ending it",
            meanings: [
              "commit to a break-up = actually stick with ending the relationship — not soft-launch, not ‘maybe’, the full decision.",
            ],
            examples: [
              "COMMIT TO — commit to a break-up · commit to the decision · can’t commit · fully commit.",
              "She can’t commit to a break-up — she keeps going back.",
              "If you’re done, commit to the break-up.",
            ],
          },
          speak: { themes: [], questions: [] },
        },
        {
          id: "hooker-slag",
          label: "Labels",
          teacher: "Clip 4 · cool phrase only (18+).",
          blocks: ["watch", "context"],
          phrases: ["hooker slag"],
          watch: {
            videoUrl: "media/s01e02/04-hooker-slag.mp4",
            note: "~30 s · hooker slag.",
          },
          context: {
            tone: "Lexical · crude insult label (18+ · teach tone, don’t normalise)",
            meanings: [
              "hooker slag (18+) = stacked crude insults about someone’s sexual reputation — harsh, misogynistic labelling (show the cruelty of the line, not a model to copy).",
            ],
            examples: [
              "LABELS — cruel labels · call someone a ___ · don’t throw labels like that.",
              "hooker slag (show line — discuss the violence of the label).",
            ],
          },
          speak: { themes: [], questions: [] },
        },
        {
          id: "relentlessly-profound",
          label: "Profound",
          teacher: "Clip 5 · cool phrases only.",
          blocks: ["watch", "context"],
          phrases: [
            "relentlessly profound",
            "shit got real",
            "utterly inaccessible",
            "lose currency of youth",
          ],
          watch: {
            videoUrl: "media/s01e02/05-relentlessly-profound.mp4",
            note:
              "~50 s · relentlessly profound · shit got real · utterly inaccessible · lose currency of youth.",
          },
          context: {
            tone: "Lexical · intensity + out of reach + ageing value",
            meanings: [
              "relentlessly profound = intensely deep / meaningful without letting up (comic or sincere).",
              "shit got real (informal) = the situation suddenly became serious / intense.",
              "utterly inaccessible = completely unreachable / impossible to get to (emotionally, socially, or literally).",
              "lose (the) currency of youth = stop having the ‘value’ / social power that youth gives you — ageing as losing a kind of money.",
            ],
            examples: [
              "RELENTLESSLY PROFOUND — relentlessly profound · relentlessly honest / positive / annoying.",
              "It all got relentlessly profound.",
              "SHIT GOT REAL — shit got real · things got real · it got serious fast.",
              "Then shit got real.",
              "UTTERLY INACCESSIBLE — utterly inaccessible · emotionally inaccessible · completely out of reach.",
              "He’s become utterly inaccessible.",
              "CURRENCY OF YOUTH — lose (the) currency of youth · the currency of youth · youth as currency.",
              "She’s afraid of losing the currency of youth.",
            ],
          },
          speak: { themes: [], questions: [] },
        },
        {
          id: "how-behind",
          label: "How behind",
          teacher: "Clip 6 · cool phrase only.",
          blocks: ["watch", "context"],
          phrases: ["How behind are you?"],
          watch: {
            videoUrl: "media/s01e02/06-how-behind-are-you.mp4",
            note: "~1 min · How behind are you?",
          },
          context: {
            tone: "Lexical · delayed / lagging",
            meanings: [
              "How behind are you? = how late / how far behind schedule (work, life, rent, emotions) are you?",
            ],
            examples: [
              "BEHIND — How behind are you? · I’m so behind · fall behind · get behind on rent / work.",
              "How behind are you?",
              "I’m ridiculously behind this week.",
            ],
          },
          speak: { themes: [], questions: [] },
        },
        {
          id: "point-fingers",
          label: "Point fingers",
          teacher: "Clip 7 · cool phrase only.",
          blocks: ["watch", "context"],
          phrases: ["point fingers at"],
          watch: {
            videoUrl: "media/s01e02/07-point-fingers.mp4",
            note: "~1 min · point fingers at…",
          },
          context: {
            tone: "Lexical · blame",
            meanings: [
              "point fingers at (someone) = blame them / accuse them (often unfairly or publicly).",
            ],
            examples: [
              "POINT FINGERS — point fingers at someone · stop pointing fingers · no one is pointing fingers · easy to point fingers.",
              "Don’t point fingers at me.",
              "Everyone started pointing fingers.",
            ],
          },
          speak: { themes: [], questions: [] },
        },
        {
          id: "surprise",
          label: "Surprise",
          teacher: "Clip 8 · phrases TBD.",
          blocks: ["watch", "phrases", "speak"],
          phrases: [],
          watch: {
            videoUrl: "media/s01e02/08-surprise.mp4",
            note: "~1.5 min",
          },
          speak: { themes: [], questions: [] },
        },
      ],
      finale: {
        prompt:
          "Improvisation: a distraction that almost worked — romance, a sale, a joke — while something heavier sat underneath. 60 s · use at least 4 tape phrases.",
      },
      homework: {
        note: "Play tonight’s clips in order (audio only) · shadow 3–5 lines · optional 45 s aside to camera.",
      },
    },
    {
      id: "s01e03",
      season: 1,
      num: 3,
      title: "Episode 3 · Claire’s birthday",
      icon: "🎁",
      tagline: "Gift shopping · surprise party · dating hunt",
      synopsis:
        "Fleabag helps her inappropriate brother-in-law buy a present for Claire, who is organising her own surprise birthday party. Meanwhile, on the hunt for a date, Fleabag reconnects with a toothy friend.",
      beats: [
        {
          id: "flaunt-life",
          label: "Flaunt your life",
          teacher:
            "Meaning first (Context) → then 2–3 personal answers that MUST use the target phrases. Keep it slow; silence is ok while they think.",
          blocks: ["watch", "context"],
          phrases: [
            "really inappropriate",
            "flaunt your life",
            "I can’t wait to be old",
            "if it’s any consolation",
          ],
          phraseClips: [
            {
              phrase: "really inappropriate",
              clips: [
                {
                  label: "really inappropriate",
                  videoUrl: "media/s01e03/phrase-really-inappropriate.mp4",
                },
                {
                  label: "really inappropriate · 2",
                  videoUrl: "media/s01e03/phrase-really-inappropriate-2.mp4",
                },
              ],
            },
            {
              phrase: "if it’s any consolation",
              videoUrl: "media/s01e03/phrase-if-its-any-consolation.mp4",
            },
            {
              phrase: "flaunt your life",
              videoUrl: "media/s01e03/phrase-flaunt.mp4",
            },
            {
              phrase: "I can’t wait to be old",
              clips: [
                {
                  label: "I can’t wait to…",
                  videoUrl: "media/s01e03/phrase-i-cant-wait-to.mp4",
                },
                {
                  label: "I can’t wait to leave",
                  videoUrl: "media/s01e03/phrase-i-cant-wait-to-leave.mp4",
                },
              ],
            },
          ],
          watch: {
            videoUrl: "media/s01e03/01-flaunt-your-life.mp4",
            note: "really inappropriate · flaunt your life · I can’t wait to be old · if it’s any consolation",
          },
          context: {
            tone: "Lexical · common patterns with these words",
            meanings: [
              "really inappropriate = the wrong tone / place / moment (stronger than ‘a bit rude’).",
              "flaunt = show something off so others notice — wealth, success, looks, happiness, ‘my life’.",
              "I can’t wait to… = strong desire for a future moment (rest, freedom, change) — often half-joking.",
              "if it’s any consolation = a softener before bad news or a weak comfort line.",
            ],
            examples: [
              "FLAUNT — common objects: flaunt your wealth / success / money / body / talent / happiness / new relationship / ‘perfect life’ online.",
              "She’s always flaunting her perfect weekends on Instagram.",
              "Don’t flaunt your promotion in front of people who just got laid off.",
              "In the show: flaunt your life = show you’re alive / okay when someone else is hurting.",
              "INAPPROPRIATE — common frames: really / totally / wildly inappropriate · inappropriate behaviour / comment / joke / question / timing.",
              "That joke was really inappropriate at a funeral.",
              "Is it inappropriate to talk about money here?",
              "I CAN’T WAIT TO… — popular follow-ups: I can’t wait to see you / go home / finish this / be done / get paid / be alone / be old (dark / tired humour).",
              "I can’t wait to get home and do nothing.",
              "I can’t wait to be old — fewer expectations, more rest.",
              "IF IT’S ANY CONSOLATION… — usually + bad news or a weak upside: If it’s any consolation, you’re not the only one. / …at least you tried. / …you look older than you are (knife).",
            ],
          },
          speak: {
            mission:
              "Personal English · 60 seconds · use the tape phrases in your answer.",
            starters: [
              "It felt really inappropriate when…",
              "It was like they were flaunting their life…",
              "I can’t wait to be old because I’m tired of…",
              "When I try to console someone, I usually…",
              "If it’s any consolation… — I’d rather say…",
            ],
            questions: [
              {
                q: "Someone had good news in your bad week. Was it really inappropriate — or did it only feel like they were flaunting their life because you were struggling? Tell that moment.",
                examples: [
                  "A colleague celebrates a promotion the week you got fired.",
                  "A friend posts holiday photos while you’re depressed.",
                  "After a funeral, someone is already ‘living again’ — and it makes you furious.",
                ],
              },
              {
                q: "Why might someone say “I can’t wait to be old”? Tired of expectations, wanting rest, dark humour — what do you hear in it? Finish: “I can’t wait to be old because I’m tired of ___.”",
                examples: [
                  "Tired of being judged for how you look / date / succeed.",
                  "Wanting rest — fewer rules about who you should be.",
                  "Dark humour: saying it when life feels too loud right now.",
                ],
              },
              {
                q: "How do you cheer people up when they’re low? Are you good at consoling — or do your “if it’s any consolation…” lines sometimes miss the point?",
                examples: [
                  "You jump straight to advice when they only needed listening.",
                  "You say ‘if it’s any consolation…’ and it lands as a compliment-knife.",
                  "You’re actually good at it: presence, humour, or silence that helps.",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission:
              "Warm-up · practise the patterns out loud. Short turns. Then open Discussion for the deep talk.",
            drills: [
              {
                label: "FLAUNT",
                bank: "flaunt your wealth / success / money / body / talent / happiness / new relationship / ‘perfect life’ online",
                task: "Pick TWO objects from the bank. Say: “People often flaunt their ___ when…” and “I’d never flaunt my ___ because…”",
              },
              {
                label: "INAPPROPRIATE",
                bank: "really / totally / wildly inappropriate · inappropriate behaviour / comment / joke / question / timing",
                task: "Make two lines: “That ___ was really inappropriate because…” and “Is it inappropriate to ___ here?”",
              },
              {
                label: "I CAN’T WAIT TO…",
                bank: "see you / go home / finish this / be done / get paid / be alone / be old",
                task: "Fire three finishes: “I can’t wait to ___.” One serious, one funny, one dark/tired (like be old).",
              },
              {
                label: "IF IT’S ANY CONSOLATION…",
                bank: "you’re not the only one / at least you tried / you look older than you are (knife)",
                task: "Say a soft consolation and a knife version. Then: which one would you hate to hear — and why?",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "Read the bank + model lines (context). Then tell a real-life situation using the phrase — not a random drill, a short story on theme.",
            items: [
              {
                label: "FLAUNT",
                bank: "flaunt your wealth / success / money / body / talent / happiness / new relationship / ‘perfect life’ online",
                models: [
                  "She’s always flaunting her perfect weekends on Instagram.",
                  "Don’t flaunt your promotion in front of people who just got laid off.",
                  "In the show: flaunt your life = show you’re alive / okay when someone else is hurting.",
                ],
                say: "Your turn (30–40 s): tell a real situation — someone was flaunting ___ (from the bank). What happened, and how did it land for people around them?",
              },
              {
                label: "INAPPROPRIATE",
                bank: "really / totally / wildly inappropriate · inappropriate behaviour / comment / joke / question / timing",
                models: [
                  "That joke was really inappropriate at a funeral.",
                  "Is it inappropriate to talk about money here?",
                ],
                say: "Your turn: tell a life situation where something felt really inappropriate — the place, the timing, the joke or comment. Why did it cross the line?",
              },
              {
                label: "I CAN’T WAIT TO…",
                bank: "see you / go home / finish this / be done / get paid / be alone / be old (dark / tired humour)",
                models: [
                  "I can’t wait to get home and do nothing.",
                  "I can’t wait to be old — fewer expectations, more rest.",
                ],
                say: "Your turn: say “I can’t wait to ___” inside a real situation — why now? Hope, exhaustion, or dark humour?",
              },
              {
                label: "IF IT’S ANY CONSOLATION…",
                bank: "you’re not the only one / at least you tried / you look older than you are (knife)",
                models: [
                  "If it’s any consolation, you’re not the only one.",
                  "If it’s any consolation, at least you tried.",
                  "If it’s any consolation, you look older than you are. (knife)",
                ],
                say: "Your turn: tell a consoling moment with “if it’s any consolation…” — soft comfort or a knife? What was the situation, and what happened next?",
              },
            ],
          },
        },
        {
          id: "just-being-fun",
          label: "Just being fun",
          teacher:
            "Small bite · Martin vibe. Clip/aside: explosively sexually inappropriate… ‘just being fun’. Lexis first, then short Discussion — don’t let it turn into a therapy hour; keep English moving.",
          blocks: ["watch", "context"],
          phrases: [
            "take offence",
            "just being fun",
            "cross the line",
            "one of those people who…",
          ],
          watch: {
            videoUrl: "media/s01e03/02-take-offence.mp4",
            note:
              "He’s one of those men who is explosively sexually inappropriate with everyone, but makes you feel bad if you take offence because he was “just being fun”.",
          },
          context: {
            tone: "Lexical · common patterns with these words",
            meanings: [
              "take offence (BrE) = feel insulted / hurt by a comment or joke (AmE often: take offense).",
              "just being fun / only joking / just banter = the shield after a hurtful line: you’re the problem if you react.",
              "cross the line = go too far — teasing into harm (also: overstep / out of order).",
              "one of those people who… = a type label for a pattern, not one moment.",
            ],
            examples: [
              "TAKE OFFENCE — frames: take offence at a joke / comment · easy to take offence · no offence, but… · Did I cause offence? · She took it the wrong way.",
              "She didn’t laugh — she took offence.",
              "He acts shocked if anyone takes offence.",
              "JUST BEING FUN / JOKE SHIELD — only joking · just banter · having a laugh · can’t you take a joke? · lighten up · don’t be so sensitive.",
              "He was ‘just being fun’ — that’s what made it worse.",
              "CROSS THE LINE — cross the line · overstep · out of order · that wasn’t okay · go too far.",
              "That crossed the line.",
              "He always crosses the line and calls it humour.",
              "ONE OF THOSE… — one of those people / men / women who… · the type who…",
              "He’s one of those people who jokes about everyone and never apologises.",
            ],
          },
          speak: {
            mission:
              "Short & sharp · use take offence / just being fun / cross the line at least once each if you can.",
            starters: [
              "He’s one of those people who…",
              "I took offence when…",
              "They said they were just being fun, but…",
              "That crossed the line when…",
            ],
            questions: [
              {
                q: "Have you met ‘one of those people’ who is inappropriate with everyone — then makes you feel bad for taking offence because they were ‘just being fun’?",
                examples: [
                  "family ‘joker’ at the table",
                  "colleague / boss who ‘bants’",
                  "friend of a friend at a party",
                ],
              },
              {
                q: "60 seconds: the most hurtful “joke” in your life. No names if that feels safer. What was said — and what made it sting?",
                examples: [
                  "family table / school / work party",
                  "a joke that everyone else laughed at",
                  "‘just being fun’ right after",
                  "you laughed along — and hated it later",
                ],
              },
              {
                q: "Where is the line for you between fun and not okay? Finish: “That crosses the line when ___.”",
                examples: [
                  "body / dating / appearance jokes",
                  "in front of other people",
                  "after you’ve already said stop",
                ],
              },
              {
                q: "What do you (wish you could) say in the moment — without starting a war?",
                examples: [
                  "That’s not funny to me.",
                  "Please don’t.",
                  "That crossed the line.",
                  "silence / leave / change subject (honest options)",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission: "Warm-up · short patterns. Then Discussion.",
            drills: [
              {
                label: "TAKE OFFENCE",
                bank: "take offence at a joke / comment · easy to take offence · no offence, but…",
                task: "Two lines: “I took offence when…” and “People say ‘no offence, but…’ when…”",
              },
              {
                label: "JOKE SHIELD",
                bank: "just being fun · only joking · just banter · can’t take a joke · lighten up",
                task: "Say a hurtful line + the shield after it. Then: how does that land?",
              },
              {
                label: "CROSS THE LINE",
                bank: "cross the line · out of order · overstep · that wasn’t okay",
                task: "Three finishes: “That crossed the line when…”",
              },
              {
                label: "ONE OF THOSE…",
                bank: "one of those people who… / one of those men/women who…",
                task: "Describe a type (not a name): “He’s one of those people who…” — one sentence only.",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "Models first · then a real micro-story with the cool phrases.",
            items: [
              {
                label: "TAKE OFFENCE / JUST BEING FUN",
                bank: "take offence · just being fun · only joking · just banter",
                models: [
                  "She didn’t laugh — she took offence.",
                  "He was ‘just being fun’ — that’s what made it worse.",
                  "He’s one of those people who jokes about everyone and never apologises.",
                ],
                say: "Your turn (30–40 s): a real moment — joke, reaction, ‘just being fun’. Did anyone take offence? Did it cross the line?",
              },
              {
                label: "CROSS THE LINE",
                bank: "cross the line · out of order · that wasn’t okay",
                models: [
                  "That crossed the line.",
                  "That comment was out of order.",
                ],
                say: "Your turn: tell when something crossed the line for you — place, people, what was said.",
              },
            ],
          },
        },
        {
          id: "out-there",
          label: "Get yourself out there",
          teacher:
            "Small Martin bite · ‘care’ that measures you. Cool phrases from the clip only. Discussion: humiliating helpfulness + why ‘Are you having an affair?’ appears in the same energy.",
          blocks: ["watch", "context"],
          phrases: [
            "get yourself out there",
            "take me out to dinner",
            "Would it kill you to…?",
            "a little marital poke isn’t going to kill you",
            "tipping your prime",
            "having an affair",
          ],
          watch: {
            videoUrl: "media/s01e03/03-tipping-your-prime.mp4",
            note:
              "Are you having an affair? → A little marital poke isn’t going to kill you. → Would it kill her to take me out to dinner? → get yourself out there… tipping your prime.",
          },
          context: {
            tone: "Lexical · common patterns with these words",
            meanings: [
              "get yourself out there = start dating / meeting people again (can sound kind or pushy).",
              "take someone out to dinner = invite on a date / treat them (not just ‘go eat’).",
              "Would it kill you to…? = sharp complaint: a small ask framed as ‘is that so hard?’",
              "a little marital poke isn’t going to kill you (18+ quote) = crude line + minimiser ‘relax, it’s fine’.",
              "tipping your prime (show line) = awkward ‘peak / sell-by date’ energy.",
              "having an affair = secret relationship while committed — also the accusation.",
            ],
            examples: [
              "GET YOURSELF OUT THERE — frames: get yourself out there · get out there again · I’m not ready to get out there yet · you should get out more.",
              "You should probably get yourself out there.",
              "I’m not ready to get out there yet — I need a quiet month.",
              "TAKE … OUT TO DINNER — take me / her / him out to dinner · take someone out for a drink / for lunch · never takes me out anymore.",
              "Would it kill her to take me out to dinner?",
              "He never takes me out to dinner anymore.",
              "WOULD IT KILL YOU TO…? — Would it kill you to text back / listen / say thank you / come home on time?",
              "Would it kill you to text back?",
              "ISN’T GOING TO KILL YOU — One drink isn’t going to kill you. / Trying again isn’t going to kill you. / (show) A little marital poke isn’t going to kill you.",
              "TIPPING YOUR PRIME — you’re just tipping your prime · you’re in your prime · make the most of now · past your prime (harsh).",
              "You’re just tipping your prime.",
              "HAVING AN AFFAIR — having an affair · having an affair with someone · Are you having an affair? · Is there someone else?",
              "Are you having an affair?",
            ],
          },
          speak: {
            mission:
              "Real stories · short turns. Steal cool phrases when they fit — don’t force every line. (marital poke = quote the show / talk about the type — not a life model.)",
            starters: [
              "He/she never takes me out to dinner…",
              "Someone told me to get myself out there when…",
              "Would it kill you to ___?",
              "They said it isn’t going to kill me — but…",
              "That ‘little marital poke’ energy was…",
              "I once asked / was asked about an affair when…",
            ],
            questions: [
              {
                q: "60 seconds: the last time someone told you to ‘get yourself out there’. Who said it, where, and what did you want to snap back?",
                examples: [
                  "parents at Sunday lunch",
                  "friends after your breakup",
                  "a married colleague who ‘means well’",
                ],
              },
              {
                q: "Finish for real life: “Would it kill you to ___?” — the small thing you keep not getting from a partner, flatmate, or parent. Have you said it out loud, or only in your head?",
                examples: [
                  "take me out to dinner / text back / say thank you",
                  "stop joking about my body / my age",
                  "ask how I am without fixing me",
                ],
              },
              {
                q: "Affair energy: have you ever asked — or been asked — “Are you having an affair?” / “Is there someone else?” What actually started that question: proof, fear, or a relationship that was already dead?",
                examples: [
                  "phones / late nights / a ‘joke’ that was too warm",
                  "you were accused with nothing solid",
                  "you heard yourself ask and hated it",
                ],
              },
              {
                q: "Expiry-date talk: when did someone first make you feel you were ‘tipping your prime’ — looks, marriage, kids, career? Quote their line if you can. What did it do to you that week?",
                examples: [
                  "wedding table / New Year toasts",
                  "HR / industry age jokes",
                  "family counting your years out loud",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission: "Warm-up · patterns from the clip. Then Discussion.",
            drills: [
              {
                label: "TAKE … OUT TO DINNER",
                bank: "take me / her / him out to dinner · take someone out for a drink / for lunch",
                task: "Two lines: a romantic ask + a complaint (“He never takes me out to dinner”).",
              },
              {
                label: "GET YOURSELF OUT THERE",
                bank: "get yourself out there · get out there again · I’m not ready to get out there",
                task: "Kind version + pushy version of the same tip.",
              },
              {
                label: "WOULD IT KILL YOU…? / ISN’T GOING TO KILL YOU",
                bank: "Would it kill you to ___? · ___ isn’t going to kill you · a little marital poke isn’t going to kill you (quote)",
                task: "One sharp ask + one minimiser push. Optional: quote Martin’s line — then say why the minimiser is the problem.",
              },
              {
                label: "TIPPING YOUR PRIME (quote)",
                bank: "You’re just tipping your prime · you’re in your prime · make the most of now",
                task: "Martin’s line, then a version that doesn’t sound like a sell-by date.",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission: "Models · then a real micro-story with at least one cool phrase.",
            items: [
              {
                label: "TAKE OUT / OUT THERE / PRIME",
                bank: "take me out to dinner · get yourself out there · tipping your prime",
                models: [
                  "Would it kill her to take me out to dinner?",
                  "You should probably get yourself out there.",
                  "You’re just tipping your prime.",
                ],
                say: "Your turn (30–40 s): dating advice or a dinner/date ask that landed wrong.",
              },
              {
                label: "KILL YOU…? / AFFAIR",
                bank: "Would it kill you to…? · isn’t going to kill you · a little marital poke · having an affair",
                models: [
                  "Would it kill you to text back?",
                  "A little marital poke isn’t going to kill you.",
                  "One drink isn’t going to kill you.",
                  "Are you having an affair?",
                ],
                say: "Your turn: a complaint you swallowed — a pushy ‘it won’t kill you’ — or a moment affair-talk / crude ‘jokes’ entered the room.",
              },
            ],
          },
        },
        {
          id: "couldnt-bear",
          label: "I couldn’t bear it",
          teacher:
            "Core talk: birthday pressure — is it a real celebration, or a job (feed everyone, smile, perform)? What people can’t bear in B-days & surprises. Phrase: I couldn’t bear it. (Later: jumpy-outy / Don’t sing Happy Birthday.)",
          blocks: ["watch", "context"],
          phrases: ["I couldn’t bear it"],
          watch: {
            videoUrl: "media/s01e03/04-i-couldnt-bear-it.mp4",
            note: "Don’t do a jumpy-outy surprise… don’t sing Happy Birthday — I couldn’t bear it.",
          },
          context: {
            tone: "Lexical · common patterns with these words",
            meanings: [
              "I couldn’t bear it = I wouldn’t be able to stand it / it would be too much (stronger than ‘I wouldn’t like it’).",
              "Pattern: can’t / couldn’t bear + noun · gerund · it.",
              "Often a boundary: Don’t ___ — I couldn’t bear it.",
            ],
            examples: [
              "I CAN’T / COULDN’T BEAR… — common follow-ups: the noise / the waiting / the fuss / being the centre of attention / people singing / surprises / small talk / silence / another surprise party.",
              "I couldn’t bear another surprise party.",
              "I can’t bear being sung Happy Birthday in public.",
              "DON’T… — I COULDN’T BEAR IT — Don’t make a fuss / Don’t sing / Don’t jump out / Don’t post it / Don’t tell everyone — I couldn’t bear it.",
              "Don’t make a big fuss — I couldn’t bear it.",
              "Please don’t jump out and yell surprise. I couldn’t bear it.",
              "SOFT TWINS (weaker): I couldn’t handle it / I’d hate that / that’s too much for me / I can’t deal with that.",
            ],
          },
          speak: {
            mission:
              "Birthday pressure & boundaries · use I couldn’t bear it (or I can’t bear…) in every answer.",
            starters: [
              "I couldn’t bear it if…",
              "Please don’t ___ — I couldn’t bear it.",
              "For me a birthday is more about ___ than ___…",
              "I can’t bear ___ when…",
            ],
            questions: [
              {
                q: "Be honest: is your birthday (or someone else’s) really a celebration — or a job? Feeding everyone, smiling, performing happiness… What pressure do you feel?",
                examples: [
                  "cooking / catering / hosting while you’re ‘the birthday person’",
                  "organising your own party so nothing goes wrong",
                  "having to look grateful when you’re exhausted",
                  "Claire vibe: controlling the surprise instead of enjoying it",
                ],
              },
              {
                q: "What do you literally can’t bear on birthdays and in surprises? Finish: “Please don’t ___ — I couldn’t bear it.”",
                examples: [
                  "jumpy-outy surprise / yell SURPRISE",
                  "singing Happy Birthday in a restaurant / office",
                  "big public toasts about you",
                  "posts, photos, ‘everyone look at them’",
                  "forced fun / games / being the centre of attention",
                ],
              },
              {
                q: "Tell one real story: a birthday or surprise that crossed the line for you (or for someone close). Was it kindness that felt like pressure?",
                examples: [
                  "a surprise party you hated",
                  "a celebration that was really about feeding / entertaining guests",
                  "people ‘celebrating you’ as a performance",
                  "you wanted quiet — they wanted a show",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission: "Warm-up · only one cool phrase for now: I couldn’t / can’t bear…",
            drills: [
              {
                label: "I COULDN’T BEAR…",
                bank: "the fuss / the noise / the waiting / surprises / being the centre of attention / people singing / small talk / silence",
                task: "Make three lines: “I couldn’t bear ___.” One about celebrations, one about work, one funny.",
              },
              {
                label: "DON’T… — I COULDN’T BEAR IT",
                bank: "Don’t make a fuss / Don’t sing / Don’t jump out / Don’t post it / Don’t tell everyone",
                task: "Say two boundary lines: “Don’t ___ — I couldn’t bear it.”",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "See the models · then tell a real situation using I couldn’t bear it / I can’t bear…",
            items: [
              {
                label: "I COULDN’T BEAR IT",
                bank: "can’t / couldn’t bear + noun / gerund / it",
                models: [
                  "Don’t make a big fuss — I couldn’t bear it.",
                  "I can’t bear being sung Happy Birthday in public.",
                  "Please don’t jump out and yell surprise. I couldn’t bear it.",
                ],
                say: "Your turn (30–40 s): a birthday / surprise moment where you (or someone) wanted to say “I couldn’t bear it.” Was it the fuss, the singing, the hosting pressure — or something else?",
              },
            ],
          },
        },
        {
          id: "claire-plans",
          label: "This person",
          teacher:
            "Discussion-heavy bite · shoe shop with Martin. No cool-words / no Meaning panel. Q1–Q3: gifts as a portrait. Q4: proxy shopping (helping / being chosen for via someone).",
          blocks: ["watch"],
          phrases: [],
          watch: {
            videoUrl: "media/s01e03/05-get-her-something.mp4",
            note:
              "What about these? → Get her something she’d never get herself. Surprise her. → She’ll think I’ve gone nuts. → No, she’ll think you see her as this person, and everyone wants to be this person.",
          },
          speak: {
            mission:
              "Personal English · gifts, identity, being seen. No cool-words checklist — answer the question.",
            starters: [
              "That gift said: you’re this kind of person — and I…",
              "I’d love a surprise if… / I’d hate it if…",
              "The version of me people aim at is…",
              "I once helped choose a gift for… / Someone shopped for me through…",
            ],
            questions: [
              {
                q: "A gift can feel like a verdict: “So that’s who you think I am.” Tell a time you got a present that made you think they see you as the wrong person. What version of you was in that gift — and what version did you want them to see?",
                examples: [
                  "practical you vs glamorous you",
                  "‘mum/wife’ you vs the person you still feel like",
                  "a taste that was theirs, not yours",
                ],
              },
              {
                q: "Fleabag says: get her something she’d never get herself. Is that love — or projection? When is that a beautiful surprise… and when is it their fantasy of you, not you? Finish: “I’d love something I’d never get myself if ___ — I’d hate it if ___.”",
                examples: [
                  "they know a private want you’ve never bought",
                  "it costs courage / softens a hard year",
                  "it dresses you as someone they prefer",
                ],
              },
              {
                q: "“She’ll think you see her as this person — and everyone wants to be this person.” Who is “this person” for you right now — the version people gift toward, dress toward, compliment toward? Do you actually want to be her/him… or only want other people to see you that way?",
                examples: [
                  "the impressive one",
                  "the easy one / low-maintenance one",
                  "the ‘together’ adult",
                  "someone you used to be",
                ],
              },
              {
                q: "Have you ever picked a gift for someone else while helping — like Fleabag with Claire’s husband — or has a partner chosen for you through someone else (sister, friend…)? How did that triangle feel?",
                examples: [
                  "you knew the taste better than the buyer",
                  "they outsourced the choosing to a middle person",
                  "you edited bad options — or stayed quiet and regretted it",
                ],
              },
            ],
          },
        },
        {
          id: "date-hunt",
          label: "Throw the net out",
          teacher:
            "Date-hunt frame · Fleabag decides to cast again. Cool phrase: throw the net out (= cast a wide net). Keep it short — then Toothy friend is the ‘who turns up in the net’.",
          blocks: ["watch", "context"],
          phrases: ["throw the net out"],
          watch: {
            videoUrl: "media/s01e03/06-time-to-throw-the-net-out.mp4",
            note: "Time to throw the net out. (Dating hunt starts.)",
          },
          context: {
            tone: "Lexical · common patterns with these words",
            meanings: [
              "throw the net out (show) ≈ cast a (wide) net — open yourself to more options / start looking again.",
              "cast your net wider = include more people or possibilities (dates, jobs, ideas).",
            ],
            examples: [
              "THROW THE NET OUT / CAST A WIDE NET — throw the net out · cast a wide net · cast your net wider · spread the net · I’m not throwing the net out yet.",
              "Time to throw the net out.",
              "After the breakup she cast her net wider.",
              "I’m not throwing the net out yet — I need a quiet month.",
              "We cast a wide net for the role — anyone with the right energy.",
              "COMMON OBJECTS of the metaphor: dating · jobs · friends · flatmates · clients · ideas.",
            ],
          },
          speak: {
            mission:
              "Short · use throw the net out / cast a wide net at least once.",
            starters: [
              "It was time to throw the net out when…",
              "I’m not ready to throw the net out because…",
              "I cast my net wider and…",
            ],
            questions: [
              {
                q: "When was the last time you ‘threw the net out’ — dating, friends, or work? What made you cast wider?",
                examples: [
                  "after a breakup / dry spell",
                  "moving city",
                  "one door closed, so you opened five",
                ],
              },
              {
                q: "Is ‘throw the net out’ hopeful — or slightly desperate? When does casting wider feel smart, and when does it feel like panic?",
                examples: [
                  "apps / ‘I’ll meet anyone’",
                  "networking when you’re lonely",
                  "saying yes to every invite for a month",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission: "One phrase · two tones. Then Discussion.",
            drills: [
              {
                label: "THROW THE NET OUT",
                bank: "throw the net out · cast a wide net · cast your net wider · I’m not throwing the net out yet",
                task: "Say Fleabag’s line, then a life line: dating OR work.",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission: "Model → 30 s real story.",
            items: [
              {
                label: "THROW THE NET OUT",
                bank: "throw the net out · cast a wide net",
                models: [
                  "Time to throw the net out.",
                  "After that job fell through, I cast my net wider.",
                ],
                say: "Your turn: a time you threw the net out. What were you fishing for?",
              },
            ],
          },
        },
        {
          id: "toothy",
          label: "Toothy friend",
          teacher:
            "Harry · overtalking ‘toolbox’. Example talk = phrase micro-stories. Discussion = scene: unexpected reunion + chemistry before sister’s party — not a second phrase drill.",
          blocks: ["watch", "context"],
          phrases: [
            "I wasn’t expecting to see you again",
            "chuffed to my boots",
            "don’t get me wrong",
            "saucy",
            "I’m such a toolbox",
          ],
          watch: {
            videoUrl: "media/s01e03/07-toolbox.mp4",
            note:
              "I was not expecting to see you again… I’m chuffed to my boots… thank you for the text, saucy… I’m such a tool box… coat on the Tube… sister’s surprise… soap shop.",
          },
          context: {
            tone: "Lexical · common patterns with these words",
            meanings: [
              "I wasn’t expecting to see you again = surprise reunion — closed chapter, suddenly open.",
              "chuffed to my boots (BrE) = extremely pleased / delighted.",
              "don’t get me wrong = softener before a ‘but’ — keeps the compliment, then undercuts it.",
              "saucy = cheeky / suggestive (here: a flirty text).",
              "I’m such a toolbox (BrE informal) = I’m such an idiot / plonker — self-roast.",
            ],
            examples: [
              "I WASN’T EXPECTING… — I wasn’t expecting to see you again · I wasn’t expecting that · I didn’t expect to run into you here.",
              "I wasn’t expecting to see you again — not after that ending.",
              "CHUFFED — chuffed · chuffed to bits · chuffed to my boots · really chuffed for you.",
              "I’m chuffed to my boots.",
              "DON’T GET ME WRONG — Don’t get me wrong, I’m… but… · Don’t get me wrong, I like them, but…",
              "Don’t get me wrong, I’m chuffed to my boots, but…",
              "SAUCY — a saucy text · saucy joke · a bit saucy · Thanks for the text, saucy.",
              "Thank you for the text, saucy.",
              "TOOLBOX / SELF-ROAST — I’m such a toolbox · I’m such an idiot · I’m a disaster · Sorry I’m late — I’m such a toolbox.",
              "Sorry I’m late. I’m such a toolbox.",
              "LAST-MINUTE (bonus): it was last-minute · a last-minute plan · last-minute invite.",
            ],
          },
          speak: {
            mission:
              "Scene context: she bumps into the sweet overtalking ex-vibe guy while heading into sister’s birthday chaos. Reunion, chemistry, cover story (need a present). Talk that energy — phrases optional.",
            starters: [
              "Running into him/her right then felt…",
              "The kind of person who fills every silence…",
              "Using ‘I need a present’ as a reason to stay…",
              "Chuffed and trapped at the same time…",
            ],
            questions: [
              {
                q: "In the scene she wasn’t expecting to see him again — then suddenly they’re shopping for Claire together. Have you ever had a reunion land at the worst/best possible moment (family event, party, ‘I was just leaving’)?",
                examples: [
                  "ex at a wedding",
                  "old flame before a family dinner",
                  "you were mid ‘new chapter’",
                ],
              },
              {
                q: "Harry fills every gap with talk (coat story, soap, surprises). When chemistry meets a ‘toolbox’ who won’t stop talking — is that comfort, cringe, or both?",
                examples: [
                  "you loved the noise because you were nervous too",
                  "you wanted quiet and got a monologue",
                  "you are that person when you like someone",
                ],
              },
              {
                q: "They use ‘I need to get her a present first’ as a reason to stay together. When have you used an errand / favour / shopping as cover to prolong time with someone?",
                examples: [
                  "one more coffee",
                  "help me choose",
                  "walk me to the Tube",
                ],
              },
              {
                q: "A saucy text lives in the phone — then you meet in daylight. In this kind of reunion, what usually wins: the bravado of the text, or the awkward body in the room?",
                examples: [
                  "you both pretend it never happened",
                  "someone names it out loud",
                  "chemistry survives the cringe",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission: "Patterns · then Example talk for phrase stories · Discussion for scene.",
            drills: [
              {
                label: "WASN’T EXPECTING…",
                bank: "I wasn’t expecting to see you again · I wasn’t expecting that",
                task: "Two reunions: happy shock + awkward shock.",
              },
              {
                label: "CHUFFED / DON’T GET ME WRONG",
                bank: "chuffed to my boots · don’t get me wrong, I’m… but…",
                task: "One clean compliment + one ‘don’t get me wrong… but’ that kills it.",
              },
              {
                label: "SAUCY / TOOLBOX",
                bank: "saucy · I’m such a toolbox",
                task: "One line about a cheeky text + one self-roast for awkwardness.",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "Bank + models → 30–40 s USING the phrase. (Reunion / Harry-energy depth → Discussion.)",
            items: [
              {
                label: "REUNION LINES",
                bank: "I wasn’t expecting to see you again · chuffed to my boots · don’t get me wrong",
                models: [
                  "I wasn’t expecting to see you again.",
                  "Don’t get me wrong, I’m chuffed to my boots, but…",
                ],
                say: "Your turn: use one reunion line in a real micro-story.",
              },
              {
                label: "SAUCY / TOOLBOX / LATE",
                bank: "saucy · I’m such a toolbox · last-minute",
                models: [
                  "Thank you for the text, saucy.",
                  "I’m such a toolbox.",
                  "Sorry — it was last-minute.",
                ],
                say: "Your turn: a saucy text, a late excuse, or a moment you called yourself an idiot — land the phrase.",
              },
            ],
          },
        },
        {
          id: "cheap-thrill",
          label: "Cheap thrill",
          teacher:
            "Sex-shop + Harry. Example talk = phrase stories. Discussion = scene: intimate gift + flirt + public innuendo — not another ‘use the phrase’ round.",
          blocks: ["watch", "context"],
          phrases: [
            "a cheap thrill",
            "What are you craving?",
            "I’ll see what I can dig out",
            "go browse",
            "You got me",
            "Didn’t get it",
            "way too provocative",
            "quite relentless",
          ],
          watch: {
            videoUrl: "media/s01e03/08-what-are-you-craving.mp4",
            note:
              "What are you craving? → a really, really cheap thrill → sexually frustrated sister → basic bunny → It’s all in the twist → You got me / Didn’t get it → half price because it’s quite relentless.",
          },
          context: {
            tone: "Lexical · common patterns with these words",
            meanings: [
              "What are you craving? = what do you want right now (food, fun, trouble — often with a wink).",
              "a cheap thrill = a small, low-cost hit of excitement (not only sexual).",
              "I’ll see what I can dig out = I’ll try to find something (stock / favour / memory).",
              "go browse = walk around and look — no pressure to buy yet.",
              "You got me = you caught me / I fell for the joke.",
              "Didn’t get it = I didn’t get the punchline (or the innuendo).",
              "way too provocative = too daring / likely to shock.",
              "quite relentless = doesn’t stop / keeps going hard.",
            ],
            examples: [
              "WHAT ARE YOU CRAVING? — craving chocolate / chaos / a quiet night · What are you in the mood for?",
              "What are you craving?",
              "A CHEAP THRILL — a cheap thrill · a really, really cheap thrill · cheap thrills · I don’t need a big win — just a cheap thrill.",
              "Just a really, really cheap thrill.",
              "DIG OUT / BROWSE — I’ll see what I can dig out · dig out an old photo / email / number · you go browse · have a browse.",
              "I’ll see what I can dig out and you go browse.",
              "Can you dig out that photo from last year?",
              "YOU GOT ME / DIDN’T GET IT — Ha, you got me. · You got me there. · I didn’t get it. · Sorry — explain?",
              "Ha, you got me.",
              "Didn’t get it.",
              "PROVOCATIVE / RELENTLESS — way too provocative · a bit provocative · quite relentless · absolutely relentless.",
              "That would be way too provocative.",
              "It’s half price because it’s quite relentless. (show)",
              "The meeting was quite relentless — no breaks, no mercy.",
            ],
          },
          speak: {
            mission:
              "Scene context: buying an intimate / joke gift “for her sister” while flirting in the shop — public innuendo, projection, cheap thrill vs real present. Talk the situation. Phrases optional.",
            starters: [
              "Buying that kind of gift with someone else there felt…",
              "Saying it was ‘for my sister’ was really…",
              "In public, the joke landed / didn’t land because…",
              "A cheap thrill gift vs a real one…",
            ],
            questions: [
              {
                q: "In the clip they’re shopping for Claire with sexual jokes in public — and calling it a gift for a ‘sexually frustrated sister.’ When have you seen (or used) someone else’s private life as cover for your own flirt or humour?",
                examples: [
                  "hen-party shopping",
                  "‘it’s for a friend’",
                  "the room laughed; one person didn’t",
                ],
              },
              {
                q: "One person gets the innuendo; the other doesn’t — then “You got me” / “Didn’t get it.” In a shop, at a party, at work: who holds the power when only half the room is in on the joke?",
                examples: [
                  "you pretended you got it",
                  "you were the one left out",
                  "the joke was about you",
                ],
              },
              {
                q: "Is a ‘cheap thrill’ gift ever a real gift — or is it always about the buyer’s dare? Would you want that energy on your birthday table?",
                examples: [
                  "funny once, humiliating later",
                  "the right friend would love it",
                  "you’d rather have soap / nothing",
                ],
              },
              {
                q: "“I’ll see what I can dig out — you go browse.” When is that hospitality — and when is it dumping you alone in an awkward aisle?",
                examples: [
                  "helpful shop assistant",
                  "date who disappears",
                  "you used browse-time to text someone else",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission: "Warm-up · patterns. Phrase stories → Example talk. Scene talk → Discussion.",
            drills: [
              {
                label: "CRAVING / CHEAP THRILL",
                bank: "What are you craving? · a cheap thrill · really, really cheap thrill",
                task: "Answer “What are you craving?” twice — one soft, one honest/chaotic.",
              },
              {
                label: "DIG OUT / BROWSE",
                bank: "I’ll see what I can dig out · dig out an old photo / email · go browse",
                task: "Shop line + life line: “I’ll see what I can dig out…” (stock / favour / memory).",
              },
              {
                label: "YOU GOT ME / DIDN’T GET IT",
                bank: "You got me · Didn’t get it · Explain?",
                task: "Tell a tiny joke setup → partner reacts with one of the two lines.",
              },
              {
                label: "PROVOCATIVE / RELENTLESS",
                bank: "way too provocative · quite relentless",
                task: "One line about clothes/a comment + one about a person or schedule that won’t stop.",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "Bank + models → short real situation USING the phrase. (Scene / birthday-gift ethics → Discussion.)",
            items: [
              {
                label: "CHEAP THRILL / SHOP TALK",
                bank: "What are you craving? · a cheap thrill · I’ll see what I can dig out · go browse",
                models: [
                  "What are you craving?",
                  "Just a really, really cheap thrill.",
                  "I’ll see what I can dig out and you go browse.",
                ],
                say: "Your turn (30–40 s): use at least one phrase in a real micro-story — craving, cheap thrill, or dig out / browse.",
              },
              {
                label: "YOU GOT ME / PROVOCATIVE / RELENTLESS",
                bank: "You got me · Didn’t get it · way too provocative · quite relentless",
                models: [
                  "Ha, you got me.",
                  "Didn’t get it.",
                  "That would be way too provocative.",
                  "It’s quite relentless.",
                ],
                say: "Your turn: a joke you missed — or something that was too provocative / relentless. Land one cool phrase.",
              },
            ],
          },
        },
        {
          id: "alone-lonely",
          label: "Alone · lonely",
          teacher:
            "OPTIONAL · skip if short on time. Example talk = phrase micro-stories. Discussion = party pity / alone≠lonely (scene context) — not a second phrase drill.",
          optional: true,
          blocks: ["watch", "context"],
          phrases: [
            "blown away",
            "grab you for a second",
            "can’t stop picturing…",
            "May I cut in?",
          ],
          watch: {
            videoUrl: "media/s01e03/09-can-i-cut-in.mp4",
            note:
              "I’m blown away. I had absolutely no idea. Can I just grab you for a second? …can’t stop conjuring an image of you… all alone, feeling so terribly lonely. Just can’t stop picturing it. → I don’t think you have to be alone to be lonely. May I cut in?",
          },
          context: {
            tone: "Lexical · common patterns with these words",
            meanings: [
              "blown away = shocked / amazed (good surprise or stunned).",
              "grab you for a second = pull someone aside briefly.",
              "can’t stop picturing… = a picture stuck in your head (caring — or invasive).",
              "May I cut in? = polite interrupt (dance or conversation).",
              "Scene line (Discussion, not a cool-words drill): I don’t think you have to be alone to be lonely.",
            ],
            examples: [
              "BLOWN AWAY — I’m blown away · completely blown away · blown away by the news / the view / how honest they were.",
              "I’m blown away.",
              "GRAB YOU FOR A SECOND — Can I grab you for a second? · Can I steal you for a minute? · Have you got a sec?",
              "Can I just grab you for a second?",
              "CAN’T STOP PICTURING… — I can’t stop picturing it · I keep picturing you there · I can’t stop conjuring an image of you… (show, higher register).",
              "I just can’t stop picturing it.",
              "I can’t stop picturing you there all alone.",
              "MAY I CUT IN? — May I cut in? · Can I cut in? · Sorry to interrupt — may I…?",
              "May I cut in?",
              "ALONE / LONELY (talk pair): alone but fine · lonely in a full room · You don’t have to be alone to be lonely.",
            ],
          },
          speak: {
            mission:
              "Scene context only: party pity-film of her loneliness (cafe, alone) vs “you don’t have to be alone to be lonely.” Deep talk — not phrase practice. (Grab you / picturing lines → Example talk.)",
            starters: [
              "At parties people decide I’m…",
              "You don’t have to be alone to be lonely when…",
              "That kind of pity makes me…",
              "They pictured me as ___ — but actually…",
            ],
            questions: [
              {
                q: "In the scene someone can’t stop picturing her alone and lonely at the cafe — while they’re standing at a busy party. Have you ever been given a pity-story about your life in the middle of a celebration? What was the ‘film’ they invented?",
                examples: [
                  "single at a wedding",
                  "quiet at a birthday",
                  "‘you must be so lonely’ after a breakup when you felt free",
                ],
              },
              {
                q: "Her line: “I don’t think you have to be alone to be lonely.” What does that mean for you at a birthday, wedding, or family table — a full room that still felt empty?",
                examples: [
                  "everyone paired off",
                  "you were performing happiness",
                  "nobody asked anything real",
                  "you missed someone who wasn’t there",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission: "Optional warm-up · patterns only. Phrase stories → Example talk. Scene depth → Discussion.",
            drills: [
              {
                label: "BLOWN AWAY / NO IDEA",
                bank: "I’m blown away · completely blown away",
                task: "Two lines: good shock + painful shock.",
              },
              {
                label: "PICTURING / GRAB YOU / CUT IN",
                bank: "I can’t stop picturing… · Can I grab you for a second? · May I cut in?",
                task: "Same words twice: caring tone, then invasive tone.",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "Bank + models → 30–40 s real situation USING the phrase / move. (Alone≠lonely party depth → Discussion.)",
            items: [
              {
                label: "BLOWN AWAY",
                bank: "blown away · completely blown away",
                models: [
                  "I’m blown away.",
                  "I was completely blown away by the news.",
                ],
                say: "Your turn: a moment you were blown away — good news or a hard truth.",
              },
              {
                label: "GRAB YOU FOR A SECOND",
                bank: "Can I grab you for a second? · May I cut in?",
                models: [
                  "Can I just grab you for a second?",
                  "May I cut in?",
                ],
                say: "Your turn: when did someone pull you aside — care that helped, or a corner with their anxiety about your life? Use the line if you can.",
              },
              {
                label: "CAN’T STOP PICTURING…",
                bank: "I can’t stop picturing… · conjuring an image of you…",
                models: [
                  "I just can’t stop picturing it.",
                  "I can’t stop picturing you there all alone.",
                ],
                say: "Your turn: someone invented a lonely picture of you — or you invented one of someone else (quiet guest / newly single friend). Land the phrase.",
              },
            ],
          },
        },
        {
          id: "dont-jinx-it",
          label: "Don’t jinx it",
          teacher:
            "Short party bite. Example talk = jinx / life-changing phrase stories. Discussion = birthday as networking + news that isn’t in the bag yet.",
          blocks: ["watch", "context"],
          phrases: [
            "I don’t want to jinx anything",
            "could be life-changing",
          ],
          watch: {
            videoUrl: "media/s01e03/10-jinx-anything.mp4",
            note:
              "Good birthday business? → Huge… I don’t want to jinx anything, but huge. Could be life-changing.",
          },
          context: {
            tone: "Lexical · common patterns with these words",
            meanings: [
              "I don’t want to jinx anything = don’t curse the luck / speak too soon (superstition or soft hedge).",
              "could be life-changing = might transform everything — often before the deal is real.",
            ],
            examples: [
              "DON’T JINX IT — I don’t want to jinx anything · I don’t want to jinx it · touch wood · knock on wood · speak too soon.",
              "I don’t want to jinx anything, but it looks good.",
              "I don’t want to jinx anything, but huge. (show energy)",
              "LIFE-CHANGING — could be life-changing · life-changing news / opportunity / decision · it might change everything.",
              "Could be life-changing.",
              "It could be life-changing — if it happens.",
              "HUGE (reaction, not on tape): Huge. · Absolutely huge. · This is huge for us.",
              "SHOW COLOUR: Good birthday business? = party small talk that smells like networking.",
            ],
          },
          speak: {
            mission:
              "Scene context: at a birthday, someone talks ‘huge / life-changing’ work energy. Celebration → pitch. Talk that — not a phrase checklist.",
            starters: [
              "At parties the talk turns into…",
              "I don’t want to jinx it, but…",
              "It sounded life-changing — until…",
              "Birthday as networking feels…",
            ],
            questions: [
              {
                q: "In the clip, birthday small talk turns into ‘huge… could be life-changing.’ When have you seen a celebration become a pitch — deals, status, soft bragging?",
                examples: [
                  "weddings / birthdays / work drinks",
                  "someone recruiting in the kitchen",
                  "you did the pitching yourself",
                ],
              },
              {
                q: "“I don’t want to jinx anything” — do you say it? Is it real superstition for you, or just a polite hedge before good news?",
                examples: [
                  "job / pregnancy / visa / relationship",
                  "you knock on wood",
                  "you say it and still feel nervous",
                ],
              },
              {
                q: "Have you ever called something huge / life-changing out loud — and then watched it shrink? What did you say afterwards?",
                examples: [
                  "the deal fell through",
                  "you’d already told everyone",
                  "you wish you’d stayed quiet",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission: "Short patterns · then Example talk · Discussion for party context.",
            drills: [
              {
                label: "DON’T JINX IT",
                bank: "I don’t want to jinx anything · I don’t want to jinx it · touch wood",
                task: "Two finishes: “I don’t want to jinx anything, but…” — one work, one personal.",
              },
              {
                label: "HUGE / LIFE-CHANGING",
                bank: "could be life-changing · it might change everything · (reaction) huge",
                task: "One hype line + one cautious twin with jinx.",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "Bank + models → 30–40 s USING the phrase. (Birthday-as-pitch depth → Discussion.)",
            items: [
              {
                label: "DON’T JINX ANYTHING",
                bank: "I don’t want to jinx anything",
                models: [
                  "I don’t want to jinx anything, but huge.",
                  "I don’t want to jinx anything, but it looks promising.",
                ],
                say: "Your turn: good news you almost said — then soft-pedalled with ‘I don’t want to jinx anything.’",
              },
              {
                label: "HUGE / LIFE-CHANGING",
                bank: "could be life-changing · it might change everything",
                models: [
                  "Could be life-changing.",
                  "I don’t want to jinx anything, but it could be life-changing.",
                ],
                say: "Your turn: something you (or someone) called life-changing. Was it — or did it fizzle?",
              },
            ],
          },
        },
      ],
      finale: {
        prompt:
          "Improvisation: a celebration that felt like a performance — or a moment someone else’s joy landed wrong. Use the stickers on screen — at least 5 phrases if you can.",
        stickers: [
          {
            phrase: "really inappropriate",
            def: "Not suitable for the situation; socially out of line.",
            ctx: "Martin cracks a sexual joke at a family birthday.",
            use: "That joke was really inappropriate at a funeral.",
          },
          {
            phrase: "take offence",
            def: "To feel hurt or insulted by what someone said.",
            ctx: "Someone meant it as banter — the other person didn’t laugh.",
            use: "She didn’t laugh — she took offence.",
          },
          {
            phrase: "get yourself out there",
            def: "To put yourself back into dating or social life.",
            ctx: "Claire is pushing Fleabag to date again after a dry spell.",
            use: "You should probably get yourself out there.",
          },
          {
            phrase: "take me out to dinner",
            def: "To invite someone on a proper date — at least a meal out.",
            ctx: "Fleabag wants the bare minimum from a man who’s been useless.",
            use: "Would it kill her to take me out to dinner?",
          },
          {
            phrase: "Would it kill you to…?",
            def: "Rhetorical complaint: can’t you do this one obvious thing?",
            ctx: "Complaining that someone won’t do one small, obvious thing.",
            use: "Would it kill her to take me out to dinner?",
          },
          {
            phrase: "a little marital poke isn’t going to kill you",
            def: "Dismissing a risky joke between spouses as harmless.",
            ctx: "Martin shrugs off crossing a line — ‘it’s only a joke between spouses.’",
            use: "Relax — a little marital poke isn’t going to kill you.",
          },
          {
            phrase: "tipping your prime",
            def: "Past your best years; edging out of your peak.",
            ctx: "Someone ages you out of the room with a ‘helpful’ comment.",
            use: "You’re just tipping your prime.",
          },
          {
            phrase: "having an affair",
            def: "A secret romantic relationship outside your main one.",
            ctx: "A blunt accusation mid-argument — no soft landing.",
            use: "Are you having an affair?",
          },
          {
            phrase: "throw the net out",
            def: "To start dating widely — cast around and see who bites.",
            ctx: "Dating strategy chat: cast wide, see who bites.",
            use: "Time to throw the net out.",
          },
          {
            phrase: "I wasn’t expecting to see you again",
            def: "Surprise at running into someone you didn’t plan to face.",
            ctx: "Awkward reunion — Harry turns up where Fleabag didn’t plan to face him.",
            use: "I wasn’t expecting to see you again.",
          },
          {
            phrase: "chuffed to my boots",
            def: "Extremely pleased — British, a bit over the top.",
            ctx: "Harry tries to sound delighted… while something else is wrong.",
            use: "I’m chuffed to my boots.",
          },
          {
            phrase: "don’t get me wrong",
            def: "Don’t misunderstand me — before I add an uncomfortable ‘but’.",
            ctx: "Softening a compliment before the uncomfortable ‘but’.",
            use: "Don’t get me wrong, I’m chuffed… but…",
          },
          {
            phrase: "saucy",
            def: "Playfully flirty or cheeky.",
            ctx: "A flirty text lands — playful, a bit cheeky.",
            use: "Thank you for the text, saucy.",
          },
          {
            phrase: "I’m such a toolbox",
            def: "Calling yourself an idiot after something clumsy.",
            ctx: "Self-roast after saying or doing something socially clumsy.",
            use: "I’m such a toolbox.",
          },
          {
            phrase: "a cheap thrill",
            def: "A quick, low-stakes buzz — fun without real commitment.",
            ctx: "Sex-shop browse — they’re honest about why they’re there.",
            use: "Just a really, really cheap thrill.",
          },
          {
            phrase: "What are you craving?",
            def: "Asking what someone wants right now — often deadpan.",
            ctx: "Shop assistant, deadpan, asking what you’re actually after.",
            use: "What are you craving?",
          },
          {
            phrase: "I’ll see what I can dig out",
            def: "Going to find something for you in the back / in stock.",
            ctx: "Assistant goes to fetch stock; you get a moment to look around.",
            use: "I’ll see what I can dig out and you go browse.",
          },
          {
            phrase: "go browse",
            def: "Telling someone to look around on their own for a bit.",
            ctx: "Same shop beat — you’re waved toward the shelves.",
            use: "You go browse.",
          },
          {
            phrase: "You got me",
            def: "Admitting someone caught you out.",
            ctx: "Caught out — someone spotted your real motive.",
            use: "Ha, you got me.",
          },
          {
            phrase: "Didn’t get it",
            def: "Failed to understand the joke or hint.",
            ctx: "A joke or hint completely missed the other person.",
            use: "Didn’t get it.",
          },
          {
            phrase: "way too provocative",
            def: "So bold or sexy it would cause a scene.",
            ctx: "Picking a gift / outfit that would cause a scene if you actually gave it.",
            use: "Sending that? That would be way too provocative.",
          },
          {
            phrase: "quite relentless",
            def: "Non-stop pressure — it won’t let up.",
            ctx: "The pressure (or the person) just will not ease up.",
            use: "It’s quite relentless.",
          },
          {
            phrase: "blown away",
            def: "Deeply impressed or stunned.",
            ctx: "Genuinely stunned by someone’s gesture or news.",
            use: "I’m blown away.",
          },
          {
            phrase: "grab you for a second",
            def: "Asking for a brief private word.",
            ctx: "Pulling someone aside mid-party for a private word.",
            use: "Can I just grab you for a second?",
          },
          {
            phrase: "can’t stop picturing…",
            def: "An image keeps replaying in your head.",
            ctx: "An image stuck in your head — awkward, vivid, won’t leave.",
            use: "I just can’t stop picturing it.",
          },
          {
            phrase: "May I cut in?",
            def: "Polite request to join a dance or conversation.",
            ctx: "Polite interruption — dance floor or conversation hijack.",
            use: "May I cut in?",
          },
          {
            phrase: "I don’t want to jinx anything",
            def: "Afraid of ruining good luck by talking about it.",
            ctx: "Something good might be starting — afraid to say it out loud.",
            use: "I don’t want to jinx anything, but…",
          },
          {
            phrase: "could be life-changing",
            def: "Might transform everything — or might be nothing.",
            ctx: "Hyping a moment that might matter — or might be nothing.",
            use: "Could be life-changing.",
          },
          {
            phrase: "flaunt your life",
            def: "Show off your success where others are struggling.",
            ctx: "Someone’s win is rubbing salt in other people’s wounds.",
            use: "Don’t flaunt your promotion in front of people who just got laid off.",
          },
          {
            phrase: "I can’t wait to be old",
            def: "Looking forward to fewer expectations and more freedom.",
            ctx: "Exhausted by performing youth / expectations — craving fewer rules.",
            use: "I can’t wait to be old — fewer expectations, more rest.",
          },
          {
            phrase: "if it’s any consolation",
            def: "A small comfort after bad news.",
            ctx: "Trying to soften a failure with a thin silver lining.",
            use: "If it’s any consolation, at least you tried.",
          },
          {
            phrase: "I couldn’t bear it",
            def: "Would find it unbearable — can’t cope with it.",
            ctx: "Birthday fuss / public attention — she wants it shut down now.",
            use: "Don’t make a big fuss — I couldn’t bear it.",
          },
        ],
      },
      homework: {
        note: "Play clips in order (audio) · Phrase vault (def → English, forgetting curve) · then FYP / Swipe.",
      },
    },
    {
      id: "s01e04",
      season: 1,
      num: 4,
      title: "Episode 4 · Silent retreat",
      icon: "🤫",
      tagline: "Enforced silence · secrets · old acquaintance",
      synopsis:
        "Fleabag and her sister Claire reluctantly visit a female-only, silent retreat, courtesy of their father. Their enforced silence is interrupted, however, by an unusual neighbouring weekend workshop, explosive secrets coming to light, and a surprising connection with an old acquaintance.",
      beats: (function () {
        var first = {
          id: "dont-take-the-piss",
          label: "Don’t take the piss",
          teacher:
            "Car scene = hook only. Meaning first → Lexis / Example → deep Discussion. Keep psycho light: labels & humour, not diagnosis. Sat Nav = gateway to ‘just do the obvious’ advice that can shame.",
          blocks: ["watch", "context"],
          phrases: [
            "take the piss",
            "psycho",
            "let go of the handle",
            "Sat Nav on your phone",
          ],
          watch: {
            videoUrl: "media/s01e04/01-dont-take-the-piss.mp4",
            note:
              "take the piss · psycho · let go of the handle · Sat Nav on your phone",
          },
          context: {
            tone: "Lexical · banter, labels, control, dismissive ‘help’",
            meanings: [
              "take the piss = BrE multi-tool: (1) tease / mock someone (often as closeness); (2) behave with outrageous cheek — take unfair advantage; (3) Are you taking the piss? = disbelief — you can’t be serious.",
              "psycho = harsh casual label for ‘out of control / too much / scary-intense’ — joke, insult, or self-burn (not a clinical word here).",
              "let go of the handle = in the clip: stop gripping the car; in life: stop clinging to control.",
              "Sat Nav on your phone = ‘the answer’s already in your pocket’ — practical help that can sound like you’re useless.",
            ],
            examples: [
              "TAKE THE PISS · 1 FRIENDLY TEASE — take the piss out of someone · don’t get mad, I’m just taking the piss · we take the piss out of each other.",
              "Don’t get mad — I’m just taking the piss.",
              "We take the piss out of each other; that’s how we show we’re close.",
              "In the show: I sometimes need you not to take the piss (out of me while I’m driving).",
              "TAKE THE PISS · 2 TAKING ADVANTAGE / CHEEK — They’re taking the piss · He’s really taking the piss · that price is taking the piss.",
              "£20 for a coffee? They are taking the piss!",
              "He leaves work early every day. He’s really taking the piss.",
              "TAKE THE PISS · 3 DISBELIEF — Are you taking the piss? · You must be taking the piss.",
              "Are you taking the piss? You can’t be serious.",
              "There’s a line: loving banter vs taking the piss when someone’s already raw.",
              "PSYCHO — look / sound / seem like a psycho · don’t call me psycho · that was a psycho move (joke) · I looked like a psycho in that argument.",
              "Don’t call people psycho for having feelings.",
              "In the show: a sharp aside — judgement + dark humour.",
              "LET GO OF THE HANDLE — let go of the handle · still holding the handle · can’t let go.",
              "Literal: Let go of the handle — you’re making me nervous.",
              "Metaphor: I can’t let go of the handle at work / in the relationship.",
              "SAT NAV ON YOUR PHONE — Sat Nav on your phone · just use your phone · just Google it · the answer’s in your pocket · just calm down / just call them.",
              "Just use the Sat Nav on your phone.",
              "‘Just Google it’ — helpful or humiliating?",
              "When ‘simple advice’ means I don’t want to deal with your stress.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · use the tape phrases. If the main question feels big, pick one hook under it.",
            starters: [
              "I need you not to take the piss when…",
              "People called it psycho, but really…",
              "I still can’t let go of the handle with…",
              "‘Just use the Sat Nav on your phone’ felt like…",
            ],
            questions: [
              {
                q: "When does banter feel like love — and when do you need someone not to take the piss? Tell a real moment (family, friends, couple, work).",
                examples: [
                  "Who is allowed to take the piss out of you — and who isn’t?",
                  "Have you ever laughed on the outside and felt small inside?",
                  "Did you say it out loud… or only go quiet?",
                  "Are you the one who takes the piss too far?",
                  "Scenes: joke about looks / money / a break-up · sister energy · work ‘banter’.",
                ],
              },
              {
                q: "Who gets called psycho in everyday life — and what does that word actually punish? Emotion? Volume? A woman saying no? You, about yourself?",
                examples: [
                  "A time you looked ‘too much’ and got a label.",
                  "A time you used psycho as a joke — fair or lazy?",
                  "What’s a kinder sentence than ‘you’re psycho’?",
                  "Online: when does ‘psycho’ become entertainment?",
                  "Scenes: chat fight · jealousy · parking rage · ‘crazy ex’ stories.",
                ],
              },
              {
                q: "Where are you still holding the handle — control, image, a person, a plan — and what are you afraid will happen if you let go?",
                examples: [
                  "Car / travel: are you a gripping passenger?",
                  "Work: can’t delegate?",
                  "Love: checking, planning, fixing someone’s mood?",
                  "What would ‘hands off the handle’ look like for one week?",
                ],
              },
              {
                q: "When has ‘just do the simple thing’ (Sat Nav / Google / calm down / just call them) helped — and when did it make you feel stupid for struggling?",
                examples: [
                  "Advice you hate hearing when you’re stressed.",
                  "Are you the person who jumps to fixes?",
                  "Tech vs trust: app knows better than me / than you?",
                  "What do you wish they’d said instead of ‘just…’?",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission:
              "Warm-up · practise the patterns out loud. Short turns. Then open Discussion for the deep talk.",
            drills: [
              {
                label: "TAKE THE PISS",
                bank: "I’m just taking the piss · They’re taking the piss · Are you taking the piss? · take the piss out of someone",
                task: "Fire three lines — one for each sense: friendly tease · outrageous cheek · disbelief.",
              },
              {
                label: "PSYCHO",
                bank: "look / sound / seem like a psycho · don’t call me psycho · that was a psycho move (joke)",
                task: "One line you’d never say to a friend + one self-ironic line you’re OK with.",
              },
              {
                label: "LET GO OF THE HANDLE",
                bank: "let go of the handle · still holding the handle · can’t let go",
                task: "One literal car line + one life metaphor. “I can’t let go of the handle with…”",
              },
              {
                label: "SAT NAV ON YOUR PHONE",
                bank: "Sat Nav on your phone · just use your phone · just Google it · the answer’s in your pocket",
                task: "Say the ‘helpful’ line, then rewrite it so it doesn’t shame.",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "Read the bank + model lines (context). Then tell a real-life situation using the phrase — not a random drill, a short story on theme.",
            items: [
              {
                label: "TAKE THE PISS",
                bank: "I’m just taking the piss · They’re taking the piss · Are you taking the piss? · take the piss out of someone",
                models: [
                  "Don’t get mad — I’m just taking the piss.",
                  "£20 for a coffee? They are taking the piss!",
                  "He leaves work early every day. He’s really taking the piss.",
                  "Are you taking the piss? You can’t be serious.",
                ],
                say: "Your turn (30–40 s): one real moment — tease, cheek, or disbelief. Say which sense you mean.",
              },
              {
                label: "PSYCHO",
                bank: "look / sound / seem like a psycho · don’t call me psycho · that was a psycho move (joke)",
                models: [
                  "Don’t call people psycho for having feelings.",
                  "I looked like a psycho in that argument — I hate that.",
                  "In the show: a sharp aside — judgement + dark humour.",
                ],
                say: "Your turn: a label moment (you or someone else). What was really going on under the word psycho?",
              },
              {
                label: "LET GO OF THE HANDLE",
                bank: "let go of the handle · still holding the handle · can’t let go",
                models: [
                  "Let go of the handle — you’re making me nervous.",
                  "I can’t let go of the handle at work / in the relationship.",
                  "Who’s the passenger who still grips everything?",
                ],
                say: "Your turn: one thing you’re still gripping this month — and what you’re afraid will happen if you let go.",
              },
              {
                label: "SAT NAV ON YOUR PHONE",
                bank: "Sat Nav on your phone · just use your phone · just Google it · just calm down / just call them",
                models: [
                  "Just use the Sat Nav on your phone.",
                  "‘Just Google it’ — helpful or humiliating?",
                  "When ‘simple advice’ means I don’t want to deal with your stress.",
                ],
                say: "Your turn: a ‘just…’ advice moment — help or slap? What do you wish they’d said instead?",
              },
            ],
          },
        };
        var second = {
          id: "splash-out-retreat",
          label: "Splash out · silent retreat",
          teacher:
            "Big theme: forced rest & forced closeness — retreats, digital detox, sister/family bonding trips. Meaning → Lexis / Example (short story + phrase) → Discussion (two sides: gift vs trap). No dark punchlines from the door joke.",
          blocks: ["watch", "context"],
          phrases: [
            "splash out",
            "you’ve been gifted…",
            "We’re not supposed to bond on this",
            "I really don’t think that’s going to end well",
            "keep the outside world on the outside",
            "every cloud has a silver lining",
            "beyond disturbing",
          ],
          watch: {
            videoUrl: "media/s01e04/02-splash-out-retreat.mp4",
            note:
              "splash out · gifted this retreat · not supposed to bond · not going to end well · outside world on the outside · every cloud… · beyond disturbing",
          },
          context: {
            tone: "Lexical · money-gifts, retreats, bonding, detox, mindset",
            meanings: [
              "splash out (on something) = spend a lot of money, often generously / more than usual.",
              "be gifted something = receive something as a gift (often an experience) — can feel lucky or chosen-for-you.",
              "We’re not supposed to bond on this = forced closeness isn’t the plan / we shouldn’t try to get emotionally closer here.",
              "I really don’t think that’s going to end well = soft pessimism — I can already see this going wrong.",
              "keep the outside world on the outside = shut out news, work, phones, normal life for a while (detox / retreat rule).",
              "every cloud has a silver lining = even a bad situation has a bright side (comfort… or fake positivity).",
              "beyond disturbing = stronger than ‘weird’ / ‘wrong’ — that thought or joke goes too far.",
            ],
            examples: [
              "SPLASH OUT — splash out on a holiday / dinner / wedding / spa weekend · really splash out · splash out this time.",
              "Dad really splashed out this time.",
              "We splashed out on a silent retreat — then regretted the no-Wi-Fi rule.",
              "GIFTED — you’ve been gifted this retreat / experience / weekend · how lucky you are.",
              "I see you’ve been gifted this retreat. How lucky you both are.",
              "They gifted us a detox weekend — we didn’t choose it.",
              "BOND — bond with someone · forced bonding · we’re not supposed to bond on this · a bonding trip / sibling weekend.",
              "We’re not supposed to bond on this, are we?",
              "Family holidays sometimes force a bond you didn’t ask for.",
              "NOT GOING TO END WELL — I don’t think this is going to end well · that’s not going to end well · I can already see how this ends.",
              "I really don’t think that’s going to end well.",
              "Silent retreat with my sister? That’s not going to end well.",
              "OUTSIDE WORLD — keep the outside world on the outside · shut the world out · no phones / no news / digital detox.",
              "We try to keep the outside world on the outside during your stay.",
              "Can you actually keep the outside world on the outside for a weekend?",
              "SILVER LINING — every cloud has a silver lining · look on the bright side · at least…",
              "Every cloud has a silver lining — at least we’re rested.",
              "Sometimes you don’t want a silver lining; you want honesty.",
              "BEYOND DISTURBING — beyond weird / awkward / me · the fact that… is beyond disturbing.",
              "The fact that your mind even goes there is beyond disturbing.",
            ],
          },
          speak: {
            mission:
              "Discussion · retreats, rest, and closeness. Use tape phrases. Argue both sides where you can — gift vs trap, dream vs nightmare.",
            starters: [
              "Dad / someone really splashed out on…",
              "We’ve been gifted a weekend away, but…",
              "We’re not supposed to bond on this, but…",
              "I really don’t think that’s going to end well because…",
              "I can’t keep the outside world on the outside when…",
              "Every cloud has a silver lining — for me that was…",
            ],
            questions: [
              {
                q: "Someone splashes out and gifts you a retreat / spa / detox weekend. Is that real care — or a choice made for you? Would you go on a silent retreat?",
                examples: [
                  "With a sister / parent / friend — who pays, who chooses?",
                  "Can you say no to a ‘lucky’ gift?",
                  "Experience gifts vs things: which feels kinder?",
                  "Other side: you’d love someone to force you to rest.",
                ],
              },
              {
                q: "We’re not supposed to bond on this — when does a forced bonding trip (sisters, siblings, family weekend, friends’ getaway) actually bring you closer… and when do you know it won’t end well?",
                examples: [
                  "A trip that surprised you and softened things.",
                  "A trip that made everything worse / more awkward.",
                  "Mother’s Day / birthday weekends with an agenda.",
                  "Other side: some people only open up away from home.",
                ],
              },
              {
                q: "Keep the outside world on the outside — no Wi‑Fi, no news, no phone. Is that real rest for you, or panic? What is hardest to shut out: work, chats, or ‘just checking’?",
                examples: [
                  "Best digital detox you’ve had (even one evening).",
                  "Worst: you lasted an hour.",
                  "Do retreats / no-phone rules help relationships in the room — or create tension?",
                  "Other side: staying reachable is how you feel safe.",
                ],
              },
              {
                q: "On a ‘rest & bond’ weekend, are you more every cloud has a silver lining — or I really don’t think that’s going to end well? Tell a trip where your mindset was right… or completely wrong.",
                examples: [
                  "Pessimist who got a good surprise.",
                  "Optimist who should have listened to the bad feeling.",
                  "Silver lining after a messy family weekend — honest or forced?",
                  "Optional sharp edge: a joke about closeness that felt beyond disturbing — when is sibling humour too far?",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission:
              "Warm-up · patterns out loud. Short turns. Then Discussion on retreats & bonding.",
            drills: [
              {
                label: "SPLASH OUT / GIFTED",
                bank: "splash out on a holiday / retreat / dinner · you’ve been gifted this weekend · how lucky",
                task: "One generous line + one suspicious line: ‘They splashed out because…’ / ‘We’ve been gifted this, but…’",
              },
              {
                label: "BOND / END WELL",
                bank: "bond with · forced bonding · we’re not supposed to bond on this · not going to end well",
                task: "Say the Fleabag line, then your version for a real trip. Optimistic + pessimistic finish.",
              },
              {
                label: "OUTSIDE WORLD",
                bank: "keep the outside world on the outside · no Wi‑Fi · digital detox · shut the world out",
                task: "Two lines: why you’d love that rule · why you’d hate it.",
              },
              {
                label: "SILVER LINING / BEYOND…",
                bank: "every cloud has a silver lining · at least… · beyond disturbing / weird / awkward",
                task: "Give a real silver lining for a bad weekend. Then one ‘beyond ___’ line about forced closeness humour.",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "Short personal story + the phrase (30–40 s). Not the big debate — that is Discussion.",
            items: [
              {
                label: "SPLASH OUT",
                bank: "splash out on a holiday / dinner / spa / retreat · really splash out",
                models: [
                  "Dad really splashed out this time.",
                  "We splashed out on a weekend away.",
                ],
                say: "Your turn: who splashed out on whose rest or trip — and what was the occasion?",
              },
              {
                label: "GIFTED / BOND",
                bank: "you’ve been gifted this retreat · we’re not supposed to bond on this · bonding trip",
                models: [
                  "I see you’ve been gifted this retreat. How lucky you both are.",
                  "We’re not supposed to bond on this, are we?",
                ],
                say: "Your turn: a time someone tried to ‘gift’ closeness or a bonding weekend. What happened in one minute of story?",
              },
              {
                label: "END WELL / OUTSIDE WORLD",
                bank: "not going to end well · keep the outside world on the outside · no phones",
                models: [
                  "I really don’t think that’s going to end well.",
                  "We try to keep the outside world on the outside during your stay.",
                ],
                say: "Your turn: before a trip you thought ‘this won’t end well’ — or a day you tried to shut the outside world out. One concrete scene.",
              },
              {
                label: "SILVER LINING / BEYOND DISTURBING",
                bank: "every cloud has a silver lining · beyond disturbing / weird / awkward",
                models: [
                  "Every cloud has a silver lining — at least we slept.",
                  "The fact that your mind even goes there is beyond disturbing.",
                ],
                say: "Your turn: your silver lining after a messy getaway — or a closeness-joke that felt beyond ___. Keep it light; no trauma dump.",
              },
            ],
          },
        };
        var third = {
          id: "let-go-thought-prison",
          label: "Let go · thought prison",
          teacher:
            "Women’s silent retreat ideology — let go, thought prison, menial tasks. Believe it or find it bit on the nose. Different from Beat 2 (trip & sisters) and Beat 4 (men’s workshop). Example = short personal try; Discussion = believer vs sceptic.",
          blocks: ["watch", "context"],
          phrases: [
            "bit on the nose",
            "let go of your past",
            "thought prison",
            "partaking of menial tasks",
          ],
          watch: {
            videoUrl: "media/s01e04/03-let-go-thought-prison.mp4",
            note:
              "bit on the nose · let go of your past · thought prison · partaking of menial tasks",
          },
          context: {
            tone: "Lexical · C1–C2 retreat / self-help register (skip poster English)",
            meanings: [
              "bit on the nose = too obvious / unsubtle — the point is hammered home (BrE; also: too on the nose).",
              "let go of your past = wellness stock phrase for releasing old pain/identity — useful to critique, not only to preach.",
              "thought prison = metaphor for enforced inner silence — thoughts locked in, not aired.",
              "partaking of menial tasks = elevated, quasi-religious wording for doing dull chores (partake of = take part in; menial = low-status labour).",
            ],
            examples: [
              "BIT ON THE NOSE — a bit on the nose · too on the nose · that slogan / metaphor / speech is bit on the nose.",
              "‘Let go of your past’ — bit on the nose.",
              "The whole opening was inspiring and a bit on the nose.",
              "LET GO — let go of your past · now is the time to let it go · I can’t let that version of me go.",
              "Let go of your past.",
              "Now is the time to let it go.",
              "THOUGHT PRISON — thought prison in your mind · leave your voice in your head.",
              "Think of it as a thought prison in your mind.",
              "MENIAL / PARTAKE — partaking of menial tasks · find sanctuary in the partaking of menial tasks · menial work dressed as ritual.",
              "Then we will find our sanctuary in the partaking of menial tasks, all in perfect silence.",
              "Translate the host: ‘We’ll wash up quietly and call it sanctuary.’",
            ],
          },
          speak: {
            mission:
              "C1–C2 Discussion · retreat ideology & self-help language. Believer vs sceptic. Use the tape — not basic ‘live in the moment’ lines.",
            starters: [
              "That line was a bit on the nose…",
              "‘Let go of your past’ only works if…",
              "A thought prison is appealing when… / terrifying when…",
              "‘Partaking of menial tasks’ is just…",
            ],
            questions: [
              {
                q: "When does ‘let go of your past’ land as wisdom — and when is it bit on the nose? Who is allowed to say it to you?",
                examples: [
                  "A time releasing an old story actually freed you.",
                  "A time the phrase erased something that still needed language.",
                  "Therapist vs friend vs retreat stranger vs Instagram.",
                  "Other side: refusing to let anything go as a personality.",
                ],
              },
              {
                q: "Thought prison — healthy containment, or a polished name for rumination? When has silence healed you, and when has it made the inner noise worse?",
                examples: [
                  "Forced no-talk day — calm or pressure cooker?",
                  "The difference between chosen silence and a rule.",
                  "Writing on a board instead of speaking — dignity or control?",
                  "Other side: some minds only settle when speech is banned for a while.",
                ],
              },
              {
                q: "Partaking of menial tasks as sanctuary — do you buy the elevated register, or is it chores with incense? Would you pay for a weekend of silent labour + meditation?",
                examples: [
                  "A menial task that genuinely clears your head.",
                  "When wellness language makes ordinary work feel profound — or fake.",
                  "Translate the host into plain English; what remains?",
                  "Other side: the body needs repetition; the vocabulary is optional.",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission:
              "C1–C2 · register play — guru voice vs plain English. Then Discussion.",
            drills: [
              {
                label: "BIT ON THE NOSE / LET GO",
                bank: "bit on the nose · too on the nose · let go of your past · now is the time to let it go",
                task: "Guru delivery of ‘Let go of your past’ → deadpan ‘Bit on the nose.’ Then one nuanced line (when it is / isn’t fair).",
              },
              {
                label: "THOUGHT PRISON",
                bank: "thought prison · thought prison in your mind · leave your voice in your head",
                task: "Explain the metaphor without wellness clichés. Then: does the image attract you or repel you?",
              },
              {
                label: "PARTAKING OF MENIAL TASKS",
                bank: "partaking of menial tasks · find sanctuary in… · menial · perfect silence",
                task: "Pitch it as the host (elevated). Demolish it in one dry C2 sentence.",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "Short story + tape phrase (30–40 s). Keep lexis sharp — no ‘live now / be mindful’ filler.",
            items: [
              {
                label: "BIT ON THE NOSE / LET GO",
                bank: "bit on the nose · let go of your past · let it go",
                models: [
                  "Bit on the nose.",
                  "Let go of your past.",
                  "Now is the time to let it go.",
                ],
                say: "Your turn: advice to ‘let go’ that either earned respect — or was bit on the nose. One scene.",
              },
              {
                label: "THOUGHT PRISON",
                bank: "thought prison · thought prison in your mind",
                models: [
                  "Think of it as a thought prison in your mind.",
                  "It’s about leaving your voice in your head.",
                ],
                say: "Your turn: a stretch when your head felt like a thought prison — what was locked in, and what (if anything) got out?",
              },
              {
                label: "PARTAKING OF MENIAL TASKS",
                bank: "partaking of menial tasks · sanctuary in… · menial tasks",
                models: [
                  "Then we will find our sanctuary in the partaking of menial tasks, all in perfect silence.",
                ],
                say: "Your turn: a menial task you’d dress as sanctuary — or refuse to romanticise. Use the elevated phrase once, then plain English.",
              },
            ],
          },
        };
        var fourth = {
          id: "turn-that-around",
          label: "Turn that around",
          teacher:
            "Men’s workshop next door — different theme from the women’s retreat. Tape focus: time to turn that around. Skip chanting the slur; dig into motives. Not only ‘be alpha / hate women’ — why THIS product (adapt / reprogram / better man) when some men feel women hold more space in the world. Later Beat 9 (Fair enough): can you excuse the bank manager — or is the cups speech a trap for our sympathy?",
          blocks: ["watch", "context"],
          phrases: ["time to turn that around"],
          watch: {
            videoUrl: "media/s01e04/04-turn-that-around.mp4",
            note: "now is the time to turn that around · reprogram · better man",
          },
          context: {
            tone: "Lexical · C1–C2 ‘better man’ workshop register",
            meanings: [
              "time to turn that around / now is the time to turn that around = forced pivot — reverse the pattern (habit, upbringing, how you treat women). Workshop English for ‘rewrite yourself’.",
            ],
            examples: [
              "TURN THAT AROUND — now is the time to turn that around · turn it around · reprogram your mind / body / mouth · be the better man.",
              "Wherever it’s come from — your upbringing, your experiences with women — now is the time to turn that around.",
              "To reprogram your mind, your body and your mouth… to be the better man.",
              "Two markets for men: ‘be bolder / resent women’ vs ‘adapt — turn that around / be better with women’. Same fear of losing ground can feed both.",
            ],
          },
          speak: {
            mission:
              "C1–C2 Discussion · why men buy the ‘better man / turn that around’ product. Two sides. Don’t reduce anyone to a cartoon — dig into motives. Use the tape.",
            starters: [
              "Now is the time to turn that around — but turn what, exactly…",
              "Some men hear ‘women are dominating’ and…",
              "Reprogram your mouth sounds like…",
              "The ‘better man’ pitch vs the ‘be alpha’ pitch…",
            ],
            questions: [
              {
                q: "‘Now is the time to turn that around’ — reprogram mind, body, mouth; be the better man. Why do some men buy THIS product (fix how you are with women / catch up with a world where women hold more space)… instead of the louder market of ‘be bolder / dominate / resent women’?",
                examples: [
                  "Motive A — status panic: ‘women are dominating work / dating / culture; I must adapt or disappear.’ Is that fear real, exaggerated, or useful to sell courses?",
                  "Motive B — guilt / upbringing: experiences with women + old scripts → sincere wish to turn it around.",
                  "Motive C — performance: same old contempt with nicer vocabulary (the show’s irony: ‘better man’ energy beside the slur).",
                  "Other side: equality gains aren’t simply ‘female domination’ — but some men experience them as loss. Can you name that feeling without endorsing hate?",
                  "Which pitch is more dangerous long-term: open misogyny, or ‘reprogram yourself’ that never actually changes behaviour?",
                ],
              },
              {
                q: "If a man feels the ground shifting — women more visible at work, in dating, in culture — what does a healthy turn that around look like… and what does a bitter one look like?",
                examples: [
                  "Healthy: new skills, respect, sharing power, updating old scripts.",
                  "Bitter: shame → silence → explosion, or a workshop mask over the same rage.",
                  "Have you seen either version in real life (family, colleagues, online)?",
                  "Other side: some men aren’t ‘left behind’ — they’re refusing to share space. How do you tell the difference?",
                ],
              },
              {
                q: "Upbringing and ‘experiences with women’ as the source — explanation, excuse, or both? When is it fair to say the past shaped you… and when is it time to stop using that as cover?",
                examples: [
                  "A script from home that needed turning around.",
                  "A course / book / boss that used this language well — or badly.",
                  "Who gets to decide ‘now is the time’ — you, a partner, a guru, HR?",
                  "Other side: without naming the past, people can’t turn anything around.",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission:
              "C1–C2 · workshop voice vs plain English. Then Discussion.",
            drills: [
              {
                label: "TURN THAT AROUND",
                bank: "now is the time to turn that around · turn it around · time to turn that around",
                task: "Host voice: deliver the line. Then plain English: what are they actually selling — change, status, or relief from feeling left behind?",
              },
              {
                label: "REPROGRAM / BETTER MAN",
                bank: "reprogram your mind / body / mouth · better man · upbringing · experiences with women",
                task: "Build one sincere pitch and one cynical pitch with the same lexis. Which would you trust — and why?",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "Short story + tape phrase (30–40 s). Not the big gender debate — that is Discussion.",
            items: [
              {
                label: "TURN THAT AROUND",
                bank: "time to turn that around · now is the time to turn that around",
                models: [
                  "Now is the time to turn that around.",
                  "Wherever it’s come from — your upbringing, your experiences with women — now is the time to turn that around.",
                ],
                say: "Your turn: a time someone (or a course / book / boss) said it was time to turn that around — for a man, or for you. What was under the slogan?",
              },
              {
                label: "REPROGRAM / BETTER MAN",
                bank: "reprogram your mind / body / mouth · better man",
                models: [
                  "To reprogram your mind, your body and your mouth… to be the better man.",
                ],
                say: "Your turn: have you ever watched (or done) a ‘fix yourself’ pitch aimed at men? One concrete scene — sincere or bit on the nose.",
              },
            ],
          },
        };
        var fifth = {
          id: "spill-the-beans",
          label: "Spill the beans",
          teacher:
            "Core drama: Fleabag needling Martin · Claire spills (stole → gave to Martin) · ‘thoughtful present’ with dirt on it. LOCK the chunk pride of place in Claire’s line — students must say it, not paraphrase. Discussion = loyalty vs truth about a sister’s husband.",
          blocks: ["watch", "context"],
          phrases: [
            "spill the beans",
            "a really thoughtful present",
            "bent over backwards",
            "pride of place",
          ],
          watch: {
            videoUrl: "media/s01e04/05-spill-the-beans.mp4",
            note:
              "spill the beans · thoughtful present · bent over backwards · Just don’t put it pride of place when they come over",
          },
          context: {
            tone: "Lexical · C1–C2 confession + must-learn chunk: pride of place",
            meanings: [
              "spill the beans = reveal a secret (often suddenly / under pressure) — confess what was hidden.",
              "a really thoughtful present = sounds like pure gratitude; here it can mask guilt, theft, or a story you can’t tell Dad.",
              "bent over backwards (to…) = go to extreme lengths / put yourself out hugely to get or do something.",
              "pride of place = the best / most visible spot for something you want admired (mantelpiece, centre of the shelf, hall table). Fixed frames: put it pride of place · give something pride of place · take pride of place. In the show: don’t display the dirty gift where Dad / they will see it.",
            ],
            examples: [
              "SPILL THE BEANS — spill the beans · she finally spilled the beans · don’t spill · keep it quiet.",
              "In silence, the beans still spill — Claire cracks; Fleabag has been badmouthing Martin for seasons.",
              "THOUGHTFUL PRESENT — It’s actually a really thoughtful present. Thank you.",
              "A ‘thoughtful present’ hits different once you know she stole it and gave it to Martin.",
              "BENT OVER BACKWARDS — bend over backwards to get / find / arrange something · He must have bent over backwards to get something like that.",
              "He must have bent over backwards to get something like that.",
              "PRIDE OF PLACE — say the chunk, don’t swap it for ‘in a nice place’:",
              "Just don’t put it pride of place when Dad… when they come over.",
              "We gave the wedding photo pride of place in the hall.",
              "That ugly vase somehow took pride of place on her desk.",
              "In our scene: thoughtful present + bent over backwards… but it must NOT sit pride of place when the family walks in.",
            ],
          },
          speak: {
            mission:
              "C1–C2 Discussion · sisters, secrets, Martin. At least once you must use pride of place out loud (not ‘on the shelf’ / ‘in the middle’). Tape on.",
            starters: [
              "She finally spilled the beans…",
              "It looked like a really thoughtful present, until…",
              "He must have bent over backwards to…",
              "Just don’t put it pride of place when they come over…",
              "We gave ___ pride of place, but…",
            ],
            questions: [
              {
                q: "Spill the beans — when a sister (or you) finally confesses something ugly about the marriage / the husband / a ‘perfect’ gift, is that betrayal… or the only honest love left?",
                examples: [
                  "Claire energy: steal, cover, then crack in a quiet room.",
                  "Fleabag energy: already speaking badly about Martin — does that push the spill, or poison it?",
                  "Have you kept a sibling’s secret about their partner — and regretted either silence or truth?",
                  "Other side: some beans should stay unspilled; the family can’t hold them.",
                ],
              },
              {
                q: "It’s actually a really thoughtful present — until you know the origin (stolen, redirected to Martin, bought with guilt). When have you praised a gift / a husband / a home that you privately didn’t trust?",
                examples: [
                  "Polite thank-you vs the real story.",
                  "Performing ‘Martin’s lovely’ for Dad / guests.",
                  "Other side: sometimes the present IS thoughtful and the mess is elsewhere — can both be true?",
                ],
              },
              {
                q: "Pride of place — lock Claire’s warning: “Just don’t put it pride of place when Dad… when they come over.” What in your home (or a couple’s home) gets pride of place for guests — and what gets moved before family arrives? You must say pride of place in your answer.",
                examples: [
                  "Frame A: We put ___ pride of place so everyone sees the happy story.",
                  "Frame B: Don’t put ___ pride of place when they come over — too expensive / too stolen / too honest.",
                  "Frame C: ___ took pride of place and everyone pretended not to notice the crack underneath.",
                  "Other side: leaving something pride of place as quiet rebellion.",
                ],
              },
              {
                q: "He bent over backwards for a gift that can’t sit pride of place — effort vs display. Speaking badly about a sister’s husband: protecting her, or humiliating her life?",
                examples: [
                  "Extreme effort + hidden object = the marriage performance.",
                  "You saw the red flags; she wasn’t ready.",
                  "Your contempt made her defend him harder.",
                  "Other side: sisters owe each other an unfiltered read — even if it hurts.",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission:
              "C1–C2 · confession + gift idioms. Drill pride of place until it sticks — exact chunk.",
            drills: [
              {
                label: "SPILL THE BEANS",
                bank: "spill the beans · finally spilled · don’t spill · keep it quiet",
                task: "Two lines: the moment before spilling · the first sentence after. Keep it sharp.",
              },
              {
                label: "THOUGHTFUL PRESENT / BENT OVER BACKWARDS",
                bank: "a really thoughtful present · bent over backwards to get something like that",
                task: "Link them: thoughtful present + who bent over backwards — one short story line.",
              },
              {
                label: "PRIDE OF PLACE (lock it)",
                bank: "put it pride of place · give something pride of place · take pride of place · Just don’t put it pride of place when they come over",
                task: "Say Claire’s line once word-for-word. Then invent TWO new lines with pride of place (home / office / Instagram grid). No synonyms — the chunk must appear.",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "Short story + phrase (30–40 s). Pride of place gets its own turn so it isn’t forgotten.",
            items: [
              {
                label: "SPILL THE BEANS",
                bank: "spill the beans · finally spilled the beans",
                models: [
                  "She finally spilled the beans.",
                  "I didn’t mean to spill the beans — it just came out.",
                ],
                say: "Your turn: a secret about a relationship that got spilled (yours or someone close). What cracked open?",
              },
              {
                label: "THOUGHTFUL PRESENT / BENT OVER BACKWARDS",
                bank: "a really thoughtful present · bent over backwards",
                models: [
                  "It’s actually a really thoughtful present. Thank you.",
                  "He must have bent over backwards to get something like that.",
                ],
                say: "Your turn: a present that looked thoughtful — who bent over backwards, and what was underneath?",
              },
              {
                label: "PRIDE OF PLACE",
                bank: "pride of place · put it pride of place · Just don’t put it pride of place when they come over",
                models: [
                  "Just don’t put it pride of place when Dad… when they come over.",
                  "We gave the photo pride of place in the hall.",
                  "That trophy took pride of place — and everyone hated looking at it.",
                ],
                say: "Your turn (must use pride of place twice): one thing that deserves pride of place · one thing that must NOT sit pride of place when family comes over. Our scene = stolen ‘thoughtful’ gift for Martin.",
              },
            ],
          },
        };
        var sixth = {
          id: "delve-change-anything",
          label: "Delve · change anything",
          teacher:
            "Retreat guided exercise — different from Beat 3 ideology. Here: delve → can’t let go → tension / peace → then body honesty (face / thighs) and the world-scale question. Forced vulnerability. Example = short personal; Discussion = insecurity & what we’d change.",
          blocks: ["watch", "context"],
          phrases: [
            "delve into your past",
            "can’t let go of",
            "a moment of tension",
            "insecure about…",
            "If you could change anything…",
          ],
          watch: {
            videoUrl: "media/s01e04/06-delve-change-anything.mp4",
            note:
              "delve · can’t let go · a moment of tension · insecure · change anything",
          },
          context: {
            tone: "Lexical · C1–C2 guided-retreat prompts + body insecurity",
            meanings: [
              "delve into your past = dig deep into memory / old material (stronger, more deliberate than ‘think about’).",
              "can’t let go of (something) = still gripping a memory, feeling, or insecurity — personal, not the poster slogan ‘let go of your past’.",
              "a moment of tension = retreat prompt frame: name a flash of strain (later contrasted with peace).",
              "a moment when you were peaceful = the counter-prompt — contrast to tension.",
              "insecure about… = long-running self-doubt tied to a feature or trait (face, body, voice, success).",
              "If you could change anything (in the whole world)… = huge hypothetical that often collapses into something intimate / bodily.",
            ],
            examples: [
              "DELVE — delve into your past · delve into a memory / a feeling · don’t just skim — delve.",
              "Delve into your past.",
              "Think of something you can’t let go of.",
              "TENSION / PEACE — a moment of tension · a moment when you were peaceful · Not for now… Now…",
              "A moment of tension.",
              "Now… a moment when you were peaceful.",
              "INSECURE — I’ve always been insecure about my face / my body / my accent / my success.",
              "I’ve always been insecure about my face. You know that. — I know.",
              "CHANGE ANYTHING — If you could change anything in the whole world, what would it be?",
              "If you could change anything in the whole world, what would it be? — My thighs.",
              "The ‘whole world’ question; the answer is often one body part.",
            ],
          },
          speak: {
            mission:
              "C1–C2 Discussion · forced vulnerability, body insecurity, what we’d change. Two sides. Use the tape. Keep it human — not a therapy session.",
            starters: [
              "If I delve into my past, I still can’t let go of…",
              "A moment of tension for me was…",
              "A moment when I was peaceful…",
              "I’ve always been insecure about…",
              "If I could change anything in the whole world…",
            ],
            questions: [
              {
                q: "Delve into your past — think of something you can’t let go of. What still has a grip: a moment of tension… or the absence of peace? Tell one concrete flash (keep boundaries).",
                examples: [
                  "Tension = waiting, a look, a body in a mirror.",
                  "Peace = rare; why that moment stuck.",
                  "Other side: some people refuse to delve on command — is that wisdom or avoidance?",
                ],
              },
              {
                q: "I’ve always been insecure about… — and someone close already knows. Is that intimacy… or a label you can never take off? Face, body, voice, career — what has followed you?",
                examples: [
                  "Sister / partner / friend who can finish the sentence.",
                  "When naming it helps vs when it freezes you there.",
                  "Other side: sharing the insecurity became your bond — and also your cage.",
                ],
              },
              {
                q: "If you could change anything in the whole world, what would it be? Why do huge questions so often land on the body (thighs, face, weight) — and is that shallow… or the most honest answer?",
                examples: [
                  "Your real answer today (world-scale or body-scale).",
                  "Would you say it aloud on a retreat with strangers?",
                  "Other side: changing the world vs changing the mirror — which feels more possible?",
                ],
              },
              {
                q: "Retreat prompts (tension → peace → change anything) — useful structure for reflection, or emotional strip-search? When is guided vulnerability a gift… and when is it pressure?",
                examples: [
                  "A prompt that unlocked something useful.",
                  "A prompt that felt bit on the nose or unsafe.",
                  "Other side: without a script, some people never look.",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission:
              "C1–C2 · retreat-prompt English + insecurity frames. Then Discussion.",
            drills: [
              {
                label: "DELVE / CAN’T LET GO",
                bank: "delve into your past · can’t let go of · still gripping…",
                task: "Complete: ‘If I delve into my past, I can’t let go of…’ — one precise noun phrase.",
              },
              {
                label: "TENSION / PEACE",
                bank: "a moment of tension · a moment when you were peaceful",
                task: "Two short lines — tension, then peace — same week of your life if you can.",
              },
              {
                label: "INSECURE ABOUT / CHANGE ANYTHING",
                bank: "insecure about my… · If you could change anything in the whole world…",
                task: "One insecurity line + one ‘change anything’ answer. Honest length — not a slogan.",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "Short story + phrase (30–40 s). Not the full vulnerability debate — that is Discussion.",
            items: [
              {
                label: "DELVE / CAN’T LET GO",
                bank: "delve into your past · can’t let go of",
                models: [
                  "Delve into your past.",
                  "Think of something you can’t let go of.",
                ],
                say: "Your turn: one thing you still can’t let go of — name it without the whole autobiography.",
              },
              {
                label: "TENSION / PEACE",
                bank: "a moment of tension · a moment when you were peaceful",
                models: [
                  "A moment of tension.",
                  "Now… a moment when you were peaceful.",
                ],
                say: "Your turn: pick tension or peace and tell the moment in 30 s.",
              },
              {
                label: "INSECURE / CHANGE ANYTHING",
                bank: "insecure about… · If you could change anything in the whole world…",
                models: [
                  "I’ve always been insecure about my face. You know that.",
                  "If you could change anything in the whole world, what would it be?",
                ],
                say: "Your turn: insecurity someone already knows — or your honest ‘change anything’ answer (body or world).",
              },
            ],
          },
        };
        var seventh = {
          id: "flagrant-lack-of-respect",
          label: "Flagrant lack of respect",
          teacher:
            "Retreat authority voice — schoolteacher energy, one rule, ‘it will benefit you’. C1–C2 idioms only. Example = short story; Discussion = care vs control when institutions police you ‘for your own good’.",
          blocks: ["watch", "context"],
          phrases: [
            "come down on someone",
            "flagrant lack of respect",
            "it will benefit you",
            "I swear by my soul",
          ],
          watch: {
            videoUrl: "media/s01e04/07-flagrant-lack-of-respect.mp4",
            note:
              "come down on you · flagrant lack of respect · it will benefit you · I swear by my soul",
          },
          context: {
            tone: "Lexical · C1–C2 authority / reprimand register",
            meanings: [
              "come down on someone = reprimand / punish firmly (often: come down on you like a schoolteacher / like a ton of bricks).",
              "flagrant lack of respect = obvious, shameless disrespect — flagrant = blatant, impossible to miss.",
              "it will benefit you = soft-power pressure: the rule/pain is framed as being for your own good.",
              "I swear by my soul = solemn vow (old-fashioned / elevated) — absolute certainty, almost ritual.",
            ],
            examples: [
              "COME DOWN ON — come down on someone · come down hard on · come down on you like a schoolteacher.",
              "I don’t want to come down on you like a schoolteacher, but…",
              "They came down hard on anyone who broke the one rule.",
              "FLAGRANT — flagrant lack of respect · flagrant disregard · a flagrant breach of the rules.",
              "Your flagrant lack of respect for the one rule… is now affecting the other students.",
              "BENEFIT YOU — it will benefit you · for your own good · trust the process.",
              "It will benefit you.",
              "SWEAR BY MY SOUL — I swear by my soul · I swear · on my life.",
              "I swear by my soul.",
            ],
          },
          speak: {
            mission:
              "C1–C2 Discussion · rules sold as care. Two sides. Use the tape — solid chunks, not cute one-liners.",
            starters: [
              "They came down on me like…",
              "It was a flagrant lack of respect when…",
              "‘It will benefit you’ usually means…",
              "I swear by my soul — I’d only say that if…",
            ],
            questions: [
              {
                q: "When has someone come down on you like a schoolteacher — and was the flagrant lack of respect real… or just their need for control?",
                examples: [
                  "Work / retreat / family / classroom energy.",
                  "One rule that mattered vs a rule that only performed power.",
                  "Other side: without a firm come-down, some groups collapse.",
                ],
              },
              {
                q: "It will benefit you / I swear by my soul — when does ‘for your own good’ land as love… and when do you smell a trap?",
                examples: [
                  "A rule that later really helped.",
                  "A vow that was theatre.",
                  "Other side: sometimes you only grow after a hard come-down.",
                ],
              },
              {
                q: "Your behaviour affecting the other students / the group — fair argument, or emotional blackmail dressed as community?",
                examples: [
                  "When one person’s breach ruins the room.",
                  "When ‘think of the others’ shuts down a legitimate need.",
                  "Other side: groups need that line sometimes.",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission: "C1–C2 · reprimand English. Then Discussion.",
            drills: [
              {
                label: "COME DOWN ON / FLAGRANT",
                bank: "come down on someone · like a schoolteacher · flagrant lack of respect · flagrant disregard",
                task: "Build one warning line a host would say — then rewrite it without making yourself sound like a schoolteacher.",
              },
              {
                label: "BENEFIT YOU / SWEAR",
                bank: "it will benefit you · for your own good · I swear by my soul",
                task: "Sincere vow vs manipulative vow — same lexis, two deliveries.",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "Short story + tape phrase (30–40 s). Not the full power debate — that is Discussion.",
            items: [
              {
                label: "COME DOWN ON / FLAGRANT",
                bank: "come down on someone · flagrant lack of respect",
                models: [
                  "I don’t want to come down on you like a schoolteacher, but…",
                  "Your flagrant lack of respect for the one rule…",
                ],
                say: "Your turn: a time someone came down on you — fair call or overkill?",
              },
              {
                label: "BENEFIT YOU / SWEAR BY MY SOUL",
                bank: "it will benefit you · I swear by my soul",
                models: [
                  "It will benefit you.",
                  "I swear by my soul.",
                ],
                say: "Your turn: a ‘this will benefit you’ moment you believed — or didn’t.",
              },
            ],
          },
        };
        var eighth = {
          id: "turn-it-down",
          label: "Turn it down",
          teacher:
            "Claire’s career crack: Finland promotion, turn it down, unfair on Jake, don’t let other people get in the way of what you really want. Fleabag went through her bag — detective sister, trying to see what’s wrong. Tape = solid idioms only (no thin ‘husband isn’t other people’ line). Discussion = ambition vs family pressure + sister snooping as care.",
          blocks: ["watch", "context"],
          phrases: [
            "turn something down",
            "unfair on someone",
            "get in the way of what you really want",
            "I went through your bag",
          ],
          watch: {
            videoUrl: "media/s01e04/08-turn-it-down.mp4",
            note:
              "turn it down · unfair on Jake · get in the way of what you really want · I went through your bag",
          },
          context: {
            tone: "Lexical · C1–C2 ambition, fairness, boundaries, sister detective work",
            meanings: [
              "turn something down = refuse an offer (job, promotion, invitation) — I’m turning it down.",
              "unfair on someone = creates an unjust burden or disadvantage for them (BrE: unfair on Jake / on the kids).",
              "get in the way of what you really want = block or obstruct a deep desire / ambition (people, fear, duty as obstacles).",
              "I went through your bag / go through someone’s bag = search their bag thoroughly — here: Fleabag rummaging to diagnose Claire, not the retreat police.",
            ],
            examples: [
              "TURN DOWN — turn something down · turn down a promotion / job / offer · I’m turning it down.",
              "I’m turning it down. Finland promotion.",
              "She turned down the role — and resented everyone involved.",
              "UNFAIR ON — unfair on someone · it would be unfair on Jake / the kids / the team.",
              "Martin says it would be unfair on Jake.",
              "GET IN THE WAY — don’t let other people get in the way of what you really want · get in the way of your career / your life.",
              "Don’t let other people get in the way of what you really want.",
              "Duty, kids, a partner’s opinion — what gets in the way, and what is the life?",
              "GO THROUGH A BAG — go through someone’s bag · I went through your bag · rummage through.",
              "I went through your bag — Fleabag trying to read what was wrong with Claire.",
              "Going through a bag can be violation… or desperate care.",
            ],
          },
          speak: {
            mission:
              "C1–C2 Discussion · turning down a life you want · who gets to call it ‘unfair’ · sister who goes through the bag to understand you. Use the tape idioms.",
            starters: [
              "I’m turning it down because…",
              "They said it would be unfair on…",
              "I won’t let ___ get in the way of what I really want…",
              "I went through her bag because…",
            ],
            questions: [
              {
                q: "Turn it down — when have you (or someone close) refused a promotion / move / big chance because it would be unfair on a partner or child? Was that love… or a career disappearing politely?",
                examples: [
                  "Finland energy: the offer was real; the no came wrapped in family.",
                  "Who said ‘unfair on Jake’ — Martin, Claire, or both?",
                  "Other side: sometimes turning it down is the adult choice, not a tragedy.",
                ],
              },
              {
                q: "Don’t let other people get in the way of what you really want — sharp advice, or a slogan that erases real people? Where is the line between obstacle and family?",
                examples: [
                  "A person who genuinely blocked you.",
                  "A duty you called ‘other people’ so you could leave.",
                  "Other side: ambition language that treats kids/partners as furniture.",
                  "Keep the debate in idioms — don’t lean on thin TV one-liners.",
                ],
              },
              {
                q: "I went through your bag — Fleabag digging to see what’s wrong with Claire. When is snooping a sister’s desperate care… and when is it just control?",
                examples: [
                  "You searched a phone / bag / email because someone was disappearing.",
                  "You were searched — and it broke trust.",
                  "Other side: if you’d asked directly, would Claire have spilled?",
                ],
              },
              {
                q: "Unfair on someone — who gets to use that sentence in a couple? When is it protection… and when is it a veto dressed as fairness?",
                examples: [
                  "Martin says… — second-hand fairness.",
                  "A time ‘unfair on the kids’ ended an argument.",
                  "Other side: without that phrase, selfish decisions get romanticised as freedom.",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission:
              "C1–C2 · refuse / fairness / ambition / search. Then Discussion.",
            drills: [
              {
                label: "TURN DOWN / UNFAIR ON",
                bank: "turn something down · turn down a promotion · unfair on someone · unfair on Jake",
                task: "One line refusing an offer + one ‘unfair on…’ justification. Then: do you buy it?",
              },
              {
                label: "GET IN THE WAY / GO THROUGH A BAG",
                bank: "get in the way of what you really want · don’t let other people get in the way · go through someone’s bag · I went through your bag",
                task: "Ambition advice in one sentence. Sister-detective line in one sentence. Which would you forgive?",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "Short story + idiom (30–40 s). Not the full marriage/ambition war — that is Discussion.",
            items: [
              {
                label: "TURN DOWN / UNFAIR ON",
                bank: "turn something down · unfair on someone",
                models: [
                  "I’m turning it down.",
                  "Martin says it would be unfair on Jake.",
                ],
                say: "Your turn: a chance that got turned down ‘for someone else’. What was the offer — and who named the unfairness?",
              },
              {
                label: "GET IN THE WAY",
                bank: "get in the way of what you really want · don’t let other people get in the way",
                models: [
                  "Don’t let other people get in the way of what you really want.",
                ],
                say: "Your turn: what (or who) has got in the way of what you really wanted — and were they right to?",
              },
              {
                label: "GO THROUGH SOMEONE’S BAG",
                bank: "go through someone’s bag · I went through your bag",
                models: [
                  "I went through your bag.",
                ],
                say: "Your turn: a time you (or someone) went through a bag / phone to understand what was wrong — care or crossing the line?",
              },
            ],
          },
        };
        var ninth = {
          id: "fair-enough",
          label: "Fair enough",
          teacher:
            "ONE tape chunk: fair enough. Ethical discomfort: can you excuse him / why did he do it / are the cups a sympathy trap? THROUGH-LINE of the episode (and season): he is not the only guilty person on that hill. Fleabag’s ‘I just want to cry all the time’ is her shame sitting next to his — later we learn she betrayed Boo; she still calls / listens to Boo’s voicemail though Boo is dead (talking into a void that can’t answer — same shape as silence / confession without reply). Episode 1 sting: he policed ‘harassment’ optics, then became the case. Keep two-sided; no trauma dump.",
          blocks: ["watch", "context"],
          phrases: ["fair enough"],
          watch: {
            videoUrl: "media/s01e04/09-fair-enough.mp4",
            note:
              "Fair enough · (scene: touched a colleague · disappointing man · come back home · clean cups — discuss, don’t tape all of it)",
          },
          context: {
            tone: "Lexical · one chunk · ethical scene frame",
            meanings: [
              "fair enough = BrE: I accept that; I won’t argue. After a hard truth it can mean maturity — or a soft landing that stops the harder work of repair.",
            ],
            examples: [
              "I thought I recognised you. — Fair enough.",
              "Fair enough. (= there’s nothing left to defend.)",
              "SCENE FACTS (for talk, not as tape phrases): I touched a colleague’s breast · I’m just a very disappointing man · I want to come back home · clean cups out of the dishwasher · make her feel good · Fleabag: I just want to cry, all the time.",
              "EPISODE 1 echo: at the loan meeting he recoils from ‘sexual harassment’ energy — ‘that won’t get you very far here any more’ — then in E4 we meet him as the man in the harassment workshop. Hypocrisy, shame, or both?",
              "The show does not give a noble ‘why’ for the touch. Looking for a poetic motive is already half an excuse.",
            ],
          },
          speak: {
            mission:
              "C1–C2 Discussion · excuse, motive, and audience sympathy. Use fair enough when you accept a hard line. Argue. Don’t sermonise.",
            starters: [
              "Fair enough — but…",
              "I almost excused him when…",
              "Why did he do it? I think…",
              "The cups speech made me feel ___ — and that worries me because…",
              "You can understand someone without…",
            ],
            questions: [
              {
                q: "Can you excuse this man? He touched a colleague’s breast; he calls himself a disappointing man; he wants cups, home, to make his wife feel good. Where is the line between understanding his grief and letting pathos become an excuse?",
                examples: [
                  "Side A — Feeling for him is human; excuse means wiping the act.",
                  "Side B — The beautiful speech is already doing PR for him; resist it.",
                  "Side C — Fair enough is the only honest sentence: no defence, no poetry.",
                  "What would ‘not excusing’ still allow: listening, loan later, cigarette, nothing?",
                ],
              },
              {
                q: "Why did he do it? The show refuses a tidy motive. What reasons do people invent anyway (impulse, power, drink, loneliness, ‘I didn’t think’) — and why do we hunt for a why? Does a why ever make it fair enough?",
                examples: [
                  "Motive as curiosity vs motive as soft pardon.",
                  "‘Disappointing man’ vs ‘predator’ — which label are you tempted to use, and who does it protect?",
                  "Other side: without asking why, we can’t prevent repeats — but prevention ≠ absolution.",
                  "Honest answer some students land on: he did it because he could / he wanted to in that moment. Sit with how ugly that is.",
                ],
              },
              {
                q: "What is Waller-Bridge doing to us? Music, Hugh Dennis, dishwasher cups, Fleabag almost silent — we are pushed to ache for him while the men’s workshop still shouts slurs over the hill. Is the scene a test of whether you’ll excuse a man who cries well?",
                examples: [
                  "Did you cry / soften — and what does that say?",
                  "Episode 1 irony: he policed ‘sexual harassment’ optics with Fleabag, then became the case.",
                  "Later he tells her ‘people make mistakes’ and helps with the loan — mutual soft absolution. Comforting? Corrupt? Both?",
                  "Other side: art can show a full human without asking you to vote ‘innocent’.",
                ],
              },
              {
                q: "He wants to come back home and make his wife feel good after violating another woman’s body. Who is centred in his repair fantasy — usually him and his house. What would real repair look like that isn’t mainly about his ordinary mornings?",
                examples: [
                  "Colleague / workplace / wife’s veto / time without access to ‘home’.",
                  "When ‘I want to move on’ is said too early.",
                  "Fair enough as what he owes the room before any cups speech.",
                  "Other side: permanently exiling people can also be a fantasy of purity — argue it.",
                ],
              },
              {
                q: "How this short scene hooks the whole episode / season: Fleabag sits with a ‘disappointing man’ while carrying her own unspeakable guilt (Boo — she will still reach a phone / voicemail that cannot answer). Same shape everywhere today: silent retreat, Claire’s secrets, workshop slogans, his cups, her cry. Who are you when you talk to someone who can’t answer — and who are you when you listen without fixing?",
                examples: [
                  "Bank manager ↔ Fleabag: two shames, not equal crimes.",
                  "Calling the dead / the voicemail = confession with no reply (like her silence for him).",
                  "Later payoff: he is the one who can hear her café confession — ‘people make mistakes’ — because this hill happened.",
                  "Other side: does pairing their loneliness falsely equalise his harassment and her betrayal of Boo?",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission:
              "Lock fair enough in the mouth — then use it inside the moral argument.",
            drills: [
              {
                label: "FAIR ENOUGH",
                bank: "fair enough · yeah, fair enough · fair enough, I can’t argue with that",
                task: "Three deliveries: accepting a fair accusation · accepting a fair boundary · accepting you don’t get a noble ‘why’. Same two words.",
              },
              {
                label: "FAIR ENOUGH IN ARGUMENT",
                bank: "Fair enough — but that doesn’t mean… · Fair enough. Full stop.",
                task: "One line that uses fair enough to refuse an excuse. One line that uses it to accept complexity without pardoning.",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "30–40 s · you must land on fair enough. Story first; moral slogan last.",
            items: [
              {
                label: "FAIR ENOUGH",
                bank: "fair enough",
                models: [
                  "I thought I recognised you. — Fair enough.",
                  "Fair enough. I can’t argue with that.",
                ],
                say: "Your turn: a time someone named what you’d done (or what you are) and the only adult reply was fair enough. What were you tempted to add — and did adding it become an excuse?",
              },
              {
                label: "WATCHING HIM",
                bank: "fair enough",
                models: [
                  "Fair enough.",
                ],
                say: "Your turn after the clip: one sentence on whether you excuse him. End with fair enough or explain why you refuse those two words.",
              },
            ],
          },
        };
        return [
          first,
          second,
          third,
          fourth,
          fifth,
          sixth,
          seventh,
          eighth,
          ninth,
        ];
      })(),
      finale: {
        prompt:
          "Thread the episode: silence that can’t hold secrets · Claire’s hidden marriage/career mess · ‘better man’ slogans · a disappointing man you may or may not excuse (fair enough) · Fleabag’s parallel shame (Boo — a call / voicemail into a void). 60–90 s: when did you talk to someone who couldn’t answer — or listen without fixing? Use at least 4 tape phrases from tonight.",
      },
      homework: {
        note: "Play clips in order (audio) · Phrase vault · then FYP / Swipe. Shadow the tape lines × 3.",
      },
    },
    {
      id: "s01e05",
      season: 1,
      num: 5,
      title: "Episode 5 · Memorial lunch",
      icon: "🦊",
      tagline: "Family home · memorial · desire & guilt",
      synopsis:
        "Fleabag and Claire return to their family home for the annual memorial lunch.",
      beats: [
        {
          id: "mammologist",
          label: "Mammologist",
          teacher: "Clip 1 · getting hold of someone · hassle · derive pleasure · discussion.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "I just can't get hold of her",
            "it's a bit of a hassle",
            "I derive pleasure from",
          ],
          watch: {
            videoUrl: "media/s01e05/01-mammologist.mp4",
            note:
              "I just can't get hold of her · it's a bit of a hassle · I derive pleasure from…",
          },
          context: {
            tone: "Lexical · contact that fails + inconvenience + what you get pleasure from",
            meanings: [
              "I just can't get hold of her = I can't reach her / she's not answering (phone, message, in person).",
              "it's a bit of a hassle = it's slightly annoying / inconvenient (soft complaint, not a disaster).",
              "I derive pleasure from (something) = I get enjoyment / satisfaction from it (more formal / wry than I enjoy).",
            ],
            examples: [
              "GET HOLD OF — get hold of someone · can't get hold of her / him · try to get hold of · finally got hold of them.",
              "I just can't get hold of her.",
              "I've been trying to get hold of you all morning.",
              "HASSLE — a hassle · a bit of a hassle · too much hassle · without the hassle.",
              "It's a bit of a hassle.",
              "Parking there's always a hassle.",
              "DERIVE PLEASURE FROM — derive pleasure from something · derive no pleasure from · I derive pleasure from…",
              "I derive pleasure from small, petty wins.",
              "She derives no pleasure from the fuss — she just wants it done.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit (don’t force every line).",
            starters: [
              "He stayed completely calm, and…",
              "The only way I derive any pleasure from this job is…",
              "Gender of the doctor matters to me when…",
              "It was a bit of a hassle / awkward because…",
            ],
            questions: [
              {
                q: "Professionalism: The doctor remains completely calm and gently brings Fleabag back to reality, saying: “The only way I derive any pleasure from this job is if I save your life.” How do you evaluate his reaction? Did he show the highest level of professionalism?",
                examples: [
                  "Yes — calm, clear boundary, no humiliation.",
                  "He shut the joke down without shaming her.",
                  "A bit cold — but that’s the job, not a date.",
                  "Highest professionalism: save the life, ignore the rest.",
                ],
              },
              {
                q: "The Gender Question: Does the doctor's gender matter during examinations like this? Is it more comfortable for women to see female gynecologists/mammologists, or is professionalism more important than gender?",
                examples: [
                  "Comfort first — I’d rather see a woman.",
                  "Skill > gender, if they treat you like a person.",
                  "It depends on the exam / past experience.",
                  "Choice should exist — not everyone feels the same.",
                ],
              },
              {
                q: "Awkward Situations: Have you ever had a funny or awkward moment during a doctor's appointment? How did you handle it?",
                examples: [
                  "I laughed it off — then got back to the point.",
                  "I froze and just wanted it over.",
                  "The doctor saved it with a dry line.",
                  "I still can’t get hold of a GP who doesn’t make it weird.",
                ],
              },
            ],
          },
        },
        {
          id: "some-space",
          label: "Some space",
          teacher: "Clip 2 · personal space · give me some space.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "can you please give me some space?",
            "you are standing close to me",
          ],
          watch: {
            videoUrl: "media/s01e05/02-some-space.mp4",
            note:
              "Can you please give me some space? · You are standing close to me.",
          },
          context: {
            tone: "Lexical · polite boundary + too close",
            meanings: [
              "Can you please give me some space? = polite request: step back / don’t crowd me (physical or emotional).",
              "You are standing close to me = naming the problem: you’re in my personal space.",
            ],
            examples: [
              "GIVE ME SOME SPACE — give me some space · can you please give me some space? · I need some space · don’t crowd me.",
              "Can you please give me some space?",
              "I need a bit of space — this queue is too tight.",
              "STANDING CLOSE — you’re standing close to me · standing too close · a bit too close for comfort.",
              "You’re standing close to me.",
              "You’re standing a bit too close — could you take a step back?",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit (don’t force every line).",
            starters: [
              "My invisible bubble is…",
              "Can you please give me some space?",
              "You’re standing close to me, and I…",
              "In a lift / queue / subway I…",
            ],
            questions: [
              {
                q: "What is your personal “invisible bubble”? How close can a stranger stand to you before you feel uncomfortable?",
                examples: [
                  "Arm’s length — any closer and I tense up.",
                  "Culture: in my city people stand closer / further.",
                  "Friends can come in; strangers stay outside.",
                  "It shrinks on a packed train — I still hate it.",
                ],
              },
              {
                q: "How do you react when someone accidentally or intentionally invades your personal space (e.g., in a crowded subway, a supermarket queue, or a lift)?",
                examples: [
                  "I freeze and look at the floor.",
                  "I say it: can you please give me some space?",
                  "I step back first — then say you’re standing close to me.",
                  "If it feels intentional, I get sharp / leave.",
                ],
              },
            ],
          },
        },
        {
          id: "hand-it-to-her",
          label: "Hand it to her",
          teacher:
            "Clip 3 · compliments as status · waiting-room silence · the tree.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "got to hand it to her",
            "who's Dad sawing in half?",
            "my pilates fell through",
          ],
          watch: {
            videoUrl: "media/s01e05/03-hand-it-to-her.mp4",
            note:
              "Got to hand it to her · Who’s Dad sawing in half? · My pilates fell through.",
          },
          context: {
            tone: "Lexical · reluctant credit + a cutting joke + a plan that collapses",
            meanings: [
              "(you’ve) got to hand it to her = give her credit, even if you don’t like her / it hurts to admit it.",
              "Who’s Dad sawing in half? = comic / cruel image: a magician sawing someone in half — here, a jab at Dad and the Godmother (who’s the ‘assistant’ in that trick?).",
              "my pilates fell through = the class / plan was cancelled or didn’t happen (something fell through = it failed to go ahead).",
            ],
            examples: [
              "HAND IT TO — you’ve got to hand it to her / him · got to hand it to her · I’ll hand it to you.",
              "Got to hand it to her.",
              "You’ve got to hand it to her — she always wins the room.",
              "SAWING IN HALF — who’s Dad sawing in half? · saw someone in half · the magician’s assistant.",
              "Who’s Dad sawing in half?",
              "FELL THROUGH — my pilates fell through · the plan fell through · it fell through at the last minute.",
              "My pilates fell through.",
              "Dinner fell through, so we just sat in silence.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit (don’t force every line).",
            starters: [
              "Got to hand it to her…",
              "She corrected the compliment because…",
              "The silence in that room…",
              "Chopping the tree down is like…",
            ],
            questions: [
              {
                q: "Weaponized compliments & status games — The cushion & the hairscarf: Claire compliments the Godmother’s cushion (“I love your cushion”), to which the Godmother flatly replies, “It’s an original.” Fleabag tries next, calling her headwear a hat, only to be corrected: “It’s a hairscarf.” Why does the Godmother reject or correct their compliments instead of just saying “thank you”? How can a compliment be used to establish dominance or a sense of superiority in social situations?",
                examples: [
                  "Thank you would make them equals — she won’t.",
                  "Correction = I know more than you; you got it wrong.",
                  "It’s an original = my taste is rarer than your praise.",
                  "A compliment can be a status test: will you accept, or raise the bar?",
                ],
              },
              {
                q: "The waiting room dynamic: Before Dad enters, the three women sit in painful, heavy silence. Fleabag notes to the audience that this happens every time they are left alone with her. What does awkward silence usually communicate in a room? Is it better to force small talk to break a tense silence, or is it better to remain quiet and let the discomfort sit? How do you personally handle intense social silence?",
                examples: [
                  "Silence says: we don’t owe each other warmth.",
                  "I force small talk — my pilates fell through, the weather, anything.",
                  "I let it sit — talking would hand her the room.",
                  "I joke to survive: who’s Dad sawing in half?",
                ],
              },
              {
                q: "The symbolism of the tree (control vs. freedom) — The golden cage: The Godmother has a massive tree chopped down simply because a cat tried to climb it to get outside. What does this tell us about the Godmother’s need for absolute control over her environment? How does the tree symbolize the way she traps Dad and limits his freedom?",
                examples: [
                  "If it might escape, she removes the exit.",
                  "Control first, living things second.",
                  "Dad as the cat: the tree was a way out — she cut it.",
                  "Got to hand it to her — she always wins the house.",
                ],
              },
            ],
          },
        },
        {
          id: "one-upping",
          label: "One-upping",
          teacher: "Clip 4 · discussion only · hijacking the room · the killjoy.",
          blocks: ["watch", "speak"],
          phrases: [],
          watch: {
            videoUrl: "media/s01e05/04-one-upping.mp4",
            note: "Godmother hijacks a touching conversation · one-upping · killjoy.",
          },
          speak: {
            mission:
              "Personal English · 60–90 s · no forced tape phrases this beat — talk from the scene.",
            starters: [
              "She made it about herself because…",
              "That’s not relating — that’s one-upping.",
              "I was mid-story, and then they…",
              "Malice, or an insecure habit?",
            ],
            questions: [
              {
                q: "Conversational narcissism & “one-upping” — The interrupter: The Godmother completely shifts a touching conversation about a deceased person to her own past marriage. Why do some people feel the need to hijack every conversation and make it about themselves? Do you think she does this out of malice, or is it an insecure habit?",
                examples: [
                  "Malice: she can’t stand anyone else being the subject.",
                  "Insecure habit: silence feels like disappearing, so she grabs the mic.",
                  "Grief talk makes her panic — so she swaps in her story.",
                  "Both: the habit is selfish even if she doesn’t plot it.",
                ],
              },
              {
                q: "“One-upping” or conversational matching: There is a difference between sharing a relatable story to connect and “one-upping” someone to steal the spotlight. How can you tell when someone is genuinely trying to relate to you versus when they are just waiting for their turn to talk about themselves?",
                examples: [
                  "Relate: they ask a follow-up; the story stays yours.",
                  "One-up: bigger, sadder, more glamorous — then they don’t come back to you.",
                  "Matching: “I know that feeling” + space for you.",
                  "Waiting to talk: eyes glaze until their slot.",
                ],
              },
              {
                q: "The “killjoy”: Have you ever been in a situation where you were excitedly sharing a happy or emotional story, and someone completely deflated the energy in the room with a negative or self-centered comment? How did you respond?",
                examples: [
                  "I laughed it off and finished my story anyway.",
                  "I went quiet — the air left the room.",
                  "I named it: can we stay with this for a second?",
                  "I never told them a story like that again.",
                ],
              },
            ],
          },
        },
        {
          id: "sneaking",
          label: "Sneaking",
          teacher:
            "Clip 5 · sneaking in your own home · PMT · the loo as a power play.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "why are we sneaking?",
            "it's infuriating",
            "he's horrifically hot",
            "are you on your period?",
            "PMT",
            "why would you ask that?",
            "plaits",
            "take your nose out of other people's marriages",
            "let me show you to the loo",
          ],
          watch: {
            videoUrl: "media/s01e05/05-sneaking.mp4",
            note:
              "Why are we sneaking? · it’s infuriating · he’s horrifically hot · are you on your period? · PMT · why would you ask that? · plaits · take your nose out of other people’s marriages · let me show you to the loo.",
          },
          context: {
            tone: "Lexical · sneaking + fury + crude period talk + nosy + hosting as power",
            meanings: [
              "Why are we sneaking? = why are we moving quietly / hiding — as if we don’t belong here?",
              "it’s infuriating = it makes me extremely angry / I can’t stand it.",
              "he’s horrifically hot = he’s extremely attractive (horrifically = shockingly, too much).",
              "Are you on your period? = are you menstruating? — often used to dismiss a woman’s anger.",
              "PMT (BrE) = premenstrual tension (AmE: PMS) — mood / irritability before a period.",
              "Why would you ask that? = that’s an outrageous / insulting question — don’t go there.",
              "plaits (BrE) = braids (hair).",
              "take your nose out of other people’s marriages = stop interfering / mind your own business about their relationship.",
              "let me show you to the loo (BrE loo = toilet) = I’ll take you to the bathroom — hosting language, even when you already know the house.",
            ],
            examples: [
              "SNEAKING — why are we sneaking? · sneak around · stop sneaking.",
              "Why are we sneaking?",
              "INFURIATING — it’s infuriating · utterly infuriating · what infuriates me is…",
              "It’s infuriating.",
              "HORRIFICALLY HOT — he’s horrifically hot · ridiculously hot · painfully attractive.",
              "He’s horrifically hot.",
              "PERIOD / PMT — are you on your period? · PMT · PMS · why would you ask that?",
              "Are you on your period?",
              "Why would you ask that?",
              "PLAITS — plaits · in plaits · wear your hair in plaits.",
              "NOSE OUT OF — take your nose out of other people’s marriages · keep your nose out · none of your business.",
              "Take your nose out of other people’s marriages.",
              "SHOW YOU TO THE LOO — let me show you to the loo · I’ll show you to the bathroom · this way to the loo.",
              "Let me show you to the loo.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit (don’t force every line).",
            starters: [
              "Why are we sneaking?",
              "Why would you ask that?",
              "Let me show you to the loo — meaning…",
              "It used to feel like home, and now…",
            ],
            questions: [
              {
                q: "The PMT / period question: Fleabag asks Claire if she is on her period, which makes Claire snap (“Why would you ask that?”). Why is asking a woman if she is “on her period” when she is angry considered so insulting or dismissive? Is it a question only a sister or close friend can get away with asking, or is it always crossing a line?",
                examples: [
                  "It says: your anger isn’t real — it’s hormones.",
                  "Sisters can risk it; anyone else is out of line.",
                  "Even sisters: why would you ask that?",
                  "Always a line: it erases the actual reason she’s angry.",
                ],
              },
              {
                q: "The guided tour: The Godmother says, “Let me show you to the loo.” Fleabag obviously knows where the bathroom is. Why do passive-aggressive hosts treat familiar people like formal guests? How does guiding someone to the bathroom or constantly “hosting” them serve as a psychological power play to say, “This is my kingdom, not yours”?",
                examples: [
                  "Guest = you don’t belong in the cupboards / the past.",
                  "Hosting is a leash: I’ll walk you through my house.",
                  "It’s infuriating because you grew up here.",
                  "Take your nose out… / stay in the role I’ve given you.",
                ],
              },
              {
                q: "“Why are we sneaking?” The sisters find themselves whispering in the hallways like intruders. Have you ever felt like a guest or an outsider in a place that used to feel like home (e.g., a parent’s new house, an old childhood home)? Why do we instinctively change our behavior and start “sneaking” around toxic or dominant people?",
                examples: [
                  "New partner / step-parent: the house has new rules.",
                  "You sneak so you don’t give them a reason.",
                  "Dominance trains you: smaller voice, smaller steps.",
                  "The sneaking is the proof you’re not at home anymore.",
                ],
              },
            ],
          },
        },
        {
          id: "purse-strings",
          label: "Purse strings",
          teacher:
            "Clip 6 · money talk instead of comfort · struggling · walking on eggshells.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "we are a little bit tight on the purse strings",
            "don't do it a disservice",
            "you're struggling",
            "to walk on eggshells",
          ],
          watch: {
            videoUrl: "media/s01e05/06-purse-strings.mp4",
            note:
              "We are a little bit tight on the purse strings · don’t do it a disservice · you’re struggling · walk on eggshells.",
          },
          context: {
            tone: "Lexical · money talk + don’t undersell it + minimising pain + careful around someone",
            meanings: [
              "we are a little bit tight on the purse strings = we’re being careful with money / not spending freely (the purse strings = control of the household money).",
              "don’t do it a disservice = don’t treat it unfairly / don’t undersell it — give it the credit or care it deserves.",
              "you’re struggling = you’re having a hard time (here: often said to name pain… then flatten it: as we all are).",
              "to walk on eggshells = to be extremely careful around someone because they are easily upset or highly controlling.",
            ],
            examples: [
              "PURSE STRINGS — tight on the purse strings · hold the purse strings · loosen the purse strings.",
              "We are a little bit tight on the purse strings.",
              "She holds the purse strings in that house.",
              "DISSERVICE — don’t do it a disservice · do yourself a disservice · a disservice to the truth.",
              "Don’t do it a disservice.",
              "You’re doing yourself a disservice if you stay quiet.",
              "STRUGGLING — you’re struggling · as we all are · I’ve been struggling.",
              "You’re struggling.",
              "You’re struggling… as we all are. (minimising)",
              "EGGSHELLS — walk on eggshells · walking on eggshells around someone · I can’t keep walking on eggshells.",
              "We walk on eggshells around her.",
              "I’m tired of walking on eggshells in my own home.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit (don’t force every line).",
            starters: [
              "You’re struggling… as we all are — and that felt like…",
              "He can talk about purse strings, but not…",
              "I was walking on eggshells because…",
              "Don’t do it a disservice — meaning…",
            ],
            questions: [
              {
                q: "The language of avoidance (Dad’s inability to comfort): “You’re struggling… as we all are.” Dad says this to dismiss Fleabag’s emotional state. How does it feel when a parent minimizes your deep emotional pain by saying “everyone is struggling” or “life is hard for all of us”? Why do some parents completely freeze or change the subject when their adult children show genuine vulnerability?",
                examples: [
                  "It lands as: your pain isn’t special — sit down.",
                  "They freeze because they were never comforted either.",
                  "Change of subject = I don’t have the language, so I leave.",
                  "You’re struggling — full stop. Not as we all are.",
                ],
              },
              {
                q: "Materialism vs. emotion: Dad can easily talk about property, purse strings, and houses, but he cannot say “I miss your mother” or “I love you.” Why is it easier for older generations to discuss practical, material problems (money, work, real estate) rather than raw, internal emotions? How does this create a massive communication gap between parents and adult children?",
                examples: [
                  "Money has rules; grief doesn’t — so they pick money.",
                  "Practical talk feels like care to them; to you it feels empty.",
                  "You want I miss her; they offer the house / the purse strings.",
                  "The gap: one generation solves; the other needs to be felt.",
                ],
              },
              {
                q: "Caught in the middle: Dad clearly feels uncomfortable around his daughters because they represent his past life and his late wife — things the Godmother wants to erase. Have you ever had a conversation with a parent or relative where you could actively feel their discomfort? How do you handle a relationship with a parent who treats you like an awkward obligation rather than their child?",
                examples: [
                  "You feel it: shorter answers, eyes on the door.",
                  "I walk on eggshells so they don’t have to choose.",
                  "I name it once — then I stop chasing.",
                  "Obligation visits: polite, tight on the purse strings, no warmth.",
                ],
              },
            ],
          },
        },
        {
          id: "hold-up",
          label: "Hold up",
          teacher:
            "Clip 7 · split up / hold up / I owe you · praise as a put-down · talking behind backs.",
          blocks: ["watch", "context", "speak"],
          phrases: ["split up", "hold up", "I owe you"],
          watch: {
            videoUrl: "media/s01e05/07-hold-up.mp4",
            note: "Split up · hold up · I owe you.",
          },
          context: {
            tone: "Lexical · end a relationship + wait / stop + a debt of thanks",
            meanings: [
              "split up = end a relationship / break up (or: go in different directions).",
              "hold up = wait / stop a second (also: delay; or a robbery — here: wait).",
              "I owe you = I’m in your debt — I need to thank you / repay you / I haven’t settled this yet.",
            ],
            examples: [
              "SPLIT UP — split up · we split up · they split up last year · don’t split up over this.",
              "We split up.",
              "HOLD UP — hold up · hold up a second · hold up — what did you just say?",
              "Hold up.",
              "Hold up — are you flirting with him in front of me?",
              "I OWE YOU — I owe you · I owe you one · I still owe you an apology / a drink.",
              "I owe you.",
              "I owe you one for getting me out of that room.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit (don’t force every line).",
            starters: [
              "Hold up — that wasn’t a compliment, that was…",
              "She praised how good-looking he is so that…",
              "I owe you — but the room felt like…",
              "I assumed they were talking about me because…",
            ],
            questions: [
              {
                q: "By obsessively praising his looks, the Stepmother is subtly insulting Fleabag. Her subtext is: “How did a messy, struggling girl like you manage to land such a handsome man?” It is also a way for the Stepmother to flirt with him right in front of Fleabag, asserting her sexual dominance over the room. Why does the Stepmother constantly emphasize how “good-looking” Fleabag’s partner is? How can someone use excessive praise of your partner to actually diminish you or make you feel insecure? Have you ever had a friend or relative flirt with your partner under the guise of “just being polite”?",
                examples: [
                  "The praise is for him; the insult is for you.",
                  "She’s ranking: he’s a prize, you’re lucky.",
                  "Polite flirting = I can take the room, and you.",
                  "Hold up — that’s not manners, that’s a move.",
                ],
              },
              {
                q: "Why do people instinctively feel or assume that others are talking about them behind their backs? Is it just personal insecurity, or is it a psychological survival mechanism to read “fake” environments? How do you distinguish between healthy intuition and paranoia in a toxic group setting?",
                examples: [
                  "Insecurity: every laugh feels like your name.",
                  "Survival: fake rooms train you to scan for the knife.",
                  "Intuition: pattern + body yes; paranoia: no evidence, all fear.",
                  "Toxic group: if you split up from the pack, the talk starts — that’s data, not madness.",
                ],
              },
            ],
          },
        },
        {
          id: "have-a-go",
          label: "Have a go",
          teacher:
            "Clip 8 · negative self-talk · have a go at myself · “just grow up”.",
          blocks: ["watch", "context", "speak"],
          phrases: ["negative self-talk", "have a go at myself"],
          watch: {
            videoUrl: "media/s01e05/08-have-a-go.mp4",
            note: "Negative self-talk · have a go at myself · Claire: just grow up.",
          },
          context: {
            tone: "Lexical · attacking yourself after a mess",
            meanings: [
              "negative self-talk = the harsh things you say to yourself in your head (criticism, blame, ‘I’m awful’).",
              "have a go at myself = attack / criticise myself (have a go at someone = tell them off; here the target is you).",
            ],
            examples: [
              "NEGATIVE SELF-TALK — negative self-talk · catch the negative self-talk · the voice in my head.",
              "That’s just negative self-talk.",
              "HAVE A GO — have a go at myself · have a go at someone · stop having a go at yourself.",
              "I have a go at myself.",
              "The second I mess up, I have a go at myself.",
              "Don’t have a go at her — she’s already doing it to herself.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit (don’t force every line).",
            starters: [
              "I have a go at myself when…",
              "My internal voice is usually…",
              "Just grow up — and what that actually does is…",
              "A healthier way to hold myself accountable is…",
            ],
            questions: [
              {
                q: "The anatomy of negative self-talk — “having a go” at yourself: When Fleabag messes up, she instantly turns on herself. How often do you find yourself “having a go” at yourself after a social mistake or a fight with family? Is your internal voice usually a supportive friend or a harsh critic?",
                examples: [
                  "Instantly — before anyone else has even spoken.",
                  "Harsh critic: I replay the line and punish it.",
                  "Supportive friend is rare — I have to borrow that voice.",
                  "After family fights I have a go at myself for days.",
                ],
              },
              {
                q: "The root cause: Why do you think we are so much meaner to ourselves than we would ever be to a friend? Where does that harsh internal voice come from — is it born from our own insecurities, or is it a copy of a critical parent/authority figure from our past?",
                examples: [
                  "I’d never say that to a friend — only to me.",
                  "It’s a copied parent: same words, same tone.",
                  "Insecurity wrote the script; I just repeat it.",
                  "Both: their voice + my fear of being ‘too much’.",
                ],
              },
              {
                q: "The self-punishment illusion: Many people believe that beating themselves up is a form of discipline that helps them grow. Do you think negative self-talk actually helps you become a better person, or does it just keep you trapped in a cycle of guilt and low self-esteem?",
                examples: [
                  "It feels like discipline — it isn’t; it’s just pain.",
                  "Guilt loop: I have a go, then I shrink, then I mess up again.",
                  "Growth needs a clear look, not a beating.",
                  "Low self-esteem loves the critic — it sounds like ‘honesty’.",
                ],
              },
              {
                q: "The alternative: If beating yourself up doesn't work, what is a healthier way to hold yourself accountable when you know you've acted immaturely or provoked someone?",
                examples: [
                  "Name it: I did that. Then repair, not replay.",
                  "Apologise once, specifically — then stop the trial.",
                  "Ask: what would I tell a friend who did this?",
                  "Change the next move, not the past sentence.",
                ],
              },
              {
                q: "The trigger: In this scene, Claire’s words (“just grow up”) act as the ultimate trigger for Fleabag’s self-hatred. Why is being told to “grow up” or “stop being dramatic” so infuriating and painful, especially when it comes from a sibling or partner? How does that phrase dismiss a person’s real emotional struggles?",
                examples: [
                  "Grow up = your feelings are childish, not real.",
                  "From a sibling it cuts because they know the history.",
                  "Stop being dramatic = I don’t have to meet you.",
                  "It hands the critic the mic — then you have a go at yourself.",
                ],
              },
            ],
          },
        },
        {
          id: "dicky-tummy",
          label: "Dicky tummy",
          teacher:
            "Clip 9 · dicky tummy · open fight vs smiles · stepmother trying to banish her.",
          blocks: ["watch", "context", "speak"],
          phrases: ["I've got a dicky tummy"],
          watch: {
            videoUrl: "media/s01e05/09-dicky-tummy.mp4",
            note: "I’ve got a dicky tummy.",
          },
          context: {
            tone: "Lexical · a weak / upset stomach (excuse or real)",
            meanings: [
              "I’ve got a dicky tummy (BrE, informal) = my stomach is upset / not right (dicky = unreliable, not working properly). Often an excuse to leave the table / the room.",
            ],
            examples: [
              "DICKY TUMMY — I’ve got a dicky tummy · a dicky tummy · a dicky heart / knee (something unreliable).",
              "I’ve got a dicky tummy.",
              "I’m going to sit this one out — dicky tummy.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit (don’t force every line).",
            starters: [
              "I’ve got a dicky tummy — meaning I need to leave / I can’t do this room.",
              "The open fight felt like a relief because…",
              "Passive-aggressive smiles are worse when…",
              "When a step-parent turns a parent against you…",
            ],
            questions: [
              {
                q: "The value of an open fight: The Stepmother and Fleabag have a nasty, open confrontation. Is a direct, loud, angry argument healthier than hours of passive-aggressive smiles and hidden insults? Why does it sometimes feel like a relief when a toxic person finally loses their temper and shows their true, ugly colors?",
                examples: [
                  "The fight is ugly — but at least it’s honest.",
                  "Smiles for hours cost more than one explosion.",
                  "Relief: now everyone saw what I already knew.",
                  "Dicky tummy / leaving is the polite version; the row is the real one.",
                ],
              },
              {
                q: "The power of the Stepmother: The Stepmother tries to completely banish Fleabag from the family. How do you handle a family dynamic where one in-law or step-parent successfully turns a biological parent against their own children? Is it possible to win that war?",
                examples: [
                  "You don’t win the parent — you stop competing for them.",
                  "Keep a door open; don’t perform for the step-parent.",
                  "Some wars aren’t winnable while they hold the house.",
                  "Win the sibling bond; let the parent choose, painfully.",
                ],
              },
            ],
          },
        },
      ],
      finale: {
        prompt: "Confession energy without oversharing — 60 s · tape on.",
      },
      homework: {
        note: "Shadow 3–5 lines · 3 takes.",
      },
    },
    {
      id: "s01e06",
      season: 1,
      num: 6,
      title: "Episode 6 · What happened to Boo",
      icon: "🎭",
      tagline: "Facing up · rare sincerity · season close",
      synopsis:
        "Fleabag faces up to her actions and reveals what happened to her beloved friend Boo.",
      beats: [
        {
          id: "well-clung-to",
          label: "Well-clung to",
          teacher:
            "Opening beat · gathering / host energy. Cool phrases: well-clung to · You’re a natural · bottles for topping up / top-up. Discussion: clinging vs holding on · pretty privilege · host / drink etiquette · natural talent.",
          blocks: ["watch", "context"],
          phrases: [
            "well-clung to",
            "You’re a natural",
            "bottles for topping up",
            "top up",
            "a top-up",
          ],
          watch: {
            videoUrl: "media/s01e06/01-well-clung-to.mp4",
            note:
              "well-clung to · You’re a natural · bottles for topping up · Does it get very boring, everyone telling you how gorgeous you are all the time?",
          },
          context: {
            tone: "Lexical · cling / hold on · natural talent · host drinks (top up)",
            meanings: [
              "cling to someone / something = hold on tightly (body, clothes, or a relationship) — can sound desperate.",
              "well-clung to = held / worn tightly; a person (or a look) that is firmly attached to — love, or desperation dressed as closeness?",
              "You’re a natural = you do it easily, as if born to it — talent without visible effort.",
              "gorgeous = strikingly attractive (stronger than pretty / good-looking).",
              "top up (a drink / a glass) = add more liquid so it is full again; a top-up = that extra pour.",
              "bottles for topping up = the self-service drinks (help yourself / refill from the bottles).",
            ],
            examples: [
              "CLING — cling to someone · cling on · cling to the past / a job / a hope · stop clinging.",
              "She’s clinging to him out of fear, not love.",
              "WELL-CLUNG TO — well-clung to · tightly clung to · a look that’s well-clung to.",
              "That dress is well-clung to — nothing left to the imagination.",
              "Are they well-clung to… or just unable to let go?",
              "A NATURAL — You’re a natural. · a natural at cooking / speaking / languages · a natural host.",
              "You’re a natural — you didn’t even look nervous.",
              "GORGEOUS — how gorgeous you are · look gorgeous · Does it get very boring, everyone telling you how gorgeous you are all the time?",
              "TOP UP — top up your glass · top up the wine · Can I top you up? · help yourself to a top-up.",
              "BOTTLES FOR TOPPING UP — the bottles are over there for topping up · self-service / help yourself.",
              "The Godmother points guests to the bottles for topping up — host, but not waiter.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit (don’t force every line).",
            starters: [
              "They’re well-clung to — but it looks like…",
              "Holding on vs clinging… the line is…",
              "You’re a natural — people said that when I…",
              "Does it get very boring, everyone telling you how gorgeous you are…",
              "The bottles are there for topping up — I’d rather…",
              "In my country, topping up your own glass is…",
            ],
            questions: [
              {
                q: "In relationships, where is the line between ‘holding on to someone you love’ and ‘clinging to someone out of desperation’? Have you ever seen couples like that?",
                examples: [
                  "Holding on: still choosing each other after a hard year.",
                  "Clinging: panic if they leave the room / check the phone / can’t be alone.",
                  "Well-clung to looks romantic from outside — exhausting from inside.",
                  "Have you been the one clinging — or the one being clung to?",
                ],
              },
              {
                q: "Does it get very boring, everyone telling you how gorgeous you are all the time? Does being exceptionally attractive (‘gorgeous’) make life easier, or does it bring problems like shallow attention? Is ‘pretty privilege’ real?",
                examples: [
                  "Pretty privilege: better service, more patience, more chances.",
                  "Shallow attention: compliments that never become real interest.",
                  "Boring: the same line, every room, every night.",
                  "Other side: ‘gorgeous’ can also mean people don’t take you seriously.",
                ],
              },
              {
                q: "The Godmother tells guests where to top up their drinks. What makes someone a great host at a party? Do you prefer when the host serves you, or when it’s a self-service party (like in this scene)?",
                examples: [
                  "Great host: you never hunt for a glass — or they trust you to help yourself.",
                  "Served drinks feel cared for; self-service feels free.",
                  "Bottles for topping up = ‘this is my house, but I’m not your waiter.’",
                  "Worst host: empty glasses and no map to the wine.",
                ],
              },
              {
                q: "In some cultures, it’s rude to top up your own glass, and someone else must do it for you. What are the unspoken drinking rules or etiquette in your country?",
                examples: [
                  "Never pour for yourself — always pour for the other person first.",
                  "Leave a little in the glass so they can offer a top-up.",
                  "Toasting, eye contact, who drinks first.",
                  "Refusing a top-up without offending the host.",
                ],
              },
              {
                q: "When someone says ‘You’re a natural’, they mean you have talent without trying. Do you believe in natural talent, or is everything just a result of 10,000 hours of hard work?",
                examples: [
                  "Natural: it clicked the first time — language, sport, cooking.",
                  "10,000 hours: they only look like a natural because you missed the practice.",
                  "A mix: a spark + the hours.",
                  "‘You’re a natural’ can also be a trap — no one teaches you after that.",
                ],
              },
              {
                q: "Are there any skills or activities where people told you: ‘Wow, you’re a natural!’? (Maybe cooking, public speaking, driving, or learning languages?)",
                examples: [
                  "A class / kitchen / stage where it came easily.",
                  "Something that looked easy to them and felt like panic to you.",
                  "A skill you were ‘a natural’ at — and one you had to grind for.",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission:
              "Warm-up · practise the patterns out loud. Short turns. Then open Discussion.",
            drills: [
              {
                label: "CLING / WELL-CLUNG TO",
                bank: "cling to someone · cling to the past · stop clinging · well-clung to · holding on vs clinging",
                task: "Make two lines: “They’re holding on because…” and “They’re clinging because…” Then: “well-clung to can look like ___.”",
              },
              {
                label: "YOU’RE A NATURAL",
                bank: "You’re a natural. · a natural at cooking / speaking / driving / languages / hosting",
                task: "Fire three: “You’re a natural at ___.” One true for you, one you wish were true, one that annoyed you when people said it.",
              },
              {
                label: "TOP UP",
                bank: "top up your glass · Can I top you up? · a top-up · bottles for topping up · help yourself",
                task: "Host voice: offer a top-up. Guest voice: refuse politely. Then: where are the bottles for topping up in your version of the party?",
              },
              {
                label: "GORGEOUS",
                bank: "how gorgeous you are · look gorgeous · pretty privilege · shallow attention",
                task: "Say the show line once. Then one honest take: does ‘gorgeous’ make life easier — or just noisier?",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "Models first · then a real micro-story with the cool phrases.",
            items: [
              {
                label: "WELL-CLUNG TO",
                bank: "well-clung to · cling to someone · holding on",
                models: [
                  "They’re well-clung to — from the outside it looks like love.",
                  "There’s a line between holding on to someone you love and clinging out of desperation.",
                ],
                say: "Your turn (30–40 s): a couple (or a friendship) that was well-clung to. Holding on — or clinging?",
              },
              {
                label: "YOU’RE A NATURAL",
                bank: "You’re a natural · a natural at…",
                models: [
                  "You’re a natural.",
                  "People said I was a natural — I just didn’t show the hours.",
                ],
                say: "Your turn: a time someone said you were a natural. Did it feel true?",
              },
              {
                label: "TOP-UP",
                bank: "top up · a top-up · bottles for topping up",
                models: [
                  "The bottles are over there if you need topping up.",
                  "Can I top you up — or do you want to help yourself?",
                ],
                say: "Your turn: a party where the host served everyone vs bottles for topping up. Which felt better — and why?",
              },
            ],
          },
        },
        {
          id: "sexy-plank",
          label: "Sexy plank",
          teacher:
            "Arsehole Guy · sexy plank · never wear padding · led you on · I knew you wouldn’t give a shit. He dumps his ego on her while she’s crying — objectification as a gift, Cool Girl as a trap. Discussion: superficial talk when feelings are too heavy.",
          blocks: ["watch", "context"],
          phrases: [
            "sexy plank",
            "never wear padding",
            "I’m sorry if I have led you on",
            "I knew you wouldn’t give a shit",
          ],
          watch: {
            videoUrl: "media/s01e06/02-sexy-plank.mp4",
            note:
              "sexy plank · never wear padding · I’m sorry if I have led you on · He looks at her crying, unloads his personal garbage — I knew you wouldn’t give a shit.",
          },
          context: {
            tone: "Lexical · fake apology + objectification + Cool Girl assumption",
            meanings: [
              "sexy plank = a rigid, emotionless object used just for sex — he names himself as a body, not a person.",
              "never wear padding = don’t fake the body (padded bra / shapewear) — a ‘compliment’ that still polices how she looks.",
              "lead someone on = give mixed signals; let them think you want more (romance, a future) when you don’t.",
              "I’m sorry if I have led you on = a soft, often fake apology — ‘if’ can dodge real responsibility.",
              "I knew you wouldn’t give a shit (18+) = I assumed you wouldn’t care / wouldn’t be hurt (in class: I knew you wouldn’t care).",
              "objectification = treating a person as a body / a thing (looks, sex) not a full self.",
              "superficial = staying on the surface (looks, sex, jokes) to avoid weight.",
              "narcissistic / ego-driven = the story is about *his* image, *his* relief — not her pain.",
              "oblivious = blind to what’s in front of him (she’s breaking; he hears only his speech).",
            ],
            examples: [
              "SEXY PLANK — I’m just a sexy plank · treat me like a sexy plank · a body with no feelings attached.",
              "He calls himself a sexy plank — objectifying himself to ‘spare’ her… and inflate his ego.",
              "NEVER WEAR PADDING — never wear padding · don’t wear padding · a padded bra / shapewear.",
              "Never wear padding — he stays on the body even while she’s breaking.",
              "LEAD SOMEONE ON — lead someone on · I’m sorry if I led you on · don’t lead me on.",
              "I’m sorry if I have led you on.",
              "Sorry if I led you on — I thought we were just having fun.",
              "GIVE A SHIT — I knew you wouldn’t give a shit · you don’t give a shit · as if I wouldn’t give a shit.",
              "I knew you wouldn’t give a shit.",
              "He sighs with relief when she doesn’t fight back — as if cynicism = no feelings.",
              "OBJECTIFY / SUPERFICIAL — objectify someone · stay superficial · too narcissistic to notice · completely oblivious · ego-driven apology.",
              "He reduces the whole thing to physical attraction — oblivious that she’s on the verge.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit. Keep two-sided; no trauma dump.",
            starters: [
              "He called himself a sexy plank — which really means…",
              "Never wear padding — even the ‘compliment’ is about…",
              "I’m sorry if I have led you on — the ‘if’ is doing a lot of work…",
              "I knew you wouldn’t give a shit — because she was funny / cynical / ‘cool’…",
              "He stayed superficial because…",
              "The Cool Girl persona backfires when…",
            ],
            questions: [
              {
                q: "What does the phrase ‘sexy plank’ tell us about how the Arsehole Guy views himself and his relationship with Fleabag?",
                examples: [
                  "He casts himself as a rigid, emotionless object — just for sex.",
                  "He assumes she only valued the body / the looks.",
                  "Irony: he thinks he’s objectifying himself to spare her feelings — he’s inflating his ego.",
                  "He misreads her emotional chaos as ‘she doesn’t care’.",
                ],
              },
              {
                q: "Why do people often focus on superficial or physical topics (like looks or sex) when they are unable or unwilling to handle deep emotional weight?",
                examples: [
                  "Sex talk is a shield — lighter than ‘are you okay?’",
                  "Ego-driven: keep it about my body, not your pain.",
                  "Oblivious: they literally cannot see the crying as a bid for care.",
                  "Narcissistic move: unload personal garbage, then feel relieved.",
                ],
              },
              {
                q: "He looks at her crying, unloads his personal garbage, and when she doesn’t fight back, he sighs with relief: ‘I knew you wouldn’t give a shit.’ Why do people assume that because someone is sexually liberated, funny, or cynical, they don’t have feelings or don’t get hurt?",
                examples: [
                  "Funny + cynical = ‘you can take it’ — so they dump more.",
                  "Sexual freedom gets read as ‘no attachment, no wound’.",
                  "If you don’t fight back, they hear permission — not shock.",
                  "The line is a compliment to himself, not care for her.",
                ],
              },
              {
                q: "How does the ‘Cool Girl’ persona backfire on women when they actually need empathy or support?",
                examples: [
                  "You trained people that you don’t give a shit — then they believe it.",
                  "Asking for care feels like breaking character.",
                  "Partners stay superficial because that’s the deal you seemed to offer.",
                  "Other side: Cool Girl can be armour that once saved you — and now isolates you.",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission:
              "Warm-up · say the chunks + the key labels. Then Discussion.",
            drills: [
              {
                label: "SEXY PLANK",
                bank: "sexy plank · objectify yourself · just a body · no feelings attached",
                task: "In one sentence: what is a ‘sexy plank’? Then: is that humility — or ego?",
              },
              {
                label: "NEVER WEAR PADDING",
                bank: "never wear padding · don’t fake the body · a compliment that polices you",
                task: "Say the line. Then: is it kindness, control, or staying superficial?",
              },
              {
                label: "LEAD SOMEONE ON",
                bank: "lead someone on · I’m sorry if I have led you on · mixed signals",
                task: "Say the apology. Then swap ‘if’ for something honest. Which one actually owns it?",
              },
              {
                label: "WOULDN’T GIVE A SHIT",
                bank: "I knew you wouldn’t give a shit · you don’t give a shit · as if I wouldn’t care",
                task: "Why does he ‘know’ that? Finish: “I knew you wouldn’t give a shit because you’re ___.”",
              },
              {
                label: "KEY LABELS",
                bank: "objectification · superficial · narcissistic · oblivious · ego-driven",
                task: "Pick two labels. Apply them to him — then one to a real-life type (not a trauma story).",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "Models first · then a real micro-story with the cool phrases.",
            items: [
              {
                label: "SEXY PLANK",
                bank: "sexy plank · objectification",
                models: [
                  "He calls himself a sexy plank — a rigid object for sex.",
                  "It sounds like he’s putting himself down. It’s still about his looks.",
                ],
                say: "Your turn (30–40 s): someone who reduced a whole connection to the physical. Use sexy plank or objectify once.",
              },
              {
                label: "NEVER WEAR PADDING",
                bank: "never wear padding",
                models: [
                  "Never wear padding.",
                  "Even the compliment stays on the body — not on her face.",
                ],
                say: "Your turn: a ‘never wear padding’ type remark — sounds like praise, lands as a body note.",
              },
              {
                label: "LED YOU ON",
                bank: "I’m sorry if I have led you on",
                models: [
                  "I’m sorry if I have led you on.",
                  "The ‘if’ makes it her problem, not his.",
                ],
                say: "Your turn: a fake-soft apology you’ve heard (or said). Rebuild it without ‘if’.",
              },
              {
                label: "WOULDN’T GIVE A SHIT",
                bank: "I knew you wouldn’t give a shit",
                models: [
                  "I knew you wouldn’t give a shit.",
                  "He sighs with relief — Cool Girl means no feelings, in his head.",
                ],
                say: "Your turn: a moment someone assumed you were ‘fine’ because you were funny / cynical / ‘cool’.",
              },
            ],
          },
        },
        {
          id: "roll-around-lingerie",
          label: "Roll around in my lingerie",
          teacher:
            "Harry / collect-it energy. One tape phrase: roll around in my lingerie. Hyper-sexual joke the moment she feels threatened. Discussion: using looks as a weapon · ex competition · unbothered-and-sexy on social media.",
          blocks: ["watch", "context"],
          phrases: ["roll around in my lingerie"],
          watch: {
            videoUrl: "media/s01e06/03-roll-around-in-my-lingerie.mp4",
            note:
              "I’ve been rolling around in my lingerie, all over it, waiting for you to come and collect it.",
          },
          context: {
            tone: "Lexical · one chunk · hyper-sexual armour when you feel smaller",
            meanings: [
              "roll around in my lingerie = a comic, hyper-sexual image: I’ve been all over (the thing you’re collecting) in underwear — waiting for you. Sounds fun; often it’s a shield.",
              "lingerie = underwear worn to look sexy (not just everyday bras / pants).",
              "waiting for you to come and collect it = the practical reason he’s there; she turns a pickup into a performance.",
            ],
            examples: [
              "ROLL AROUND IN MY LINGERIE — I’ve been rolling around in my lingerie, all over it, waiting for you to come and collect it.",
              "She’s been rolling around in her lingerie — joke first, feelings nowhere.",
              "Don’t roll around in the story — just say you’re hurt.",
              "LINGERIE — in my lingerie · rolling around in lingerie · a lingerie shot for the ex.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal the tape phrase when it fits. Keep two-sided; no trauma dump.",
            starters: [
              "I’ve been rolling around in my lingerie… — which really means…",
              "The moment she feels smaller, she goes hyper-sexual because…",
              "Looks / humour / money as a weapon on an ex…",
              "Unbothered and sexy for the ex — on the feed it looks like…",
            ],
            questions: [
              {
                q: "Why does Fleabag resort to hyper-sexual comments (‘rolling around in my lingerie’) the moment she feels emotionally threatened or inferior?",
                examples: [
                  "Sex talk is armour: if I joke first, you can’t see I’m smaller.",
                  "She turns a pickup (‘come and collect it’) into a performance.",
                  "Inferiority → over-perform the one thing she’s ‘good at’.",
                  "Other side: sometimes the joke is just the joke — does it still land as a weapon?",
                ],
              },
              {
                q: "How do people use their ‘strengths’ (whether it’s looks, humor, or money) as weapons to make their exes feel uncomfortable or jealous?",
                examples: [
                  "Looks: lingerie energy / a photo that isn’t for them — except it is.",
                  "Humor: a line they can’t answer without looking cold.",
                  "Money / success: the holiday, the job, the new table.",
                  "The strength is real; the timing is the weapon.",
                ],
              },
              {
                q: "Why is there often an unspoken competition between exes about ‘who is doing better’ after a breakup?",
                examples: [
                  "If they’re thriving, my mess feels like a verdict.",
                  "Doing better = proof the breakup was their win.",
                  "You don’t say it — you perform it.",
                  "Other side: some people really are just living, not competing.",
                ],
              },
              {
                q: "How does social media amplify this need to look ‘unbothered and sexy’ to our exes, just like Fleabag does in real life here?",
                examples: [
                  "Stories / lingerie-adjacent shots / ‘accidentally’ public.",
                  "Unbothered is a costume — the algorithm rewards the costume.",
                  "You post for everyone; you hope one person sees it.",
                  "Rolling around in my lingerie, but for the grid.",
                ],
              },
              {
                q: "When we see an ex moving on successfully while our own life is in a mess, why does it feel like a personal failure? Is it natural to compare yourself to your ex’s new partner?",
                examples: [
                  "Their success reads as: I was the problem.",
                  "The new partner becomes a scoreboard, not a person.",
                  "Natural to compare — useful only if you name it and stop competing.",
                  "Other side: their life is not a comment on yours.",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission:
              "Warm-up · one chunk, said out loud. Then Discussion.",
            drills: [
              {
                label: "ROLL AROUND IN MY LINGERIE",
                bank: "I’ve been rolling around in my lingerie, all over it, waiting for you to come and collect it.",
                task: "Say the line once as a joke. Then in plain English: what is she actually doing — flirting, competing, or hiding?",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "Models first · then a real micro-story. Use the tape phrase once.",
            items: [
              {
                label: "ROLL AROUND IN MY LINGERIE",
                bank: "roll around in my lingerie",
                models: [
                  "I’ve been rolling around in my lingerie, all over it, waiting for you to come and collect it.",
                  "Hyper-sexual on the surface — threatened underneath.",
                ],
                say: "Your turn (30–40 s): a moment someone (or you) went ‘unbothered and sexy’ when they actually felt smaller. Use roll around in my lingerie once if it fits — or name the weapon (looks / humour / money).",
              },
            ],
          },
        },
        {
          id: "spectacle-of-yourself",
          label: "Stop making a spectacle of yourself",
          teacher:
            "Father / Godmother · butter-fingered staff · stop making a spectacle of yourself · clean that up. Polite society tidies the mess instead of the person. Discussion: etiquette over crisis · ‘doing it for attention’ · fear of what people think · a parent’s right to be happy vs a child’s collapse.",
          blocks: ["watch", "context"],
          phrases: [
            "butter-fingered staff",
            "stop making a spectacle of yourself",
            "clean that up",
          ],
          watch: {
            videoUrl: "media/s01e06/04-stop-making-a-spectacle.mp4",
            note:
              "butter-fingered staff · stop making a spectacle of yourself · clean that up · (scene energy: I need to move on, to be happy)",
          },
          context: {
            tone: "Lexical · blame the mess · etiquette as a mute button",
            meanings: [
              "butter-fingered = clumsy with the hands — you drop things (from butter on the fingers). butter-fingered staff = the waiters / helpers are clumsy (blame the help, not the room).",
              "make a spectacle of yourself = behave so loudly / messily that people stare — implied: you’re embarrassing us, not hurting.",
              "stop making a spectacle of yourself = be quiet, look normal; the problem is the scene, not the pain.",
              "clean that up = fix the mess (glass, wine, the look of the room) — not the person who broke.",
            ],
            examples: [
              "BUTTER-FINGERED — butter-fingered · butter-fingered staff · Don’t be so butter-fingered.",
              "Butter-fingered staff — as if the crisis is clumsy waiters, not a family in pieces.",
              "MAKE A SPECTACLE OF YOURSELF — make a spectacle of yourself · stop making a spectacle of yourself · don’t make a scene.",
              "Stop making a spectacle of yourself — translation: stop being visible while you hurt.",
              "CLEAN THAT UP — clean that up · clean this mess up · someone clean that up.",
              "Clean that up — tidy the glass; leave the daughter.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit. Keep two-sided; no trauma dump.",
            starters: [
              "Butter-fingered staff — they blame the help because…",
              "Stop making a spectacle of yourself — which really means…",
              "Clean that up — tidiness first, the person later / never…",
              "I need to move on, to be happy — his priority is…",
            ],
            questions: [
              {
                q: "When someone is screaming or breaking things, why is the reaction of polite society often to say ‘clean that up’ or ‘shh, be quiet’ rather than offering help? How does society prioritize ‘tidiness’ and etiquette over human crisis?",
                examples: [
                  "The mess is easier to manage than the feeling.",
                  "Etiquette: a quiet room looks like a good family.",
                  "Clean that up = restore the picture; don’t ask why it smashed.",
                  "Other side: sometimes you tidy first because you don’t know how to help.",
                ],
              },
              {
                q: "The phrase ‘stop making a spectacle of yourself’ implies that Fleabag is just acting or trying to get attention. Why do emotionally unavailable parents often accuse their hurting children of ‘doing it for attention’ or ‘drama’?",
                examples: [
                  "If it’s ‘drama’, they don’t have to feel it.",
                  "Attention is treated as fake — even when the bid is real.",
                  "Unavailable: they only have room for the embarrassment, not the wound.",
                  "Other side: some scenes *are* performance — how do you tell the difference without dismissing the pain?",
                ],
              },
              {
                q: "How does the fear of ‘what will people think?’ (making a spectacle) destroy the possibility of honest communication within a family? Have you ever felt forced to hide your true emotions just to keep up appearances?",
                examples: [
                  "If the guests can hear you, you’re not allowed to be true.",
                  "Honest talk dies so the party can look fine.",
                  "You learn: feelings are a spectacle; silence is love.",
                  "Keep it light — a time you swallowed it to keep the picture.",
                ],
              },
              {
                q: "When the Father says ‘I need to move on, to be happy’ while his daughter is clearly broken, what does this tell us about his priorities? Is it okay for a parent to prioritize their own happiness over their child’s mental crisis?",
                examples: [
                  "His happiness is the project; her collapse is noise.",
                  "Move on can mean: don’t make me look at this.",
                  "A parent is allowed a life — is a child’s crisis allowed to interrupt it?",
                  "Two sides: self-abandonment vs abandoning the child. Where’s the line?",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission:
              "Warm-up · say the chunks. Then Discussion.",
            drills: [
              {
                label: "BUTTER-FINGERED STAFF",
                bank: "butter-fingered · butter-fingered staff · clumsy with your hands",
                task: "What does butter-fingered mean? Then: why blame the staff when the real mess is the family?",
              },
              {
                label: "MAKE A SPECTACLE OF YOURSELF",
                bank: "make a spectacle of yourself · stop making a spectacle of yourself · don’t make a scene",
                task: "Say the line as a parent. Then in plain English: what are they actually asking for — quiet, or care?",
              },
              {
                label: "CLEAN THAT UP",
                bank: "clean that up · clean this mess up · tidy first, feel later",
                task: "Host voice: ‘Clean that up.’ Then: what should they have said instead?",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "Models first · then a real micro-story. Steal one tape phrase.",
            items: [
              {
                label: "SPECTACLE / CLEAN THAT UP",
                bank: "stop making a spectacle of yourself · clean that up",
                models: [
                  "Stop making a spectacle of yourself.",
                  "Clean that up — the glass, not the person.",
                ],
                say: "Your turn (30–40 s): a room that wanted tidiness more than help. Use spectacle or clean that up once.",
              },
              {
                label: "BUTTER-FINGERED STAFF",
                bank: "butter-fingered staff",
                models: [
                  "Butter-fingered staff.",
                  "Blame the waiters — don’t name the family.",
                ],
                say: "Your turn: a time the ‘official’ problem was clumsy / messy / loud — and the real one sat at the table.",
              },
            ],
          },
        },
        {
          id: "the-other-way-around",
          label: "It was the other way around",
          teacher:
            "Claire vs Fleabag · it was the other way around. The official story vs who actually slept with whom / who actually hurt whom. Discussion: blame the outsider · marriage over truth · a bad reputation that never washes off · Boo as a silencer · martyr vs Finland.",
          blocks: ["watch", "context"],
          phrases: ["it was the other way around"],
          watch: {
            videoUrl: "media/s01e06/05-the-other-way-around.mp4",
            note:
              "it was the other way around",
          },
          context: {
            tone: "Lexical · reverse the story · who gets believed",
            meanings: [
              "the other way around = the opposite of what you think / of the official version.",
              "it was the other way around = you have the story backwards — I didn’t do that to them; they did it to me (or: Martin, not me).",
            ],
            examples: [
              "THE OTHER WAY AROUND — it was the other way around · you’ve got it the other way around · try it the other way around.",
              "It was the other way around — she tells the truth; the family already chose a villain.",
              "People heard one version. The other way around never gets a hearing.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal the tape phrase when it fits. Keep two-sided; no trauma dump.",
            starters: [
              "It was the other way around — but nobody wanted that version because…",
              "Blaming a sibling / an outsider is easier than…",
              "Marriage over the truth — a survival move when…",
              "Boo as a weapon: if I mention her, you go quiet because…",
              "Finland vs the martyr story…",
            ],
            questions: [
              {
                q: "Why is it sometimes easier for people to blame an innocent outsider (or a sibling) rather than accept that their partner is toxic?",
                examples: [
                  "If the sibling is the problem, the marriage can stay.",
                  "A toxic partner is a life rewrite; a villain in the family is a familiar story.",
                  "It was the other way around — but the outsider is cheaper to hate.",
                  "Other side: sometimes the outsider *did* cross a line — how do you hold both?",
                ],
              },
              {
                q: "Claire chose her marriage over the truth. Is this a common survival mechanism for people in unhappy relationships?",
                examples: [
                  "Truth would mean leaving — leaving feels like falling.",
                  "Keep the story that lets you stay.",
                  "Survival: a bad marriage with a script vs no marriage and no script.",
                  "Other side: loyalty can be love, not only fear. When is it which?",
                ],
              },
              {
                q: "Once a person commits a terrible mistake in the past, do they lose the right to be believed forever? How hard is it to wash off a ‘bad reputation’ in a family?",
                examples: [
                  "One crime becomes the only lens.",
                  "It was the other way around this time — still sounds like the old lie.",
                  "Families keep a villain because the role is useful.",
                  "Can you earn belief back — or only leave?",
                ],
              },
              {
                q: "How does the memory of Boo act as a weapon that Claire uses to silence Fleabag?",
                examples: [
                  "Mention Boo and the argument is over — guilt wins.",
                  "The dead friend is a mute button, not a mourner’s right.",
                  "You don’t get to tell the truth if you’re the one who…",
                  "Weapon vs wound: when is naming Boo fair, and when is it a shut-up?",
                ],
              },
              {
                q: "Why do some people prefer to play the martyr and blame others for their unfulfilled dreams, rather than taking a risk (like moving to Finland)? How does Claire use Fleabag as an excuse to avoid changing her own unhappy life?",
                examples: [
                  "If Fleabag is the reason, Claire never has to book the flight.",
                  "Martyr: I would have, but they ruined it.",
                  "Finland is change; blaming a sister is staying.",
                  "Other side: some cages are real — money, kids, a partner who won’t go. Where’s the excuse, and where’s the trap?",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission:
              "Warm-up · one chunk, said out loud. Then Discussion.",
            drills: [
              {
                label: "THE OTHER WAY AROUND",
                bank: "it was the other way around · you’ve got it the other way around · the opposite of the official story",
                task: "Say the line. Then: a time the family / the room had the story backwards — and kept it that way.",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "Models first · then a real micro-story. Use the tape phrase once.",
            items: [
              {
                label: "IT WAS THE OTHER WAY AROUND",
                bank: "it was the other way around",
                models: [
                  "It was the other way around.",
                  "They needed a villain. The truth was the other way around.",
                ],
                say: "Your turn (30–40 s): a story that stayed official because it was useful — even when it was the other way around.",
              },
            ],
          },
        },
        {
          id: "where-you-came-from",
          label: "I don’t know where you came from",
          teacher:
            "Dad · I don’t know where you came from · thank you for fixating on them. Victim energy vs exhausted parent of chaotic adult children. Discussion: belonging · blame game (kids ↔ parents).",
          blocks: ["watch", "context"],
          phrases: [
            "I don’t know where you came from",
            "thank you for fixating on them",
          ],
          watch: {
            videoUrl: "media/s01e06/06-where-you-came-from.mp4",
            note:
              "I don’t know where you came from · thank you for fixating on them",
          },
          context: {
            tone: "Lexical · belonging cut · soft thanks that still pushes the mess away",
            meanings: [
              "I don’t know where you came from = you’re not like us / I can’t recognise you as mine — a belonging cut dressed as bafflement.",
              "fixate on something / someone = keep staring at it, obsess over it, refuse to look elsewhere.",
              "thank you for fixating on them = ironic or soft thanks: you’ve locked onto those people / that problem — so I don’t have to hold it.",
            ],
            examples: [
              "WHERE YOU CAME FROM — I don’t know where you came from · I don’t know where she came from · where did you come from?",
              "I don’t know where you came from — said to a child, it can mean: you don’t belong in this family story.",
              "FIXATE ON — fixate on them · fixating on the past · stop fixating on it · thank you for fixating on them.",
              "Thank you for fixating on them — gratitude that also hands the blame / the focus to someone else.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit. Keep two-sided; no trauma dump.",
            starters: [
              "I don’t know where you came from — as a child, that lands as…",
              "Dad playing the victim — selfish, or exhausted…",
              "Thank you for fixating on them — what he’s really saying is…",
              "Kids blame parents / parents say it’s the other way around…",
            ],
            questions: [
              {
                q: "When a parent says ‘I don’t know where you came from’ to their child, how does it affect the child’s sense of belonging?",
                examples: [
                  "You feel like a guest in your own family.",
                  "Belonging becomes something you have to earn — or never get.",
                  "It’s bafflement on the surface; exile underneath.",
                  "Other side: sometimes they mean ‘you’re wilder than I am’ as odd praise — does that still wound?",
                ],
              },
              {
                q: "Is the dad being a selfish coward by playing the victim here, or is there a genuine truth to how exhausting it is to parent chaotic adult children?",
                examples: [
                  "Selfish: he centres his tiredness while she’s broken.",
                  "Genuine: adult chaos still lands on the parent’s chest.",
                  "Victim voice can be both: true fatigue + a dodge.",
                  "Where’s the line between ‘I can’t carry this’ and ‘don’t make me look’?",
                ],
              },
              {
                q: "The blame game: why is it so common in society for children to blame their parents for their psychological issues? Is the dad right that it often works the other way around?",
                examples: [
                  "Kids: the first home wrote the script.",
                  "Dad: thank you for fixating on them — you’re stuck on us; we didn’t invent all of this.",
                  "Both can be true: parents shape you; adults still choose.",
                  "Other side: ‘the other way around’ can be a parent’s escape hatch from accountability.",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission:
              "Warm-up · say the chunks. Then Discussion.",
            drills: [
              {
                label: "I DON’T KNOW WHERE YOU CAME FROM",
                bank: "I don’t know where you came from · belonging · not like us",
                task: "Say the line as a parent. Then as the child: what does it do to belonging?",
              },
              {
                label: "FIXATING ON THEM",
                bank: "fixate on · thank you for fixating on them · stop fixating on the past",
                task: "Say the thanks. Then in plain English: is it gratitude, a push-away, or both?",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "Models first · then a real micro-story. Steal one tape phrase.",
            items: [
              {
                label: "WHERE YOU CAME FROM",
                bank: "I don’t know where you came from",
                models: [
                  "I don’t know where you came from.",
                  "Said to a child, it can erase belonging in one line.",
                ],
                say: "Your turn (30–40 s): a line that made someone feel they didn’t belong — at home, work, or with friends. Use the tape phrase once if it fits.",
              },
              {
                label: "FIXATING ON THEM",
                bank: "thank you for fixating on them",
                models: [
                  "Thank you for fixating on them.",
                  "Soft thanks — and the focus stays off me.",
                ],
                say: "Your turn: a time someone thanked you for ‘fixating’ on a problem that actually protected them from looking at themselves.",
              },
            ],
          },
        },
        {
          id: "bank-manager-saves",
          label: "The stranger who shows up",
          teacher:
            "Family / exes gone · Bank Manager shows up. No tape phrases this beat — talk the rescue. Discussion: stranger vs family blindness · brief encounters that save you · exhaustion = honesty · cafe as anchor to Boo · comedy → quiet drama as grief healing.",
          blocks: ["watch", "context"],
          phrases: [],
          watch: {
            videoUrl: "media/s01e06/07-bank-manager-saves.mp4",
            note:
              "Emotionally abandoned by family and exes — the Bank Manager (barely known, once an ‘enemy’) is the one who shows up / saves the cafe.",
          },
          context: {
            tone: "Scene · who actually shows up when you’re empty",
            meanings: [
              "Emotionally abandoned = the people closest to you stop seeing / holding your pain.",
              "A stranger / casual acquaintance extends a hand = help from outside the family circle — unexpected, sometimes the only help that arrives.",
              "Total emotional exhaustion = too empty to flirt, joke, or perform — honesty by collapse, not by courage.",
              "Physical anchor = a place / purpose (the cafe · Boo) that keeps you tethered when the mind wants to float away.",
            ],
            examples: [
              "Family can sit in the same room and stay blind.",
              "A man she barely knew — once the enemy — is the one who shows up.",
              "No flirt, no joke, no lie: exhaustion strips the performance.",
              "The cafe is the last physical link to Boo — purpose as a life raft.",
              "Season arc: sex-comedy shock → quiet drama of forgiveness — tone tracks the grief.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s. Keep two-sided; no trauma dump. Soft energy — this is the season close.",
            starters: [
              "The stranger showed up because…",
              "Family can be blind when…",
              "Exhaustion made her honest — no flirt, no joke…",
              "The cafe as an anchor…",
              "From sex-comedy to quiet forgiveness — healing looks like…",
            ],
            questions: [
              {
                q: "Fleabag has just been completely emotionally abandoned by her family (her dad, her sister, her godmother) and her exes. Yet the person who shows up to save her is a man she barely knows — someone she initially viewed as an enemy. Why is it that in our darkest moments, it is often a stranger or a casual acquaintance who extends a hand, while our closest family members remain blind to our pain?",
                examples: [
                  "Family is too close — your pain threatens their picture of you.",
                  "A stranger has no history to protect; they can just act.",
                  "Enemy → helper: the old script doesn’t apply anymore.",
                  "Other side: sometimes family is trying — and still fails. Blindness isn’t always cruelty.",
                ],
              },
              {
                q: "Have you ever had a moment where a brief encounter or conversation with someone you barely knew completely shifted your mental state or kept you from making a terrible mistake?",
                examples: [
                  "A barista, a colleague, a stranger on a bus — one sentence.",
                  "They didn’t ‘fix’ you; they simply saw you.",
                  "Keep it light: the shift, not the darkest detail.",
                  "Other side: sometimes the brief encounter is luck — and you still needed more help later.",
                ],
              },
              {
                q: "When she talks to the Bank Manager here, she doesn’t try to flirt, joke, or lie. How does total emotional exhaustion ironically make us more honest and genuine with others?",
                examples: [
                  "No energy left for the mask.",
                  "Honesty by collapse — not a moral upgrade.",
                  "People finally meet the real face because the performance died.",
                  "Other side: exhaustion can also make you numb / blank — not always ‘genuine’.",
                ],
              },
              {
                q: "The cafe is Fleabag’s last physical connection to Boo. If the Bank Manager hadn’t saved the cafe, do you think Fleabag would have survived that night? Why is having a physical ‘anchor’ or purpose so critical during a mental health crisis?",
                examples: [
                  "A place to open tomorrow = a reason to get through tonight.",
                  "Boo lives in the cafe — lose the place, lose the thread.",
                  "Anchor ≠ cure; anchor = not drowning for one more day.",
                  "Other side: some people survive without a place — what else can anchor?",
                ],
              },
              {
                q: "The first episode of Fleabag starts as a shocking sex-comedy, but the final episode ends as a quiet drama about forgiveness. How does the show use this drastic change in tone to mirror the actual process of healing from grief?",
                examples: [
                  "Early: noise, sex, jokes as armour.",
                  "Late: quiet, forgiveness, fewer punchlines — the armour cracks.",
                  "Healing isn’t linear; the tone shift is the grief becoming speakable.",
                  "Comedy didn’t lie — it was the only language she had at the start.",
                ],
              },
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission:
              "Warm-up · scene labels, not tape chunks. Then Discussion.",
            drills: [
              {
                label: "STRANGER / FAMILY",
                bank: "emotionally abandoned · extend a hand · blind to our pain · casual acquaintance",
                task: "Two lines: “Family stayed blind because…” and “A stranger could help because…”",
              },
              {
                label: "ANCHOR / EXHAUSTION",
                bank: "physical anchor · purpose · total emotional exhaustion · no flirt / joke / lie",
                task: "Name one ‘anchor’ that kept someone going. Then: how can exhaustion make honesty easier?",
              },
            ],
          },
          exampleRound: {
            title: "Example talk",
            mission:
              "Models first · then a soft micro-story. Season-close energy.",
            items: [
              {
                label: "THE STRANGER WHO SHOWS UP",
                bank: "extend a hand · barely knew · once an enemy",
                models: [
                  "Family left the room. A stranger walked in.",
                  "The person she barely knew was the one who showed up.",
                ],
                say: "Your turn (30–40 s): a time help came from outside the ‘closest’ circle — keep it light.",
              },
              {
                label: "ANCHOR",
                bank: "physical anchor · purpose · the cafe · Boo",
                models: [
                  "The cafe was the last thread to Boo.",
                  "An anchor doesn’t heal you — it keeps you here until morning.",
                ],
                say: "Your turn: a place, job, or small purpose that acted as an anchor in a hard season.",
              },
            ],
          },
        },
      ],
      finale: {
        prompt: "Drop the irony for 45 s — then put it back. Contrast · tape phrases.",
      },
      homework: {
        note: "Shadow 3–5 lines · celebrate finishing the season.",
      },
    },
    {
      id: "s02e01",
      season: 2,
      num: 1,
      title: "Episode 1 · Engagement dinner",
      icon: "⛪",
      tagline: "Priest · old tensions · family storm",
      synopsis:
        "Fleabag celebrates Godmother and Dad’s engagement and is intrigued by their new priest, but the evening comes to a stormy end when old tensions resurface.",
      beats: [
        {
          id: "off-the-sauce",
          label: "Off the sauce",
          teacher:
            "Clip · Claire goes off the sauce · six months and counting. Cool phrases → talk: quitting, counting time, swapping one addiction for another.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "go off the sauce",
            "six months and counting",
          ],
          watch: {
            videoUrl: "media/s02e01/01-off-the-sauce.mp4",
            note:
              "I’ve been off the sauce for six months and counting. · go off the sauce · six months and counting.",
          },
          context: {
            tone: "Lexical · quitting alcohol + marking time on a streak",
            meanings: [
              "go off the sauce / be off the sauce = stop drinking alcohol (informal, often wry / understated).",
              "six months and counting = I’ve hit six months — and the clock is still running (pride + ongoing effort).",
            ],
            examples: [
              "OFF THE SAUCE — go off the sauce · be / stay off the sauce · I’ve been off the sauce for… · back on the sauce.",
              "I’ve been off the sauce for six months and counting.",
              "She went off the sauce after the wedding chaos.",
              "AND COUNTING — six months and counting · a year and counting · three weeks and counting.",
              "Six months and counting — I’m not done yet.",
              "He’s been clean for a year and counting.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit (don’t force every line).",
            starters: [
              "People go off the sauce because…",
              "I’ve been off the sauce for six months and counting — I hear…",
              "Counting days / months helps when…",
              "When you quit one habit, you often…",
            ],
            questions: [
              {
                q: "What are the main reasons people decide to go off the sauce? Is it usually about physical health, mental health, or pressure from family and society?",
                examples: [
                  "Physical health — sleep, liver, energy.",
                  "Mental health — anxiety, clarity, mood.",
                  "Family / society — pregnancy, partner, image at work.",
                  "Often a mix: one scare + quiet pressure from people around you.",
                ],
              },
              {
                q: "Imagine someone says: “I’ve been off the sauce for six months and counting.” What feelings do you hear behind this? Pride, exhaustion, or constant struggle?",
                examples: [
                  "Pride — they want the streak seen.",
                  "Exhaustion — six months of saying no.",
                  "Constant struggle — ‘and counting’ means it isn’t over.",
                  "All three: pride on the surface, effort underneath.",
                ],
              },
              {
                q: "Why do people count days, months, or years when changing a habit? Does counting help you stay motivated, or does it keep you trapped in the memory of your old habit?",
                examples: [
                  "Motivated — proof you’re winning.",
                  "Trapped — every number reminds you what you left.",
                  "Useful early; later you stop counting and just live.",
                  "Some people need the tally; others find it obsessive.",
                ],
              },
              {
                q: "In Fleabag, Claire goes “off the sauce” but replaces it with toxic perfectionism. When people quit a bad habit, do they often just switch to another addiction (like overworking, extreme fitness, or overeating)? Why does this happen?",
                examples: [
                  "Yes — the urge needs a new home.",
                  "Control moves from the bottle to the calendar / body / inbox.",
                  "Quitting the substance isn’t the same as healing the hole.",
                  "Safer addictions still cost you — just look ‘productive’.",
                ],
              },
              {
                q: "What is the hardest habit you have ever tried to quit? If you can share, how many months (and counting!) did you last?",
                examples: [
                  "Sugar / smoking / scrolling — lasted ___ months and counting.",
                  "I quit for a while, then slipped — still counting from the restart.",
                  "I’d rather not name the habit, but the streak mattered to me.",
                  "I never counted days — I just noticed when it stopped controlling me.",
                ],
              },
              {
                q: "“Bottling things up”: Claire says she hides her negative emotions deep inside. What is worse for a person: being addicted to a substance (like alcohol) or being addicted to pretending that “everything is perfect”?",
                examples: [
                  "Substance — it damages the body fast.",
                  "Pretending — quieter, longer, and harder to spot.",
                  "Both numb something; perfect mask can be lonelier.",
                  "Alcohol is visible; ‘I’m fine’ can fool everyone, including you.",
                ],
              },
              {
                q: "How do you support a friend who has been off the sauce for six months and counting? Should you praise them for it, or is it better not to bring up the topic to avoid awkwardness?",
                examples: [
                  "Praise once, lightly — then treat them as normal.",
                  "Ask what they prefer: celebrate, or don’t mention it.",
                  "Don’t centre drinks / pressure them at parties.",
                  "Awkward silence can feel like shame — a short ‘proud of you’ is kinder.",
                ],
              },
            ],
          },
        },
        {
          id: "15-minute-turnaround",
          label: "15-minute turnaround",
          teacher:
            "Clip · Claire packs fast · 15-minute turnaround · ghastly without help. Lexis first (narrow … to a …-minute turnaround) → talk: packing, hyper-productivity, control, doing everything alone.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "narrow it down to a 15-minute turnaround",
            "Ghastly without help, I imagine",
          ],
          watch: {
            videoUrl: "media/s02e01/02-commuting.mp4",
            note:
              "Narrow it down to a 15-minute turnaround. · Ghastly without help, I imagine.",
          },
          context: {
            tone: "Lexical · squeeze a task into a tight window + dry understatement",
            meanings: [
              "narrow it / something down to a 15-minute turnaround = cut the process so it only takes ~15 minutes start to finish (efficient, slightly corporate).",
              "turnaround = how long it takes to complete the cycle (pack → leave; order → ready).",
              "Ghastly without help, I imagine = dry understatement: that would be awful / unbearable alone (ghastly = horrible; I imagine = soft, ironic guess).",
            ],
            examples: [
              "NARROW … TO A …-MINUTE TURNAROUND — narrow it down to a 15-minute turnaround · I’ve narrowed down my ___ to a ___-minute turnaround.",
              "I’ve narrowed down my morning routine to a 15-minute turnaround.",
              "I’ve narrowed down my cooking to a 20-minute turnaround.",
              "Claire can pack in ten minutes — she’s narrowed packing down to a tiny turnaround.",
              "GHASTLY — absolutely ghastly · ghastly without help · ghastly weather · a ghastly morning.",
              "The weather today is absolutely ghastly.",
              "Waking up at 5 a.m. without coffee is ghastly, I imagine.",
              "Ghastly without help, I imagine.",
            ],
          },
          lexRound: {
            title: "Lexis round",
            mission:
              "Warm-up · complete the frame out loud. Short turns. Then open Discussion for the deep talk.",
            drills: [
              {
                label: "NARROW … TO A …-MINUTE TURNAROUND",
                bank: "I’ve narrowed down my ___ to a ___-minute turnaround · morning routine · cooking · packing · emails · getting ready",
                task: "Think of something you can do incredibly fast. Complete: “I’ve narrowed down my [activity] to a [X]-minute turnaround.”",
              },
              {
                label: "GHASTLY … I IMAGINE",
                bank: "ghastly without help · absolutely ghastly · … is ghastly, I imagine",
                task: "Say one ‘ghastly’ line about weather, mornings, or doing life alone — end with I imagine if it fits.",
              },
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit (don’t force every line).",
            starters: [
              "I’ve narrowed down my ___ to a ___-minute turnaround.",
              "I’m a last-minute packer / I plan everything because…",
              "Hyper-productivity can be dangerous when…",
              "Ghastly without help, I imagine — because…",
            ],
            questions: [
              {
                q: "Packing habits: Claire can pack her bags in 10 minutes. Are you an organized packer who plans everything in advance, or do you throw things into a suitcase at the very last minute?",
                examples: [
                  "Organised — list, piles, packed the night before.",
                  "Last minute — I throw things in and hope.",
                  "I’ve narrowed packing down to a 15-minute turnaround.",
                  "I plan… and still panic at the door.",
                ],
              },
              {
                q: "The cult of productivity: In modern society, being ultra-efficient (like packing in 10 minutes or never wasting a second) is praised. But can hyper-productivity be dangerous for our mental health? Is it a way to escape from real problems?",
                examples: [
                  "Yes — speed can hide anxiety.",
                  "Praise for efficiency = pressure never to rest.",
                  "If you’re always ‘optimising’, you never feel enough.",
                  "Escape: control the clock so you don’t feel the mess.",
                ],
              },
              {
                q: "Control freaks: Why do people who feel like their life is falling apart (like Claire) become obsessed with controlling small things, like the time it takes to pack or the order of bottles on a shelf?",
                examples: [
                  "Small wins feel possible when big life doesn’t.",
                  "Order on a shelf = proof you’re still in charge.",
                  "A 15-minute turnaround is safer than facing feelings.",
                  "If the big picture is chaos, micro-control is oxygen.",
                ],
              },
              {
                q: "Claire lives a super busy life. Do you agree that managing a career, a house, and a family is ghastly without help (like a cleaner, a nanny, or an assistant)? Or can a person successfully do everything alone?",
                examples: [
                  "Ghastly without help, I imagine — something always breaks.",
                  "Possible alone, but the cost is sleep / joy / health.",
                  "Help isn’t luxury — it’s how the machine keeps running.",
                  "Some people manage alone; many just look like they do.",
                ],
              },
            ],
          },
        },
        {
          id: "underbelly",
          label: "Prudish · underbelly",
          teacher:
            "Clip · prudish people · not to generalise · hidden in the underbelly · fair enough. Cool phrases → talk: corporate/social-media underbelly, appearance vs reality, taboos, Finland mood, geography of the soul.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "prudish people",
            "not to generalise",
            "hidden in the underbelly",
            "fair enough",
          ],
          watch: {
            videoUrl: "media/s02e01/03-prudish-people.mp4",
            note:
              "Prudish people · not to generalise · it’s just hidden in the underbelly · fair enough.",
          },
          context: {
            tone: "Lexical · soft disclaimer + the dark underside + accepting a point",
            meanings: [
              "prudish people = people who are easily shocked by sex / bodies / ‘improper’ talk — very strict or easily offended about morals.",
              "not to generalise = softener before a stereotype: I’m not saying everyone is like this, but…",
              "hidden in the underbelly = kept in the dark underside of a culture / system — the part people don’t advertise.",
              "fair enough = I accept your point / that’s reasonable (often dry agreement).",
            ],
            examples: [
              "PRUDISH — prudish people · a bit prudish · don’t be so prudish · prudish about sex / swearing.",
              "Prudish people pretend nothing messy exists.",
              "NOT TO GENERALISE — not to generalise · not to generalise, but… · without generalising…",
              "Not to generalise, but some offices look perfect on the surface.",
              "UNDERBELLY — the underbelly of… · hidden in the underbelly · the dark underbelly of social media / corporate culture.",
              "It’s just hidden in the underbelly.",
              "What’s in the underbelly of influencer culture?",
              "FAIR ENOUGH — fair enough · yeah, fair enough · fair enough, I hadn’t thought of that.",
              "Fair enough — maybe they need the quiet.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit (don’t force every line).",
            starters: [
              "Not to generalise, but…",
              "It’s hidden in the underbelly of…",
              "They seem prudish, but…",
              "Fair enough — I’d choose…",
            ],
            questions: [
              {
                q: "The Godmother says that some things in culture are “hidden in the underbelly.” What is the “underbelly” of modern corporate culture or social media? What dark or hidden sides do they have that people don’t talk about?",
                examples: [
                  "Corporate: burnout, quiet quitting, politics behind the smile.",
                  "Social media: envy, fake ‘perfect life’, comparison culture.",
                  "It’s just hidden in the underbelly — everyone knows, few say it.",
                  "Fair enough: the brand is shiny; the underbelly is unpaid overtime / hate comments.",
                ],
              },
              {
                q: "Appearance vs. Reality: Japanese culture is often seen as very polite and strict on the outside, but different on the inside. Can the same be said about people? Do you know anyone who seems very strict or “prudish” but turns out to have unexpected, wild hobbies?",
                examples: [
                  "Yes — calm face, wild weekends.",
                  "Prudish at work; chaotic in private.",
                  "Not to generalise, but ‘perfect’ people often hide a mess.",
                  "I know someone who looks strict — then you see their hobby and think: fair enough.",
                ],
              },
              {
                q: "Taboo Topics: Sex, money, and mental health are often hidden in the “underbelly” of conversations. Which topics are still considered taboo in your society during family dinners, just like in Fleabag?",
                examples: [
                  "Money / salary — never at the table.",
                  "Sex — change the subject fast.",
                  "Mental health — ‘just don’t think about it’.",
                  "Politics / divorce / therapy — still underbelly talk.",
                ],
              },
              {
                q: "Weather and Mood: Claire describes Finland as “cold, beautiful, and dark.” Fleabag notices that Claire actually loves it there. Why do you think a person going through a personal crisis might prefer a cold, dark, and quiet place over a sunny, warm beach?",
                examples: [
                  "Quiet matches the inside — no pressure to ‘enjoy’.",
                  "Sun and parties feel fake when you’re breaking.",
                  "Dark / cold = permission to slow down and feel.",
                  "A beach demands happiness; Finland lets you be heavy.",
                ],
              },
              {
                q: "Geography of the Soul: If your current life or internal state right now was a country or a specific type of weather, what would it be? Are you more like “sunny and chaotic Italy” or “cold, beautiful, and organized Finland”?",
                examples: [
                  "Sunny chaotic Italy — loud, warm, a bit messy.",
                  "Cold beautiful Finland — quiet, ordered, a little dark.",
                  "In-between: grey London drizzle with sudden clearings.",
                  "Fair enough — today I’m Finland; next week Italy.",
                ],
              },
            ],
          },
        },
        {
          id: "fellow-smoker-calling",
          label: "Fellow smoker · calling · stir",
          teacher:
            "Clip · fellow smoker · spare one · notion of the calling · crawling with nuns · leap · hit it off · cause quite a stir. Cool phrases → talk: bonding over flaws, escape excuses, fellows, calling vs duty, family leap, chemistry, charity/PR.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "fellow smoker",
            "Do you have a spare one?",
            "have the notion of the calling",
            "his family was crawling with nuns",
            "it wasn’t too much of a leap",
            "we just hit it off",
            "cause quite a stir",
          ],
          watch: {
            videoUrl: "media/s02e01/04-hot-priest.mp4",
            note:
              "Fellow smoker · Do you have a spare one? · have the notion of the calling · crawling with nuns · wasn’t too much of a leap · we just hit it off · cause quite a stir.",
          },
          context: {
            tone: "Lexical · shared identity + vocation + easy chemistry + public fuss",
            meanings: [
              "fellow smoker = someone in the same boat — also smokes (fellow + noun = shared role/situation).",
              "Do you have a spare one? = classic ice-breaker: ask for a cigarette (or lighter) to start a chat with a stranger.",
              "have the notion of the calling = find the idea of a vocation / true purpose fascinating or meaningful (calling = life’s ‘meant to’ path).",
              "his family was crawling with nuns = humorous hyperbole: the family was full of nuns (crawling with = overflowing with).",
              "it wasn’t too much of a leap = the step wasn’t huge / surprising — a natural jump from A to B.",
              "we just hit it off = instant chemistry — we got on immediately.",
              "cause quite a stir = create a lot of talk / fuss / media attention.",
            ],
            examples: [
              "FELLOW — fellow smoker · fellow student · fellow worker · my fellows in…",
              "We bonded as fellow smokers outside the door.",
              "SPARE ONE — Do you have a spare one? · a spare cigarette / lighter · got a spare…?",
              "Do you have a spare one?",
              "CALLING — the notion of the calling · find your calling · follow a calling · a calling that demands sacrifice.",
              "He finds the notion of the calling fascinating.",
              "CRAWLING WITH — crawling with nuns · crawling with meetings · the flat is crawling with plants.",
              "His family was literally crawling with nuns.",
              "LEAP — it wasn’t too much of a leap · a huge leap · a leap into something new.",
              "It wasn’t too much of a leap — given the family.",
              "HIT IT OFF — we just hit it off · didn’t hit it off · hit it off within five minutes.",
              "We just hit it off.",
              "CAUSE A STIR — cause quite a stir · caused a stir · going to cause quite a stir.",
              "The donation is going to cause quite a stir.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit (don’t force every line).",
            starters: [
              "Do you have a spare one? — it’s easier because…",
              "My excuse to leave is…",
              "My fellows right now are…",
              "It wasn’t too much of a leap because…",
              "We just hit it off…",
              "That would cause quite a stir…",
            ],
            questions: [
              {
                q: "Ice-breaker habits: Asking for a cigarette (“Do you have a spare one?”) or a lighter is a classic way to start a conversation with a stranger. Why do you think people often find it easier to bond over shared bad habits or flaws rather than healthy activities?",
                examples: [
                  "Flaws feel honest — no performance.",
                  "Fellow smoker = instant club membership.",
                  "Healthy hobbies can feel competitive or smug.",
                  "A spare cigarette is a tiny shared confession.",
                ],
              },
              {
                q: "The Escape Route: Both Fleabag and the Priest use smoking as an excuse to escape a stressful family dinner. What is your “excuse” when you desperately need to leave an awkward social situation or a boring meeting?",
                examples: [
                  "Phone call / WhatsApp ‘emergency’.",
                  "Need some air / a cigarette / the bathroom.",
                  "Dog / parking meter / early start tomorrow.",
                  "I just disappear to the kitchen and stay there.",
                ],
              },
              {
                q: "The “Fellow” Concept: We use the word “fellow” to describe someone who shares our situation (fellow student, fellow worker). Who do you consider your “fellows” in life right now? People who share your hobbies, your career struggles, or your lifestyle?",
                examples: [
                  "Fellow students / colleagues in the same mess.",
                  "Fellow parents / freelancers / night owls.",
                  "People who share the struggle more than the hobby.",
                  "My fellow smokers — or ex-smokers — still count.",
                ],
              },
              {
                q: "Finding the Calling: The Priest finds the notion of the calling fascinating. Do you believe that every person has a specific “calling” (a perfect job or purpose) in life, or do we just choose a career based on practicality and money?",
                examples: [
                  "There’s a calling — you feel it when it fits.",
                  "Mostly practicality and money, then meaning later.",
                  "Calling is romantic; bills are real.",
                  "Some people have one; others build purpose over time.",
                ],
              },
              {
                q: "Passion vs. Duty: Claire is ultra-efficient at her corporate job, but she is stressed. The Priest has a “calling” but struggles with his human desires. What is better: having a quiet, well-paid job that you are just good at, or following a “calling” that demands personal sacrifices?",
                examples: [
                  "Quiet well-paid — sacrifice costs too much.",
                  "Calling — otherwise you live half-asleep.",
                  "Depends on the season of life.",
                  "Best: good enough pay + enough meaning — rare.",
                ],
              },
              {
                q: "Fascinating concepts: What other notions or ideas about human life do you find fascinating? (e.g., the notion of true love, the notion of destiny, or the notion of success).",
                examples: [
                  "The notion of true love / destiny.",
                  "The notion of success — who defines it?",
                  "Free will vs luck.",
                  "The notion of a calling — same fascination as the Priest.",
                ],
              },
              {
                q: "The “Family Leap”: The Priest says becoming a priest wasn’t too much of a leap because his family was crawling with nuns. How much did your family influence your career choice? Did you follow in your parents’ footsteps, or was your career a huge “leap” into something completely new for your family?",
                examples: [
                  "Followed footsteps — it wasn’t too much of a leap.",
                  "Huge leap — nobody in my family does this.",
                  "Soft influence: values, not the exact job.",
                  "I rebelled first, then circled back somehow.",
                ],
              },
              {
                q: "Hyperbole in Speech: He uses the funny expression “literally crawling with nuns.” What is something your life or your house is literally crawling with right now? (e.g., “My schedule is crawling with meetings”, “My flat is crawling with plants”).",
                examples: [
                  "My schedule is crawling with meetings.",
                  "My flat is crawling with plants / laundry / cables.",
                  "My phone is crawling with unread chats.",
                  "My week is crawling with deadlines.",
                ],
              },
              {
                q: "Family Background: If a child grows up in a family of doctors, artists, or military officers, is it easier or harder for them to find their own true calling?",
                examples: [
                  "Easier — the path is modelled; not too much of a leap.",
                  "Harder — expectation crowds out your own calling.",
                  "Easier to start, harder to choose freely.",
                  "Depends if the family allows a leap sideways.",
                ],
              },
              {
                q: "Do you believe in “instant chemistry” between friends or partners? Have you ever met a stranger and hit it off with them within the first five minutes?",
                examples: [
                  "Yes — we just hit it off.",
                  "Rare, but unforgettable when it happens.",
                  "I need more than five minutes — slow burn.",
                  "Instant chemistry with friends more than partners.",
                ],
              },
              {
                q: "The Art of Introduction: Do you like introducing your friends from different social circles to each other? Has it ever happened that they didn’t hit it off and it became awkward for you?",
                examples: [
                  "I love mixing circles — when they hit it off, magic.",
                  "Awkward when they don’t — I become the translator.",
                  "I stopped forcing it after one disaster.",
                  "I introduce carefully — only if I sense a fellow vibe.",
                ],
              },
              {
                q: "Charity vs. PR: The Godmother’s donation is going to cause quite a stir. Do you think modern celebrities and influencers do charity work out of pure kindness, or is it always a calculated move to cause a stir and get media attention?",
                examples: [
                  "Often PR — cause quite a stir on purpose.",
                  "Mix: real help + camera ready.",
                  "Pure kindness exists — quieter, less viral.",
                  "If the money helps, motive is secondary — fair enough?",
                ],
              },
              {
                q: "Causing a Stir: What was the last event, news story, or celebrity scandal in your country that caused quite a stir? Why do people love discussing things that cause a stir?",
                examples: [
                  "Last scandal / election / viral story…",
                  "People love the drama — shared gossip = bonding.",
                  "Stir gives a break from ordinary life.",
                  "We feel ‘in the know’ when we discuss it.",
                ],
              },
              {
                q: "Anonymity: If you donated a huge amount of money to a good cause, would you prefer to do it completely anonymously or publicly so that everyone knows about your good deed? Why?",
                examples: [
                  "Anonymously — kindness without the stir.",
                  "Publicly — to inspire others / normalise giving.",
                  "Quietly tell close people, not the media.",
                  "Depends on the cause — some need the stir for awareness.",
                ],
              },
              {
                q: "Taboos in Conversation: If someone dropped a bomb like that during a formal family dinner in your culture, how would people react? Would they laugh, freeze, or change the subject immediately?",
                examples: [
                  "Freeze — then change the subject.",
                  "Nervous laugh, then silence.",
                  "Someone would scold them at the table.",
                  "Depends on the family — some live for the stir.",
                ],
              },
              {
                q: "Stereotypes & Coincidences: The Priest is aware of the stereotypes surrounding his profession. Have you ever experienced a situation where a coincidence in your life perfectly matched a well-known stereotype or joke?",
                examples: [
                  "Yes — and everyone laughed: fair enough.",
                  "I walked right into the stereotype once.",
                  "I fight the stereotype on purpose.",
                  "Coincidence made the joke write itself.",
                ],
              },
            ],
          },
        },
        {
          id: "slug-it-over",
          label: "Slug it over",
          teacher:
            "Clip · people slug it over (wedding planning). Cool phrase → talk: modern weddings as stress, gift etiquette, events that feel like work.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "slug it over",
          ],
          watch: {
            videoUrl: "media/s02e01/05-wedding-gifts.mp4",
            note:
              "People slug it over… · wedding planning as hard graft · gifts or presence?",
          },
          context: {
            tone: "Lexical · put heavy effort into planning / details",
            meanings: [
              "slug it over (something) = put a lot of hard, grinding effort into the details (informal; close to slog away at / sweat over).",
              "people slug it over = they work themselves into the ground organising it (here: a wedding).",
            ],
            examples: [
              "SLUG IT OVER — slug it over the details · people slug it over · slug over the planning / the guest list.",
              "People slug it over weddings until nobody’s having fun.",
              "We really had to slug it over the move — boxes, deposit, timing.",
              "She’s slugging it over every place card and playlist.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit (don’t force every line).",
            starters: [
              "People slug it over weddings because…",
              "Presence is enough when…",
              "The event I really slug it over is…",
            ],
            questions: [
              {
                q: "The Stepmother feels that planning a wedding is such a hard job (“people slug it over”), that the couple shouldn’t even be expected to give or receive gifts. Do you agree that modern weddings have become too stressful and complicated? Is it a celebration or just hard work?",
                examples: [
                  "Too stressful — more project than party.",
                  "Still a celebration if you keep it small.",
                  "People slug it over Instagram moments, not the marriage.",
                  "Hard work for the planners; guests just show up and smile.",
                ],
              },
              {
                q: "Gift Etiquette: What is the most ridiculous or awkward rule about wedding gifts you have ever heard of? Should guests always bring expensive presents, or is their presence enough?",
                examples: [
                  "Registry only / no cash / must match the table cost…",
                  "Presence is enough — gifts are optional kindness.",
                  "In my culture, an envelope is expected — awkward if you skip it.",
                  "Expensive presents feel like a ticket price — no thanks.",
                ],
              },
              {
                q: "The Concept of “Slugging it over” something: Think about big events (like moving to a new flat, organizing a big birthday party, or planning a trip). What is the one event where you really have to slug it over the details, and it feels more like work than fun?",
                examples: [
                  "Moving flat — I slug it over every box and deadline.",
                  "Big birthday / wedding — guest list hell.",
                  "A trip with a group — flights, tastes, moods.",
                  "Work events — I slug it over slides more than the day itself.",
                ],
              },
            ],
          },
        },
        {
          id: "jump-on-that-request",
          label: "Jump on that request",
          teacher:
            "Clip · ‘I know a waitress who would jump on that request.’ Cool phrase → talk: eager / needy service, what great hospitality feels like, Fleabag’s waitress energy.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "a needy waitress",
            "jump on that request",
            "I know a waitress who would jump on that request",
          ],
          watch: {
            videoUrl: "media/s02e01/06-needy-waitress.mp4",
            note:
              "A needy waitress · Oh, no, but I know a waitress who would jump on that request.",
          },
          context: {
            tone: "Lexical · seize an opportunity / over-eager service energy",
            meanings: [
              "a needy waitress = a server who seems desperate for approval / tips / connection — keen in a way that feels emotionally hungry, not just professional.",
              "jump on that request = grab the chance immediately — say yes fast, maybe too eagerly (can sound keen… or needy).",
              "I know a waitress who would jump on that request = dry / cutting: there’s someone (the café waitress) who’d leap at any ask — keen to please, almost desperate.",
            ],
            examples: [
              "NEEDY — a needy waitress · needy for attention / approval · don’t be needy · comes across as needy.",
              "She isn’t rude — she’s a needy waitress who jumps on every ask.",
              "JUMP ON — jump on that request · jump on the opportunity · jump on every ask · don’t jump on it too hard.",
              "She’d jump on that request before you finish the sentence.",
              "Good service jumps on what you need — without hovering.",
              "I know a waitress who would jump on that request.",
              "He jumps on every customer comment like it’s a job interview.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit (don’t force every line).",
            starters: [
              "A needy waitress is someone who…",
              "She’d jump on that request because…",
              "The best service feels like…",
              "Needy service is when…",
              "In Fleabag, the waitress…",
            ],
            questions: [
              {
                q: "In Fleabag, someone says: “Oh, no, but I know a waitress who would jump on that request.” What energy do you hear — helpful, ambitious, or a bit needy? How does that land next to Fleabag’s café / waitress world?",
                examples: [
                  "Helpful — she’ll do anything for the guest.",
                  "Needy — she needs to be chosen / useful.",
                  "Ambitious — every request is a chance to impress.",
                  "In the show it cuts: the waitress is eager in a way that feels raw, not polished hospitality.",
                ],
              },
              {
                q: "Service culture: What’s the difference between a waiter/waitress who jumps on every request in a good way — and one who tries too hard? When does “keen” become uncomfortable?",
                examples: [
                  "Good: anticipates, then gives you space.",
                  "Too hard: refills every 30 seconds, forced chat, never leaves.",
                  "Keen becomes needy when they need your approval more than you need the water.",
                  "Best: jump on the request once — then disappear until you need them.",
                ],
              },
              {
                q: "What is the best service you’ve ever had — restaurant, café, hotel, or shop? What did they do (or not do) that made it feel perfect?",
                examples: [
                  "They remembered my order / name without performing.",
                  "Fast when I was in a rush; slow and warm when I wanted to stay.",
                  "They jumped on the request — then trusted me to signal next.",
                  "No script, no fake smile — just competence and kindness.",
                ],
              },
              {
                q: "Have you ever worked in service (café, shop, hotel) or dealt with very “try-hard” staff? Is jumping on every request a survival skill in bad tips / unstable jobs — or a personality thing?",
                examples: [
                  "Survival — tips and managers reward the jump.",
                  "Personality — some people need to be needed.",
                  "Both: the job trains you to jump; burnout makes it look needy.",
                  "Fleabag’s waitress energy = money + loneliness + wanting to matter.",
                ],
              },
            ],
          },
        },
        {
          id: "chunk-of-change",
          label: "Chunk of change · pay problems away",
          teacher:
            "Clip · a chunk of change · I’d kill for one of those · you can’t pay your problems away. Cool phrases → talk: gift debt, money vs therapy, desire, what money can’t fix.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "a chunk of change",
            "I’d kill for one of those",
            "You can’t pay your problems away",
          ],
          watch: {
            videoUrl: "media/s02e01/07-bedroom-present.mp4",
            note:
              "A chunk of change · I’d kill for one of those · You can’t pay your problems away.",
          },
          context: {
            tone: "Lexical · serious money + intense want + money doesn’t heal everything",
            meanings: [
              "a chunk of change = a large amount of money (informal).",
              "I’d kill for one of those = I’d do almost anything to have it (hyperbole for strong desire — not literal).",
              "You can’t pay your problems away = money won’t erase the real issue (guilt, grief, relationships, mental health).",
            ],
            examples: [
              "CHUNK OF CHANGE — a chunk of change · that costs a chunk of change · save up a chunk of change.",
              "That wedding gift was a real chunk of change.",
              "I’D KILL FOR — I’d kill for one of those · I’d kill for a quiet weekend · I’d kill for that job.",
              "I’d kill for one of those.",
              "PAY … AWAY — you can’t pay your problems away · you can’t buy your way out of… · money doesn’t fix…",
              "You can’t pay your problems away.",
              "Therapy isn’t a chunk of change that deletes the past — it’s work.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit (don’t force every line).",
            starters: [
              "In my culture a gift means…",
              "I’d kill for one of those if…",
              "You can’t pay your problems away because…",
              "Psychotherapy and money…",
            ],
            questions: [
              {
                q: "Wedding gifts and family presents often come with hidden expectations. What is the unspoken etiquette of giving gifts in your culture? Is a present ever truly “free,” or does it always create a social debt?",
                examples: [
                  "Never truly free — you owe a thank-you, a return gift, loyalty.",
                  "Some gifts are free in spirit; family ones often aren’t.",
                  "A chunk of change creates a bigger debt than a small token.",
                  "Presence over presents — but envelopes still whisper expectation.",
                ],
              },
              {
                q: "I’d kill for one of those: When was the last time you wanted something so badly you could say that (a gift, a trip, a job, a break)? Was it worth the price — money, time, or pride?",
                examples: [
                  "I’d kill for one of those — then I got it and felt empty.",
                  "Still chasing it — a chunk of change away.",
                  "I wanted rest more than the object.",
                  "Hyperbole: I wouldn’t kill — but I’d stretch for it.",
                ],
              },
              {
                q: "You can’t pay your problems away: Do you agree? What problems look like they have a price tag (debt, housing, healthcare) — and which ones money barely touches (loneliness, shame, family tension)?",
                examples: [
                  "Agree — cash helps logistics, not the feeling.",
                  "Some problems are expensive to ignore; money buys time / help.",
                  "You can buy comfort; you can’t buy a clean conscience.",
                  "A chunk of change reduces stress — it doesn’t rewrite the story.",
                ],
              },
              {
                q: "Psychotherapy: Is paying for therapy a smart way to invest a “chunk of change,” or do some people treat sessions like a product — hoping to pay their problems away without doing the hard work between appointments?",
                examples: [
                  "Smart investment — guided work, not magic.",
                  "Some hope the invoice alone will heal them.",
                  "I’d kill for affordable therapy where I live.",
                  "You can’t pay your problems away — but you can pay for tools and honesty.",
                ],
              },
            ],
          },
        },
        {
          id: "youve-been-ages",
          label: "You’ve been ages · jump ship",
          teacher:
            "Clip · you’ve been ages · sanitary / sturdy hand towels · jump ship · inexplicable reason · probably · ectopic · she got her spotlight. Cool phrases → short talk where they fit; handle medical / private topics gently.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "you’ve been ages",
            "sanitary towels",
            "sturdy hand towels",
            "jump ship",
            "for some inexplicable reason",
            "probably",
            "ectopic",
            "she got her spotlight",
          ],
          watch: {
            videoUrl: "media/s02e01/08-she-got-her-spotlight.mp4",
            note:
              "You’ve been ages · sanitary towels · sturdy hand towels · jump ship · for some inexplicable reason · probably · ectopic · she got her spotlight.",
          },
          context: {
            tone: "Lexical · waiting forever + bathroom Brit English + leave a situation + dry mystery + medical bluntness + attention",
            meanings: [
              "you’ve been ages = you’ve taken a very long time (BrE complaint / tease — where were you?).",
              "sanitary towels = menstrual pads (BrE; AmE often sanitary pads / pads).",
              "sturdy hand towels = strong, thick towels for drying hands — comic contrast with the more intimate ‘sanitary towels’.",
              "jump ship = leave a job / relationship / situation suddenly (like leaving a boat).",
              "for some inexplicable reason = I don’t know why — it makes no sense (dry / ironic).",
              "probably = hedging guess — softens a claim (dry Fleabag energy when it lands like a shrug).",
              "ectopic = medical: an ectopic pregnancy (outside the womb) — blunt clinical word in an awkward social moment.",
              "she got her spotlight = she finally got the attention / moment centre-stage (can be sincere or cutting).",
            ],
            examples: [
              "AGES — you’ve been ages · it took ages · ages ago · I waited ages.",
              "You’ve been ages — what happened in there?",
              "TOWELS — sanitary towels · sturdy hand towels · hand towel · tea towel.",
              "She said sanitary towels; someone heard sturdy hand towels.",
              "JUMP SHIP — jump ship · jumping ship · ready to jump ship.",
              "If it gets worse, I’ll jump ship.",
              "INEXPLICABLE — for some inexplicable reason · for reasons I can’t explain.",
              "For some inexplicable reason, I stayed.",
              "PROBABLY — probably · yeah, probably · probably not.",
              "She’s late — traffic, probably.",
              "ECTOPIC — ectopic pregnancy · (keep clinical; don’t joke lightly).",
              "SPOTLIGHT — she got her spotlight · in the spotlight · steal the spotlight.",
              "She got her spotlight — finally, or unfortunately?",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit. Soft landing on medical / body topics.",
            starters: [
              "You’ve been ages — I was…",
              "I almost jumped ship when…",
              "For some inexplicable reason…",
              "She got her spotlight when…",
            ],
            questions: [
              {
                q: "You’ve been ages: When someone takes forever in the bathroom / on a call / getting ready, how do you react — joke, get annoyed, or wait quietly?",
                examples: [
                  "I knock: you’ve been ages!",
                  "I wait quietly and stew.",
                  "I joke — sturdy hand towels? what are you doing in there?",
                  "Depends who it is — partner vs stranger.",
                ],
              },
              {
                q: "Jump ship: Have you ever jumped ship from a job, a project, a party, or a relationship? What was the tipping point?",
                examples: [
                  "Yes — one meeting too many.",
                  "I stayed too long; should have jumped ship earlier.",
                  "For some inexplicable reason I stayed.",
                  "Probably fear kept me — then I left overnight.",
                ],
              },
              {
                q: "For some inexplicable reason: What’s something you keep doing even though it makes no sense on paper?",
                examples: [
                  "I check my phone for some inexplicable reason every two minutes.",
                  "I stay in chats / jobs that drain me.",
                  "Probably habit, not logic.",
                  "Love / guilt / hope — inexplicable, but real.",
                ],
              },
              {
                q: "She got her spotlight: Do you like being in the spotlight, or do you prefer the edge of the room? When did someone you know finally get their spotlight — and how did it feel to watch?",
                examples: [
                  "I hate the spotlight — give it to someone else.",
                  "I want it sometimes; then I freeze.",
                  "She got her spotlight and it was overdue.",
                  "Spotlight can be a gift or a trap — depends who’s watching.",
                ],
              },
            ],
          },
        },
      ],
      finale: {
        prompt:
          "A family celebration that went sideways — intrigue, tension, one unexpected person in the room. Use at least 4 tape phrases.",
      },
      homework: {
        note: "Shadow 3–5 lines from tonight’s beats · 3 takes each.",
      },
    },
    {
      id: "s02e02",
      season: 2,
      num: 2,
      title: "Episode 2 · Counselling",
      icon: "💬",
      tagline: "Uncomfortable truth · Claire’s news · somewhere unexpected",
      synopsis:
        "A counselling session elicits an uncomfortable truth from Fleabag, and a chat with Claire brings some unwelcome news.",
      beats: [
        {
          id: "gives-me-some-edge",
          label: "Gives me some edge",
          teacher:
            "Bit 1 · Counselling. Cool phrase: gives me some edge = a dash of spice / перчинка (look, vibe, confidence — not ‘sharp advantage’). Discussion: what makes someone magnetic vs just ‘nice’.",
          blocks: ["watch", "context", "speak"],
          phrases: ["gives me some edge"],
          watch: {
            videoUrl: "media/s02e02/01-gives-me-some-edge.mp4",
            note:
              "gives me some edge · has an edge · a bit of an edge · that look / vibe gives him some edge.",
          },
          context: {
            tone: "Lexical · ‘edge’ as spice / перчинка — look, vibe, attitude",
            meanings: [
              "gives me / someone some edge = adds a dash of spice / sharpness (перчинка) — a look, vibe, or attitude that makes a person more interesting, not just ‘nice’.",
              "have an edge / a bit of an edge = carry that same quality — slightly dangerous, witty, or unpolished in an attractive way.",
            ],
            examples: [
              "SOME EDGE — gives me some edge · has an edge · a bit of an edge · that look / vibe gives him some edge.",
              "The beard gives him some edge — not dangerous, just a dash of spice.",
              "She’s kind, but that dry humour gives her some edge.",
              "I wanted a haircut that would give me some edge.",
              "He’s stable on paper — but something about him gives me some edge.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit (don’t force every line).",
            starters: [
              "That look / vibe gives me some edge because…",
              "Having an edge is more about… than…",
              "For me, a bit of an edge means…",
              "Stability is appealing, but…",
            ],
            questions: [
              {
                q: "What comes to your mind when you hear that someone has “an edge”? Is it about their appearance, behavior, or inner confidence?",
                examples: [
                  "Appearance first — a look that isn’t too polished.",
                  "Behavior — dry humour, not people-pleasing.",
                  "Inner confidence — they don’t need to be liked by everyone.",
                  "A mix: the spice is attitude; clothes just advertise it.",
                ],
              },
              {
                q: "Can you think of a celebrity or a fictional character whose “edge” makes them incredibly charming? (e.g., Johnny Depp, Tyler Durden, Thomas Shelby)",
                examples: [
                  "Thomas Shelby — quiet danger + control.",
                  "Tyler Durden — chaos as charisma (toxic, still magnetic on screen).",
                  "Johnny Depp (Jack Sparrow era) — messy, witty, unpredictable.",
                  "Someone closer: a musician / actor with a look that gives them some edge.",
                ],
              },
              {
                q: "For men, what details usually add that “spice” or “edge” to their look? Is it a beard, tattoos, a leather jacket, or maybe a specific perfume?",
                examples: [
                  "Beard / slightly undone hair — not too groomed.",
                  "Tattoos or a leather jacket — classic ‘some edge’ shortcuts.",
                  "Perfume / voice / posture can do more than clothes.",
                  "One detail is enough; overdoing it looks like a costume.",
                ],
              },
              {
                q: "Have you ever deliberately changed your look or behavior to give yourself “some edge” or to surprise people?",
                examples: [
                  "Yes — haircut, clothes, or a sharper way of speaking.",
                  "I tried an ‘edge’ look and it felt fake — I dropped it.",
                  "Not the look: I stopped over-explaining / people-pleasing.",
                  "I wanted to surprise people at work / on a date — it gave me some edge for a week.",
                ],
              },
              {
                q: "Do you agree that a man becomes more attractive if he has a bit of a “bad boy” vibe, or is stability more appealing nowadays?",
                examples: [
                  "A bit of edge is attractive; a real bad boy is exhausting.",
                  "Nowadays stability wins — drama is expensive.",
                  "Charming edge + reliable core — that’s the mix.",
                  "Depends on age: twenties want spark; later you want someone who shows up.",
                ],
              },
            ],
          },
        },
        {
          id: "pay-in-instalments",
          label: "Pay in instalments",
          teacher:
            "Bit 2 · Counselling / guilt money. Fleabag tries to pay him back in instalments — small payments over time. Cool phrase → talk: owing friends, refusing payback, save-up vs instalments.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "pay in instalments",
            "pay him back in instalments",
          ],
          watch: {
            videoUrl: "media/s02e02/02-pay-in-instalments.mp4",
            note:
              "pay in instalments · pay him back in instalments · I’ll pay you back in instalments.",
          },
          context: {
            tone: "Lexical · repay in small chunks over time (BrE instalments · AmE installments)",
            meanings: [
              "pay in instalments = pay for something in regular parts over time, not all at once (BrE spelling; AmE: installments).",
              "pay someone back in instalments = return borrowed money in small amounts across weeks or months — often when you feel guilty or can’t afford a lump sum.",
            ],
            examples: [
              "PAY IN INSTALMENTS — pay in instalments · pay for it in instalments · buy something in instalments · monthly instalments.",
              "I bought the laptop in instalments — twelve months, no interest.",
              "PAY … BACK IN INSTALMENTS — pay him back in instalments · pay her back in instalments · I’ll pay you back in instalments.",
              "She tried to pay him back in instalments because of her guilt.",
              "I owe you — can I pay you back in instalments?",
              "SAVE UP VS INSTALMENTS — save up and buy it outright · comfortable buying in instalments · pay immediately / pay over time.",
              "I’d rather save up than live on instalments.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit (don’t force every line).",
            starters: [
              "Fleabag tries to pay him back in instalments because…",
              "I feel uncomfortable owing money when…",
              "I’d rather save up than buy in instalments because…",
              "I once refused to take money back from a friend when…",
            ],
            questions: [
              {
                q: "Fleabag tries to pay him back in instalments because of her guilt. Why do we often feel uncomfortable when we owe someone money, even a small amount or to a friend?",
                examples: [
                  "It changes the balance — friend becomes creditor.",
                  "Guilt — you feel you’re a burden, even for coffee money.",
                  "Small debt lingers in your head longer than the cash.",
                  "You avoid them / overcompensate until it’s cleared.",
                ],
              },
              {
                q: "Have you ever refused to take money back from a friend? Why?",
                examples: [
                  "Yes — it was a gift in disguise / not worth the awkwardness.",
                  "They needed it more than I did.",
                  "I wanted to feel generous — or I didn’t want to seem petty.",
                  "No — I always take it back; debt on the table feels cleaner.",
                ],
              },
              {
                q: "Do you prefer to save up and buy things immediately, or are you comfortable buying things in instalments?",
                examples: [
                  "Save up — I hate owing the bank or the shop.",
                  "Instalments OK for big items — phone, furniture — if the rate is zero.",
                  "Depends: essentials now, luxuries only when I can pay outright.",
                  "Instalments feel fine until one month you’re short — then stress.",
                ],
              },
            ],
          },
        },
        {
          id: "sorry-about-all-the-tat",
          label: "Sorry about all the tat",
          teacher:
            "Bit 3 · Counselling. Sorry about all the tat = apology for clutter / junk on display. I gathered that = I worked it out from clues (rings, soaking wet). Tat + reading people → discussion.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "Sorry about all the tat",
            "I gathered that",
          ],
          watch: {
            videoUrl: "media/s02e02/03-tat-and-gathered.mp4",
            note:
              "Sorry about all the tat. · I gathered that · Yeah, I gathered that from the rings.",
          },
          context: {
            tone: "Lexical · BrE tat (clutter / junk) + I gathered that (figured it out from clues)",
            meanings: [
              "tat (BrE, informal) = cheap clutter / junk / sentimental odds and ends — souvenirs, old tickets, postcards, knick-knacks you don’t really need.",
              "Sorry about all the tat = sorry for the mess of stuff here — self-aware apology for clutter on show.",
              "I gathered that = I worked it out / figured it out from what I saw or heard (not ‘physically collected’).",
            ],
            examples: [
              "TAT — all the tat · a bit of tat · useless tat · sorry about all the tat.",
              "Sorry about all the tat — the flat is full of souvenirs and old tickets.",
              "I GATHERED THAT — I gathered that · Yeah, I gathered that · I gathered that from… · I gathered that because…",
              "Are they married? — Yeah, I gathered that from the rings.",
              "It’s raining. — Yeah, I gathered that because you’re soaking wet.",
              "I gathered that you’re tired because you keep checking your phone.",
              "I gathered that this meeting would run long — nobody had an agenda.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit (don’t force every line).",
            starters: [
              "Sorry about all the tat — I keep…",
              "I’m more of a maximalist / minimalist because…",
              "Yeah, I gathered that from…",
              "I gathered that you… because…",
            ],
            questions: [
              {
                q: "Are you a maximalist or a minimalist? Do you keep a lot of “tat” (souvenirs, old tickets, postcards) at home, or do you throw everything away?",
                examples: [
                  "Maximalist — every ticket / postcard tells a story.",
                  "Minimalist — tat becomes dust; I keep photos, not objects.",
                  "In between: one shelf of tat, rest is clean.",
                  "I throw away fast — then regret one souvenir.",
                ],
              },
              {
                q: "What is the most useless piece of “tat” you’ve ever bought or received as a gift?",
                examples: [
                  "A novelty mug / fridge magnet / conference freebie.",
                  "Gift tat — polite smile, then into a drawer.",
                  "I bought it on holiday — never looked at it again.",
                  "Still have it — useless but it makes me laugh.",
                ],
              },
              {
                q: "Look at the person sitting next to you (or across from you). What is one thing you can “gather” about them just by looking at their appearance, body language, or clothes? Use the phrase: “I gathered that you… because…”",
                examples: [
                  "I gathered that you’re cold because you’re hugging your arms.",
                  "I gathered that you had a long day because your bag is on the floor.",
                  "I gathered that you like detail because of your notebook / watch.",
                  "Hard to say out loud — keep it kind, not creepy.",
                ],
              },
              {
                q: "When you meet someone for the first time on a date or a business meeting, what are the subtle red flags or clues where you think: “Yeah, I gathered that this person is trouble”?",
                examples: [
                  "They trash-talk the ex / the last job in minute one.",
                  "Phone on the table, eyes on the screen — I gathered that I’m not the focus.",
                  "Too much charm, zero questions back — performative.",
                  "Business: vague on money / deadlines — I gathered that this will slip.",
                ],
              },
            ],
          },
        },
        {
          id: "guinea-pig-cafe",
          label: "Guinea-pig cafe",
          teacher:
            "Bit 4 · Counselling / cafe scene. Discussion only — no cool-words tape (you didn’t supply target phrases for this beat).",
          blocks: ["watch"],
          phrases: [],
          watch: {
            videoUrl: "media/s02e02/04-chatty-wednesday.mp4",
            note:
              "Café scene · themed café · ideal atmosphere · alone in public · Slow/Chatty Lanes.",
          },
          speak: {
            mission:
              "Personal English · café atmosphere, themed spaces, loneliness in public. No phrase checklist — answer the questions.",
            starters: [
              "My ideal café atmosphere is…",
              "If I opened a themed café, it would be…",
              "I like being alone in a busy café because…",
              "Slow/Chatty Lanes would / wouldn’t work here because…",
            ],
            questions: [
              {
                q: "What is your ideal atmosphere for a café? Do you like it quiet and cozy, or busy and full of people?",
                examples: [
                  "Quiet and cozy — laptop, no small talk.",
                  "Busy — energy, anonymity, people-watching.",
                  "Depends on the day: work mode vs social mode.",
                  "Cozy but not dead — a little buzz, not a club.",
                ],
              },
              {
                q: "If you could open your own themed café (like my guinea-pig café), what theme would you choose?",
                examples: [
                  "Cats / books / board games / plants.",
                  "Something ridiculous but memorable — guinea pigs, retro VHS.",
                  "No theme — just perfect coffee and light.",
                  "A ‘slow talk’ café — no Wi‑Fi, conversation encouraged.",
                ],
              },
              {
                q: "Cafés are full of people, yet many people come here to be alone. Why do you think we like being alone together in public places?",
                examples: [
                  "Company without obligation — humans nearby, no performance.",
                  "Less lonely than an empty flat; more free than hosting.",
                  "Background noise soothes — you’re not the only one awake at 11 p.m.",
                  "Public alone time feels safer / more normal than hiding at home.",
                ],
              },
              {
                q: "In some countries, supermarkets and cafés now have ‘Slow/Chatty Lanes’ for lonely people to talk to staff. Do you think we need this in our city?",
                examples: [
                  "Yes — loneliness is real; a small chat at checkout helps.",
                  "Nice idea, but staff aren’t therapists — training matters.",
                  "Cultural fit: some cities want speed, not chat.",
                  "We need it somewhere — maybe not every lane, but an option.",
                ],
              },
            ],
          },
        },
        {
          id: "feel-rotten",
          label: "Feel rotten · Just brutal",
          teacher:
            "Bit 5 · Counselling / Godmother dinner. Cool phrases only: feel rotten · don’t make a big deal out of this · brutal · just brutal. Discussion: invasive questions, polite torture, performing normal at family events.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "feel rotten",
            "don't make a big deal out of this",
            "brutal, just brutal",
          ],
          watch: {
            videoUrl: "media/s02e02/05-feel-rotten.mp4",
            note:
              "feel rotten · don't make a big deal out of this · brutal · just brutal.",
          },
          context: {
            tone: "Lexical · feeling awful inside + downplaying pain + brutal (here: emotionally crushing, not physical)",
            meanings: [
              "feel rotten = feel awful / sick inside — morally, emotionally, physically drained (BrE informal).",
              "don't make a big deal out of this = let's not treat this as important / dramatic — often said while pushing someone to talk anyway.",
              "brutal / just brutal = here: emotionally crushing — polite questions that feel like torture, not ‘violent’.",
            ],
            examples: [
              "FEEL ROTTEN — feel rotten · I feel rotten · feeling rotten inside.",
              "I feel rotten, but I have to sit here and smile.",
              "DON'T MAKE A BIG DEAL OUT OF THIS — don't make a big deal out of this · let's not make a big deal out of this.",
              "Let's not make a big deal out of this — and then they keep asking.",
              "BRUTAL — brutal · just brutal · that's brutal · polite but brutal.",
              "Her non-stop questioning was just brutal.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit (don’t force every line).",
            starters: [
              "I feel rotten when…",
              "Let's not make a big deal out of this — but…",
              "That was brutal because…",
              "At family events I stay / walk away because…",
            ],
            questions: [
              {
                q: "Some topics—like a miscarriage or a deeply personal trauma—are incredibly vulnerable. Most people would never discuss them at a dinner table. Why do you think people like the Godmother cannot stop asking questions about things that are clearly none of their business? Why do some individuals feel entitled to touch someone else's open wound?",
                examples: [
                  "Curiosity dressed as care — they want the story, not the person.",
                  "Power — knowing your wound gives them leverage at the table.",
                  "They can't sit with silence — so they poke.",
                  "Entitlement: family = they think everything is shared.",
                ],
              },
              {
                q: "When Fleabag is forced to talk about something so private, every word feels like torture. In this situation, the Godmother's polite, non-stop questioning actually becomes brutal. When someone forces you to talk about your pain while trying to downplay it ('let's not make a big deal out of this'), how do you protect yourself without breaking down or starting a fight?",
                examples: [
                  "One-line answer + redirect: “I'm OK — how's the food?”",
                  "Bathroom / phone / “need air” — exit without a speech.",
                  "Name it once: “I'd rather not discuss this here.”",
                  "Grey rock — flat, boring replies until they stop.",
                ],
              },
              {
                q: "Fleabag feels completely rotten inside, but she has to sit there and endure the interrogation because it's a family event. Why do we often feel forced to look 'normal' and answer questions when we are mentally bleeding? Is it better to just walk away and shock everyone, or to stay and suffer through it for the sake of peace?",
                examples: [
                  "Stay — avoid scene, protect someone else, collect yourself first.",
                  "Walk — your peace matters more than their comfort.",
                  "Depends who gets hurt if you explode vs if you leave.",
                  "Performing normal is exhaustion — sometimes leaving is the honest option.",
                ],
              },
            ],
          },
        },
        {
          id: "press-charges",
          label: "Press charges · Talk him down",
          teacher:
            "Bit 6 · Counselling / Martin & lawyer. Cool phrases only (your list): press charges against you for assault · talk him down · spit guilty · want to be ahead of the game.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "press charges against you for assault",
            "talk him down",
            "spit guilty",
            "want to be ahead of the game",
          ],
          watch: {
            videoUrl: "media/s02e02/06-exceptional-legal-advice.mp4",
            note:
              "press charges against you for assault · talk him down · spit guilty · want to be ahead of the game.",
          },
          context: {
            tone: "Lexical · legal threat in the family · calming fury · legal prep",
            meanings: [
              "press charges against you for assault = formally accuse someone of assault through the police / courts — escalate a family hit into legal action.",
              "talk someone down = calm them when they’re furious — persuade them not to do something drastic.",
              "spit guilty = (line from the clip — keep as printed).",
              "want to be ahead of the game = prepare early so you’re not caught off guard — legal / worst-case planning before things explode.",
            ],
            examples: [
              "PRESS CHARGES — press charges against you for assault · press charges against someone · threaten to press charges.",
              "He wants to press charges against his sister-in-law for assault.",
              "TALK … DOWN — talk him down · talk her down · I tried to talk him down.",
              "I've tried to talk him down, but you did hit him.",
              "SPIT GUILTY — spit guilty · (as in the scene).",
              "AHEAD OF THE GAME — want to be ahead of the game · stay ahead of the game · get ahead of the game.",
              "The lawyer wants to be ahead of the game.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit (don’t force every line).",
            starters: [
              "Pressing charges in a family fight is…",
              "I tried to talk him down when…",
              "I want to be ahead of the game because…",
              "I'd rather wing it than…",
            ],
            questions: [
              {
                q: "Martin wants to press charges against his sister-in-law. Is it ever okay to involve the police or lawyers in family conflicts, or should families always solve their problems privately?",
                examples: [
                  "Sometimes yes — violence / safety isn’t ‘private’.",
                  "Lawyers make it worse — but so does silence.",
                  "Depends if someone is in danger or just angry.",
                  "Family myth: ‘we don’t involve outsiders’ — until someone does.",
                ],
              },
              {
                q: "Claire says: “I've tried to talk him down, but you did hit him.” Have you ever had to “talk someone down” when they were absolutely furious? What is your best strategy to calm an angry person?",
                examples: [
                  "Listen first — don’t mirror the volume.",
                  "Validate feeling, not the plan: “I get why you're angry, but…”",
                  "Remove audience — take them to another room.",
                  "Give time: “Not now — tomorrow we decide.”",
                ],
              },
              {
                q: "The lawyer wants to be “ahead of the game.” Are you a person who loves to prepare for the worst-case scenario in advance, or do you prefer to deal with things as they come?",
                examples: [
                  "Ahead of the game — documents, plan B, sleep better.",
                  "Wing it — over-preparing feels like borrowing trouble.",
                  "Mix: prepare for money / health, wing it for small drama.",
                  "Lawyer brain vs optimist brain — which wins depends on the crisis.",
                ],
              },
            ],
          },
        },
        {
          id: "blow-hot-and-cold",
          label: "Blow hot and cold",
          teacher:
            "Bit 7 · Counselling / psychologist. Cool phrase only: blow hot and cold. Discussion: therapy, edgy humour as shield, comfort vs brutal honesty.",
          blocks: ["watch", "context", "speak"],
          phrases: ["blow hot and cold"],
          watch: {
            videoUrl: "media/s02e02/07-blow-hot-and-cold.mp4",
            note: "blow hot and cold.",
          },
          context: {
            tone: "Lexical · blow hot and cold = switch between warm and cold / keen and distant",
            meanings: [
              "blow hot and cold = keep changing attitude — warm and interested one moment, distant or hostile the next (BrE idiom).",
            ],
            examples: [
              "BLOW HOT AND COLD — blow hot and cold · he blows hot and cold · she’s blowing hot and cold on the idea.",
              "Don't blow hot and cold — pick a lane.",
              "He blows hot and cold about therapy — shows up, then jokes it off.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit (don’t force every line).",
            starters: [
              "What's the point in psychologists if…",
              "I use humour when I'm hurting because…",
              "When I'm struggling I need someone who…",
              "They blow hot and cold when…",
            ],
            questions: [
              {
                q: "What's the point in psychologists if they don't give advice?",
                examples: [
                  "You want answers; they reflect questions back.",
                  "Advice can be wrong — space to find your own read.",
                  "Sometimes you need a witness, not a fixer.",
                  "Frustrating in the room; useful later when you connect the dots.",
                ],
              },
              {
                q: "In the psychologist's office, Fleabag tries to use her classic 'edgy' humor and quick jokes to look normal. But inside, she feels completely rotten. Why do we often try to act funny or cynical when we are actually deeply hurting? Is humor a healthy shield, or does it just stop us from getting real help?",
                examples: [
                  "Shield — if you laugh, nobody pokes the wound.",
                  "Cynicism = armour; underneath you're still bleeding.",
                  "Healthy sometimes — breaks tension, buys time.",
                  "Stops help when every serious moment becomes a bit.",
                ],
              },
              {
                q: "The psychologist doesn't play along with Fleabag’s games. She asks direct, almost brutal questions that force Fleabag to face the truth. When you are going through a hard time, what do you need more: someone who will gently comfort you and say 'let's not make a big deal out of this', or someone who will give you that brutal, shocking honesty?",
                examples: [
                  "Comfort first — then honesty when you're steady.",
                  "Brutal honesty — if it's kind and true, not performative.",
                  "Depends on the day: sometimes tea, sometimes a mirror.",
                  "‘Don't make a big deal’ can feel like dismissal — honesty can feel like care.",
                ],
              },
            ],
          },
        },
        {
          id: "birth-took-its-toll",
          label: "The birth took its toll",
          teacher:
            "Bit 8 · Counselling / Harry. Cool phrase only: the birth took its toll. Discussion: playing the victim when someone else’s life event should be centre stage.",
          blocks: ["watch", "context", "speak"],
          phrases: ["the birth took its toll"],
          watch: {
            videoUrl: "media/s02e02/08-you-have-a-fringe.mp4",
            note: "the birth took its toll.",
          },
          context: {
            tone: "Lexical · take its toll = leave someone exhausted / damaged (here: Harry centres his stress)",
            meanings: [
              "the birth took its toll = the childbirth left a heavy cost — usually on the person who gave birth; Harry twists it so the toll is on him.",
              "take its toll (on someone) = gradually wear someone down — stress, grief, lack of sleep, emotional damage.",
            ],
            examples: [
              "TAKE ITS TOLL — take its toll · took its toll · the birth took its toll · it's taking its toll on me.",
              "The birth took its toll on her — Harry makes it about him.",
              "Night shifts are taking their toll on him.",
              "The break-up took its toll — but he still made it her story.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit (don’t force every line).",
            starters: [
              "The birth took its toll — but he made it about…",
              "Some people play the victim when…",
              "I once met someone who made my ___ all about themselves…",
            ],
            questions: [
              {
                q: "In this scene, Fleabag’s ex-boyfriend Harry complains that his new partner’s childbirth 'took its toll on HIM', making it all about his own stress. Why do some people always find a way to play the victim, even during someone else's major life event? Have you ever met someone who makes your problems or achievements all about themselves?",
                examples: [
                  "They need to be the main character — your news becomes their stress.",
                  "Victim role gets sympathy without doing the work.",
                  "Harry: her birth → his exhaustion → centre of the room.",
                  "Yes — every achievement I shared became their competition or crisis.",
                ],
              },
              {
                q: "When Harry shows off his baby, the Priest instantly shuts it down by saying, 'I don't know how to talk to babies.' He completely refuses to do the usual 'baby talk' or look excited. Why do we feel socially forced to act hyper-enthusiastic around other people’s kids or achievements? Is the Priest being rude here, or is it a breath of fresh air to see someone refuse to be fake?",
                examples: [
                  "Social script: coo at the baby, ask the name, look amazed — or you're 'cold'.",
                  "Hyper-enthusiasm = politeness tax — especially at family events.",
                  "Priest: rude to Harry, refreshing to Fleabag — same line, two reads.",
                  "Breath of fresh air when fake joy feels worse than honest awkwardness.",
                ],
              },
              {
                q: "When Fleabag asks Harry if the birth was difficult, he says: 'I can't really remember it now, but the whole thing has just really changed me... my emotions are up and down.' What do you think of a man who takes the physical and mental trauma of a woman giving birth and makes it all about his own emotional struggle? Why do some people feel the need to hijack someone else’s real pain just to get attention?",
                examples: [
                  "He wasn't in the room for the pain — but he wants the emotional credit.",
                  "Hijacking = steal the spotlight from the person who actually suffered.",
                  "Attention without empathy — sounds deep, feels empty.",
                  "Sometimes it's ignorance; sometimes it's performance.",
                ],
              },
              {
                q: "On Reddit, fans point out that Harry brings the baby to this church event specifically to show Fleabag that he is now a 'mature, deep, family man'. But the moment he speaks, he sounds just as weak and self-absorbed as before. Why do people who want to look 'changed' and 'deep' end up looking completely ridiculous? Can a person genuinely change after a major life event like having a child, or do they just find new things to complain about?",
                examples: [
                  "Props don't equal growth — baby as costume for ‘new me’.",
                  "Real change shows in how you treat others, not your monologue.",
                  "Some people mature; some people just upgrade their complaints.",
                  "Harry: same self-absorption, new vocabulary.",
                ],
              },
            ],
          },
        },
        {
          id: "insidious-martin",
          label: "Insidious · Martin",
          teacher:
            "Bit 9 · Counselling / Martin apology. Cool phrases only: insidious · pawing · you are a weaky at your very core · you are a strongy. Discussion: fake sorry, grudges, takedowns, passive aggression.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "insidious",
            "pawing",
            "you are a weaky at your very core",
            "you are a strongy",
          ],
          watch: {
            videoUrl: "media/s02e02/09-weaky.mp4",
            note:
              "insidious · pawing · you are a weaky at your very core · you are a strongy.",
          },
          context: {
            tone: "Lexical · insidious harm · pawing · weaky/strongy insults",
            meanings: [
              "insidious = causing harm gradually or secretly — nice on the surface, damaging over time.",
              "pawing = touching someone in a clumsy, unwanted, or creepy way (hands on you without real consent).",
              "you are a weaky at your very core = brutal insult — fundamentally weak / pathetic (Fleabag’s childish register for maximum sting).",
              "you are a strongy = flip-side mock — fake praise that still sounds like a put-down in context.",
            ],
            examples: [
              "INSIDIOUS — insidious · pitiful, insidious, overwhelming mediocrity · insidious behaviour.",
              "Martin’s behaviour is insidious — harm behind a polite face.",
              "PAWING — pawing · pawing at someone · stop pawing me.",
              "WEAKY / STRONGY — you are a weaky at your very core · you are a strongy.",
              "You are a weaky at your very core — and you are a strongy.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · steal tape phrases when they fit (don’t force every line).",
            starters: [
              "That apology felt fake because…",
              "I refused to forgive when…",
              "Insidious people are worse than…",
              "My strategy with toxic people is…",
            ],
            questions: [
              {
                q: "Martin says \"sorry\" to Fleabag, but his apology feels completely fake and self-serving. Have you ever received an apology that felt more like an insult or a way for the person to make themselves feel better? How did you respond?",
                examples: [
                  "Sorry you’re upset — not sorry I did it.",
                  "They wanted absolution, not accountability.",
                  "I said “thanks” and walked away — no performance of forgiveness.",
                  "Called it out once; other times grey rock.",
                ],
              },
              {
                q: "Fleabag completely refuses to accept Martin's apology. Is it always necessary to forgive people \"for your own peace of mind,\" or is keeping a healthy, petty grudge sometimes completely justified?",
                examples: [
                  "Forgiveness isn’t a duty — safety comes first.",
                  "Petty grudge = boundary when they’d use ‘peace’ against you.",
                  "Peace of mind can mean never letting them back in.",
                  "Some people earn permanent distance — that’s justified.",
                ],
              },
              {
                q: "Martin’s behavior throughout the show is described as \"insidious\" (doing harm secretly or gradually). Who is more dangerous in real life: a person who is openly aggressive and mean, or an insidious person who acts nice but ruins your life behind your back?",
                examples: [
                  "Open aggression — you see it coming.",
                  "Insidious — gaslight, slow poison, everyone believes them.",
                  "Both hurt; insidious is harder to prove.",
                  "Martin type: helpful face, controlling hands.",
                ],
              },
              {
                q: "Fleabag obliterates Martin by calling him a \"pitiful, insidious, overwhelming mediocrity.\" That is a lethal insult. What is your strategy when dealing with toxic, manipulative people? Do you prefer a quiet, cold ignored response, or a sharp, verbal takedown like Fleabag's?",
                examples: [
                  "Cold ignore — deny them the reaction.",
                  "Sharp takedown — once, then block.",
                  "Depends on audience — church vs private.",
                  "Exit beats eloquence when you’re outmatched.",
                ],
              },
              {
                q: "Have you ever used polite, sophisticated language to absolutely destroy someone’s ego? Share your finest hour of passive aggression or savage wit!",
                examples: [
                  "“How brave of you to say that out loud.”",
                  "One perfect line at dinner — then silence.",
                  "British sorry that isn’t sorry at all.",
                  "I wrote it in my head; never said it — still counts?",
                ],
              },
              {
                q: "If someone insults you with \"overwhelming mediocrity,\" how do you recover from that? What is the ultimate comeback to someone who thinks they are superior to you?",
                examples: [
                  "Laugh — if they need to be superior, they’re already small.",
                  "“Glad you’ve been thinking about me.”",
                  "Don’t joust with someone who lives for drama.",
                  "Recover = leave the room; comeback = living well.",
                ],
              },
            ],
          },
        },
      ],
      finale: {
        prompt:
          "Improvisation: an awkward truth that slipped out in the wrong room — then where you ended up next. 60 s · tape phrases on.",
      },
      homework: {
        note: "Shadow 3–5 lines · optional 45 s aside to camera.",
      },
    },
    {
      id: "s02e03",
      season: 2,
      num: 3,
      title: "Episode 3 · Claire’s work",
      icon: "👀",
      tagline: "Work event · stranger · eyes open",
      synopsis:
        "Fleabag helps Claire out, and a meeting with a stranger opens Fleabag’s eyes.",
      beats: [
        {
          id: "over-the-top",
          label: "Over the top",
          teacher:
            "Bit 1 · Women in Business prep · Claire’s office. Fleabag to camera: put Claire in a quiet room — panic attack; here she’s thrilled. Tape: over the top · she will loathe that. Talk: corporate excess + people who need pressure to feel OK.",
          blocks: ["watch", "context", "speak"],
          phrases: ["over the top", "she will loathe that"],
          watch: {
            videoUrl: "media/s02e03/01-over-the-top.mp4",
            note:
              "Claire: God, this is stressful. · Fleabag (to us): Put her in a quiet room with a nice breeze — she’ll have a panic attack. She’s so happy. · It’s over the top. · She will loathe that.",
          },
          context: {
            tone: "Lexical · corporate excess + Fleabag’s read on Claire",
            meanings: [
              "over the top = too much — showy, expensive, dramatic, more than the situation needs.",
              "she will loathe that = she will hate it deeply — wrong taste, wrong tone, humiliating or beneath her.",
              "Fleabag’s aside (not Claire speaking): Claire looks stressed, but she feeds on chaos; silence would wreck her — ‘put her in a quiet room with a nice breeze, she’ll have a panic attack.’",
            ],
            examples: [
              "OVER THE TOP — over the top decorations / budget / party / corporate fun / awards night.",
              "The whole awards do was a bit over the top — red carpet for middle management.",
              "SHE WILL LOATHE THAT — she will loathe that gift / joke / dress / idea / surprise.",
              "Don’t get her that — she will loathe that.",
              "FLEABAG ON CLAIRE — put her in a quiet room… panic attack · she’s so happy · God, this is stressful (Claire says it; Fleabag knows she loves it).",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · use over the top / she will loathe that when they fit.",
            starters: [
              "The most over-the-top corporate event I’ve seen was…",
              "She will loathe that if…",
              "Fleabag says Claire needs chaos — I know someone like that because…",
              "If everything went quiet, I’d…",
            ],
            questions: [
              {
                q: "What is the most over-the-top corporate event or party you have ever attended? What made it feel excessive — the budget, the performances, the forced fun, or something else?",
                examples: [
                  "Open bar plus a live band at ‘team-building’ nobody asked for.",
                  "Awards night with a red carpet — felt over the top, not celebratory.",
                  "Forced networking games and slogan photo walls.",
                  "Actually fun once — but only because friends were there, not the company.",
                ],
              },
              {
                q: "Fleabag watches Claire prep for the Women in Business event and tells us: put her in a quiet room with a nice breeze — she’ll have a panic attack. Here, Claire says ‘God, this is stressful’ — and Fleabag can see she’s thrilled. Do you know anyone who only feels alive under pressure? What happens when the noise stops?",
                examples: [
                  "Thrive before deadlines; crash or feel empty after.",
                  "Quiet feels wrong — I fill it with work, chats, or drama.",
                  "Opposite: silence is relief; stress ruins my sleep.",
                  "Claire type: fixing a crisis = competence; calm = panic.",
                ],
              },
              {
                q: "Is needing stress to function a strength, a habit, or a warning sign? Where’s the line between ‘I perform under pressure’ and burning out?",
                examples: [
                  "Strength until your body says no.",
                  "Habit from school / competitive jobs.",
                  "Red flag when you can’t rest without guilt.",
                  "Demonstrating competence is Claire’s antidote to anxiety — until it isn’t.",
                ],
              },
              {
                q: "Fleabag picks something Claire will loathe — wrong taste, wrong message, or too sincere. Have you ever given or received a gift that was generous on paper but emotionally wrong? Finish: ‘She will loathe that if ___.’",
                examples: [
                  "Too cheap for their status / too flashy for their taste.",
                  "Joke gift at a serious moment.",
                  "Says ‘I don’t know you at all.’",
                  "I loved it; they smiled and never used it.",
                ],
              },
              {
                q: "Before an important talk (work, exam, wedding speech), do you rehearse like Claire — or avoid thinking until the last minute? How does audience pressure change your confidence in English?",
                examples: [
                  "Script it word for word.",
                  "Practice with one friend; improvise in the room.",
                  "Last-minute panic prep — works until it doesn’t.",
                  "Speaking club: pressure here is practice, not judgment.",
                ],
              },
            ],
          },
        },
        {
          id: "attention-grabbing",
          label: "Attention-grabbing",
          teacher:
            "Bit 2 · Fleabag rushes back with the canapés — sweating (only on one side). Claire: You’re sweating so much. It’s attention-grabbing. Cool phrase → talk: ‘professional’ calm vs bodies that betray stress · sister policing · gender & sweat.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "You're sweating so much",
            "It's attention-grabbing",
          ],
          watch: {
            videoUrl: "media/s02e03/02-attention-grabbing.mp4",
            note:
              "Fleabag (rushing in): …had to get the vegetarian bites… · Claire: You're sweating so much. · It's attention-grabbing. · (It's only on one side.)",
          },
          context: {
            tone: "Lexical · visible stress + Claire’s corporate polish",
            meanings: [
              "attention-grabbing = so noticeable it pulls everyone’s eyes — here: Fleabag’s sweat at Claire’s polished work event (Claire’s criticism, not a compliment).",
              "You're sweating so much = blunt observation of a body under pressure — Fleabag has been running/fixing food; Claire reads it as embarrassing the room.",
              "Workplace display rules = unwritten rule to look composed even when you're not (calm face, dry shirt, no tears in the meeting).",
            ],
            examples: [
              "ATTENTION-GRABBING — attention-grabbing colours / behaviour / outfit / mistake · It's attention-grabbing (negative here).",
              "Don't wear anything attention-grabbing to the client dinner.",
              "SWEAT / STRESS SHOWING — sweating so much · visible stress · shaking hands · crying in the meeting.",
              "Claire wants control of the image; Fleabag’s body tells the truth.",
              "FORUM ANGLES (optional depth) — ‘professional’ = pretend you're fine (r/antiwork) · crying at work: context + gender (Forbes) · reframe distress as passion (HBS research).",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · attention-grabbing / sweating when they fit.",
            starters: [
              "It's attention-grabbing when…",
              "At work we're supposed to look calm, but…",
              "Claire tells Fleabag she's sweating — I think that's…",
              "The last time my body betrayed my stress was…",
            ],
            questions: [
              {
                q: "In modern society, we are obsessed with looking calm and put-together. Why has showing physical signs of vulnerability or stress (like sweating, shaking, or crying) become almost taboo in professional settings?",
                examples: [
                  "Display rules — smile, nod, ‘I'm fine’ even when you're not.",
                  "Clients / bosses read sweat or tears as weak or unprofessional.",
                  "Cameras, open offices — nowhere to hide a shaky voice.",
                  "Culture: Russia / UK / US — different tolerance for emotion at work.",
                ],
              },
              {
                q: "Claire says Fleabag is ‘attention-grabbing’ because she's sweating — at an event Claire hired her for, after Fleabag fixed the food. Is that fair feedback, sister cruelty, or image control? When has someone commented on how you looked under stress?",
                examples: [
                  "Fair — corporate events have a dress code for bodies too.",
                  "Cruel — she caused the rush, then polices the result.",
                  "Image control — Claire's anxiety becomes Fleabag's fault.",
                  "Someone told me to ‘fix my face’ before a presentation.",
                ],
              },
              {
                q: "Reddit threads often ask: when did ‘being professional’ start meaning ‘pretend you're fine’ all the time? Do you perform calm at work — and what does that cost you (burnout, faking, loneliness)?",
                examples: [
                  "I shrink myself — agree in meetings, cry in the bathroom.",
                  "Chronic ‘I'm fine’ until I snap or quit.",
                  "Only one colleague knows the real me.",
                  "Performing calm is a skill; suppressing everything is a tax.",
                ],
              },
              {
                q: "Research on crying at work: people judge public tears in a formal meeting more harshly than a quick private moment. Have you cried, sweated, or shaken at work? What happened to how others saw you — or how you saw yourself?",
                examples: [
                  "Cried once — boss was kind; I still feel embarrassed.",
                  "Sweaty presentation — judged my English, not my ideas.",
                  "Women's tears penalised more — men ‘passionate’, women ‘unstable’.",
                  "Never showed it — proud or ashamed of that.",
                ],
              },
              {
                q: "Fleabag's sweat is only on one side — the body as comedy and truth. Do you laugh at physical stress (yours or others') to defuse it, or does joking about sweat / nerves feel like another way we hide vulnerability?",
                examples: [
                  "Self-deprecating humour — ‘ignore my pit stains’.",
                  "Laugh so nobody pities you.",
                  "Jokes replace real support.",
                  "British / corporate awkwardness — mention it, move on fast.",
                ],
              },
              {
                q: "Some leaders say showing emotion builds trust; others say keep a neutral face. Where should the line be — authentic tears in a one-to-one, never in a all-hands, or depends on the country and industry?",
                examples: [
                  "One-to-one OK; boardroom no.",
                  "Leaders who cry — human or risky?",
                  "Tech / startups vs banks / law — different rules.",
                  "I'd rather hear ‘I'm stressed’ than silent resentment.",
                ],
              },
            ],
          },
        },
        {
          id: "treat-them-appallingly",
          label: "Treat them appallingly",
          teacher:
            "Bit 3 · Belinda · canapé / courgette. Tape chunk only: treat them appallingly. Talk: suffering builds character vs toxic myth.",
          blocks: ["watch", "context", "speak"],
          phrases: ["treat them appallingly"],
          watch: {
            videoUrl: "media/s02e03/03-courgette-appallingly.mp4",
            note:
              "Belinda · you can treat them appallingly and they still grow · courgette canapé.",
          },
          context: {
            tone: "Lexical · appallingly + hardy courgettes · easy to read as metaphor",
            meanings: [
              "treat them appallingly = neglect / abuse / rough handling — and they still survive (Belinda’s courgette line; fans read it as people too).",
              "appallingly = in a shocking, awful way — stronger than ‘badly’.",
            ],
            examples: [
              "TREAT … APPALLINGLY — treat them appallingly · treat a plant / kid / employee appallingly (careful: strong word).",
              "You can treat them appallingly and they still grow.",
              "APPALLINGLY — behave appallingly · appallingly rude · appallingly neglected.",
              "The garden was appallingly dry; the courgettes still came up.",
              "METAPHOR (optional) — r/Fleabag: Fleabag treated badly by family, still grows · Belinda in a tough industry, still wins.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · appallingly / treat … appallingly when they fit.",
            starters: [
              "Belinda says you can treat courgettes appallingly — I think that means…",
              "Suffering built my character when…",
              "I don't buy ‘hardship makes you stronger’ because…",
              "The person who grew despite…",
            ],
            questions: [
              {
                q: "Belinda says, “I love courgette. You can treat them appallingly and they still grow.” Do you agree that human beings, like courgettes, actually need tough environments and emotional hardships to truly grow — or is the idea that “suffering builds character” just a toxic myth?",
                examples: [
                  "Some hardship taught me boundaries — not ‘character’, survival.",
                  "Toxic myth — used to justify bullying, bad bosses, ‘tough love’.",
                  "Post-traumatic growth is real for some; not a license to harm.",
                  "Courgette metaphor: women expected to keep producing no matter what.",
                ],
              },
              {
                q: "On rewatch, many viewers hear Belinda’s line as a metaphor for Fleabag — treated appallingly by family, still going. Who in your life (or in fiction) keeps ‘growing’ despite neglect or cruelty — admirable resilience or unfair expectation?",
                examples: [
                  "Parent who never praised you — you succeeded anyway.",
                  "Sibling / colleague who absorbs chaos for everyone.",
                  "Admirable — but they deserved kindness, not grit alone.",
                  "Fleabag: funny outside, still bleeding inside.",
                ],
              },
              {
                q: "Belinda is the only guest who genuinely likes Fleabag’s food at this event — while Claire polices her. What does it mean when validation comes from a stranger, not family?",
                examples: [
                  "Stranger sees effort; family sees embarrassment.",
                  "Easier to impress outsiders than your sister.",
                  "Belinda’s warmth opens the door to the later honest talk.",
                  "I crave praise from bosses more than from parents — why?",
                ],
              },
              {
                q: "When has someone romanticised your pain — “what doesn’t kill you makes you stronger”? How did you want them to respond instead?",
                examples: [
                  "After breakup / burnout — wanted rest, not a life lesson.",
                  "‘You’ll grow from this’ felt like they wanted me quiet.",
                  "Better: ‘That’s appalling — how can I help?’",
                  "I’ve said it to others — realising it was lazy comfort.",
                ],
              },
              {
                q: "Do we praise the wrong kind of ‘growth’ — careers built on overwork, people who never complain? What would healthier ‘still grow’ look like — with support, not appalling treatment?",
                examples: [
                  "Growth with therapy / money / friends — not solo heroism.",
                  "Courgettes need sun and water too — neglect isn’t the moral.",
                  "Office celebrates the person who never took holiday.",
                  "Character from choices, not from being treated appallingly.",
                ],
              },
            ],
          },
        },
        {
          id: "prune-off-the-wagon",
          label: "A prune · off the wagon",
          teacher:
            "Bit 4 · mingle · guest + Claire & Klare. Tape only: a prune · I ate a sausage there thinking it was a prune · off the wagon. Talk: how Claire and her business partner Klare act with Fleabag in the room.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "a prune",
            "I ate a sausage there thinking it was a prune",
            "off the wagon",
          ],
          watch: {
            videoUrl: "media/s02e03/04-prune-off-the-wagon.mp4",
            note:
              "Guest · I ate a sausage… thinking it was a prune · Claire & Klare · Oh, off the wagon? · Oh, just when I'm with you.",
          },
          context: {
            tone: "Lexical · catering disaster + Claire flirting + sister as witness",
            meanings: [
              "a prune = dried plum — here a canapé looked like one but wasn’t (meat).",
              "I ate a sausage there thinking it was a prune = guest at Claire’s event — Fleabag’s food ends 15 years of vegetarianism.",
              "off the wagon = drinking again after trying to stay sober (Claire asks when she orders champagne; ties to S2 ‘off the sauce’).",
              "Just when I'm with you = Claire’s flirt line to Klare — not literal relapse, performative fun.",
            ],
            examples: [
              "OFF THE WAGON — go off the wagon · fall off the wagon · Oh, off the wagon?",
              "I've been off the sauce — but just when I'm with you.",
              "A PRUNE / SAUSAGE — is that a prune? · I thought it was a prune · bangers (BrE sausages).",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · weave a prune / sausage / off the wagon into your answer when it fits.",
            starters: [
              "Off the wagon for me means…",
              "If I thought it was a prune but it was meat…",
              "With my sister in the room, I would…",
              "Claire and Klare acted like…",
            ],
            questions: [
              {
                q: "A guest tells Fleabag: “I ate a sausage there thinking it was a prune” — 15 years of vegetarianism gone. Who is responsible: Fleabag, Claire for hiring her, or ‘these things happen’ at events? Have you ever caused (or suffered) a food mix-up that became a story?",
                examples: [
                  "Mislabelled buffet / wrong dietary sticker.",
                  "Claire set Fleabag up to fail — or trusted family too much.",
                  "Guest laughed; someone else was furious.",
                  "I still feel guilty about one canapé / one allergen miss.",
                ],
              },
              {
                q: "Klare orders champagne; Claire says yes. Fleabag: “Oh, off the wagon?” Claire: “Oh, just when I'm with you.” What is Claire doing — real relapse, flirt, or letting a colleague see a ‘fun’ version of her? How do you read **off the wagon** here vs serious sobriety?",
                examples: [
                  "Flirt — wagon as joke, not AA drama.",
                  "She’s performing looseness she denies at home.",
                  "Links to S2E1 ‘off the sauce’ — same Claire, different mask.",
                  "I’ve used ‘just this once’ with someone I fancied.",
                ],
              },
              {
                q: "With **Fleabag** standing there, how do Claire and **Klare** behave — professional partners, awkward flirt, or two people who forget the sister exists? When have you seen colleagues (or siblings) change personality the second someone attractive or important appears?",
                examples: [
                  "Claire giddy; tells Fleabag shut up / don’t cope.",
                  "Klare socially clumsy — good businessman, bad small talk.",
                  "I've gone quiet when my sibling flirted — third wheel.",
                  "Office couple pretending to be ‘just colleagues’.",
                ],
              },
              {
                q: "Claire begs Fleabag not to comment on Klare (“Shut up”, “Please don’t”, “I’m not in love with him”) while clearly buzzing. Why is the sister the most dangerous audience? Do you hide crushes / chaos from family more than from coworkers?",
                examples: [
                  "Family reads you too well — one glance exposes you.",
                  "Shame: Claire can’t be messy in front of Fleabag.",
                  "I hide dating from my sister / parent, not from friends.",
                  "Fleabag teases because she’s shut out of Claire’s inner life.",
                ],
              },
              {
                q: "The **prune / sausage** mix-up and Claire’s **off the wagon** moment happen at the same corporate party. How do public events combine image control, desire, and disaster — and who cleans up the mess (Claire fixing, Fleabag blamed)?",
                examples: [
                  "One bad canapé becomes gossip; Claire saves the stage.",
                  "Alcohol + flirt + family staff = perfect storm.",
                  "Professional me vs private me at the same mic.",
                  "I've been ‘on duty’ at a family wedding while my life unraveled.",
                ],
              },
            ],
          },
        },
        {
          id: "bit-on-the-nose",
          label: "Bit on the nose",
          teacher:
            "Bit 5 · Best Woman in Business · Belinda on stage. Fleabag swapped in Godmother’s stolen statue (no nose). Belinda: I was going to say this is a bit on the nose, but she doesn’t seem to have one. Tape: bit on the nose. Deep talk: women-in-business prizes · literal vs idiomatic · trophy as ‘perfect woman’.",
          blocks: ["watch", "context", "speak"],
          phrases: ["bit on the nose"],
          watch: {
            videoUrl: "media/s02e03/05-bit-on-the-nose.mp4",
            note:
              "Belinda Frears wins · Fleabag presents the (wrong) statuette · I was going to say this is a bit on the nose, but she doesn’t seem to have one. · Claire: I awarded her with a pair of tits.",
          },
          context: {
            tone: "Lexical · too obvious + literal nose joke · women’s awards ceremony",
            meanings: [
              "a bit on the nose (BrE) = too obvious / on-the-nose — the symbolism is hammered home.",
              "Belinda’s punchline: the trophy is ‘on the nose’ (too literal) and the figure doesn’t seem to have a nose — ideal femininity with no ‘imperfect’ face.",
              "Scene: Claire’s Women in Business awards; Fleabag broke the real prize and substituted stolen art — public humiliation + comedy.",
            ],
            examples: [
              "BIT ON THE NOSE — a bit on the nose · too on the nose · that metaphor / trophy / slogan is bit on the nose.",
              "The ‘Best Woman’ statue is bit on the nose — and she literally has no nose.",
              "AWARDS DISCOURSE (later bar, same ep) — infantilising · subsection of success · children’s table of awards · Best Woman vs Best in Business.",
              "FORUMS — r/Fleabag: weary ennui at gendered trophies · Refinery29: scared to sound ungrateful · Electric Lit: noseless icon = woman without complexity.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · bit on the nose when it fits.",
            starters: [
              "That award / slogan was a bit on the nose because…",
              "Best Woman in Business vs Best in Business — I think…",
              "Belinda’s joke landed as…",
              "If the trophy had no nose, the message is…",
            ],
            questions: [
              {
                q: "Belinda accepts the prize and says: “I was going to say this is a bit on the nose, but she doesn’t seem to have one.” Explain **bit on the nose** in everyday English — then why is her line funny twice (idiom + the statue’s missing nose)?",
                examples: [
                  "Idiom = too obvious — a naked ‘woman’ trophy at a women’s awards night.",
                  "Literal = the art has no nose — ‘perfect’ body, no human face.",
                  "British irony — polite stage, savage line.",
                  "I’d die laughing / I’d freeze on mic.",
                ],
              },
              {
                q: "Fleabag replaced the real award with Godmother’s stolen statue; Claire says she “awarded her with a pair of tits.” What is this scene saying about **women in business** events — empowerment, branding, or embarrassment?",
                examples: [
                  "Corporate feminism — pink branding, hollow trophies.",
                  "Claire’s nightmare; Belinda turns it into wit.",
                  "The ‘best woman’ ghetto — not best executive, period.",
                  "I've seen ‘women in leadership’ dinners that felt bit on the nose.",
                ],
              },
              {
                q: "Later Belinda calls women’s awards “infantilising bollocks” and “the children’s table of awards.” Is it fair to reject a **subsection of success** — or ungrateful when women still get fewer top prizes? When is a separate category progress vs a cage?",
                examples: [
                  "Progress when the main table excludes you.",
                  "Cage when it keeps you off the main stage forever.",
                  "Scared to say it out loud — Refinery29 point.",
                  "Men’s ‘businessman of the year’ rarely feels like the kid’s table.",
                ],
              },
              {
                q: "Critics read the noseless statue as ideal femininity **without complexity** (no messy person — later we know it echoes Fleabag’s mum / Godmother’s art). Do symbols at work (logos, ‘inspiring’ posters, trophy shapes) ever feel **bit on the nose** to you — inspiring or insulting?",
                examples: [
                  "Motivational slogans that ignore pay gap.",
                  "Trophy that looks like a body part — too on the nose.",
                  "Inspiring when you’re young; insulting when you’ve earned more.",
                  "Russian / UK office ‘success woman’ imagery.",
                ],
              },
              {
                q: "Belinda says the quiet truth on stage; Claire built the whole polished night. Who has power in this scene — the host, the winner, or the sister serving canapés who broke the trophy? Have you seen someone **puncture** corporate theatre with one honest line?",
                examples: [
                  "Belinda — status to joke safely.",
                  "Fleabag — chaos agent; Claire cleans up.",
                  "One colleague’s aside ruined / saved the mood.",
                  "I'd never dare; I'd blog about it later.",
                ],
              },
              {
                q: "Fleabag elsewhere uses **bit on the nose** about wellness clichés (“let go of your past”). Here it’s gender + art. What topics in your culture are so over-symbolised that any comment feels **a bit on the nose** — gender, motherhood, ‘strong woman’, mental health?",
                examples: [
                  "International Women’s Day merch only — no policy change.",
                  "Motherhood medals at work — bit on the nose.",
                  "Wellness retreat slogans (S1 Fleabag beat).",
                  "Real support vs performative symbols.",
                ],
              },
            ],
          },
        },
        {
          id: "tonic-subsection-arsed",
          label: "You are a tonic",
          teacher:
            "Bit 6 · bar · Belinda + Fleabag after the awards. Tape: you are a tonic · subsection of success · not strictly · I can't be arsed. Personal talk: medals & work parties · why Fleabag says not strictly · Belinda’s no + send her back to flirt.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "you are a tonic",
            "subsection of success",
            "not strictly",
            "I can't be arsed",
          ],
          watch: {
            videoUrl: "media/s02e03/06-tonic-subsection-arsed.mp4",
            note:
              "Women's awards · subsection of success · Fleabag · not strictly · Belinda: You are a tonic · kiss rebuff · I can't be arsed, darling · get back to the party.",
          },
          context: {
            tone: "Lexical · bar honesty after corporate ceremony · BrE informal",
            meanings: [
              "you are a tonic = you’re a pick-me-up / relief — someone who refreshes you after stress (Belinda to Fleabag).",
              "subsection of success = a smaller, sidelined category of achievement (Belinda on women-only business awards).",
              "not strictly = not entirely / not exclusively — here Fleabag on sexuality: not strictly a lesbian (= bi-ish, no speech).",
              "I can't be arsed (BrE, informal) = I can't be bothered — zero energy or will for it (Belinda turning Fleabag down).",
            ],
            examples: [
              "YOU ARE A TONIC — you're a tonic · what a tonic · like a tonic after…",
              "SUBSECTION OF SUCCESS — a subsection of success · the children's table of awards (same speech).",
              "NOT STRICTLY — not strictly true · not strictly legal · I'm not strictly a morning person.",
              "I CAN'T BE ARSED — can't be arsed to go · can't be arsed with small talk · Can't be arsed, darling.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · use at least one tape phrase in a real story from your life.",
            starters: [
              "A work award felt like a subsection of success when…",
              "I'm not strictly ___ because…",
              "I can't be arsed to go when…",
              "Someone who was a tonic for me…",
            ],
            questions: [
              {
                q: "Belinda calls women's business awards a **subsection of success** — a side category, not the main prize table. Have you ever won (or been nominated for) a medal, prize, or ‘best employee’ award? Did it feel like real recognition — or a bit separate / symbolic? Tell one concrete example.",
                examples: [
                  "Company ‘women in leadership’ badge — nice, but not promotion.",
                  "School / sport medal I still care about / forgot in a drawer.",
                  "Refused to apply — felt like PR.",
                  "Main award vs special category — different status in my office.",
                ],
              },
              {
                q: "After a long formal event, Belinda tells Fleabag **you are a tonic** — she’s exhausted by performance; Fleabag is honest company. Who is a **tonic** for you after work parties, family dinners, or exam season? When have you been the tonic for someone else?",
                examples: [
                  "One friend — no small talk, just truth.",
                  "I’m the tonic when I make people laugh after stress.",
                  "I need alone time, not a tonic — different wiring.",
                  "Stranger at a bar once — like Belinda & Fleabag.",
                ],
              },
              {
                q: "In the bar, Fleabag says she’s **not strictly** a lesbian — a shrug, not a manifesto (show treats bi as normal). What does **not strictly** mean to you in English? Have you ever used ‘not strictly’ about identity, beliefs, or habits (*not strictly vegetarian / not strictly religious*)?",
                examples: [
                  "Not strictly = mostly but not 100%.",
                  "I avoid long labels — one phrase and move on.",
                  "Cultural difference: in my country you'd explain more / less.",
                  "Fleabag nervous with Belinda — understatement as armour.",
                ],
              },
              {
                q: "Fleabag kisses Belinda; Belinda says **I can't be arsed, darling** — not anger, just no energy / no interest (BrE: can't be bothered). When have you said (or wanted to say) **I can't be arsed** to flirting, sex, networking, or going back to the **party**? Be specific.",
                examples: [
                  "After-work drinks — can't be arsed, went home.",
                  "Someone pursued me; I was polite but arsed-out.",
                  "Wrong person, wrong night — like Belinda.",
                  "I always go back to the party — FOMO.",
                ],
              },
              {
                q: "Belinda sends Fleabag **back to the party** to flirt — while she opts out. **Do you go back to the party** after you’ve escaped (bathroom, bar, phone)? What decides it — duty, fun, career, or **can't be arsed**?",
                examples: [
                  "One drink then leave — survival rule.",
                  "Stay if someone interesting is there.",
                  "Claire’s event — I'd help family then bolt.",
                  "Age / energy — parties cost more now.",
                ],
              },
              {
                q: "Belinda also says there’s nothing more exciting than a room full of people — but getting older means less flirting. **Personal:** do work **awards ceremonies** and **parties** still excite you, or have they become a **subsection of success** you tolerate? What would make you honestly want to stay?",
                examples: [
                  "Exciting if friends / crushes / gossip.",
                  "Tolerate for career — perform gratitude.",
                  "Rather bar chat like Belinda than ballroom.",
                  "Medals matter less after one disappointment.",
                ],
              },
            ],
          },
        },
        {
          id: "snogging-finland",
          label: "Snogging Finland",
          teacher:
            "Bit 7 · Claire finds Fleabag · I thought you were snogging Finland (Klare / Finnish work). Blow-up: You'll always be interesting… quirky café… dead best friend · You make me feel like I failed · We're not friends, we are sisters.",
          blocks: ["watch", "context", "speak"],
          phrases: ["I thought you were snogging Finland"],
          watch: {
            videoUrl: "media/s02e03/07-snogging-finland.mp4",
            note:
              "Claire: I thought you were snogging Finland. · Fleabag: I am interesting. · Claire: You'll always be fine… You'll always be interesting with your quirky café and your dead best friend. · You just make me feel like I've failed. · We're not friends. We are sisters.",
          },
          context: {
            tone: "Lexical · snog + sister envy · Finland = Klare / Finnish partners ( joke )",
            meanings: [
              "snog / snogging (BrE) = kiss passionately — Claire thinks Fleabag was off with someone from the Finnish side (Klare), not helping.",
              "I thought you were snogging Finland = comic shorthand — ‘Finland’ stands for the Finnish colleague / country-clutter at her work event.",
              "Claire’s sting: you'll always be interesting with your quirky café and your dead best friend — backhanded: Fleabag’s chaos + grief read as charm; Claire feels she failed.",
            ],
            examples: [
              "SNOG — snog someone · snogging in the corridor · caught snogging.",
              "I thought you were snogging Finland.",
              "CLAIRE’S LINES (discussion) — You'll always be fine · always be interesting · quirky café · dead best friend · You just make me feel like I've failed · We're not friends. We are sisters.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · snogging Finland if it fits · one honest sister / sibling or envy story.",
            starters: [
              "I thought you were… — Claire meant…",
              "When someone said I'd always be fine, I felt…",
              "My sibling makes me feel like I've failed when…",
              "We're not friends, we're…",
            ],
            questions: [
              {
                q: "Claire says: **I thought you were snogging Finland** — she means Fleabag disappeared with the Finnish colleague **Klare**, not the country. When has someone **misread** where you were or who you were with (at a party, work event, family dinner)? Tell the scene.",
                examples: [
                  "Assumed I was flirting — I was fixing a crisis.",
                  "Partner / parent / sibling jumped to the wrong conclusion.",
                  "Finland joke — everyone at Claire's event is ‘Finland’.",
                  "I wasn't snogging anyone — I was hiding in the loo.",
                ],
              },
              {
                q: "Claire tells Fleabag: **You'll always be fine. You'll always be interesting with your quirky café and your dead best friend. You just make me feel like I've failed.** Is ‘interesting’ a compliment here — or envy dressed as truth? Have you ever felt **less successful** next to a sibling or friend who looks ‘messy but magnetic’?",
                examples: [
                  "They fail openly; I fail privately — looks easier.",
                  "‘Quirky’ life vs my spreadsheet life — Claire's view.",
                  "Mentioning my trauma as their aesthetic — hurt.",
                  "I'm the Claire; my sibling is the Fleabag.",
                ],
              },
              {
                q: "**Personal:** What would it mean if someone reduced your pain to a personality trait (*your dead friend, your divorce, your ‘interesting’ chaos*)? How do you want family to talk about your hard chapters?",
                examples: [
                  "Don't use my grief as your punchline.",
                  "Acknowledge I survived — don't romanticise it.",
                  "Claire uses Boo as a weapon — unconscious cruelty.",
                  "I'd rather they said nothing than ‘so interesting’.",
                ],
              },
              {
                q: "Fleabag snaps **I am interesting** — Claire's line hit a nerve. What part of you fights back when someone defines you (the funny one, the disaster, the strong one)?",
                examples: [
                  "I'm not your side character.",
                  "Interesting = never taken seriously at work.",
                  "I perform chaos; inside I'm exhausted.",
                  "Claire wanted Fleabag's freedom; Fleabag wanted Claire's coat.",
                ],
              },
              {
                q: "Claire ends: **We're not friends. We are sisters.** Can you be close siblings without being ‘friends’? What rules exist in your family — loyalty vs honesty, help vs judgment?",
                examples: [
                  "Sisters yes — best friends no.",
                  "We show up in crisis; we don't share daily life.",
                  "Claire won't be vulnerable; Fleabag won't be controlled.",
                  "After a fight like this — days of silence or one text.",
                ],
              },
              {
                q: "Context: Claire also stole Fleabag's photocopier joke and later believed Martin over her about the kiss — jealousy runs the episode. **Your turn:** one time sibling / colleague **competition** (office, parents' attention, wedding, grades) exploded. Who said the unforgivable line?",
                examples: [
                  "Stole my story in a meeting.",
                  "Parent compared us — both hated it.",
                  "I said something about their marriage / body / failure.",
                  "Made up like Claire & Fleabag — or years of distance.",
                ],
              },
            ],
          },
        },
        {
          id: "sound-tyrant",
          label: "Sound tyrant",
          teacher:
            "Bit 8 · Fleabag drops in on the Priest (drink, chat). Pam upstairs — sound tyrant → whisper, garden. Talk: noise · unannounced visits · boundaries. **Optional coda:** Beat 9 · Fox (no tape) — same garden night.",
          blocks: ["watch", "context", "speak"],
          phrases: ["sound tyrant"],
          watch: {
            videoUrl: "media/s02e03/08-sound-tyrant.mp4",
            note:
              "Fleabag · fancied a drink and a priest and a chat · Priest: Pam's a bit of a sound tyrant in the evenings · Pam lives here · thump · go outside.",
          },
          context: {
            tone: "Lexical · household noise police · uninvited late visit",
            meanings: [
              "sound tyrant = someone who tyrannises over noise — any laugh, voice, or music must stay quiet (Pam in the church house).",
              "a bit of a sound tyrant = softened BrE — habit, not always cruel, but you tiptoe anyway.",
              "Scene: Fleabag arrives unannounced at night; intimacy has to move outside because someone else's rules fill the building.",
            ],
            examples: [
              "SOUND TYRANT — a bit of a sound tyrant · my neighbour's a sound tyrant · don't wake the sound tyrant.",
              "Pam's a bit of a sound tyrant in the evenings.",
              "DROP-IN — turn up unannounced · fancy a chat · we'll have to be quiet.",
            ],
          },
          speak: {
            mission:
              "Personal English · open conversation · your life first. Use sound tyrant if it lands naturally — no checklist.",
            starters: [
              "The sound tyrant in my life is…",
              "I turned up unannounced once…",
              "When I need quiet, I…",
              "I'm not strictly the type who…",
            ],
            questions: [
              {
                q: "Who is the **sound tyrant** in your world — flatmate, parent, neighbour, office manager? What sounds trigger them (laughter, music, footsteps, ‘foreign’ languages)? Tell one real evening, not a theory.",
                examples: [
                  "Parent sleeps early — we whisper after 10.",
                  "Thin walls — I hear their TV; they hear my calls.",
                  "Office ‘quiet floor’ — keyboard clicks feel illegal.",
                  "I'm the tyrant — sorry to my flatmates.",
                ],
              },
              {
                q: "The Priest says Pam is a **sound tyrant** — so he and Fleabag leave the room they wanted. When have **someone else's rules** (noise, religion, family) pushed you outside — literally or emotionally?",
                examples: [
                  "Couldn't talk at home — walked in the park.",
                  "Partner's parent in the next room.",
                  "Shared kitchen — romance moves to a bar.",
                  "Church / dorm / barracks — same shape as Pam.",
                ],
              },
              {
                q: "Fleabag **comes unannounced** — ‘I fancied a drink and a priest and a chat.’ **Personal:** do you drop in on people, or do you hate when others do it to you? Where's your line between spontaneous and rude?",
                examples: [
                  "Always text first — trauma from surprise visits.",
                  "Close friends — no knock needed.",
                  "I drop in; I'd hate it if they did.",
                  "Depends who's home — flatshare ethics.",
                ],
              },
              {
                q: "Late-night visit + forced whisper + garden escape — attraction under surveillance. Have you ever had a conversation you **needed** to have only in a corridor, stairwell, or street because home wasn't safe or quiet enough?",
                examples: [
                  "Break-up on the doorstep.",
                  "Confession in a car — engine running.",
                  "Priest & Fleabag: intimacy with a third ear.",
                  "Never had privacy growing up — still whisper.",
                ],
              },
              {
                q: "Reddit reads **Pam** as God / guilt / religion watching — Fleabag slightly annoyed, Priest charmed but wary. **Not strictly religious:** what invisible ‘Pam’ sits in your head when you want something forbidden (noise, love, honesty)?",
                examples: [
                  "Mother's voice — ‘don't make a scene’.",
                  "Catholic / Soviet / corporate guilt — pick your Pam.",
                  "No Pam — I do what I want; consequences later.",
                  "I'm Pam for someone else — rules I enforce.",
                ],
              },
              {
                q: "Open floor: **sound**, **surprise visits**, **boundaries** — what's one rule you'd change in your home or friendship, and one rule you'd keep? (Speak freely; answers don't have to tie to the clip.)",
                examples: [
                  "Keep: knock before entering.",
                  "Change: stop shaming laughter after 9 p.m.",
                  "I'd visit my friend unannounced if I knew they were lonely.",
                  "I'd rather be told ‘not tonight’ than perform quiet.",
                ],
              },
            ],
          },
        },
        {
          id: "fox-garden-coda",
          label: "Fox · garden coda",
          optional: true,
          teacher:
            "Optional coda · garden · fox panic · then **friends?** (desire + vows / other blocks). **No tape phrases.** Host: fox readings if you want — then **personal**: can you stay friends when you want someone you can’t have?",
          blocks: ["watch", "context", "speak"],
          phrases: [],
          watch: {
            videoUrl: "media/s02e03/09-fox-garden.mp4",
            note:
              "Garden · gin · fox monologue · celibacy panic · I'd really like to be your friend, though · Fleabag (to us): We'll last a week.",
          },
          context: {
            tone: "Facilitator · no cool words — how people read the fox online + angles for the room",
            meanings: [
              "Plot beat: he says Fleabag makes him question faith — ‘I've never felt closer to God’ — then **immediately** hears a fox (timing = joke + omen).",
              "Literal reading: he’s jumpy; rustling bushes; may be no fox (paranoia) — we often **don't** see one here.",
              "Common readings (pick 1–2, don’t lecture): **sex / desire** chasing celibacy (Vulture, fans) · **Song of Songs** ‘little foxes’ / temptation (Notre Dame Church Life Journal) · **Hound of Heaven** — God pursuing the runaway soul (r/Fleabag — debated) · **comedy** — British panic monologue; Fleabag deflates with *Lucky God got there first*.",
              "Series arc: ‘celibacy’ makes him bolt again; **finale** — real fox after he leaves Fleabag (desire still following).",
              "Same thread: he offers **friendship** while attraction is obvious — Fleabag doesn’t buy it (*We'll last a week*). Club hinge: **want badly + can’t (vows, marriage, job, distance, timing)** → friends or distance?",
            ],
            examples: [
              "FORUMS — r/Fleabag: fox = guilt, mischief, worldly temptation when Fleabag is near · Phoebe won’t fix one meaning.",
              "CLUB FLOW — fox optional · then **friends**: (1) Have you tried? (2) Who suffers more? (3) Rules vs honesty.",
            ],
          },
          speak: {
            mission:
              "No phrase mission · **personal first** · fox = optional symbol. Main thread: **forbidden want + friendship** — your stories, not theory.",
            starters: [
              "I'd really like to be your friend, but…",
              "We couldn't be together because…",
              "Staying friends worked / failed when…",
              "The fox in that scene is… (optional)",
            ],
            questions: [
              {
                q: "**Belief first:** Do you think there was a fox in the bushes — or is the Priest's body reacting to Fleabag, alcohol, and celibacy? When have **you** heard ‘a fox’ (a panic, a sign, a memory) that nobody else could verify?",
                examples: [
                  "Anxiety on a good date — sure someone's watching.",
                  "Religious guilt — Pam + fox same night.",
                  "I need a literal fox — symbolism annoys me.",
                  "Train story too funny to be fake — I'd tell it too.",
                ],
              },
              {
                q: "**Reading A (desire):** Many viewers say fox = **sex** chasing a celibate man — rustle when he says *celibacy*, monastery stare *we're having you*. **Personal parallel:** what desire, habit, or person ‘follows you’ even when you've promised yourself otherwise?",
                examples: [
                  "Ex / app / food / anger — my fox.",
                  "I don't have vows — but rules I break alone.",
                  "Priest honest about doubt; fox is the unsaid.",
                  "Comedy version — my fox is deadlines.",
                ],
              },
              {
                q: "**Reading B (God / guilt):** *Hound of Heaven*, Song of Songs ‘little foxes’, or **Pam upstairs** — something holy or guilty **watching**. **Not strictly religious:** what ‘watching presence’ lives in your head when you're about to choose pleasure over principle?",
                examples: [
                  "Parent / culture / inner critic — not God.",
                  "Actually faith — closer to God, then fear.",
                  "Fleabag: Lucky God got there first — dark joke.",
                  "No watcher — just me and consequences.",
                ],
              },
              {
                q: "Fleabag defuses with **Lucky God got there first** and **you could be a fox-boy by now** — gallows humour vs his terror. How do **you** use jokes when someone else is spiralling (or when you are)? Does humour help or hide?",
                examples: [
                  "I joke so nobody sees I'm scared.",
                  "Wrong moment — made them worse.",
                  "British / family gallows humour — survival.",
                  "I'd sit in the panic quietly — no quips.",
                ],
              },
              {
                q: "He monologues; she listens; then **celibacy** — he jumps. **Words as triggers:** which word (sex, divorce, mother, money, politics) makes **your** conversation ‘rustle’? Tell one safe-for-club example.",
                examples: [
                  "‘We need to talk’ — instant fox.",
                  "Partner said ‘marriage’ — I changed subject.",
                  "English taboo words in my family.",
                  "I'm the one who panics at ‘quiet’.",
                ],
              },
              {
                q: "The Priest says **I'd really like to be your friend, though** — while the attraction is obvious and celibacy is the wall. **Personal:** if you **strongly** want someone but **can't** be with them (religion, marriage, colleagues, geography, age, family, visa, mental health, ‘wrong timing’), is **friendship** honest — or a slow torture? Tell one real or observed story.",
                examples: [
                  "Tried friends — someone got hurt within months.",
                  "Clean break was kinder — no ‘friends’ performance.",
                  "Still friends years later — boundaries + new partners.",
                  "Priest/Fleabag: fox = body saying what ‘friends’ denies.",
                ],
              },
              {
                q: "Fleabag looks at the camera: **We'll last a week** — she doesn't trust ‘just friends.’ When someone offers friendship after almost-relationship, **who** is protecting whom — and what are you afraid will happen if you say yes?",
                examples: [
                  "They want proximity without guilt.",
                  "I say yes because losing them feels worse.",
                  "I say no because I'd sabotage their relationship.",
                  "We both knew it was a lie — comedy like Fleabag.",
                ],
              },
              {
                q: "**Rules:** If you **do** stay friends with someone you want but can't have — what rules actually help (space, no late-night texts, meet in groups, tell new partner)? What rules are **fake** and crack at alcohol / crisis / travel?",
                examples: [
                  "No one-on-one dinners — worked until it didn't.",
                  "Full honesty with my partner — non-negotiable.",
                  "Colleague crush — only professional channels.",
                  "No rules — we called it friendship and crashed.",
                ],
              },
              {
                q: "**Open:** Is ‘I can't be with you but I need you in my life’ ever fair to the other person — or is distance the only clean gift? **Your line**, not a TED talk.",
                examples: [
                  "Fair if both name the want and accept the cost.",
                  "Unfair — one always hopes the wall will fall.",
                  "Depends who has power (boss, priest, married friend).",
                  "Distance hurt once; friendship would have hurt more.",
                ],
              },
              {
                q: "**Fox optional:** In one sentence — fox scene **or** friendship offer — what is the episode saying about **want you can't act on**?",
                examples: [
                  "Want doesn't vanish because you rename it friendship.",
                  "God / guilt / Pam / fox — same as ‘we shouldn't’.",
                  "Humour + panic — British way to sit on a crush.",
                  "Skip the fox — it's really about impossible love.",
                ],
              },
            ],
          },
        },
      ],
      finale: {
        prompt:
          "A favour that went wrong — then one conversation that changed how you saw something. Use at least 4 tape phrases.",
      },
      homework: {
        note: "Shadow 3–5 lines · 3 takes.",
      },
    },
    {
      id: "s02e04",
      season: 2,
      num: 4,
      title: "Episode 4 · Looking for solace",
      icon: "🕯️",
      tagline: "Day with the Priest · cassock shop · café · church",
      synopsis:
        "After E3, Fleabag trails the Priest — cassock shopping, then the guinea-pig café, then painful funeral flashbacks and a night in church (BBC: solace, more trouble).",
      beats: [
        {
          id: "nipped-in-humbling",
          label: "Nipped in · humbling",
          teacher:
            "Bit 1 · S2E4 opening · cassock shop with Hot Priest (just friends day). Tape: three lines · Talk: role/clothes · weddings vs funerals · dwell on / humbling · cynicism vs faith (Vulture / Plot Devices).",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "Once it's nipped in there…",
            "Yeah, it's good to dwell on the next life.",
            "I think there's something humbling about funerals.",
          ],
          watch: {
            videoUrl: "media/s02e04/01-nipped-in-humbling.mp4",
            note:
              "Cassock shop · picking the last option · Once it's nipped in there… · Do you prefer weddings or funerals? · I think there's something humbling about funerals. · Yeah, it's good to dwell on the next life. (Script also: his arms / his neck · worm food · Don't make me an optimist.)",
          },
          context: {
            tone: "Lexical · shop scene (S2E4) · clothes + belief + attraction",
            meanings: [
              "Scene (S2E4 transcript): present day — Fleabag is with the Priest shopping for his cassock; they agree on the last design; it will be nipped in at the waist. Not Mum’s funeral.",
              "nipped in / nipped in at the waist = taken in at the waist so the garment fits tighter — here: the chosen cassock once altered.",
              "Once it's nipped in there… = once that waist alteration is done (script continues: it'll be perfect).",
              "Do you prefer weddings or funerals? — Weddings. Then the Priest: I think there's something humbling about funerals. — Really? — Yeah, it's good to dwell on the next life. Fleabag: You really think there's a next life?",
              "dwell on = keep thinking about something; dwell on the next life = afterlife / what comes next.",
              "something humbling about funerals = the Priest's view; Fleabag, the atheist, pushes back (worm food · 'they were already gone').",
            ],
            examples: [
              "NIPPED IN — nipped in at the waist · get the cassock nipped in · Once it's nipped in there…",
              "SCRIPT ORDER — I think there's something humbling about funerals. · Really? · Yeah, it's good to dwell on the next life.",
              "SAME SCENE (context, not tape) — worm food · believe in something wonderful · Don't make me an optimist, you will ruin my life.",
              "DWELL ON — dwell on the past · don't dwell on it · dwell on the next life.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · use nipped in / dwell on / humbling when they fit.",
            starters: [
              "I think there's something humbling about…",
              "The thing I dwell on most is…",
              "Once it's nipped in there, it'll be perfect — my version of that is…",
              "I'd rather go to a wedding / funeral, because…",
            ],
            questions: [
              {
                kind: "episode",
                q: "Their 'just friends' day is spent on his errands: choosing a cassock, a Quaker meeting. An atheist helping pick the clothes that say he is unavailable. What is she really doing that day — making a friend, testing him, or hiding inside someone else's routine?",
                examples: [
                  "Hiding — his routine is calmer than her life.",
                  "Testing — how far can she get without touching him?",
                  "Honestly making a friend — her first since Boo.",
                  "All three, and she knows it.",
                ],
              },
              {
                kind: "episode",
                q: "He believes the dead go somewhere. Asked about the funerals she's been to, she says: 'They were already gone.' He asks why believe in something awful when you could believe in something wonderful — she answers: 'Don't make me an optimist, you will ruin my life.' Why might hope feel more dangerous than despair to someone who is grieving?",
                examples: [
                  "If you hope, you can be disappointed again.",
                  "Cynicism feels like control.",
                  "Believing in 'somewhere' means admitting how much she misses them.",
                  "Hope is for people who haven't lost anything yet.",
                ],
              },
              {
                kind: "personal",
                q: "Weddings or funerals — honestly, which do you prefer? Which one shows you people as they really are?",
                examples: [
                  "Funerals — nobody performs, everybody's tired.",
                  "Weddings — but only for the speeches that go wrong.",
                  "Weddings show who people want to be; funerals show who they were.",
                  "Neither — I hate the small talk at both.",
                ],
              },
              {
                kind: "personal",
                q: "Can 'just friends' work when one person wants more? Have you been in that situation — and who paid the price?",
                examples: [
                  "It worked, but only after one of us met someone else.",
                  "I was the one who wanted more — it slowly broke me.",
                  "It never works; someone is always waiting.",
                  "It worked because we said it out loud.",
                ],
              },
              {
                kind: "lexis",
                q: "He says there's something humbling about funerals. Finish it for yourself: 'I think there's something humbling about ___' — a place, a job, an experience, a person. Why does it cut you down to size?",
                examples: [
                  "…about hospitals at night.",
                  "…about looking at the sea.",
                  "…about teaching — you're never as clever as you think.",
                  "…about old people who still laugh at everything.",
                ],
              },
              {
                kind: "lexis",
                q: "'It's good to dwell on the next life,' he says. What do you dwell on — the past, mistakes, the future, other people's opinions? Is dwelling ever useful, or is it always a trap?",
                examples: [
                  "I dwell on things I said at parties.",
                  "Dwelling on mistakes taught me more than moving on.",
                  "I dwell on the future so I don't feel the present.",
                  "It's a trap once it stops leading to a decision.",
                ],
              },
              {
                kind: "lexis",
                q: "'Once it's nipped in there, it'll be perfect' — one small adjustment and everything is fixed. What's your 'once it's nipped in there' fix — the one change you keep telling yourself will make life perfect?",
                examples: [
                  "Once my flat is sorted, I'll start inviting people.",
                  "Once I lose a bit of weight…",
                  "Once work calms down, I'll call my parents more.",
                  "I've stopped believing in the one perfect tweak.",
                ],
              },
            ],
          },
        },
        {
          id: "cafe-bound-to",
          label: "Café · bound to",
          teacher:
            "Bit 2 · Hilary’s / guinea pig café · Priest asks about Boo, Mum, the business; she shuts it down (I don't want that) · be bound to exit. Talk: being known vs flirt · bound to / turn up · audience as witness.",
          blocks: ["watch", "context", "speak"],
          phrases: ["be bound to"],
          watch: {
            videoUrl: "media/s02e04/02-cafe-dont-want-that.mp4",
            note:
              "Guinea pig café · Stop being so churchy / I'm just trying to get to know you · Well, I don't want that. · …should get back to work · A customer's bound to turn up any minute. · played with my guinea-pig long enough.",
          },
          context: {
            tone: "Lexical · be bound to = almost certain to happen",
            meanings: [
              "be bound to + verb = it’s very likely / almost certain (strong prediction, often spoken).",
              "Contracted in fast speech: a customer's bound to… = a customer is bound to…",
              "turn up (in the script line) = arrive — especially when you’re not sure when, or casually.",
            ],
            examples: [
              "BE BOUND TO — bound to rain · bound to be late · you're bound to feel nervous · something's bound to go wrong.",
              "We're bound to hear more about it tomorrow.",
              "SCRIPT (S2E4 · café) — I really should get back to work. A customer's bound to turn up any minute.",
              "TURN UP — he turned up late · a customer might turn up · she never turned up.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · be bound to (+ turn up from examples) when they fit.",
            starters: [
              "When someone asks me something I'm not ready for, I usually…",
              "A customer's bound to turn up — my version of that is…",
              "Something's bound to go wrong if…",
              "Being known feels scarier than… because…",
            ],
            questions: [
              {
                kind: "episode",
                q: "For the first time in the show, a man she is attracted to doesn't want her body — he wants her story: her mum, her godmother, the friend she opened the café with. And that is exactly what she can't handle. Why can sex feel safer than being known?",
                examples: [
                  "Sex has rules; being known doesn't.",
                  "You can leave after sex. Once someone knows you, you can't take it back.",
                  "Her body was always the thing she could offer without risk.",
                  "Because being known means someone can judge the real you.",
                ],
              },
              {
                kind: "episode",
                q: "Asked what guinea pigs do, she says: 'They're born, they shit themselves with fear, and then they die.' He wants to use it at the wedding. Is it just a joke — or the most honest thing she says in the whole scene?",
                examples: [
                  "It's her whole life in one sentence.",
                  "Just a joke — she deflects with everything.",
                  "Both: she tells the truth only when it sounds like a joke.",
                  "It's about Boo, and nobody in the room knows.",
                ],
              },
              {
                kind: "episode",
                q: "She keeps glancing at the camera — at us — and for the first time he notices and asks what she is doing. The audience has been her secret confidant since Boo died. Is talking to 'us' a way to cope, or a way to never let a real person in? What is the modern version of that camera?",
                examples: [
                  "A group chat where I narrate my life instead of living it.",
                  "A diary — honest, but nobody answers.",
                  "Social media: an audience, not a friend.",
                  "It's coping — until someone real notices.",
                ],
              },
              {
                kind: "episode",
                q: "She sarcastically thanks him for his 'guidance' and sends him back to God. By the end of the same episode she is begging someone to tell her how to live. Was he pushing too hard in the café — or was she right to shut the door?",
                examples: [
                  "Too hard — you don't ask about a dead friend over tea.",
                  "He was right; she just wasn't ready.",
                  "She shut the door so she could open it later on her terms.",
                  "He asked the right questions in the wrong place.",
                ],
              },
              {
                kind: "personal",
                q: "When someone asks you a question you're not ready for, what's your move — a joke, a question back, changing the subject, leaving the room? Where did you learn it?",
                examples: [
                  "I ask a question back — works every time.",
                  "I make a joke; my whole family does it.",
                  "I suddenly remember I have to be somewhere.",
                  "I answer too honestly and regret it later.",
                ],
              },
              {
                kind: "personal",
                q: "Is it kind or intrusive to keep asking 'Are you OK?' after someone says 'I'm fine'? When did someone's persistence help you — or push you further away?",
                examples: [
                  "A friend asked three times; the third time I cried.",
                  "It pushed me away — I felt like a project.",
                  "Ask once, then just stay nearby.",
                  "It depends who asks — a stranger is easier.",
                ],
              },
              {
                kind: "lexis",
                q: "'I should get back to work. A customer's bound to turn up any minute' — the café is empty; it's an exit line. What's your go-to exit line when you need to escape a conversation? Build one with be bound to.",
                examples: [
                  "My mum's bound to call any second.",
                  "The kids are bound to be starving by now.",
                  "My boss is bound to notice I'm gone.",
                  "The last train's bound to be packed — I'd better go.",
                ],
              },
              {
                kind: "lexis",
                q: "Make three honest predictions with be bound to: 'At family dinners, someone's bound to…' / 'If I start a new hobby, I'm bound to…' / 'If I tell the truth about ___, it's bound to…'",
                examples: [
                  "At family dinners, someone's bound to ask about my love life.",
                  "If I start a new hobby, I'm bound to buy all the kit and quit in a month.",
                  "If I tell the truth about my job, it's bound to cause a row.",
                  "If I cook, something's bound to burn.",
                ],
              },
            ],
          },
        },
        {
          id: "funeral-glorious-facial",
          label: "Funeral · glorious · facial",
          teacher:
            "Bit 3 · Mum's funeral flashback · reception · Dad avoiding her · Claire/Godmother. Tape: got a facial (chunk) · full facial line in examples. Talk: compliments · Dad not engaging.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "She was a spectacular woman.",
            "got a facial",
            "You look glorious.",
            "No, he's not really engaging.",
            "for a split second",
            "Well, she ain't made of wood.",
            "Do you want a ciggie?",
          ],
          watch: {
            videoUrl: "media/s02e04/03-funeral-glorious-facial.mp4",
            note:
              "Flashback · mourners · facial panic · You look glorious · Have you spoken to Dad? / He's avoiding me · No, he's not really engaging · split second · she ain't made of wood · ciggie?",
          },
          context: {
            tone: "Lexical · funeral reception (S2E4 flashback)",
            meanings: [
              "Scene: **Mum's funeral** flashback — Fleabag looks absurdly good; mourners compliment her; **Dad is avoiding her** (not engaging with grief or with her).",
              "She was a spectacular woman. = condolence line about Mum (repeated by guests).",
              "got a facial / get a facial = cosmetic skin treatment — Fleabag fears everyone will think she **primped** for the funeral.",
              "You look glorious. = another wrong-note compliment at the worst time.",
              "No, he's not really engaging. = **Dad** — script: *Have you spoken to Dad? — No, not yet. He's avoiding me. — No, he's not really engaging.* Not Harry.",
              "for a split second = Claire snaps: stop assuming the worst about someone **for a split second** (Godmother / Dad subtext).",
              "Well, she ain't made of wood. = reply to 'She's definitely trying to f*** my dad' — Godmother has desires too (ain't = spoken, informal).",
              "Do you want a ciggie? = British informal **cigarette** — small offer of relief amid chaos.",
            ],
            examples: [
              "GLORIOUS / SPECTACULAR — she was a spectacular woman · you look glorious · magnificent (mourners).",
              "FACIAL — get a facial · I got a fucking facial for my mother's funeral (full line).",
              "ENGAGING — not really engaging · engage with grief / with me.",
              "SPLIT SECOND — for a split second · give someone a split second.",
              "CIGGIE — fancy a ciggie? · do you want a ciggie?",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · glorious / facial / ciggie / split second when they fit.",
            starters: [
              "At a funeral, the worst thing you can say is…",
              "For a split second I thought…",
              "He's / she's not really engaging with…",
              "People aren't made of wood — but…",
            ],
            questions: [
              {
                kind: "episode",
                q: "At her mother's funeral she looks the best she has ever looked, and everyone tells her so. Claire and Boo even try to 'mess her up'. Why is looking good at a funeral treated almost like a crime? What do we expect grief to look like?",
                examples: [
                  "We expect grief to be visible — red eyes, no make-up.",
                  "Looking good reads as 'she doesn't care'.",
                  "Grief is supposed to be ugly, so beauty feels like a lie.",
                  "It's funny because her insides are the opposite.",
                ],
              },
              {
                kind: "episode",
                q: "The mourners all say the same things: 'She was a spectacular woman.' 'You look glorious.' Are funeral clichés useless — or are they a script that rescues people who have no idea what to say?",
                examples: [
                  "A script is better than silence.",
                  "Clichés make the family feel like nobody really knew her.",
                  "They're for the speaker, not the family.",
                  "One honest memory beats ten 'spectacular's.",
                ],
              },
              {
                kind: "episode",
                q: "On the day of the funeral, Godmother is already circling Dad, and Claire begs her sister not to think the worst of someone 'for a split second'. When a family loses its centre, does someone always rush in to fill the gap? Was Fleabag paranoid — or the only one paying attention?",
                examples: [
                  "The only one paying attention — and we know she was right.",
                  "Paranoid in the moment, right in the long run.",
                  "Grief makes people grab whatever is closest.",
                  "Claire needed her not to be right, just for one day.",
                ],
              },
              {
                kind: "personal",
                q: "What is the worst thing someone has said to you (or someone close to you) at a moment of loss — and what is the best? What actually helps: words, food, presence, silence, a cigarette outside?",
                examples: [
                  "Worst: 'Everything happens for a reason.'",
                  "Best: a friend who brought soup and didn't talk.",
                  "A cigarette outside with a cousin I barely know.",
                  "Someone telling a funny story about her.",
                ],
              },
              {
                kind: "personal",
                q: "Have you ever felt you were grieving 'the wrong way' — laughing, not crying, feeling nothing, or even feeling relief? Who decides what normal grief looks like?",
                examples: [
                  "I laughed at the funeral and felt like a monster.",
                  "I didn't cry for months, then cried at an advert.",
                  "Relief after a long illness — and then guilt.",
                  "Films decide, and they're wrong.",
                ],
              },
              {
                kind: "lexis",
                q: "'Have you spoken to Dad?' — 'He's avoiding me.' — 'No, he's not really engaging.' Who in your life is not really engaging right now — with you, with a problem, with reality? Why do people disengage instead of fighting?",
                examples: [
                  "My dad isn't really engaging with getting older.",
                  "A friend who only replies with memes.",
                  "Disengaging is easier than admitting you're scared.",
                  "I'm the one not engaging, if I'm honest.",
                ],
              },
              {
                kind: "lexis",
                q: "'Well, she ain't made of wood' — people have needs, even at the worst moment. Where is the line between understanding someone's desire and excusing terrible timing? Use it: 'Look, he ain't made of wood, but…'",
                examples: [
                  "Look, he ain't made of wood, but at the funeral?",
                  "Nobody's made of wood — timing still matters.",
                  "Desire is human; acting on it is a choice.",
                  "It's easier to judge when it's not your parent.",
                ],
              },
              {
                kind: "lexis",
                q: "Everyone calls her mum 'spectacular'. Describe someone you loved with 'She/He was a spectacular…' — then add one thing about them that wasn't spectacular at all. Why do we turn the dead into saints?",
                examples: [
                  "She was a spectacular cook — and a terrible driver.",
                  "He was a spectacular storyteller who never listened.",
                  "Saints are easier to miss than real people.",
                  "Because criticising the dead feels like cheating.",
                ],
              },
            ],
          },
        },
        {
          id: "funeral-buck-up",
          label: "Tell me about it · Buck up",
          teacher:
            "Bit 4 · same flashback · Dad on the bed · jealousy of Mum · cry · Buck up. Tape: tell me about it · buck up (full Dad line in examples). Talk: male grief · charm as armour · origin of Fleabag's mask.",
          blocks: ["watch", "context", "speak"],
          phrases: ["Tell me about it.", "Buck up."],
          watch: {
            videoUrl: "media/s02e04/04-tell-me-buck-up.mp4",
            note:
              "Dad on bed · Mum was fun/kind · Godmother interrupts · Fleabag cries · I don't know what to do · Tell me about it · Buck up. Smile. Charm. Off we go.",
          },
          context: {
            tone: "Lexical · Dad + grief script (S2E4 flashback)",
            meanings: [
              "Scene: Fleabag finds **Dad** on the bed; rare honest talk about Mum; **Godmother** lingers; Fleabag **cries**; Dad closes down.",
              "Tell me about it. = ‘I know exactly, same here’ — in the scene: Dad changing his shoes says ‘Bit tight.’ — ‘Oh, yeah. Tell me about it.’ (she kicks off her heels). Then he starts talking about Mum.",
              "Buck up. = pull yourself together (BrE, can sound brisk or caring depending on tone).",
              "Script continuation (examples, not tape): **Buck up. Smile. Charm. Off we go. We'll be okay.** — Plot Devices / Reddit: origin of her **charm** mask.",
            ],
            examples: [
              "TELL ME ABOUT IT — Ugh, tell me about it! · Tell me about it — weddings exhaust me too.",
              "BUCK UP — buck up · buck up, smile, charm · Buck up. Smile. Charm. Off we go.",
              "DAD BEAT — I don't know what to do · we'll be okay.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · tell me about it / buck up when they fit.",
            starters: [
              "In my family, when someone was sad, we…",
              "Tell me about it — that's exactly how I feel when…",
              "Someone told me to buck up when…",
              "What I'd say instead of 'buck up' is…",
            ],
            questions: [
              {
                kind: "episode",
                q: "The most honest conversation she ever has with her father starts with tight shoes: 'Bit tight.' — 'Oh, yeah. Tell me about it.' Why do real conversations so often start with something tiny and physical — shoes, tea, washing up, a cigarette?",
                examples: [
                  "Small things give you permission to stay in the room.",
                  "You can't start with 'Let's talk about Mum'.",
                  "Doing something with your hands makes eye contact optional.",
                  "The best talks in my family happen in the car.",
                ],
              },
              {
                kind: "episode",
                q: "He tells her: 'I found her very difficult, you know… She just knew how to be fun. How to be kind… I didn't like that about her… Today I was jealous of her.' Why would a man envy his wife's kindness — and why confess it to his daughter on the day of the funeral?",
                examples: [
                  "Her ease showed him how stiff he was.",
                  "He can only admit it now she can't hear it.",
                  "Fleabag is like her mum — so he's talking to her, too.",
                  "Grief makes you honest for about ten minutes.",
                ],
              },
              {
                kind: "episode",
                q: "She finally breaks down; he answers: 'Buck up. Smile. Charm. Off we go. We'll be okay.' Fans are split: a cruel shutdown, or the only love he knew how to give? Critics say this line built the Fleabag of series one — charm, jokes, sex instead of tears. Can one sentence from a parent shape a whole personality?",
                examples: [
                  "Yes — I still hear one sentence from my mum.",
                  "It's not one sentence; it's the hundredth time she heard it.",
                  "He gave her a survival kit, not a cure.",
                  "Cruel and loving at the same time.",
                ],
              },
              {
                kind: "episode",
                q: "Their one honest moment is interrupted: Godmother appears in the doorway and lingers. Why does the show put the woman who will replace Mum right there, at that exact moment?",
                examples: [
                  "To show she's already moving in — literally.",
                  "Every time Dad opens up, someone closes the door.",
                  "She controls the family's access to him from day one.",
                  "It's the moment Fleabag loses both parents.",
                ],
              },
              {
                kind: "personal",
                q: "What was your family's unspoken rule about sadness — talk it through, keep busy, make a joke, never mention it? Do you follow that rule now, or fight it?",
                examples: [
                  "Keep busy — we cleaned the whole house after Grandad died.",
                  "Jokes. Always jokes.",
                  "We never mentioned it; I talk about everything now.",
                  "I follow it without noticing, then catch myself.",
                ],
              },
              {
                kind: "personal",
                q: "Have you ever been the 'buck up' person for someone else — because you couldn't handle their pain? What would you say to them now?",
                examples: [
                  "I told a friend 'it'll be fine' because I didn't know what else to say.",
                  "Now I'd just say: 'That's awful. I'm here.'",
                  "I changed the subject — I still feel bad.",
                  "I'd ask what they need instead of guessing.",
                ],
              },
              {
                kind: "lexis",
                q: "'Tell me about it' — sympathy by sharing the same problem. When does it help, and when does it steal someone's moment ('You think that's bad? Wait till you hear mine')? Give a real example.",
                examples: [
                  "It helps when it's short — then you give the floor back.",
                  "My aunt turns every story into her story.",
                  "'Tell me about it' about tight shoes — perfect.",
                  "It kills the moment when someone's grieving.",
                ],
              },
              {
                kind: "lexis",
                q: "Is 'buck up' ever the right thing to say? Describe a situation where someone needed a 'buck up' more than a hug.",
                examples: [
                  "Before an exam — not after a funeral.",
                  "When a friend had been moping for months over nothing.",
                  "My coach said 'buck up' and I won the match.",
                  "Only if you've listened first.",
                ],
              },
            ],
          },
        },
        {
          id: "church-prayer-weighing",
          label: "Church · prayer · dodgy",
          teacher:
            "Bit 5 · night church · drunk Priest · whiskey · prayer / peace toast · confession invite. Tape: chunks · full lines in examples. Talk: faith vs irony · trust (leads into Bit 6 booth).",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "on the verge of",
            "get in the way",
            "You tell me what's weighing on your heart.",
            "Sounds dodgy!",
          ],
          watch: {
            videoUrl: "media/s02e04/05-church-prayer-weighing.mp4",
            note:
              "Pew / sacristy · I was on the verge of having a little prayer, actually · Here's to peace · those who get in the way of it · You tell me what's weighing on your heart · Sounds dodgy! · (confession booth — Bit 6)",
          },
          context: {
            tone: "Lexical · church night (S2E4) · before & into confession",
            meanings: [
              "Scene: **present** — Fleabag in church; **Priest** drunk; whiskey; she almost prayed; he toasts **peace**; he leads her toward **confession**.",
              "on the verge of = very close to doing something — *I was on the verge of having a little prayer, actually.*",
              "get in the way of = block / disturb — *Here's to peace. And those who get in the way of it.* (toast)",
              "weighing on your heart = worrying you / heavy on your mind — Priest: *You tell me what's weighing on your heart and I listen…*",
              "Sounds dodgy! = sounds suspicious / sketchy (BrE informal) — Fleabag deflects with humour.",
              "rage about = what to be angry about — in the confession monologue: someone to tell her *what to … rage about* (among other life instructions).",
            ],
            examples: [
              "ON THE VERGE OF — on the verge of tears / leaving / having a little prayer, actually.",
              "GET IN THE WAY — get in the way of peace · don't get in the way.",
              "SCRIPT TOAST — Here's to peace. And those who get in the way of it.",
              "WEIGHING ON YOUR HEART — You tell me what's weighing on your heart (full Priest line).",
              "SOUNDS DODGY — That sounds dodgy · Sounds dodgy!",
              "RAGE ABOUT — what to rage about · what to joke about and what not to (confession speech).",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · on the verge of / get in the way / weighing on your heart / dodgy when they fit.",
            starters: [
              "When things fall apart, I usually go to…",
              "I was on the verge of… but…",
              "What's weighing on people my age is…",
              "That sounds dodgy — I said that when…",
            ],
            questions: [
              {
                kind: "episode",
                q: "An atheist kneels in an empty church and tries to pray, then turns to the camera with a face that says 'I know, I know…'. Why do people who don't believe still pray when things fall apart? Who, or what, are they talking to?",
                examples: [
                  "To whoever is listening — it's about saying it out loud.",
                  "To the person they lost.",
                  "To the version of themselves who still had hope.",
                  "Habit from childhood comes back in a crisis.",
                ],
              },
              {
                kind: "episode",
                q: "He tells her about a man who wanted to be a saint so badly he castrated himself to stop the temptation, then raises a glass: 'Here's to peace. And those who get in the way of it.' Who is getting in the way of whose peace here? Is desire the enemy of peace — or proof you're alive?",
                examples: [
                  "She's in the way of his peace, and he's toasting her.",
                  "Peace without desire sounds like being dead.",
                  "He's drunk because peace isn't working.",
                  "Desire is the enemy of his job, not of peace.",
                ],
              },
              {
                kind: "personal",
                q: "When things fall apart, where do you go — a church, a bar, a friend's kitchen, a long walk, your phone? What are you hoping to find there?",
                examples: [
                  "A long walk — I think better when I move.",
                  "My sister's kitchen, no questions asked.",
                  "My phone — and it never helps.",
                  "An empty church, actually, even though I don't believe.",
                ],
              },
              {
                kind: "personal",
                q: "What is weighing on people your age right now — the thing almost everyone carries but rarely says out loud?",
                examples: [
                  "Money and the feeling we'll never own a home.",
                  "Loneliness, even with a thousand contacts.",
                  "Parents getting old.",
                  "The fear that we chose the wrong life.",
                ],
              },
              {
                kind: "lexis",
                q: "'I was on the verge of having a little prayer, actually.' Tell us about a time you were on the verge of something big — quitting, confessing, crying, leaving — and pulled back. What pulled you back?",
                examples: [
                  "I was on the verge of quitting — then got a pay rise.",
                  "On the verge of telling him — lost my nerve.",
                  "On the verge of tears in a meeting — held on until the loo.",
                  "I didn't pull back, and I'm glad.",
                ],
              },
              {
                kind: "lexis",
                q: "'Sounds dodgy!' is her reflex when someone offers pure kindness. Which offers sound dodgy to you precisely because they're too kind or too free? Use dodgy about a deal, a person, or a promise.",
                examples: [
                  "A free trial always sounds dodgy.",
                  "A stranger who's too helpful — dodgy.",
                  "A boss who promises 'family culture' sounds dodgy.",
                  "Kindness with no reason feels dodgy to me, sadly.",
                ],
              },
            ],
          },
        },
        {
          id: "confession-still-scared",
          label: "Confession · still scared",
          teacher:
            "Bit 6 · confession booth · monologue to the Priest (screen). Tape: rage about · without judgment (full line in examples). Talk: freedom as burden · truth behind a screen · fear after honesty.",
          blocks: ["watch", "context", "speak"],
          phrases: [
            "Tell me what to rage about.",
            "without judgment and in complete confidence",
          ],
          watch: {
            videoUrl: "media/s02e04/06-still-scared-confession.mp4",
            note:
              "Confession · I want someone to tell me what to wear, what to eat, what to rage about, what to joke about and what not to · without judgment and in complete confidence · Why am I still scared?",
          },
          context: {
            tone: "Lexical · confession booth (S2E4 close) · instructions for living",
            meanings: [
              "Scene: **confession booth** — Fleabag asks the Priest to be the person who tells her how to live: clothes, food, anger, humour, love.",
              "Tell me what to rage about. = give me a target for anger — she wants rage **assigned**, not discovered alone.",
              "Tell me what to joke about and what not to. = draw the line between coping humour and cruelty / bad taste.",
              "without judgment and in complete confidence = his promise — safe space language (also what therapy / good friends aim for).",
              "Why am I still scared? = after honesty, fear remains — not fixed by one speech.",
            ],
            examples: [
              "TELL ME WHAT TO… — Tell me what to wear · what to eat · what to rage about · who to vote for · who to love.",
              "Tell me what to joke about and what not to.",
              "WITHOUT JUDGMENT — listen without judgment · in complete confidence.",
              "WHY AM I STILL SCARED? — Why am I still scared? · scared of what happens next · scared of being known.",
            ],
          },
          speak: {
            mission:
              "Personal English · 60–90 s · tell me what to… / without judgment / still scared when they fit.",
            starters: [
              "If someone could tell me what to ___, I'd choose…",
              "I want to joke about ___, but not about…",
              "I'm still scared of… even when…",
              "The person I'd trust 'without judgment' is…",
            ],
            questions: [
              {
                kind: "episode",
                q: "She jokes that confession is so he can 'trap and control' her; he promises to listen 'without judgment and in complete confidence'. Why is it easier to tell the truth to someone behind a screen — a priest, a therapist, a stranger on a train, the camera?",
                examples: [
                  "You don't have to watch their face change.",
                  "A stranger can't use it against you tomorrow.",
                  "The screen turns a confession into a ritual, not a conversation.",
                  "The camera was her confidant long before the Priest.",
                ],
              },
              {
                kind: "episode",
                q: "In the booth she wants someone to tell her what to wear, what to eat, what to rage about, who to vote for, who to love. Freedom is supposed to be the dream — why can it feel like a burden?",
                examples: [
                  "Too many choices — I can't even pick a film.",
                  "If someone else decides, it's not my fault when it goes wrong.",
                  "I'd give away small choices, never who to love.",
                  "That's why people love strict religions and strict coaches.",
                ],
              },
              {
                kind: "episode",
                q: "'Why am I still scared?' — she has just been more honest than ever. Why doesn't honesty always bring relief?",
                examples: [
                  "Because now someone knows — and could leave.",
                  "Honesty opens the door; it doesn't pay the bills.",
                  "She's scared of wanting the Priest.",
                  "Relief comes later, or never, or only in sleep.",
                ],
              },
              {
                kind: "personal",
                q: "Finish three lines: 'Tell me what to rage about…' / 'Tell me what to joke about and what not to…' / 'I'm still scared of…' — make them true for you, not for the character.",
                examples: [
                  "Tell me what to rage about — I'd pick how expensive everything is.",
                  "Joke about work, not about my body.",
                  "Still scared of being ordinary.",
                  "Still scared people only like the funny version of me.",
                ],
              },
              {
                kind: "personal",
                q: "Who in your life listens 'without judgment and in complete confidence' — or who do you wish did? What stops you from saying the scary thing to them?",
                examples: [
                  "My best friend — I still edit myself.",
                  "Nobody — that's why I write it down.",
                  "A counsellor I saw once.",
                  "I'm scared they'll think I'm too much.",
                ],
              },
              {
                kind: "lexis",
                q: "Who tells you what to rage about these days — news, social media, friends, family? Name one thing that deserves more rage, and one that gets far too much.",
                examples: [
                  "The algorithm picks my rage for me.",
                  "More rage about housing, less about celebrities.",
                  "My dad rages about the news so I don't have to.",
                  "I rage about small things so I don't feel the big ones.",
                ],
              },
            ],
          },
        },
      ],
      finale: {
        prompt:
          "You went looking for quiet / comfort — and found something else. 60 s · at least 5 tape phrases.",
      },
      homework: {
        note: "Shadow 3–5 lines · 3 takes.",
      },
    },
    {
      id: "s02e05-06",
      season: 2,
      num: "5-6",
      title: "Episodes 5-6 · Claire’s crisis & the wedding",
      icon: "💍",
      tagline: "Sister in crisis · wedding day · season finale",
      synopsis:
        "Claire’s crisis puts the wedding on the line, then the big day brings endings: one club session, ten clips (S2E5 + S2E6). Phrases & talk blocks coming next.",
      beats: [
        {
          id: "red-flags",
          label: "Red flags",
          teacher:
            "S2E5 · beat 1 · Claire’s boyfriend dinner · tape: manageable · 7 discussion prompts = one per ‘green flag’ lie in the clip · learners pick 2–3, not all.",
          blocks: ["watch", "phrases", "context", "speak"],
          phrases: [
            "He's a little bit controlling. / But it's manageable.",
          ],
          watch: {
            videoUrl: "media/s02e05-06/01-red-flags.mp4",
            note: "Red flags",
          },
          context: {
            tone: "Discussion frame · ironic ‘virtues’ list",
            meanings: [
              "Fleabag sells each flaw as a plus; Claire says But it's manageable — the beat is about self-deception on dates.",
              "Club flow: watch once → steal manageable / controlling → Discussion Q1–7 in order of the clip (or tutor picks 2–3).",
            ],
          },
          speak: {
            mission:
              "Pick 2–3 questions · 60–90 s each · use manageable / red flag / But it's manageable where they fit.",
            starters: [
              "I'd walk at the moment when…",
              "That's a red flag for me because…",
              "But it's manageable — that's what people say when…",
              "Playful or patronising? I'd say…",
            ],
            questions: [
              {
                kind: "episode",
                q: 'He says: "I thought I wouldn\'t see you again unless you were in trouble." Starting a date by reminding someone that they only reach out when they need help — is that playful lawyer banter, or an immediate red flag of a superiority complex? Have you ever felt like someone was talking down to you from the very first minute of a date or a meeting, and did you call them out on it or just play along?',
                examples: [
                  "Lawyer banter can be flirty — but trouble-only is a power move.",
                  "I'd play along once, then I wouldn't text back.",
                  "I called it out: 'Do you always open like that?'",
                  "Fleabag stays — Claire minimises; that's the pattern.",
                ],
              },
              {
                kind: "episode",
                q: 'He says: "I love word play. Shakespeare uses word play." When someone tries too hard to sound smart with an obvious cliché, is that a real red flag to leave, or just harmless nervousness on a first date? Have you ever met someone who tried way too hard to impress you with intelligence or name-dropping, or caught yourself doing it out of nerves?',
                examples: [
                  "Name-dropping Shakespeare is a yellow flag, not instant leave.",
                  "I name-dropped when I was nervous — I cringe now.",
                  "You needed the top bit — the joke dies without setup; same with cleverness.",
                  "I'd stay for coffee, not for a second date.",
                ],
              },
              {
                kind: "episode",
                q: 'He says: "I\'ve got a big case tomorrow." (cutting her off mid-story). If someone interrupts your story just to brag about their important job, is it time to walk away or do you give them a second chance? How quickly do you notice when a person only wants to talk about themselves, and what is your polite or not-so-polite way of ending that conversation?',
                examples: [
                  "Second chance if they notice and shut up.",
                  "I use: 'Anyway — what I was saying was…'",
                  "Not-so-polite: I'd check my phone and leave.",
                  "Big case tomorrow = CV on a plate.",
                ],
              },
              {
                kind: "personal",
                q: 'He says: "Don\'t eat that." Where is the line between playful teasing and actual controlling behaviour — would someone telling you what to eat or order make you run immediately? Has anyone ever tried to manage small choices for you early on, like food, clothes, or plans, and how did you react in that moment?',
                examples: [
                  "Don't eat that + But it's manageable = classic minimising.",
                  "Teasing: same dish, laughing — controlling: veto with a straight face.",
                  "I'd run if it's order one, date two.",
                  "They chose my outfit — I felt small, not cared for.",
                ],
              },
              {
                kind: "personal",
                q: 'He says: "I have a sister." (as proof he is a feminist). Is using a lazy cliché like "I have a sister" or "I have a mom" a real dealbreaker, or is it normal for people to give clumsy answers when put on the spot? What is the most cliché or unconvincing "green flag" people usually brag about on dates or job interviews to sound like a good person?',
                examples: [
                  "I have a sister proves nothing — actions do.",
                  "Job interview: 'I'm a perfectionist' — eye roll.",
                  "Green flag cliché: 'I love travel' with no curiosity.",
                  "Clumsy answer OK once; pattern is the flag.",
                ],
              },
              {
                kind: "personal",
                q: 'He says: "I\'m just going to go for a shit." Is extreme bluntness like this refreshing honesty without fake politeness, or is it blatant disrespect that means you should leave right away? Where do you draw the line between being brutally honest and having zero manners, and have you ever stayed silent when someone crossed that line?',
                examples: [
                  "Refreshing with close friends — not on a first meet-the-sister dinner.",
                  "Honesty without timing is just noise.",
                  "I stayed silent — I regret it.",
                  "I'm ignoring that — Fleabag's move when it's too much.",
                ],
              },
              {
                kind: "personal",
                q: 'He says: "You want to go and have sex? I\'m really good at it. I\'m really good at it." Does repeating "I\'m really good at it" twice sound genuinely confident, or does it scream insecurity and a guaranteed bad experience? In your experience, when someone brags loudly about how great they are at something — work, relationships, anything — how often do they actually live up to the hype?',
                examples: [
                  "Say it once, maybe; twice is a meme.",
                  "Bragging rarely matches delivery.",
                  "Confidence is quiet; repetition is panic.",
                  "I'd laugh, then leave — Claire doesn't.",
                ],
              },
            ],
          },
        },
        {
          id: "chatty-wednesday",
          label: "Chatty Wednesday",
          teacher: "S2E5 · beat 2 · Chatty Wednesday / Quiet Tuesday · café with the Priest · pairs 2–3 questions, then plenary.",
          blocks: ["watch", "phrases", "speak"],
          phrases: [
            "No, can we just stop chatting, just for a second please, Joe?!",
            "I thought I was looking jolly.",
          ],
          watch: {
            videoUrl: "media/s02e05-06/02-chatty-wednesday.mp4",
            note: "Chatty Wednesday · stop chatting · jolly · new job goodbye.",
          },
          speak: {
            mission: "Pairs · pick 2–3 questions · personal English.",
            starters: [
              "For me, Chatty Wednesday is when…",
              "I'd ask for silence when…",
              "I'm not jolly when…",
            ],
            questions: [
              {
                kind: "personal",
                q: "In your life, do you have days when you need everyone to talk to you — and days when one more conversation feels unbearable? How do people around you know which day it is — or do they get it wrong?",
              },
              {
                kind: "personal",
                q: "Have you ever had to ask someone — friend, partner, colleague — to stop talking so you could say something serious? What happened: did they listen, or did you give up and stay \"jolly\"?",
              },
              {
                kind: "personal",
                q: "Tell about a time you thought you were fine or cheerful, and someone read disaster on your face. Did you want them to see it, or did you feel exposed?",
              },
              {
                kind: "personal",
                q: "What's something you've told yourself you can \"deal with\" while secretly knowing you can't? One real example — work, family, health, or a relationship.",
              },
              {
                kind: "personal",
                q: "When have you left a place or person with \"good news\" that was also a goodbye? Did you say what you meant, or keep it light?",
              },
              {
                kind: "personal",
                q: "Have you ever ended something — friendship, flirt, job — with politeness so polished it felt almost cruel? What did you actually mean underneath?",
              },
              {
                kind: "personal",
                q: "After pairs: one sentence — \"Talking is how I avoid…\" or \"Silence is how I protect…\"",
              },
              {
                kind: "personal",
                q: "After pairs: is \"manageable\" (beat 1) a cousin of \"I can deal with it\" when clearly something isn't OK?",
              },
            ],
          },
        },
        {
          id: "haircut",
          label: "Haircut",
          teacher:
            "S2E5 · beat 3 · Claire’s haircut crisis on the phone — horrendous vs edgy vs unsalvageable.",
          blocks: ["watch", "phrases", "context", "speak"],
          phrases: [
            "It's horrendous. / It's edgy. / It's unsalvageable!",
          ],
          watch: {
            videoUrl: "media/s02e05-06/03-haircut.mp4",
            note:
              "Claire hates the cut · Fleabag spins: horrendous → modern → edgy → chic → unsalvageable (E05 ~8:40).",
          },
          context: {
            tone: "Lexical · haircut meltdown · polite vs brutal honesty",
            meanings: [
              "It's horrendous. — Claire / truth: the cut looks terrible, shocking.",
              "horrendous = extremely bad or shocking (stronger than awful).",
              "It's edgy. — Fleabag's fake compliment: edgy = deliberately unconventional, provocative, 'cool-dangerous' (fashion, hair, attitude). Here it's irony — Claire does not feel edgy, she feels ruined.",
              "edgy (style) ≠ just 'on edge' (nervous) — same word, different senses.",
              "It's unsalvageable! — cannot be fixed or rescued; the hair is past saving (salvage = save something from ruin).",
            ],
          },
          speak: {
            mission: "Pairs · 2 questions each, or whole group · 3–4 min per question.",
            starters: [
              "I'd call it horrendous when…",
              "Edgy for me means…",
              "Unsalvageable is when…",
            ],
            questions: [
              {
                kind: "personal",
                q: "When has a friend \"rescued\" you with a compliment that wasn't true, calling something horrendous edgy or cool? Did you want the lie, or did you need them to say it's unsalvageable?",
              },
              {
                kind: "personal",
                q: "Tell about a time your hair, clothes, or look felt tied to your job, confidence, or identity, and something went wrong. What did you call it in the moment: disaster, edgy, manageable?",
              },
              {
                kind: "personal",
                q: "Are you usually the person who says the brutal truth (horrendous / unsalvageable) or the person who spins it to keep the peace? One story where that habit helped or backfired.",
              },
              {
                kind: "personal",
                q: "Beyond hair: what in your life has felt unsalvageable for a week or two, then wasn't? Or the opposite: you called it manageable and it wasn't?",
              },
            ],
          },
        },
        {
          id: "change-your-life",
          label: "Change your life",
          teacher:
            "S2E5 · beat 4 · Anthony's salon · Hair isn't everything → Fleabag's monologue · then change your life / not in here.",
          blocks: ["watch", "phrases", "context", "speak"],
          phrases: [
            "We wish it wasn't, so we could actually think about something else occasionally, but it is.",
            "Hair is everything, Anthony.",
          ],
          watch: {
            videoUrl: "media/s02e05-06/04-change-your-life.mp4",
            note:
              "Anthony: Hair isn't everything. · Monologue: good day/bad day · power · fertility · exploited · pays your bills. · If you want to change your life… not in here.",
          },
          context: {
            tone: "Theme · ideology vs lived experience",
            meanings: [
              "Anthony (man): Hair isn't everything. = rational, dismissive comfort.",
              "Fleabag: We wish it wasn't… but it is. = women want freedom from beauty labour; reality still punishes you.",
              "Good day / bad day · symbol of power · fertility = hair tied to status, age, gender norms, who's 'professional'.",
              "Some people are exploited for it and it pays your fucking bills = race, class, influencers, sex work, any job where image is income.",
              "No it isn't (your inner voice / audience): do you believe hair is everything, or hate that society makes it feel true?",
              "If you want to change your life, change your life. It's not going to happen in here. = salon fixes surface; crisis (Claire, miscarriage) needs action elsewhere.",
            ],
          },
          speak: {
            mission:
              "Pairs · pick 2 questions · ideology (it shouldn't matter) vs your real life (it did matter).",
            starters: [
              "I wish it wasn't, but…",
              "Hair isn't everything, except when…",
              "It pays the bills when…",
              "If you want to change your life…",
            ],
            questions: [
              {
                kind: "personal",
                q: "Anthony says \"Hair isn't everything.\" Fleabag says we wish that were true so we could think about something else, but it isn't. In your life, what have you been told \"shouldn't matter\" (looks, weight, age, clothes, accent) even though it clearly affected a job, a date, a meeting, or your mood?",
              },
              {
                kind: "personal",
                q: "When has your hair, body, or face honestly been \"the difference between a good day and a bad day\"? Was that pressure mostly from you, from other people, or from work/social media?",
              },
              {
                kind: "personal",
                q: "Fleabag links hair to power, fertility, exploitation, and paying the bills. Has your appearance ever been part of how you earn money or avoid losing opportunities (photos, dress code, \"looking young\", hiding grey, covering tattoos, etc.)? One concrete story.",
              },
              {
                kind: "personal",
                q: "Do you mostly live in team \"Hair isn't everything\" or team \"Hair is everything\" on a bad week? When did those two voices fight inside you after a haircut, a comment, or a mirror moment?",
              },
              {
                kind: "personal",
                q: "She ends with \"If you want to change your life, change your life. It's not going to happen in here.\" What is something you once tried to fix with a haircut, shopping, or a makeover when the real problem was elsewhere?",
              },
            ],
          },
        },
        {
          id: "klare",
          label: "Claire",
          teacher:
            "S2E5 · beat 5 · Klare collision · fake hair praise · bassoon vs fun · such a day with it.",
          blocks: ["watch", "phrases", "context", "speak"],
          phrases: [
            "Hey, I don't want to get in the way of your family day.",
            "Honestly, I've had such a day with it.",
          ],
          watch: {
            videoUrl: "media/s02e05-06/05-klare.mp4",
            note:
              "Klare · I love your hair · penguins invite · bassoon · No biggie · Well, that was exhausting.",
          },
          context: {
            tone: "Being seen on a bad day · performance vs truth",
            meanings: [
              "Claire is in crisis; an old contact sees 'Klare' + 'edgy' hair. Fleabag performs hype; Claire performs thanks.",
              "Honestly, I've had such a day with it = the truth leaks out after polite small talk.",
              "Fleabag skips the invite, carries the bassoon: sister duty over her own fun; 'get in the way of her family days' is dark family humour.",
              "Links beat 3–4: hair still isn't 'nothing' when someone you care about might see you.",
              "Contrast: people you're scared to meet vs people who seem to accept you 'any version' — trust, fantasy, or real safety?",
            ],
          },
          speak: {
            mission: "Pairs · pick 2–3 · who you hide from vs who you trust to see you.",
            starters: [
              "I've had such a day with it when…",
              "I didn't want them to see me because…",
              "No biggie, but actually…",
            ],
            questions: [
              {
                kind: "personal",
                q: "On a bad day (hair, skin, crying, no sleep, wrong outfit), how scared are you that someone you fancy, an ex, a colleague, or someone you want to impress will see you? Have you hidden, cancelled, or walked another route to avoid being seen?",
              },
              {
                kind: "personal",
                q: "Is there someone who makes you feel accepted as you are, almost always \"beautiful\" in their eyes (partner, friend, parent, crush)? How does that change your behaviour on bad days compared with people you want to impress? Have you ever tested it on purpose, or not believed them?",
              },
              {
                kind: "personal",
                q: "When has someone greeted you with \"I love your hair\" or \"you look great\" on a day you felt horrendous? Did you play along, correct them, or leave thinking Honestly, I've had such a day with it?",
              },
              {
                kind: "personal",
                q: "Have you ever been misread as a cooler or happier version of yourself (new name, new style) while you were actually falling apart inside? What did you need from that person instead of compliments?",
              },
              {
                kind: "personal",
                q: "When did you say \"No biggie\" or \"it's fine\" while doing a big favour (family, work, a friend) and secretly resenting it or feeling exhausted after, like Well, that was exhausting?",
              },
              {
                kind: "personal",
                q: "Tell about a time you turned down something fun or freeing because family duty came first (a kid, a step-child, a parent, a wedding chore). Do you still think it was the right choice?",
              },
            ],
          },
        },
        {
          id: "miscarriage",
          label: "Miscarriage",
          teacher:
            "S2E5–6 · beat 6 · loss, relief, lies at the wedding · optional share / hypothetical OK · tutor sensitive.",
          blocks: ["watch", "phrases", "context", "speak"],
          phrases: [
            "I just felt … relief. / I didn't want my husband's baby.",
            "Like a goldfish out of the bowl sort of thing.",
          ],
          watch: {
            videoUrl: "media/s02e05-06/06-miscarriage.mp4",
            note:
              "Hospital · cathartic · relief · sister cover · wedding speech · goldfish line · showing off about your miscarriage.",
          },
          context: {
            tone: "Taboo feelings · wrong comfort · family performance",
            meanings: [
              "Claire: relief + didn't want husband's baby + Isn't that awful? = grief and guilt can coexist.",
              "I'm sorry you lost it = polite script; can miss the other person's real feeling.",
              "Fleabag 'shows off' miscarriage at wedding to protect Claire / chaos: public grief as shield.",
              "Goldfish out of the bowl = dark humour: body said no; not everyone mourns the same story.",
            ],
          },
          speak: {
            mission:
              "Pairs · pick 2 · share only what is safe · or speak about a friend / fiction.",
            starters: [
              "I'm sorry you lost it sounds wrong when…",
              "Relief without saying relief…",
              "In public I said… in private I felt…",
            ],
            questions: [
              {
                kind: "personal",
                q: "Have you (or someone close to you) ever felt something 'forbidden' around a loss or a ending: relief, numbness, even freedom, alongside sadness or guilt? If you prefer, talk about a friend or a character instead of yourself.",
              },
              {
                kind: "personal",
                q: "What is the worst or most empty thing someone said when they were trying to comfort you (or what you said because you did not know what else to say)? Did you want honesty, silence, practical help, or something else?",
              },
              {
                kind: "personal",
                q: "When has pain become public too fast (family chat, party, wedding, work)? How did it feel to perform grief, humour, or 'I'm fine' for an audience?",
              },
              {
                kind: "personal",
                q: "Have you ever lied or exaggerated for someone you love at a family event (cover a secret, change the story, take the blame)? What did loyalty cost you that day?",
              },
              {
                kind: "personal",
                q: "Fleabag uses dark images (goldfish out of the bowl). When life is too much, do you use humour to survive, or does humour feel disrespectful? One example from your culture or your life.",
              },
            ],
          },
        },
        {
          id: "fuck-you",
          label: "Fuck you",
          teacher:
            "S2E6 · beat 7 · Martin · wedding · when to walk away vs stay and fight.",
          blocks: ["watch", "phrases", "context", "speak"],
          phrases: [
            "I want you to leave me. / Absolutely not! I'm staying right here.",
            "I am not a bad guy! I just have a bad personality.",
          ],
          watch: {
            videoUrl: "media/s02e05-06/07-fuck-you.mp4",
            note:
              "Drunk Martin · speech · tried it on · bad personality · won't leave · Please, leave me.",
          },
          context: {
            tone: "Boundaries · public fight · stay vs go",
            meanings: [
              "She says fuck off; he won't leave: refusing a clear exit is control.",
              "She stays to wreck his speech: punishment for Claire, not diplomacy.",
              "I'm not a bad guy, just a bad personality: minimising harm as fate, not choice.",
              "I won't leave until you're begging: leaving is women's work in his script; her Please, leave me flips it.",
              "Critics often read Martin as unredeemed: Irish Times finale pairs Claire finally asking him to go.",
              "When to walk away: when the other person needs you to lose so they can feel loved.",
            ],
          },
          speak: {
            mission: "Pairs · pick 2–3 · when you left, when you should have.",
            starters: [
              "I should have left when…",
              "I stayed because…",
              "I won't leave until… was said when…",
            ],
            questions: [
              {
                kind: "episode",
                q: "Fleabag could walk away but stays to destroy Martin's speech at a wedding. When is staying to fight brave, and when is it self-harm or cruelty to someone else's day?",
              },
              {
                kind: "personal",
                q: "Have you ever said clearly \"leave me\" or \"go away\" and the other person refused to move? At what point did you realise staying in the room was dangerous, not dramatic?",
              },
              {
                kind: "personal",
                q: "When have you stayed in a fight (party, family dinner, work) past the moment you should have left? What were you trying to win: truth, dignity, revenge, or someone else's rescue?",
              },
              {
                kind: "personal",
                q: "Martin lists chores as proof he's a good husband. When has someone defended bad behaviour with \"I do a lot for you\"? Did that ever make you stay longer than you should?",
              },
              {
                kind: "personal",
                q: "Tell about a time you humiliated someone in public, or were humiliated, and only later asked: should one of us have left ten minutes earlier?",
              },
            ],
          },
        },
        {
          id: "dad",
          label: "Dad",
          teacher: "S2E6 · beat 8 · dressing room with Dad (E06 ~14:11).",
          blocks: ["watch", "phrases"],
          phrases: ["Do you want to make a run for it?"],
          watch: {
            videoUrl: "media/s02e05-06/08-dad.mp4",
            note: "Make a run for it — smuggle out in mum's dress (same scene as cup of tea / like you).",
          },
        },
        {
          id: "priest-love",
          label: "Priest · love",
          teacher:
            "S2E6 · beat 9 · bus stop · God / love · fourth wall themes · pick 2–3 deep questions.",
          blocks: ["watch", "phrases", "context", "speak"],
          phrases: [
            "Is it God, isn't it?",
            "No, let's just leave that out there just for a second on its own.",
          ],
          watch: {
            videoUrl: "media/s02e05-06/09-priest-love.mp4",
            note:
              "After wedding · bus · It's God · worst thing I love you · leave it out there (clip may include small talk before).",
          },
          context: {
            tone: "Forbidden love · confession · audience as witness",
            meanings: [
              "Therapist (S2): do you want to fuck the priest or fuck God? Fleabag flips: Is it God, or is it me?",
              "Priest notices when she 'leaves' to camera: intimacy vs performing your pain to a witness.",
              "She stops him answering: let I love you sit in the air. Not every love gets a plot resolution.",
              "Critics (Irish Times, Vogue): bus-stop minutes as the real finale; romance dissolves, honesty stays.",
            ],
          },
          speak: {
            mission:
              "Pairs · 2–3 questions · episode ideas welcome, then personal.",
            starters: [
              "Is it God or is it me when…",
              "I wanted what I couldn't have when…",
              "I left it out there without an answer when…",
            ],
            questions: [
              {
                kind: "episode",
                q: "Is it God, or is it me? When you fall for someone 'impossible' (taken, far away, wrong timing, faith, work ethics), do you sometimes confuse desire with transcendence, punishment, or self-sabotage?",
              },
              {
                kind: "episode",
                q: "The Priest catches her 'going somewhere' when she talks to us. Who is your real audience when you suffer: a friend, the internet, a diary, God, an ex? What changes when someone you love notices you performing pain?",
              },
              {
                kind: "personal",
                q: "Have you ever said \"I love you\" and asked the other person not to reply yet, or walked away before they could fix it? What were you protecting: them, yourself, or the truth of the feeling?",
              },
              {
                kind: "personal",
                q: "When has wanting what you cannot have felt more addictive than actually being with someone available? How did it end (or how are you managing it now)?",
              },
              {
                kind: "personal",
                q: "HuffPost / critics: their love works because sex was not the point first. Have you had a connection that was almost entirely talk, honesty, and forbidden rules? What did that do to you compared with 'easy' relationships?",
              },
            ],
          },
        },
        {
          id: "i-love-you-too",
          label: "I love you too",
          teacher:
            "S2E6 · beat 10 · It'll pass · I love you too · church ban · series ending · deep close.",
          blocks: ["watch", "phrases", "context", "speak"],
          phrases: [
            "It'll pass.",
            "I love you, too.",
          ],
          watch: {
            videoUrl: "media/s02e05-06/10-i-love-you-too.mp4",
            note:
              "It'll pass · never allowed in my church again · I love you too · walk · (finale may continue in music).",
          },
          context: {
            tone: "Anti rom-com ending · reciprocation without future",
            meanings: [
              "It'll pass: for her love, his temptation, or shame (debated). Comfort that hurts.",
              "Andrew Scott insisted on I love you too (Metro): one sentence of reciprocation, then separation.",
              "You're never ever allowed in my church again: boundary + joke; no neat reunion.",
              "Vogue / Conversation: ending alone is hope; not 'fixed by the right man'. Fourth wall: she stops needing the viewer as confessor.",
            ],
          },
          speak: {
            mission: "Plenary or pairs · 2 questions minimum · honest endings.",
            starters: [
              "It'll pass felt kind when…",
              "It'll pass felt cruel when…",
              "I loved someone I couldn't keep when…",
            ],
            questions: [
              {
                kind: "episode",
                q: "When the Priest says \"It'll pass,\" is he comforting her, himself, or the institution? Would you rather hear that, or a false promise to leave together?",
              },
              {
                kind: "episode",
                q: "Reddit splits on \"I love you too\": romantic reciprocation vs pastoral love. Does it change the ending for you? Must love be shown by staying, or can leaving also be love?",
              },
              {
                kind: "personal",
                q: "Tell about a love that ended correctly but painfully: right person, wrong season, vows, country, family. Did time prove \"it'll pass,\" or did it stay with you in a different form?",
              },
              {
                kind: "personal",
                q: "British Vogue: Fleabag must not be 'saved' by a man to earn a happy ending. When has popular culture lied to you about love fixing loneliness? What actually helped instead?",
              },
              {
                kind: "personal",
                q: "Dad says she loves better than the rest, so it hurts more. Are you that person in your family or friend group? Is deep feeling a strength, a burden, or both for you?",
              },
              {
                kind: "personal",
                q: "If your story ended here, alone, after mutual \"I love you\" but no future: would you call it failure, freedom, or unfinished? What would you do the next morning?",
              },
            ],
          },
        },
      ],
      finale: {
        prompt:
          "Season 2 close — Claire’s crisis into wedding day. Improv + tape phrases (fill beats first).",
      },
      homework: {
        note: "Shadow 3–5 lines · 3 takes · all 10 clips play in order (audio).",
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

  /** Build linear screens: beats → finale → homework */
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
        phraseClips: b.phraseClips || [],
        watch: b.watch || null,
        context: b.context || null,
        speak: b.speak || null,
        lexRound: b.lexRound || null,
        exampleRound: b.exampleRound || null,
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
        "All cool words stay on screen. Learners improvise — mission: use as many tape phrases as they can.",
      prompt: (session && session.finale && session.finale.prompt) || "Improvise with the tape phrases.",
      time: "10–15 min",
    });
    var clips = [];
    beats.forEach(function (b, i) {
      var url = b && b.watch && b.watch.videoUrl;
      if (!url || /youtu\.be\/|youtube\.com\//i.test(String(url))) return;
      clips.push({
        label: (b && b.label) || "Clip " + (i + 1),
        src: String(url),
        optional: !!(b && b.optional),
      });
    });
    screens.push({
      kind: "homework",
      id: "homework",
      label: "Homework",
      short: "HW",
      teacher:
        "Shadowing at home — audio only, clips play one after another. No video.",
      note:
        (session && session.homework && session.homework.note) ||
        "Play the clips in order (audio only) · shadow 3–5 lines × 3 takes.",
      clips: clips,
      time: "20–30 min",
    });
    return screens;
  }

  global.FLEABAG_BLOCK_META = BLOCK_META;
  global.FLEABAG_WORKSHOP_SESSIONS = SESSIONS;
  global.FLEABAG_WORKSHOP_getSession = getSession;
  global.FLEABAG_WORKSHOP_getSessionsBySeason = getSessionsBySeason;
  global.FLEABAG_WORKSHOP_buildFlow = buildFlow;
  /** legacy empty — lesson uses buildFlow */
  global.FLEABAG_WORKSHOP_STEPS = [];
})(typeof window !== "undefined" ? window : globalThis);
