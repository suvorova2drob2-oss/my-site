/**
 * Mastering B1 Exams · Unit 5 · Speaking · Heads or tails board
 */
(function (W) {
  W.MB1_U5_SPEAKING_HEADS_OR_TAILS = {
    title: "HEADS OR TAILS",
    rules: [
      "Toss a coin. Move <strong>two</strong> spaces for <strong>heads</strong> and <strong>one</strong> space for <strong>tails</strong>.",
      "Ask the question in the space, using the correct intonation. Discuss the question in your group for <strong>one minute</strong>.",
      "The first player to reach the finish is the winner.",
    ],
    spaces: [
      { id: 0, type: "start", label: "START" },
      { id: 1, type: "question", tone: "blue", text: "How often do you spend time in nature?" },
      {
        id: 2,
        type: "question",
        tone: "purple",
        text: "Do you like winter sports? Why / Why not?",
      },
      { id: 3, type: "penalty", label: "MISS A TURN" },
      {
        id: 4,
        type: "question",
        tone: "blue",
        text: "Have you ever visited a national park?",
      },
      {
        id: 5,
        type: "question",
        tone: "purple",
        text: "When was the last time you went cycling?",
      },
      {
        id: 6,
        type: "question",
        tone: "blue",
        text: "Would you like to live in the middle of the countryside? Why / Why not?",
      },
      { id: 7, type: "bonus", label: "MOVE FORWARD ONE SPACE", delta: 1 },
      {
        id: 8,
        type: "question",
        tone: "purple",
        text: "In your town or city, are there enough green spaces?",
      },
      {
        id: 9,
        type: "question",
        tone: "blue",
        text: "What is the most beautiful beach you have ever visited?",
      },
      {
        id: 10,
        type: "question",
        tone: "purple",
        text: "Did you play outdoors as a child? Why / Why not?",
      },
      { id: 11, type: "penalty", label: "GO BACK ONE SPACE", delta: -1 },
      {
        id: 12,
        type: "question",
        tone: "blue",
        text: "Do you enjoy gardening? Why / Why not?",
      },
      {
        id: 13,
        type: "question",
        tone: "purple",
        text: "When you want to spend time outdoors, where do you go?",
      },
      {
        id: 14,
        type: "question",
        tone: "blue",
        text: "Do you find it relaxing to spend time in nature? Why / Why not?",
      },
      {
        id: 15,
        type: "question",
        tone: "purple",
        text: "What can we do to protect forests and other natural areas?",
      },
      { id: 16, type: "penalty", label: "GO BACK TWO SPACES", delta: -2 },
      {
        id: 17,
        type: "question",
        tone: "blue",
        text: "Is it important for children to spend time outdoors? Why / Why not?",
      },
      { id: 18, type: "finish", label: "FINISH" },
    ],
  };
})(typeof window !== "undefined" ? window : this);