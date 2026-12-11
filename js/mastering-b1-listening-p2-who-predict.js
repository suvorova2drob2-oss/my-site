/**
 * Part 2 pre-listen: who gives the answer (man / woman / both) — with question text visible.
 */
(function (W, D) {
  "use strict";

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  var SELECT_INNER =
    '<option value="">— choose —</option>' +
    '<option value="both">both speakers</option>' +
    '<option value="man">the man</option>' +
    '<option value="woman">the woman</option>';

  function paint(listId, questions) {
    var ul = D.getElementById(listId);
    if (!ul || !questions || !questions.length) return;
    ul.innerHTML = questions
      .map(function (q) {
        var sit = q.situation ? '<span class="mb1-lp2-who-sit">' + esc(q.situation) + "</span> " : "";
        var pr = q.prompt ? '<span class="mb1-lp2-who-pr">' + esc(q.prompt) + "</span>" : "";
        return (
          "<li>" +
          '<span class="mb1-lp2-num">' +
          q.num +
          "</span>" +
          '<span class="mb1-lp2-who-text">' +
          sit +
          pr +
          "</span>" +
          '<select aria-label="Question ' +
          q.num +
          ' who gives the answer">' +
          SELECT_INNER +
          "</select></li>"
        );
      })
      .join("");
  }

  W.MB1_LISTENING_P2_WHO = { paint: paint };
})(typeof window !== "undefined" ? window : this, document);