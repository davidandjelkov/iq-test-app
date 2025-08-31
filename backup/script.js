console.log("Script loaded");

let questions = [];
let currentQuestion = 0;
let score = 0;

fetch("questions.json")
  .then(res => {
    console.log("Fetch response:", res);
    return res.json();
  })
  .then(data => {
    questions = data;
    console.log("Questions loaded:", questions);
  })
  .catch(err => console.error("Error loading questions:", err));

document.getElementById("start-btn").addEventListener("click", startTest);

function startTest() {
  document.getElementById("start-screen").style.display = "none";
  document.getElementById("question-screen").style.display = "block";
  showQuestion();
}

function showQuestion() {
  if (currentQuestion >= questions.length) {
    endTest();
    return;
  }

  const q = questions[currentQuestion];
  document.getElementById("question-image").src = q.questionImage;

  const optionsContainer = document.getElementById("options-container");
  optionsContainer.innerHTML = "";
  q.options.forEach((opt, idx) => {
    const img = document.createElement("img");
    img.src = opt;
    img.alt = "Opcija " + (idx + 1);
    img.addEventListener("click", () => checkAnswer(idx));
    optionsContainer.appendChild(img);
  });
}

function checkAnswer(selected) {
  const q = questions[currentQuestion];
  if (selected === q.answer) {
    score++;
  }
  currentQuestion++;
  showQuestion();
}

function endTest() {
  document.getElementById("question-screen").style.display = "none";
  document.getElementById("result-screen").style.display = "block";
  document.getElementById("score-text").textContent = 
    `Osvojili ste ${score} od ${questions.length} poena.`;
}
