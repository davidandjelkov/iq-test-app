console.log("Script loaded");

let questions = [];
let currentQuestion = 0;
let score = 0;

async function loadQuestions() {
  try {
    const response = await fetch("questions.json");
    console.log("Fetch response:", response);
    questions = await response.json();
    console.log("Questions loaded:", questions);
  } catch (error) {
    console.error("Error loading questions:", error);
  }
}

function showQuestion(index) {
  const q = questions[index];
  if (!q) return;

  document.getElementById("question-image").src = q.questionImage;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";
  q.options.forEach((opt, i) => {
    const img = document.createElement("img");
    img.src = opt;
    img.onclick = () => selectAnswer(i, q.answer);
    optionsDiv.appendChild(img);
  });
}

function selectAnswer(selected, correct) {
  if (selected === correct) {
    score++;
  }
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion(currentQuestion);
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("quiz-screen").style.display = "none";
  document.getElementById("result-screen").style.display = "block";
  document.getElementById("result-text").textContent =
  `You have completed the test! Score: ${score} / ${questions.length}`;
}

document.getElementById("start-btn").addEventListener("click", () => {
  document.getElementById("start-screen").style.display = "none";
  document.getElementById("quiz-screen").style.display = "block";
  showQuestion(currentQuestion);
});

document.getElementById("restart-btn").addEventListener("click", () => {
  score = 0;
  currentQuestion = 0;
  document.getElementById("result-screen").style.display = "none";
  document.getElementById("quiz-screen").style.display = "block";
  showQuestion(currentQuestion);
});

loadQuestions();
