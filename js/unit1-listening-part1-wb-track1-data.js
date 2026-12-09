/**
 * Unit 1 · CPE Listening Part 1 — Workbook Track 1 (THIS IS US · questions 1–6).
 * Key (WB): 1B 2B 3A 4A 5C 6B
 */
(function (W) {
  "use strict";

  var boot = W.__CPE_LISTENING_P1_MC__;
  if (!boot || !Array.isArray(boot.units)) return;

  boot.units.push({
    id: "u1_listen_p1_wb_track1",
    trackLabel: "Workbook Track 1",
    audioSrc:
      "https://storage.yandexcloud.net/cpeaudio/cpe/RF_C2_WB_Track%201.mp3",
    instructionHtml:
      "You will hear <strong>three different extracts</strong>. For questions <strong>1\u20136</strong>, choose the answer (<strong>A</strong>, <strong>B</strong> or <strong>C</strong>) which fits best according to what you hear. There are <strong>two questions for each extract</strong>.",
    transcriptMeta: {
      kicker: "Audioscript",
      subtitle: "Listening Part 1 Multiple choice",
      speakerKey: "W = Woman \u00b7 H = Helena \u00b7 P = Pablo \u00b7 M = Man",
    },
    transcriptSections: [
      {
        heading: "Extract 1",
        context: "You hear a talk by a toy designer.",
        paragraphs: [
          {
            speaker: "W",
            text:
              "As a little girl, I loved playing with dolls. I had quite a collection with at least twenty versions of one particular doll: blonde, brunette, redhead; wearing swimwear, a party gown or roller skates. And yet, despite their apparent diversity, not one resembled me in the slightest. They all had pearly white skin, ridiculously long legs and pencil-thin waists. Not one had dark skin, nor were there any in trousers, let alone business suits or lab coats. As for non-standard body shapes, like the ones I saw in my own neighbourhood, forget it.",
          },
          {
            speaker: "W",
            text:
              "Now, maybe I should have felt bitter at being excluded so blatantly. But like so many other girls who don't conform to the stereotype, I simply accepted it as the way the world worked. From a very early age, I'd internalised the attitude that some identities are more worthy than others. But as I've matured, I've come to appreciate that if we don't stand up for who we are, no one else will. So while it's certainly a relief to see today's dolls reflecting a much broader variety of female identities, including those living with disabilities, we're still a long way from true representativeness.",
          },
        ],
      },
      {
        heading: "Extract 2",
        context: "You hear a conversation between two friends.",
        paragraphs: [
          {
            speaker: "H",
            text: "Hey, well done on your big promotion, Pablo.",
          },
          {
            speaker: "P",
            text:
              "Thanks, but I can't make head nor tail of why they picked me. I certainly don't feel like a manager \u2013 more like a kid inexplicably finding himself crashing around in a world of adults.",
          },
          {
            speaker: "H",
            text:
              "Oh, come off it. No way would you have been promoted if you weren't up to the job.",
          },
          {
            speaker: "P",
            text:
              "Yeah yeah. I reckon it's just that my incompetence has somehow slipped under everyone's radar ... so far. And when I get found out, it's going to be utterly cringeworthy.",
          },
          {
            speaker: "H",
            text: "Sounds like imposter syndrome if you ask me.",
          },
          { speaker: "P", text: "You've lost me, Helena. What's that?" },
          {
            speaker: "H",
            text:
              "It's a common psychological condition where people feel like they're a fraud. You'd be amazed how many people experience it. Even powerful politicians and CEOs who seem super confident and professional.",
          },
          { speaker: "P", text: "Yeah, but in my case, it's genuine." },
          {
            speaker: "H",
            text:
              "The thing is, we're all hopeless at objectively assessing our own abilities. Either we're wildly overconfident \u2013 I'm sure you can call to mind some examples of deluded individuals who are irrationally full of themselves \u2013 or else we're overly prone to putting ourselves down. If you really want to know how competent you are, ask your colleagues.",
          },
          { speaker: "P", text: "Perhaps you\u2019re right." },
          { speaker: "H", text: "I am right \u2013 I\u2019m always right." },
        ],
      },
      {
        heading: "Extract 3",
        context: "You hear part of a radio news report.",
        paragraphs: [
          {
            speaker: "M",
            text:
              "A woman has been found guilty of fraud after faking multiple identities.",
          },
          {
            speaker: "M",
            text:
              "Cynthia Braithwaite was arrested last year while working as a hospital surgeon. She is believed to have faked her credentials and may not even have attended medical college. Despite her lack of training, she is reported to have carried out numerous operations on unwitting patients.",
          },
          {
            speaker: "M",
            text:
              "Hospital administrators were blithely unaware of the discrepancy until a fellow surgeon became suspicious of inconsistencies in her use of medical terminology. Upon re-examination, the glowing references on her CV as well as her medical school certificates were found to be forgeries.",
          },
          {
            speaker: "M",
            text:
              "It is unclear whether any patients suffered adverse effects after being operated on by Ms. Braithwaite, but the fact that she remained undetected for twelve months suggests she did a reasonably good job.",
          },
          {
            speaker: "M",
            text:
              "Had she been fired on the spot, as per hospital procedures, Ms Braithwaite would inevitably have vanished without a trace, only to reappear under a new identity in a new location months later, which appears to have been her modus operandi throughout her career. However, the severity of her deception and the risk to human life led to the police being called in instead. Based on evidence found in her flat, detectives were subsequently able to piece together her movements over the last decade, and the shocking scale of her history of deceit emerged.",
          },
        ],
      },
    ],
    transcriptEvidence: [
      {
        q: 1,
        phrase:
          "despite their apparent diversity, not one resembled me in the slightest",
      },
      {
        q: 1,
        phrase:
          "Not one had dark skin, nor were there any in trousers, let alone business suits or lab coats",
      },
      {
        q: 2,
        phrase: "if we don't stand up for who we are, no one else will",
      },
      {
        q: 2,
        phrase: "we're still a long way from true representativeness",
      },
      {
        q: 3,
        phrase: "I can't make head nor tail of why they picked me",
      },
      {
        q: 3,
        phrase: "I certainly don't feel like a manager",
      },
      {
        q: 4,
        phrase: "If you really want to know how competent you are, ask your colleagues",
      },
      {
        q: 4,
        phrase: "You'd be amazed how many people experience it",
      },
      {
        q: 5,
        phrase:
          "a fellow surgeon became suspicious of inconsistencies in her use of medical terminology",
      },
      {
        q: 6,
        phrase:
          "Had she been fired on the spot, as per hospital procedures, Ms Braithwaite would inevitably have vanished without a trace",
      },
      {
        q: 6,
        phrase: "the risk to human life led to the police being called in instead",
      },
    ],
    extracts: [
      {
        id: "ext1",
        context: "You hear a talk by a toy designer.",
        questions: [
          {
            num: 1,
            prompt: "What is her main point about her collection of dolls?",
            choices: [
              {
                letter: "A",
                text:
                  "Their outfits reflected outdated stereotypes of women\u2019s clothing.",
              },
              {
                letter: "B",
                text:
                  "Despite superficial differences, they were far from representative.",
              },
              {
                letter: "C",
                text:
                  "They were inappropriate because their body shapes were inauthentic.",
              },
            ],
            key: "B",
          },
          {
            num: 2,
            prompt: "How does she feel about her childhood experiences today?",
            choices: [
              { letter: "A", text: "aggrieved at the injustice" },
              { letter: "B", text: "impassioned to drive changes" },
              { letter: "C", text: "reassured by recent improvements" },
            ],
            key: "B",
          },
        ],
      },
      {
        id: "ext2",
        context: "You hear a conversation between two friends.",
        questions: [
          {
            num: 3,
            prompt: "Paolo is concerned that he was promoted",
            choices: [
              {
                letter: "A",
                text: "in spite of his lack of appropriate skills.",
              },
              {
                letter: "B",
                text: "solely because he deceived his employer.",
              },
              { letter: "C", text: "as a result of a misunderstanding." },
            ],
            key: "A",
          },
          {
            num: 4,
            prompt: "Helena implies that imposter syndrome",
            choices: [
              {
                letter: "A",
                text: "can be overcome by asking for others\u2019 opinions.",
              },
              {
                letter: "B",
                text: "makes sufferers insufficiently self-critical.",
              },
              {
                letter: "C",
                text: "is considerably less prevalent than Paolo imagines.",
              },
            ],
            key: "A",
          },
        ],
      },
      {
        id: "ext3",
        context: "You hear part of a radio news report.",
        questions: [
          {
            num: 5,
            prompt: "What first alerted hospital employees to the woman\u2019s fraud?",
            choices: [
              {
                letter: "A",
                text: "spurious references from previous employers",
              },
              {
                letter: "B",
                text:
                  "forged documents from a higher education institution",
              },
              {
                letter: "C",
                text: "variability in the vocabulary she employed",
              },
            ],
            key: "C",
          },
          {
            num: 6,
            prompt: "What does the presenter suggest was a matter of luck?",
            choices: [
              {
                letter: "A",
                text:
                  "finding documentary proof of her prior fraudulent activity",
              },
              {
                letter: "B",
                text:
                  "the hospital\u2019s decision not to terminate the woman\u2019s contract",
              },
              {
                letter: "C",
                text: "the woman\u2019s ability to escape justice for so long",
              },
            ],
            key: "B",
          },
        ],
      },
    ],
  });
})(typeof window !== "undefined" ? window : globalThis);