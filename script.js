let currentTest = 0;
let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 45 * 60; // 45 minutes

let user = "";
let selectedAnswers = [];

const tests = [
  [
    {
      q: "Disingenuous ka matlab kya hota hai?",
      options: ["Honest", "Clever", "Insincere", "Kind"],
      answer: 2
    },
    {
      q: "He was accused of being ____ in his apology.",
      options: ["Honest", "Disingenuous", "Kind", "Simple"],
      answer: 1
    }
  ],
  [
    {
      q: "Antonym of Brave?",
      options: ["Fearful", "Bold", "Strong", "Heroic"],
      answer: 0
    }
  ],
  [
    {
      q: "Choose correct spelling",
      options: ["Accomodation", "Accommodation", "Acommodation", "Acomodation"],
      answer: 1
    }
  ],
  [
    {
      q: "Synonym of Rapid?",
      options: ["Slow", "Fast", "Weak", "Late"],
      answer: 1
    }
  ],
  [
    {
      q: "Meaning of Ubiquitous?",
      options: ["Rare", "Everywhere", "Dangerous", "Hidden"],
      answer: 1
    }
  ]
];

//  USER SAVE
function saveUser() {
  user = document.getElementById("username").value.trim();
  if (user === "") {
    alert("Enter your name");
    return;
  }
  localStorage.setItem("username", user);
  document.getElementById("user-section").classList.add("hidden");
  document.getElementById("test-selection").classList.remove("hidden");
}

//  START TEST
function startTest(index) {
  currentTest = index;
  currentQuestion = 0;
  score = 0;
  selectedAnswers = new Array(tests[index].length).fill(null);

  document.getElementById("test-selection").classList.add("hidden");
  document.getElementById("quiz-section").classList.remove("hidden");
  document.getElementById("quiz-title").innerText = `Test ${index + 1}`;

  startTimer();
  loadQuestion();
  createPalette();
}

//  LOAD QUESTION
function loadQuestion() {
  const q = tests[currentTest][currentQuestion];
  const container = document.getElementById("question-container");

  container.innerHTML = `
    <h3>Q${currentQuestion + 1}. ${q.q}</h3>
    ${q.options.map((opt, i) => `
      <label>
        <input type="radio" name="option" 
        ${selectedAnswers[currentQuestion] === i ? "checked" : ""}
        onclick="selectAnswer(${i})">
        ${opt}
      </label><br>
    `).join("")}
  `;
}

//  SELECT ANSWER
function selectAnswer(i) {
  selectedAnswers[currentQuestion] = i;
  updatePalette();
}

//  NEXT
function nextQuestion() {
  if (currentQuestion < tests[currentTest].length - 1) {
    currentQuestion++;
    loadQuestion();
  } else {
    finishTest();
  }
}

//  PREVIOUS
function prevQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    loadQuestion();
  }
}

//  PALETTE
function createPalette() {
  const p = document.getElementById("palette");
  p.innerHTML = "";

  tests[currentTest].forEach((_, i) => {
    const btn = document.createElement("button");
    btn.innerText = i + 1;
    btn.onclick = () => {
      currentQuestion = i;
      loadQuestion();
    };
    p.appendChild(btn);
  });
}

function updatePalette() {
  const buttons = document.querySelectorAll("#palette button");
  buttons.forEach((b, i) => {
    if (selectedAnswers[i] !== null) {
      b.classList.add("answered");
    }
  });
}

//  TIMER
function startTimer() {
  clearInterval(timer);
  timeLeft = 45 * 60;

  timer = setInterval(() => {
    timeLeft--;
    let min = Math.floor(timeLeft / 60);
    let sec = timeLeft % 60;
    document.getElementById("timer").innerText =
      ` ${min}:${sec < 10 ? "0" : ""}${sec}`;

    if (timeLeft <= 0) {
      finishTest();
    }
  }, 1000);
}

//  FINISH
function finishTest() {
  clearInterval(timer);

  let right = 0, wrong = 0, na = 0;

  tests[currentTest].forEach((q, i) => {
    if (selectedAnswers[i] === null) na++;
    else if (selectedAnswers[i] === q.answer) right++;
    else wrong++;
  });

  score = right;

  document.getElementById("quiz-section").classList.add("hidden");
  document.getElementById("result-section").classList.remove("hidden");

  document.getElementById("final-name").innerText = `Name: ${user}`;
  document.getElementById("score").innerText = `Score: ${score}`;
  document.getElementById("right").innerText = `Right: ${right}`;
  document.getElementById("wrong").innerText = `Wrong: ${wrong}`;
  document.getElementById("not-attempted").innerText = `Not Attempted: ${na}`;
}

//  RESTART
function restart() {
  location.reload();
}