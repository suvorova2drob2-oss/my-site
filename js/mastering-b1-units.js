/**
 * Mastering B1 Exams — unit titles (single source for home + unit hubs).
 * Update titles/blurbs when your coursebook TOC is confirmed.
 */
(function (global) {
  var UNITS = [
    { n: 1, title: "In style", blurb: "Clothes, habits & present tenses" },
    { n: 2, title: "Taking it easy", blurb: "Past times, leisure & free time" },
    { n: 3, title: "You are what you eat", blurb: "Food, quantities & articles" },
    { n: 4, title: "What's on", blurb: "Entertainment, media & present perfect" },
    { n: 5, title: "The great outdoors", blurb: "Nature, environment & outdoors" },
    { n: 6, title: "Away we go", blurb: "Travel, future forms & comparisons" },
    { n: 7, title: "Work life", blurb: "Jobs, workplace & conditionals" },
    { n: 8, title: "Get set, go!", blurb: "Sport, modals & permission" },
    { n: 9, title: "Lifelong learning", blurb: "Study, past perfect & gerunds" },
    { n: 10, title: "Getting better", blurb: "Health, reported speech & wellbeing" },
    { n: 11, title: "House and home", blurb: "Buildings, chores & passive" },
    { n: 12, title: "Technology today", blurb: "Devices, change & future forms" },
  ];

  var SKILLS = [
    { id: "reading", label: "Reading", hint: "Coursebook passages & exam-style tasks" },
    { id: "listening", label: "Listening", hint: "Tracks, scripts & Part tasks" },
    { id: "speaking", label: "Speaking", hint: "Interview, picture tasks & interaction" },
    { id: "vocabulary", label: "Vocabulary", hint: "Word banks, collocations & phrases" },
    { id: "pronunciation", label: "Pronunciation", hint: "Stress, sounds & spoken practice" },
    { id: "lexical-games", label: "Vocabulary Games", hint: "Trainers, flip cards & Word Bank" },
    { id: "class-games", label: "Class Games", hint: "Live-friendly formats for class" },
    { id: "uoe", label: "Use of English", hint: "Grammar & vocabulary in context" },
    { id: "writing", label: "Writing", hint: "Emails, articles & stories" },
    { id: "grammar", label: "Grammar", hint: "Patterns, drills & gap practice" },
  ];

  function getUnit(n) {
    var num = parseInt(n, 10);
    for (var i = 0; i < UNITS.length; i++) {
      if (UNITS[i].n === num) return UNITS[i];
    }
    return null;
  }

  global.MB1_UNITS = UNITS;
  global.MB1_SKILLS = SKILLS;
  global.MB1_getUnit = getUnit;
})(typeof window !== "undefined" ? window : this);