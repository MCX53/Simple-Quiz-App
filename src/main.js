import './style.css'

const questions = [
  {
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    answer: 2
  },
  {
    question: "What is 2 + 2?",
    options: ["3", "4", "5", "6"],
    answer: 1
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    answer: 1
  }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  const q = questions[currentQuestion];
  document.getElementById('question').innerHTML = `<h2>${q.question}</h2>`;
  const options = document.getElementById('options');
  options.innerHTML = '';
  q.options.forEach((opt, index) => {
    const button = document.createElement('button');
    button.textContent = opt;
    button.className = 'option-btn';
    button.onclick = () => checkAnswer(index);
    options.appendChild(button);
  });
}

function checkAnswer(selected) {
  if (selected === questions[currentQuestion].answer) {
    score++;
  }
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById('quiz').innerHTML = `
    <h2>Quiz Completed!</h2>
    <p>Your score: ${score}/${questions.length}</p>
    <button id="restart-btn" onclick="location.reload()">Restart Quiz</button>
  `;
}

document.addEventListener('DOMContentLoaded', loadQuestion);