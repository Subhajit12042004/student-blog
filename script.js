const startScreen = document.getElementById("start-screen");
const quiz = document.getElementById("quiz");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const submitBtn = document.getElementById("submit");
const progressBar = document.getElementById("progress-bar");
const timerEl = document.getElementById("time");
const scorePopup = document.getElementById("score-popup");
const toggleModeBtn = document.getElementById("toggle-mode");
const categoryButtons = document.querySelectorAll(".category-btn");

let questions = [];
let currentIndex = 0;
let selectedAnswers = [];
let timer;
let timeLeft = 15;
let streak = 0;
let currentCategory = "";

// Dark Mode Toggle
toggleModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  toggleModeBtn.textContent = document.body.classList.contains("dark-mode") 
    ? "☀️ Light Mode" 
    : "🌙 Dark Mode";
});

// Start quiz when category is clicked
// categoryButtons.forEach(btn => {
//   btn.addEventListener("click", async () => {
//     // Highlight selected category
//     categoryButtons.forEach(b => b.classList.remove("active"));
//     btn.classList.add("active");

//     const category = btn.dataset.category;
//     currentCategory = category;

//     try {
//       const res = await fetch("questions.json");
//       const data = await res.json();
//       questions = data[category];
//       selectedAnswers = Array(questions.length).fill(null);
//     } catch {
//       alert("Failed to load questions.");
//       return;
//     }

//     quiz.style.display = "flex";
//     currentIndex = 0;
//     showQuestion();
//   });
// });

// Category Buttons in Top Bar
const categoryDisplay = document.getElementById("category-display");

categoryButtons.forEach(btn => {
  btn.addEventListener("click", async () => {
    // Highlight selected category
    categoryButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.dataset.category;
    currentCategory = category;

    // Update header display
    categoryDisplay.textContent = `Selected Category: ${category.toUpperCase()}`;

    try {
      const res = await fetch("questions.json");
      const data = await res.json();
      questions = data[category];
      selectedAnswers = Array(questions.length).fill(null);
    } catch {
      alert("Failed to load questions.");
      return;
    }

    // Show quiz if hidden
    if (quiz.style.display === "none") quiz.style.display = "flex";

    currentIndex = 0;
    showQuestion();
  });
});


function showQuestion() {
  resetTimer();
  const q = questions[currentIndex];
  questionEl.textContent = `${currentIndex + 1}. ${q.question}`;
  optionsEl.innerHTML = "";

  q.options.forEach((opt, idx) => {
    const li = document.createElement("li");
    li.textContent = opt;
    if (selectedAnswers[currentIndex] === idx) li.classList.add("selected");
    li.addEventListener("click", () => selectOption(idx));
    optionsEl.appendChild(li);
  });

  progressBar.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;

  prevBtn.disabled = currentIndex === 0;
  nextBtn.style.display = currentIndex < questions.length - 1 ? "inline-block" : "none";
  submitBtn.style.display = currentIndex === questions.length - 1 ? "inline-block" : "none";
}

function selectOption(idx) {
  selectedAnswers[currentIndex] = idx;
  Array.from(optionsEl.children).forEach((li, i) => {
    li.classList.toggle("selected", i === idx);
  });
}

// Navigation Buttons
prevBtn.addEventListener("click", () => {
  currentIndex--;
  showQuestion();
});

nextBtn.addEventListener("click", () => {
  currentIndex++;
  showQuestion();
});

submitBtn.addEventListener("click", () => {
  clearInterval(timer);
  showScore();
});

// Timer
function resetTimer() {
  clearInterval(timer);
  timeLeft = 15;
  timerEl.textContent = timeLeft;
  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timer);
      if (currentIndex < questions.length - 1) {
        currentIndex++;
        showQuestion();
      } else {
        showScore();
      }
    }
  }, 1000);
}


// Score Popup
function showScore() {
  let score = 0;
  questions.forEach((q, i) => {
    if (selectedAnswers[i] === q.answer) score++;
  });

  streak = score === questions.length ? streak + 1 : 0;

  scorePopup.innerHTML = `
    <h2>Quiz Completed!</h2>
    <p>Your Score: <strong>${score} / ${questions.length}</strong></p>
    <p>${streak > 0 ? `🔥 Streak: ${streak} Perfect Score!` : ""}</p>
    <button onclick="reviewQuiz()">📝 Review Answers</button>
    <button onclick="restartQuiz()">🔄 Try Again</button>
    <button onclick="goHome()">🏠 Home</button>
  `;
  scorePopup.style.display = "block";
}

function restartQuiz() {
  scorePopup.style.display = "none";
  selectedAnswers = Array(questions.length).fill(null);
  currentIndex = 0;
  showQuestion();
}

function goHome() {
  scorePopup.style.display = "none";
  quiz.style.display = "none";
  startScreen.style.display = "flex";
  // Remove active highlight
  categoryButtons.forEach(b => b.classList.remove("active"));
}

// Review Button
function reviewQuiz() {
  const category = currentCategory;
  window.location.href = `review.html?category=${category}&answers=${selectedAnswers}`;
}
