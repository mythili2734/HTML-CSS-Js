const quizData = [
  {
    question: "Which language runs in a web browser?",
    answers: ["Java", "C", "Python", "JavaScript"],
    correct: "JavaScript"
  },
  {
    question: "What does CSS stand for?",
    answers: ["Central Style Sheets", "Cascading Style Sheets", "Computer Style System", "Creative Style Syntax"],
    correct: "Cascading Style Sheets"
  },
  {
    question: "Which HTML tag is used for the largest heading?",
    answers: ["<h1>", "<h3>", "<heading>", "<h6>"],
    correct: "<h1>"
  },
  {
    question: "Which company developed React?",
    answers: ["Google", "Microsoft", "Facebook", "Twitter"],
    correct: "Facebook"
  }
];

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  const currentQuiz = quizData[currentQuestion];
  questionEl.textContent = currentQuiz.question;
  answersEl.innerHTML = "";

  currentQuiz.answers.forEach(answer => {
    const btn = document.createElement("button");
    btn.textContent = answer;
    btn.classList.add("answer");
    btn.addEventListener("click", () => checkAnswer(answer));
    answersEl.appendChild(btn);
  });
}

function checkAnswer(selected) {
  const correct = quizData[currentQuestion].correct;
  if (selected === correct) {
    score++;
  }
  Array.from(answersEl.children).forEach(btn => {
    btn.disabled = true;
    if (btn.textContent === correct) {
      btn.style.background = "#4caf50"; // green
      btn.style.color = "white";
    } else if (btn.textContent === selected) {
      btn.style.background = "#f44336"; // red
      btn.style.color = "white";
    }
  });
  nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
    nextBtn.style.display = "none";
  } else {
    showResult();
  }
});

function showResult() {
  document.getElementById("quiz").classList.add("hidden");
  resultEl.classList.remove("hidden");
  resultEl.textContent = `🎉 You scored ${score} out of ${quizData.length}!`;
}

loadQuestion();
