/**
 * Unit 10 · WB Track 10 — Thomas Barker (ex-criminal) — Cool phrases.
 * window.FCE_U10_THOMAS_BARKER_LEXIS
 */
(function (W) {
  "use strict";

  var TRACK_AUDIO =
    "https://storage.yandexcloud.net/cpeaudio/fce/RfB2First_WB_Track%2010.mp3";

  var PHRASE_ROWS = [
    {
      group: "Home life",
      en: "break the law",
      ru: "нарушать закон",
      sense: "Do something illegal.",
      context: "you started breaking the law when you were very young"
    },
    {
      group: "Home life",
      en: "it's a common thing",
      ru: "это обычное дело / часто бывает",
      sense: "It happens a lot; people often do this.",
      context: "I know it's common for people who've gone bad to blame their family"
    },
    {
      group: "Home life",
      en: "blame his parents for his upbringing",
      ru: "винить родителей за воспитание",
      sense: "Say your parents / childhood are the reason you went wrong.",
      context: "blame their family and their upbringing"
    },
    {
      group: "Home life",
      en: "they didn't row much",
      ru: "они почти не ссорились",
      sense: "They didn't argue / fight a lot at home.",
      context: "they both worked hard and they didn't row much"
    },
    {
      group: "First crimes",
      en: "I fell in with the bad crowd",
      ru: "связался с плохой компанией",
      sense: "Started hanging around with the wrong people.",
      context: "I suppose I fell in with a bad crowd"
    },
    {
      group: "First crimes",
      en: "persuasive / persuade",
      ru: "убедительный / убеждать",
      sense: "Able to talk someone into doing something.",
      context: "But these kids were very persuasive"
    },
    {
      group: "First crimes",
      en: "shoplift sweets",
      ru: "воровать сладости из магазина",
      sense: "Steal sweets from a shop without paying.",
      context: "They used to shoplift sweets and drinks from the local newsagent's"
    },
    {
      group: "First crimes",
      en: "newsagent's",
      ru: "газетный киоск / магазинчик прессы",
      sense: "A small shop that sells newspapers, sweets and drinks.",
      context: "from the local newsagent's"
    },
    {
      group: "First crimes",
      en: "we got away with it",
      ru: "нам это сошло с рук",
      sense: "Nobody caught us, so we weren't punished.",
      context: "We got away with it, so we did it again and again"
    },
    {
      group: "First crimes",
      en: "we got caught",
      ru: "нас поймали",
      sense: "The police / someone discovered what we were doing.",
      context: "Although it was quite risky, we never got caught"
    },
    {
      group: "Later crimes",
      en: "break in and steal money",
      ru: "вломиться и украсть деньги",
      sense: "Enter a house illegally and take cash.",
      context: "break in and steal money when we knew they'd be out for a while"
    },
    {
      group: "Later crimes",
      en: "it never crossed my mind",
      ru: "мне даже в голову не приходило",
      sense: "I never even thought of that possibility.",
      context: "it never crossed my mind that the police would find us"
    },
    {
      group: "Violence / arrest",
      en: "one of them got violent",
      ru: "один из них применил насилие",
      sense: "One of the group started using force.",
      context: "that all changed when one of the guys got violent"
    },
    {
      group: "Violence / arrest",
      en: "we were burgling / burglar",
      ru: "мы грабили дом / взломщик",
      sense: "Breaking into a house to steal. A burglar is the person who does this.",
      context: "We were burgling an old lady's house"
    },
    {
      group: "Violence / arrest",
      en: "she came at us with an umbrella",
      ru: "она бросилась на нас с зонтом",
      sense: "She ran towards us, ready to hit us with an umbrella.",
      context: "she was still at home and came at us with an umbrella"
    },
    {
      group: "Violence / arrest",
      en: "she hit her head",
      ru: "она ударилась головой",
      sense: "Her head struck something when she fell.",
      context: "one of my mates pushed her over and she hit her head"
    },
    {
      group: "Violence / arrest",
      en: "she was hurt quite badly",
      ru: "она довольно сильно пострадала",
      sense: "She was injured seriously, not just a little.",
      context: "She was hurt quite badly"
    },
    {
      group: "Violence / arrest",
      en: "and ended up",
      ru: "и в итоге оказался",
      sense: "And as a result I found myself in this situation.",
      context: "We got caught and I ended up doing a stretch in prison"
    },
    {
      group: "Violence / arrest",
      en: "a stretch in prison",
      ru: "срок в тюрьме",
      sense: "A period of time spent in prison.",
      context: "I ended up doing a stretch in prison"
    },
    {
      group: "Prison",
      en: "And how did this affect you?",
      ru: "И как это на тебя повлияло?",
      sense: "What change did this have on your feelings or life?",
      context: "And how did that affect you?"
    },
    {
      group: "Prison",
      en: "looking back on",
      ru: "оглядываясь назад",
      sense: "Thinking now about what happened then.",
      context: "Looking back, I'm really glad we were caught"
    },
    {
      group: "Prison",
      en: "glad we were caught",
      ru: "рад, что нас поймали",
      sense: "Happy now that the police stopped us.",
      context: "I'm really glad we were caught"
    },
    {
      group: "Prison",
      en: "it brought me to my senses",
      ru: "это меня отрезвило / привело в чувство",
      sense: "It made me realise I had to change.",
      context: "It brought me to my senses"
    },
    {
      group: "Prison",
      en: "you are surrounded",
      ru: "ты окружён (людьми / обстановкой)",
      sense: "There are such people all around you.",
      context: "You're surrounded by guys who have done some bad things"
    },
    {
      group: "After prison",
      en: "I do well at school",
      ru: "хорошо учиться в школе",
      sense: "Get good results as a student. (Thomas hadn't done well.)",
      context: "at school I hadn't done well"
    },
    {
      group: "After prison",
      en: "get any qualifications",
      ru: "получить какую-либо квалификацию",
      sense: "Pass exams / get certificates that prove you can do a job.",
      context: "I hadn't wanted to study or get any qualifications"
    },
    {
      group: "After prison",
      en: "car mechanic",
      ru: "автомеханик",
      sense: "Someone whose job is to repair cars.",
      context: "by the time I came out, I was a qualified car mechanic"
    },
    {
      group: "After prison",
      en: "part-time job",
      ru: "работа на неполный день",
      sense: "Work for only some of the week, not full-time.",
      context: "They got me a part-time job to go to when I was released"
    },
    {
      group: "After prison",
      en: "release",
      ru: "освобождение / выход на свободу",
      sense: "When you are allowed to leave prison.",
      context: "a part-time job to go to when I was released"
    },
    {
      group: "After prison",
      en: "much more unlikely",
      ru: "гораздо менее вероятно",
      sense: "Far less likely to happen.",
      context: "It meant it was much more unlikely that I would ever go back to my previous life"
    },
    {
      group: "After prison",
      en: "shut the door on him",
      ru: "захлопнуть перед ним дверь (отказать в помощи)",
      sense: "Refuse to help or to let someone back into your life.",
      context: "I wouldn't have blamed them if they'd shut the door on me"
    },
    {
      group: "Helping others",
      en: "to youth clubs",
      ru: "в молодёжные клубы",
      sense: "Places where young people meet after school.",
      context: "I go to youth clubs and schools and talk about my own experiences"
    },
    {
      group: "Helping others",
      en: "help out",
      ru: "выручить, помочь",
      sense: "Give someone practical help when they need it.",
      context: "I wish there had been someone to help me out when I was at that stage"
    }
  ];

  /** Exact substrings in the audioscript (pink cool-phrase marks). */
  var TRANSCRIPT_COOL_PHRASES = [
    "breaking the law",
    "broken the law",
    "gone bad",
    "blame their family and their upbringing",
    "didn't row much",
    "little angel",
    "fell in with a bad crowd",
    "persuasive",
    "shoplift sweets",
    "newsagent's",
    "got away with it",
    "got caught",
    "break in and steal money",
    "never crossed my mind",
    "playing at being a criminal",
    "got violent",
    "burgling",
    "came at us with an umbrella",
    "hit her head",
    "hurt quite badly",
    "ended up doing a stretch in prison",
    "And how did that affect you",
    "Looking back",
    "glad we were caught",
    "brought me to my senses",
    "You're surrounded",
    "hadn't done well",
    "get any qualifications",
    "car mechanic",
    "part-time job",
    "released",
    "much more unlikely",
    "shut the door on me",
    "in with the wrong crowd",
    "youth clubs",
    "help me out",
    "it's common for people who've gone bad"
  ];

  var TRANSCRIPT_EXAM_LINES = [
  { q: 1, phrase: "I don't think there was anything wrong with my home life" },
    {
      q: 2,
      phrase:
        "I suppose I fell in with a bad crowd. And these were kids at primary school \u2013 about ten years old! But these kids were very persuasive."
    },
    {
      q: 3,
      phrase:
        "We'd watch people's homes for a few days then break in and steal money when we knew they'd be out for a while."
    },
    { q: 4, phrase: "I suppose I thought it was still a big game." },
    { q: 5, phrase: "I think I was in shock for about six months." },
    {
      q: 6,
      phrase:
        "They got me a part-time job to go to when I was released, too, so I have a lot to thank them for."
    },
    {
      q: 7,
      phrase:
        "I think it helps for them to hear from someone who's been through the things that they might be going through themselves."
    }
  ];

  var TRANSCRIPT_TURNS = [
    {
      spk: "I",
      text:
        "In our series of interviews this week about crime fighters, we've spoken to police officers and welfare officers. Today, I'm talking to someone who's actually been in prison and is now helping fight crime himself, Thomas Barker. Thomas, you started breaking the law when you were very young. Can you tell us why?"
    },
    {
      spk: "T",
      text:
        "I know it's common for people who've gone bad to blame their family and their upbringing, but quite honestly, I can't really do that. My parents weren't very rich, but they both worked hard and they didn't row much. They had time for me and I respected them. I have two brothers who have never broken the law in their lives, so I don't think there was anything wrong with my home life."
    },
    { spk: "I", text: "So, if it wasn't that, what was it?" },
    {
      spk: "T",
      text:
        "I think it was the friends I had at school. Before I started school, I was a little angel! Then, I suppose I fell in with a bad crowd. And these were kids at primary school \u2013 about ten years old! But these kids were very persuasive. They used to shoplift sweets and drinks from the local newsagent's, and because I didn't want to be different, I did the same. We got away with it, so we did it again and again at a load of different shops. Although it was quite risky, we never got caught."
    },
    { spk: "I", text: "And this continued at secondary school?" },
    {
      spk: "T",
      text:
        "Yes. It started to get more serious then. By the time I was 14, I was part of a big gang. We weren't in it for bags of sweets or packets of crisps then \u2013 it became more organised. We'd watch people's homes for a few days then break in and steal money when we knew they'd be out for a while. It became really exciting. Somehow, it never crossed my mind that the police would find us! We also took valuables like jewellery and watches and sold them on to real criminals."
    },
    {
      spk: "I",
      text:
        "You say 'real criminals'. You didn't think that you were a real criminal yourself?"
    },
    {
      spk: "T",
      text:
        "Not at the time. I suppose I thought it was still a big game. We were getting loads of cash out of it, but it was more like playing at being a criminal than being a real one. But that all changed when one of the guys got violent. We were burgling an old lady's house and we didn't know it but she was still at home and came at us with an umbrella! We panicked and one of my mates pushed her over and she hit her head. She was hurt quite badly. We got caught and I ended up doing a stretch in prison."
    },
    { spk: "I", text: "And how did that affect you?" },
    {
      spk: "T",
      text:
        "I think I was in shock for about six months. It had all been fun and an easy way to make money and buy stuff we wanted and then suddenly there I was in prison. Looking back, I'm really glad we were caught. It brought me to my senses. In prison, I had time to think and I knew I had to change. It's not easy in there. You're surrounded by guys who have done some bad things, and a lot of them are forming new relationships to help them commit more crimes when they get out."
    },
    {
      spk: "I",
      text:
        "Were you helped at all while you were in prison \u2013 to prepare for life when you got out?"
    },
    {
      spk: "T",
      text:
        "Well, at school I hadn't done well. I hadn't wanted to study or get any qualifications. But in prison, they encouraged me to take exams, and by the time I came out, I was a qualified car mechanic. They got me a part-time job to go to when I was released, too, so I have a lot to thank them for. It meant it was much more unlikely that I would ever go back to my previous life. Luckily, my parents were happy to have me home. However, I wouldn't have blamed them if they'd shut the door on me."
    },
    { spk: "I", text: "And you're helping to change lives yourself, aren't you?" },
    {
      spk: "T",
      text:
        "I hope so. I'm involved with a volunteer programme to try to help youngsters who are in trouble and maybe in with the wrong crowd. I go to youth clubs and schools and talk about my own experiences and how and why I've changed. I think it helps for them to hear from someone who's been through the things that they might be going through themselves. I wish there had been someone to help me out when I was at that stage."
    },
    {
      spk: "I",
      text: "Well, congratulations on doing a great job, Thomas. And we wish you all the best."
    }
  ];

  function normalizeTranscript(s) {
    return String(s || "")
      .replace(/\u2019|\u2018/g, "'")
      .replace(/\u201c|\u201d/g, "'")
      .replace(/\u2013|\u2014/g, "\u2013");
  }

  function escHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function collectSpanSpecs(text, specs) {
    var norm = normalizeTranscript(text);
    var all = [];
    var i;
    var spec;
    var needle;
    var re;
    var m;
    for (i = 0; i < specs.length; i++) {
      spec = specs[i];
      needle = normalizeTranscript(spec.phrase);
      if (!needle) continue;
      try {
        re = new RegExp(needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
      } catch (e0) {
        continue;
      }
      re.lastIndex = 0;
      while ((m = re.exec(norm)) !== null) {
        if (!m[0].length) {
          if (re.lastIndex === m.index) re.lastIndex++;
          else break;
          continue;
        }
        all.push({
          start: m.index,
          end: m.index + m[0].length,
          len: m[0].length,
          kind: spec.kind,
          q: spec.q
        });
      }
    }
    all.sort(function (a, b) {
      if (b.len !== a.len) return b.len - a.len;
      if (a.kind !== b.kind) return a.kind === "exam" ? -1 : 1;
      return a.start - b.start;
    });
    var picked = [];
    var j;
    var k;
    var clash;
    for (j = 0; j < all.length; j++) {
      clash = false;
      for (k = 0; k < picked.length; k++) {
        if (!(all[j].end <= picked[k].start || all[j].start >= picked[k].end)) {
          clash = true;
          break;
        }
      }
      if (!clash) picked.push(all[j]);
    }
    picked.sort(function (a, b) {
      return a.start - b.start;
    });
    return picked;
  }

  function wrapTranscriptText(text, includeExam) {
    var specs = TRANSCRIPT_COOL_PHRASES.map(function (p) {
      return { phrase: p, kind: "cool" };
    });
    if (includeExam) {
      TRANSCRIPT_EXAM_LINES.forEach(function (line) {
        specs.push({ phrase: line.phrase, kind: "exam", q: line.q });
      });
    }
    var picked = collectSpanSpecs(text, specs);
    var html = "";
    var pos = 0;
    var pi;
    for (pi = 0; pi < picked.length; pi++) {
      var p = picked[pi];
      if (p.start > pos) html += escHtml(text.slice(pos, p.start));
      var chunk = text.slice(p.start, p.end);
      if (p.kind === "exam") {
        html +=
          '<mark class="tb-exam"><span class="tb-q">' +
          escHtml(String(p.q)) +
          "</span>" +
          escHtml(chunk) +
          "</mark>";
      } else {
        html += '<mark class="tb-cool">' + escHtml(chunk) + "</mark>";
      }
      pos = p.end;
    }
    if (pos < text.length) html += escHtml(text.slice(pos));
    return html;
  }

  function mountTranscript(rootId, options) {
    options = options || {};
    var root = typeof rootId === "string" ? W.document.getElementById(rootId) : rootId;
    if (!root) return;
    var includeExam = options.includeExam !== false;
    var html = "";
    var i;
    for (i = 0; i < TRANSCRIPT_TURNS.length; i++) {
      var turn = TRANSCRIPT_TURNS[i];
      html +=
        '<p><span class="spk">' +
        escHtml(turn.spk) +
        ":</span> " +
        wrapTranscriptText(turn.text, includeExam) +
        "</p>";
    }
    root.innerHTML = html;
  }

  var DISCUSSION_QUESTIONS = [
    "Thomas had a loving family and a good upbringing, yet he fell in with a bad crowd at age ten. Why do you think teenagers from good homes sometimes go bad?",
    "Do you agree that when young people get away with small things (like shoplifting sweets), it encourages them to take bigger risks later?",
    "Have you ever done something risky or foolish as a teenager when the consequences never even crossed your mind?",
    "Have you ever followed a friend's bad advice and ended up in a situation you regretted?",
    "Thomas says that doing a stretch in prison finally brought him to his senses. Do you think punishment is the best way to bring people to their senses, or does something else work better?",
    "In prison, some people change for the better, while others only meet people who help them commit more crimes. What makes the difference between these two types of people?",
    "Thomas says he wouldn't have blamed his parents if they had shut the door on him. Where do you draw the line between giving someone a second chance and shutting the door on them?",
    "Have you ever fallen in with a bad crowd (or just the wrong group of people) at school, university, or work? How did they influence you?",
    "Wake-Up Calls: What kind of event or conversation usually brings people to their senses when they are making bad choices in life or relationships?",
    "If a close friend or relative betrayed your trust, would you give them a second chance, or would you shut the door on them completely?"
  ];

  var SPEAKER_SPEAKING = {
    groups: [
      {
        title: "Youth, crime and second chances",
        kicker: "Pair discussion · WB Track 10",
        questions: DISCUSSION_QUESTIONS
      }
    ]
  };

  function discussionPlainAll() {
    var lines = ["Pair work \u2014 WB Track 10 \u00b7 Thomas Barker (ex-criminal)", ""];
    var i;
    for (i = 0; i < DISCUSSION_QUESTIONS.length; i++) {
      lines.push(i + 1 + ". " + DISCUSSION_QUESTIONS[i]);
    }
    return lines.join("\n");
  }

  function discussionPlainCurrent() {
    return discussionPlainAll();
  }

  function drawerSpeakers() {
    return [
      {
        id: "thomas-barker",
        letter: "T",
        label: "WB Track 10 · Thomas Barker",
        speaking: SPEAKER_SPEAKING,
        phrases: PHRASE_ROWS.map(function (r) {
          return {
            en: r.en,
            ru: r.ru,
            context: r.context,
            tip: r.sense,
            group: r.group
          };
        })
      }
    ];
  }

  W.FCE_U10_THOMAS_BARKER_LEXIS = {
    drawerSpeakers: drawerSpeakers,
    discussionQuestions: DISCUSSION_QUESTIONS,
    discussionPlainAll: discussionPlainAll,
    discussionPlainCurrent: discussionPlainCurrent,
    mountTranscript: mountTranscript,
    transcriptTurns: TRANSCRIPT_TURNS,
    transcriptCoolPhrases: TRANSCRIPT_COOL_PHRASES,
    transcriptExamLines: TRANSCRIPT_EXAM_LINES,
    trackAudio: TRACK_AUDIO,
    id: "u10-thomas-barker",
    label: "WB Track 10 · Thomas Barker"
  };
})(typeof window !== "undefined" ? window : globalThis);
