const reviewContainer = document.getElementById("review-container");

// Get stored quiz results from localStorage
const {quizData, selectedAnswers} = JSON.parse(localStorage.getItem("quizResults") || "{}") || {quizData: [], selectedAnswers: []};

quizData.forEach((q, idx)=>{
  const userAnswer = selectedAnswers[idx];
  const correctAnswer = q.answer;

  const div = document.createElement("div");
  div.classList.add("review-item");

  div.innerHTML = `
    <h3>${idx+1}. ${q.question}</h3>
    <p>Your Answer: <span class="answer ${userAnswer === correctAnswer ? 'correct':'wrong'}">
      ${userAnswer !== null ? q.options[userAnswer] : "Not Answered"}
    </span></p>
    <p>Correct Answer: <span class="answer correct">${q.options[correctAnswer]}</span></p>
    <button class="toggle-btn">Show Explanation</button>
    <p class="explanation">${q.explanation}</p>
  `;

  const toggleBtn = div.querySelector(".toggle-btn");
  const explanationEl = div.querySelector(".explanation");

  toggleBtn.addEventListener("click", ()=>{
    explanationEl.style.display = explanationEl.style.display === "block" ? "none" : "block";
    toggleBtn.textContent = explanationEl.style.display === "block" ? "Hide Explanation" : "Show Explanation";
  });

  reviewContainer.appendChild(div);
});

// Back to Home
function goHome(){
  window.location.href = "index.html";
}
