/**
 * Unit 1 · CPE Listening Part 1 — Set 1 (three extracts, questions 1–6).
 * Audio: RF_C2_SB Track 1.1 (Student's Book) on cpeaudio.
 */
(function (W) {
  "use strict";

  var boot = W.__CPE_LISTENING_P1_MC__;
  if (!boot || !Array.isArray(boot.units)) return;

  boot.units.push({
    id: "u1_listen_p1_set1",
    trackLabel: "Track 1.1",
    audioSrc:
      "https://storage.yandexcloud.net/cpeaudio/cpe/1/RF_C2_SB_Track%201.1.mp3",
    instructionHtml:
      "You will hear <strong>three short extracts</strong>. For questions <strong>1\u20136</strong>, choose the answer (<strong>A</strong>, <strong>B</strong> or <strong>C</strong>) which fits best according to what you hear. There are two questions for each extract.",
    transcriptMeta: {
      kicker: "Audioscript",
      subtitle: "Listening Part 1 Multiple choice",
      speakerKey: "M = man \u00b7 W = woman \u00b7 I = interviewer",
    },
    transcriptSections: [
      {
        heading: "Extract 1",
        paragraphs: [
          {
            speaker: "W",
            text:
              "It's true that clothing is a basic need, like food or water. But I think we can all agree it's become so much more than that. In today's world, the clothing we wear is a mirror that reflects who we think we are and who we want to be.",
          },
          { speaker: "M", text: "But is that really new?" },
          {
            speaker: "W",
            text:
              "Well, yes and no. Of course, clothing has always been meaningful. Traditionally, the clothes people wore symbolised cultural affiliations and values, age and ethnicity. But these days our wardrobe choices encompass all that plus a sense of fashion and personal style. Not to stray too much into jargon, but this is why we behaviour theorists call clothing an 'artefact of extended self'.",
          },
          {
            speaker: "M",
            text:
              "And that's where brands come in, which I know is a particular focus of yours.",
          },
          {
            speaker: "W",
            text:
              "Exactly. Thanks to globalisation and the internet, most of us, in our own way, are becoming brand conscious consumers. We splurge on certain clothing brands because of their association with celebrities, subcultures or leisure activities \u2013 or, more often than not, as much as we are loath to admit it, to project a sense of having arrived, mixed with a certain vibe of aspiration.",
          },
        ],
      },
      {
        heading: "Extract 2",
        paragraphs: [
          { speaker: "W", text: "Are you saying your job defines you?" },
          {
            speaker: "M",
            text:
              "I'm not sure I'd go that far, but I would say that jobs in general tend to reinforce certain traits. For example, as a news editor, I'm being trained every day to prioritise what's happening right now. At this moment. And it's not hard to see how that mindset spills over into the rest of my life. If only I were a bit better at compartmentalising things.",
          },
          {
            speaker: "W",
            text:
              "Yeah, same here. Being a dentist, I'm so much less trusting than I used to be. Day after day, people who are decent and upstanding in their everyday lives, well, they cancel their appointments, saying something just came up. Sure it did. And when they do show up, they sit down and start lying to me straightaway about how much they've flossed. And the next time I see them, what do you know? They've continued to neglect their teeth, despite their promises. Being in this particular psychological environment for years, well, it's definitely affected me. Instilled particular habits of mind.",
          },
        ],
      },
      {
        heading: "Extract 3",
        paragraphs: [
          {
            speaker: "M",
            text:
              "Let me just read you a quotation from an oral history interview. It's from a man who as a child worked in the circus during the 19th century:",
          },
          {
            speaker: "M",
            text:
              "'Most children, their parents are proud when their kids grow. Not mine. One day my dad's measuring me for a new costume and discovers I've sprouted up. Oh my, does he curse. You see he's hoping I stay small, so it's easy to throw and catch me.'",
          },
          {
            speaker: "M",
            text:
              "Memorable, isn't it? You see, it's one thing to read facts and figures about the lives of working-class children a century ago; it's quite another to hear about it from someone first-hand. In their own voice. In their own words.",
          },
          {
            speaker: "M",
            text:
              "You see, at the end of the day, history consists of stories, and what stories get told and who gets to tell them is important. Traditional history courses usually only touch on major events \u2013 on the whos, whens and whats. Oral history brings depth to our understanding of the past, giving apparently peripheral characters a starring role. Through the exploration of their identities, we are drawn closer to their reality. And this tends to complicate the story a bit. It helps avoid the sort of sweeping generalisations that reinforce prejudice, stereotype people and overlook key variables in the historical context.",
          },
        ],
      },
    ],
  transcriptEvidence: [
      {
        q: 1,
        phrase:
          "Traditionally, the clothes people wore symbolised cultural affiliations and values, age and ethnicity. But these days our wardrobe choices encompass all that plus a sense of fashion and personal style",
      },
      {
        q: 1,
        phrase:
          "we behaviour theorists call clothing an 'artefact of extended self'",
      },
      { q: 2, phrase: "We splurge on certain clothing brands" },
      {
        q: 2,
        phrase:
          "to project a sense of having arrived, mixed with a certain vibe of aspiration",
      },
      {
        q: 3,
        phrase:
          "And it's not hard to see how that mindset spills over into the rest of my life.",
      },
      {
        q: 3,
        phrase:
          "Being in this particular psychological environment for years, well, it's definitely affected me. Instilled particular habits of mind.",
      },
      {
        q: 4,
        phrase:
          "they sit down and start lying to me straightaway about how much they've flossed. And the next time I see them, what do you know? They've continued to neglect their teeth, despite their promises.",
      },
      {
        q: 5,
        phrase:
          "it's quite another to hear about it from someone first-hand. In their own voice. In their own words.",
      },
      {
        q: 6,
        phrase:
          "It helps avoid the sort of sweeping generalisations that reinforce prejudice, stereotype people and overlook key variables in the historical context.",
      },
    ],
    extracts: [
      {
        id: "ext1",
        context:
          "You hear part of an interview with a psychologist called Sandy talking about clothing.",
        questions: [
          {
            num: 1,
            prompt: "According to Sandy, how has our relationship with clothing changed?",
            choices: [
              { letter: "A", text: "It is characterised by increased complexity." },
              { letter: "B", text: "Its connection to tradition has weakened." },
              { letter: "C", text: "It has become heavily influenced by trends." },
            ],
            key: "A",
          },
          {
            num: 2,
            prompt: "Sandy says people choose specific clothing brands to",
            choices: [
              { letter: "A", text: "help them stand out from the crowd." },
              { letter: "B", text: "ally themselves with social causes." },
              { letter: "C", text: "reflect their accomplishments." },
            ],
            key: "C",
          },
        ],
      },
      {
        id: "ext2",
        context:
          "You hear two friends, a newspaper editor and a dentist, discussing their jobs.",
        questions: [
          {
            num: 3,
            prompt: "What aspect of professional life do they agree on?",
            choices: [
              {
                letter: "A",
                text: "Their work does not satisfy basic psychological needs.",
              },
              {
                letter: "B",
                text: "A healthy work-life balance is not easy to achieve.",
              },
              { letter: "C", text: "People\u2019s attitudes are influenced by their work." },
            ],
            key: "C",
          },
          {
            num: 4,
            prompt: "What is the woman doing when she talks about her patients?",
            choices: [
              { letter: "A", text: "questioning their integrity" },
              { letter: "B", text: "condoning their irresponsibility" },
              { letter: "C", text: "criticising their motives" },
            ],
            key: "A",
          },
        ],
      },
      {
        id: "ext3",
        context:
          "You hear part of a lecture by an academic who is talking about oral history.",
        questions: [
          {
            num: 5,
            prompt: "Why does the professor tell the story of the circus performer?",
            choices: [
              { letter: "A", text: "to cite a primary source" },
              { letter: "B", text: "to support a prior claim" },
              { letter: "C", text: "to illustrate an important point" },
            ],
            key: "C",
          },
          {
            num: 6,
            prompt:
              "What is the professor\u2019s attitude towards the way history is usually taught?",
            choices: [
              { letter: "A", text: "He laments its failure to engage students." },
              { letter: "B", text: "He thinks it leads to mistaken assumptions." },
              { letter: "C", text: "He is concerned about its lack of objectivity." },
            ],
            key: "B",
          },
        ],
      },
    ],
  });
})(typeof window !== "undefined" ? window : globalThis);
