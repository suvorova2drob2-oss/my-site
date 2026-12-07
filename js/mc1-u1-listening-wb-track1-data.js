/**
 * Mastering C1 · Unit 1 · Workbook · Listening Part 1 — Track 1 (questions 1–6).
 * Key: 1B 2A 3A 4C 5B 6C (Workbook answer key · Unit 1 Aiming high).
 */
(function (W) {
  "use strict";

  W.MC1_U1_LISTENING_WB_TRACK1_PACK = {
    id: "mc1_u1_listen_wb_t1",
    trackLabel: "Workbook Track 1",
    audioSrc:
      "https://storage.yandexcloud.net/cpeaudio/mastering%20c1/RfC1A_WB_Track%201.mp3",
    instructionHtml:
      '<strong>1</strong> &middot; <span class="mc1-track-mark">Workbook Track 1</span> You will hear <strong>three different extracts</strong>. For questions <strong>1&ndash;6</strong>, choose the answer (<strong>A</strong>, <strong>B</strong> or <strong>C</strong>) which fits best according to what you hear. There are <strong>two questions for each extract</strong>.',
    transcriptMeta: {
      kicker: "Audioscript",
      subtitle: "Listening Part 1 Multiple choice",
      speakerKey: "M = Man \u00b7 W = Woman",
    },
    transcriptSections: [
      {
        heading: "Extract 1",
        context:
          "You hear two university students talking about applying for jobs.",
        paragraphs: [
          {
            speaker: "M",
            text:
              "I mean, I must have sent out loads of applications, dozens of them, I\u2019ve lost count, actually. It\u2019s all been in the last few days, since we got our exam results, so it\u2019ll be interesting to see what kind of response I get. Who knows \u2013 it might be better than I expect. Maybe I\u2019ll be an overnight success! Because I have to admit, before I started applying, I was pretty apprehensive. But actually, once I got all my details and qualifications down, I reckon I come across quite well on paper. It\u2019s the interviews that really worry me. I\u2019m sure I\u2019ll be offered something \u2013 but exactly what, that\u2019s a different matter altogether.",
          },
          {
            speaker: "W",
            text:
              "To be honest, I\u2019ve put off applying for anything. I visited lots of websites and saw a few positions that I was qualified for but realised my heart just wasn\u2019t in it. What I really want to do is carry on with this, you know, take it to the next level, do a postgrad or something. I reckon if I do that, eventually it\u2019ll lead to the kind of job that allows me to work abroad. And now Dad\u2019s been bought out of the firm, I really think it\u2019s my best option.",
          },
        ],
      },
      {
        heading: "Extract 2",
        context:
          "You hear two business colleagues discussing a conference they have just attended.",
        paragraphs: [
          {
            speaker: "W",
            text:
              "I was pleasantly surprised I must say. You know, you go to some of these things and there are just hordes of people, all the best presentations are full. But the location was right this time \u2013 the rooms were all very large. And also the expertise on show was amazing \u2013 from all aspects of the industry. I just felt that it was a bit static, though, a bit passive. I\u2019d have loved more time to probe the speakers, to draw them out on some of the ideas they\u2019d put forward. It was a missed opportunity if you ask me.",
          },
          {
            speaker: "M",
            text:
              "Yeah, I agree up to a point. But I\u2019ve never had a burning desire to hear people like Professor Walters speak. I decided long before the conference to give his presentation and several others a miss! In fact, when I first saw the schedule, I thought they might be overdoing it a bit and it\u2019d be better to have a smaller, more select group of presenters. But now it\u2019s all over, I think they got the mix about right. And quite often with conferences, a number of speakers pull out as the event approaches, but there wasn\u2019t a single no-show this time, which was great.",
          },
        ],
      },
      {
        heading: "Extract 3",
        context:
          "You hear part of a radio discussion in which two people are talking about plans to expand the size of their city.",
        paragraphs: [
          {
            speaker: "W",
            text:
              "Well, I think the council\u2019s plans to increase the city\u2019s population by 25% over the next 30 years are bold, don\u2019t you?",
          },
          {
            speaker: "M",
            text:
              "Up to a point, yeah. The emphasis on apartment blocks is questionable, though \u2013 it\u2019s out of keeping with the city\u2019s character. But otherwise, I was encouraged. Too often these sorts of long-term plans completely ignore the things that contribute most to quality of life \u2013 parks, playgrounds, pools. But there was lots of good detail on that sort of thing.",
          },
          {
            speaker: "W",
            text:
              "And the council\u2019s decision to invest so heavily in the bus and rail systems a generation ago will be worth it if this goes ahead. And I think the changes will give the city more of a reputation with people overseas.",
          },
          {
            speaker: "M",
            text:
              "Yeah, that\u2019s true. But within the city itself I think it might water down our sense of who we are. And in the rest of the country, they\u2019ll be pretty indifferent about these plans.",
          },
        ],
      },
    ],
    transcriptEvidence: [
      {
        q: 1,
        phrase: "once I got all my details and qualifications down, I reckon I come across quite well on paper",
      },
      { q: 1, phrase: "It\u2019s the interviews that really worry me" },
      {
        q: 2,
        phrase:
          "What I really want to do is carry on with this, you know, take it to the next level, do a postgrad or something",
      },
      {
        q: 3,
        phrase: "the expertise on show was amazing \u2013 from all aspects of the industry",
      },
      {
        q: 3,
        phrase:
          "I\u2019d have loved more time to probe the speakers, to draw them out on some of the ideas they\u2019d put forward",
      },
      {
        q: 4,
        phrase:
          "when I first saw the schedule, I thought they might be overdoing it a bit and it\u2019d be better to have a smaller, more select group of presenters",
      },
      {
        q: 5,
        phrase:
          "The emphasis on apartment blocks is questionable, though \u2013 it\u2019s out of keeping with the city\u2019s character",
      },
      {
        q: 5,
        phrase:
          "there was lots of good detail on that sort of thing",
      },
      {
        q: 6,
        phrase:
          "I think the changes will give the city more of a reputation with people overseas",
      },
      { q: 6, phrase: "Yeah, that\u2019s true" },
    ],
    extracts: [
      {
        id: "ext1",
        context:
          "You hear two university students talking about applying for jobs.",
        questions: [
          {
            num: 1,
            prompt: "How does the man feel about applying for jobs?",
            choices: [
              {
                letter: "A",
                text: "confident he will get the job he wants",
              },
              {
                letter: "B",
                text: "pleased that his CV looks impressive",
              },
              {
                letter: "C",
                text: "surprised to have received so many replies",
              },
            ],
            key: "B",
          },
          {
            num: 2,
            prompt: "The woman has delayed applying for jobs because",
            choices: [
              { letter: "A", text: "she may do further study." },
              { letter: "B", text: "she might take time off to travel." },
              {
                letter: "C",
                text: "she could work in the family business.",
              },
            ],
            key: "A",
          },
        ],
      },
      {
        id: "ext2",
        context:
          "You hear two business colleagues discussing a conference they have just attended.",
        questions: [
          {
            num: 3,
            prompt:
              "According to the woman, one of the best things about the conference was",
            choices: [
              {
                letter: "A",
                text: "the range of backgrounds of the speakers.",
              },
              {
                letter: "B",
                text: "the chance to ask questions after each presentation.",
              },
              {
                letter: "C",
                text: "the large number of people who attended.",
              },
            ],
            key: "A",
          },
          {
            num: 4,
            prompt: "Before the conference began, the man had felt",
            choices: [
              {
                letter: "A",
                text: "determined to hear one particular presentation.",
              },
              {
                letter: "B",
                text: "regretful that some presentations had been cancelled.",
              },
              {
                letter: "C",
                text: "concerned that the programme was too ambitious.",
              },
            ],
            key: "C",
          },
        ],
      },
      {
        id: "ext3",
        context:
          "You hear part of a radio discussion in which two people are talking about plans to expand the size of their city.",
        questions: [
          {
            num: 5,
            prompt: "What aspect of the plans does the man criticise?",
            choices: [
              {
                letter: "A",
                text: "the cost of new public transport initiatives",
              },
              { letter: "B", text: "the types of new housing to be built" },
              {
                letter: "C",
                text: "the provision of recreational facilities",
              },
            ],
            key: "B",
          },
          {
            num: 6,
            prompt: "Both speakers agree that the planned expansion",
            choices: [
              {
                letter: "A",
                text: "will give the city a stronger sense of identity.",
              },
              {
                letter: "B",
                text: "will be good for the country as a whole.",
              },
              {
                letter: "C",
                text: "will improve the international profile of the city.",
              },
            ],
            key: "C",
          },
        ],
      },
    ],
  };
})(typeof window !== "undefined" ? window : globalThis);