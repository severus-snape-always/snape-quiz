"use strict";

// Original fan-made questions. Facts only; no text copied from the books or films.
const QUESTIONS = [
  {
    q: "Which subject did Severus Snape teach for most of his time at Hogwarts?",
    options: ["Defence Against the Dark Arts", "Potions", "Transfiguration", "Herbology"],
    answer: 1,
    why: "He was Potions Master for years before finally getting the Defence post."
  },
  {
    q: "Snape was Head of which Hogwarts house?",
    options: ["Gryffindor", "Ravenclaw", "Hufflepuff", "Slytherin"],
    answer: 3,
    why: "He led Slytherin, his own former house."
  },
  {
    q: "What form does Snape's Patronus take?",
    options: ["A stag", "A doe", "A phoenix", "A black dog"],
    answer: 1,
    why: "His Patronus is a doe, matching Lily Potter's."
  },
  {
    q: "Under what nickname did the young Snape write notes in his old Potions textbook?",
    options: ["The Half-Blood Prince", "The Dark Prince", "The Potions Prince", "The Slytherin Prince"],
    answer: 0,
    why: "He signed his improvements as the Half-Blood Prince."
  },
  {
    q: "Which plant's root, shaped like a small person, did Snape quiz first-years about?",
    options: ["Devil's Snare", "Wolfsbane", "Mandrake", "Gillyweed"],
    answer: 2,
    why: "The mandrake root was part of his famous first-lesson questioning."
  },
  {
    q: "What is the name of the potion that lets a drinker take on someone else's appearance?",
    options: ["Felix Felicis", "Veritaserum", "Amortentia", "Polyjuice Potion"],
    answer: 3,
    why: "Polyjuice Potion changes the drinker's appearance for about an hour."
  },
  {
    q: "Snape secretly protected Harry for years mainly because of his feelings for whom?",
    options: ["Minerva McGonagall", "Lily Evans", "Narcissa Malfoy", "Bellatrix Lestrange"],
    answer: 1,
    why: "His love for Lily Evans shaped almost every choice he made."
  },
  {
    q: "Which spell, invented by Snape as a student, was written in his textbook margins?",
    options: ["Expelliarmus", "Sectumsempra", "Stupefy", "Riddikulus"],
    answer: 1,
    why: "Sectumsempra was his own dangerous invention, noted in the margins of his textbook."
  },
  {
    q: "After Dumbledore's death, Snape became what at Hogwarts?",
    options: ["Deputy Headmaster", "Headmaster", "Caretaker", "Quidditch referee"],
    answer: 1,
    why: "He served as Headmaster during Harry's final year away from school."
  },
  {
    q: "What did Snape ask Harry to look at as he died, so Harry would understand the truth?",
    options: ["His memories", "His Dark Mark", "His wand", "His Potions book"],
    answer: 0,
    why: "He gave Harry his memories, which revealed his true loyalties."
  }
];

const VERDICTS = [
  [10, "Potions Master", "A perfect score. Professor Snape would raise one eyebrow, which for him is applause."],
  [8, "Outstanding", "Nearly flawless. A few points to Slytherin, quietly."],
  [6, "Exceeds Expectations", "Solid knowledge. The dungeons approve."],
  [4, "Acceptable", "You would survive the lesson, though not without a remark or two."],
  [0, "Detention", "Report to the Potions classroom at seven. Bring a better memory."]
];

let index = 0;
let score = 0;

const $ = (id) => document.getElementById(id);
const startScreen = $("start-screen");
const quizScreen = $("quiz-screen");
const resultScreen = $("result-screen");

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

let deck = [];

function start() {
  deck = shuffle(QUESTIONS);
  index = 0;
  score = 0;
  startScreen.hidden = true;
  resultScreen.hidden = true;
  quizScreen.hidden = false;
  render();
}

function render() {
  const item = deck[index];
  $("progress-text").textContent = `Question ${index + 1} of ${deck.length}`;
  $("score-text").textContent = `Score: ${score}`;
  $("bar-fill").style.width = `${(index / deck.length) * 100}%`;
  $("question").textContent = item.q;
  $("feedback").textContent = "";
  $("next-btn").hidden = true;
  $("next-btn").textContent = index === deck.length - 1 ? "See my result" : "Next question";

  const box = $("options");
  box.innerHTML = "";
  item.options.forEach((text, i) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.textContent = text;
    btn.addEventListener("click", () => choose(i, btn));
    box.appendChild(btn);
  });
}

function choose(i, btn) {
  const item = deck[index];
  const buttons = [...$("options").children];
  buttons.forEach((b) => { b.disabled = true; });
  buttons[item.answer].classList.add("correct");
  if (i === item.answer) {
    score++;
    $("feedback").textContent = "Correct. " + item.why;
  } else {
    btn.classList.add("wrong");
    $("feedback").textContent = "Not quite. " + item.why;
  }
  $("score-text").textContent = `Score: ${score}`;
  $("next-btn").hidden = false;
}

function next() {
  index++;
  if (index < deck.length) {
    render();
  } else {
    quizScreen.hidden = true;
    resultScreen.hidden = false;
    const verdict = VERDICTS.find(([min]) => score >= min);
    $("result-title").textContent = `${score} / ${deck.length} — ${verdict[1]}`;
    $("result-text").textContent = verdict[2];
    $("share-note").textContent = "";
  }
}

$("start-btn").addEventListener("click", start);
$("next-btn").addEventListener("click", next);
$("restart-btn").addEventListener("click", start);
$("share-btn").addEventListener("click", async () => {
  const text = `I scored ${score}/${deck.length} on the Always — Severus Snape trivia quiz.`;
  try {
    await navigator.clipboard.writeText(text);
    $("share-note").textContent = "Result copied.";
  } catch {
    $("share-note").textContent = text;
  }
});

// Exported for the Node test only; harmless in the browser.
if (typeof module !== "undefined") {
  module.exports = { QUESTIONS, VERDICTS };
}
