// ===== Quiz questions (basic Agentic AI) =====
const questions = [
  {
    question: "What is an AI agent?",
    options: [
      "A program that only stores data",
      "A system that perceives its environment, makes decisions, and takes actions to reach a goal",
      "A type of computer hardware",
      "A website design tool",
    ],
    answer: 1,
  },
  {
    question: "What does 'agentic' AI mainly refer to?",
    options: [
      "AI that only answers one question at a time",
      "AI that can act autonomously, plan steps, and use tools to complete tasks",
      "AI used only for image editing",
      "AI that cannot make any decisions",
    ],
    answer: 1,
  },
  {
    question: "Which of these is a common component of an AI agent?",
    options: ["Memory", "Printer", "Keyboard", "Monitor"],
    answer: 0,
  },
  {
    question: "What is 'tool use' (function calling) in agentic AI?",
    options: [
      "The agent physically picks up tools",
      "The agent calls external functions or APIs, like search or a calculator, to get things done",
      "The agent deletes its own code",
      "The agent only uses a text editor",
    ],
    answer: 1,
  },
  {
    question: "What is the usual 'brain' behind most modern AI agents?",
    options: [
      "A spreadsheet",
      "A Large Language Model (LLM)",
      "A database table",
      "A CSS framework",
    ],
    answer: 1,
  },
  {
    question: "In the ReAct pattern, what do the agents alternate between?",
    options: [
      "Reading and Writing",
      "Reasoning and Acting",
      "Rendering and Animating",
      "Resting and Activating",
    ],
    answer: 1,
  },
  {
    question: "What is a multi-agent system?",
    options: [
      "One agent running on many computers",
      "Several agents working together, each often with its own role, to solve a task",
      "An agent with many passwords",
      "A system with no agents",
    ],
    answer: 1,
  },
  {
    question: "What does 'planning' mean for an AI agent?",
    options: [
      "Breaking a big goal into smaller steps before acting",
      "Drawing a building map",
      "Scheduling computer shutdowns",
      "Choosing a color theme",
    ],
    answer: 0,
  },
  {
    question: "What is 'Human-in-the-loop' in agentic AI?",
    options: [
      "Humans are fully removed from the process",
      "A human reviews or approves important actions taken by the agent",
      "The agent pretends to be a human",
      "A loop in code that never ends",
    ],
    answer: 1,
  },
  {
    question: "Which of these is a good example of an agentic AI task?",
    options: [
      "Displaying a static image",
      "Booking a flight by searching options, comparing prices, and filling forms on its own",
      "Turning on a light bulb with a switch",
      "Showing the current time",
    ],
    answer: 1,
  },
];

// ===== Elements =====
const screens = {
  start: document.getElementById("start-screen"),
  quiz: document.getElementById("quiz-screen"),
  result: document.getElementById("result-screen"),
};
const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const questionText = document.getElementById("question-text");
const optionsBox = document.getElementById("options");
const questionCount = document.getElementById("question-count");
const scoreLive = document.getElementById("score-live");
const progressBar = document.getElementById("progress-bar");
const finalScore = document.getElementById("final-score");
const resultMessage = document.getElementById("result-message");
const resultEmoji = document.getElementById("result-emoji");
const scoreRing = document.querySelector(".score-ring");

let currentIndex = 0;
let score = 0;

// ===== Helpers =====
function showScreen(name) {
  Object.values(screens).forEach((s) => s.classList.remove("active"));
  screens[name].classList.add("active");
}

function startQuiz() {
  currentIndex = 0;
  score = 0;
  showScreen("quiz");
  loadQuestion();
}

function loadQuestion() {
  const q = questions[currentIndex];
  questionCount.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
  scoreLive.textContent = `Score: ${score}`;
  progressBar.style.width = `${(currentIndex / questions.length) * 100}%`;
  questionText.textContent = q.question;

  nextBtn.disabled = true;
  nextBtn.textContent = currentIndex === questions.length - 1 ? "See Result" : "Next";

  optionsBox.innerHTML = "";
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.innerHTML = `<span class="letter">${"ABCD"[i]}</span><span></span>`;
    btn.lastChild.textContent = opt;
    btn.addEventListener("click", () => selectAnswer(i));
    optionsBox.appendChild(btn);
  });
}

function selectAnswer(selected) {
  const q = questions[currentIndex];
  const buttons = optionsBox.querySelectorAll(".option");

  buttons.forEach((b) => (b.disabled = true));
  buttons[q.answer].classList.add("correct");

  if (selected === q.answer) {
    score++;
  } else {
    buttons[selected].classList.add("wrong");
  }

  scoreLive.textContent = `Score: ${score}`;
  progressBar.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;
  nextBtn.disabled = false;
}

function nextQuestion() {
  currentIndex++;
  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  showScreen("result");
  finalScore.textContent = score;
  scoreRing.style.setProperty("--pct", `${(score / questions.length) * 100}%`);

  if (score === 10) {
    resultEmoji.textContent = "🏆";
    resultMessage.textContent = "Perfect score! You're an Agentic AI pro!";
  } else if (score >= 7) {
    resultEmoji.textContent = "🎉";
    resultMessage.textContent = "Great job! You have a strong grasp of AI agents.";
  } else if (score >= 4) {
    resultEmoji.textContent = "👍";
    resultMessage.textContent = "Good effort! Review a few concepts and try again.";
  } else {
    resultEmoji.textContent = "📚";
    resultMessage.textContent = "Keep learning! Agentic AI basics will click soon.";
  }
}

// ===== Events =====
startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startQuiz);
