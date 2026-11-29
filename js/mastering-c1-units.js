/**
 * Mastering C1 — unit titles (coursebook themes). Single source for home + unit hubs.
 */
(function (global) {
  var UNITS = [
    { n: 1, title: "Aiming high", blurb: "Ambition, goals & achievement" },
    { n: 2, title: "Times change", blurb: "Change, habits & the past" },
    { n: 3, title: "Gathering information", blurb: "Research, sources & facts" },
    { n: 4, title: "All in a day's work", blurb: "Jobs, routines & workplace" },
    { n: 5, title: "Getting on", blurb: "Relationships & getting along" },
    { n: 6, title: "All in the mind?", blurb: "Psychology, memory & perception" },
    { n: 7, title: "Feeling good", blurb: "Health, mood & wellbeing" },
    { n: 8, title: "This is the modern world", blurb: "Technology, media & society" },
    { n: 9, title: "Going places", blurb: "Travel, transport & destinations" },
    { n: 10, title: "Home is where the heart is", blurb: "Housing, family & belonging" },
    { n: 11, title: "Cultural values", blurb: "Traditions, identity & ethics" },
    { n: 12, title: "The world about us", blurb: "Environment, nature & global issues" },
  ];

  var SKILLS = [
    { id: "reading", label: "Reading", hint: "Coursebook passages & exam-style tasks" },
    { id: "listening", label: "Listening", hint: "Tracks, scripts & Part tasks" },
    { id: "speaking", label: "Speaking", hint: "Interview, long turn & discussion" },
    { id: "vocabulary", label: "Vocabulary", hint: "Word banks, collocations & phrases" },
    { id: "pronunciation", label: "Pronunciation", hint: "Stress, sounds & spoken practice" },
    { id: "lexical-games", label: "Vocabulary Games", hint: "Trainers, flip cards & Word Bank" },
    { id: "class-games", label: "Class Games", hint: "Live-friendly formats for class" },
    { id: "uoe", label: "Use of English", hint: "Cloze, word formation & transformations" },
    { id: "writing", label: "Writing", hint: "Essays, reports & reviews" },
    { id: "grammar", label: "Grammar", hint: "Patterns, drills & gap practice" },
  ];

  function getUnit(n) {
    var num = parseInt(n, 10);
    for (var i = 0; i < UNITS.length; i++) {
      if (UNITS[i].n === num) return UNITS[i];
    }
    return null;
  }

  global.MC1_UNITS = UNITS;
  global.MC1_SKILLS = SKILLS;
  global.MC1_getUnit = getUnit;
})(typeof window !== "undefined" ? window : this);