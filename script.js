const quizData = [
  {
    question: "Welche Eigenschaft ist am Anfang besonders wichtig?",
    options: [
      "Neugier und Lust aufs Lernen",
      "Ein eigenes Labor",
      "Schon alles perfekt zu k\u00f6nnen"
    ],
    correctIndex: 0,
    explanation: "Genau. Neugier ist oft der wichtigste Startpunkt in der Wissenschaft."
  },
  {
    question: "Welches Schulfach kann f\u00fcr eine Forschungskarriere besonders hilfreich sein?",
    options: [
      "Nur Sport",
      "Mathe und Naturwissenschaften",
      "Gar kein Fach"
    ],
    correctIndex: 1,
    explanation: "Richtig. Mathe, Biologie, Chemie, Physik und Informatik helfen oft sehr."
  },
  {
    question: "Was passiert oft nach dem Bachelor oder im Studium?",
    options: [
      "Man spezialisiert sich weiter",
      "Man darf nie wieder lernen",
      "Forschung h\u00f6rt komplett auf"
    ],
    correctIndex: 0,
    explanation: "Ja. Viele gehen tiefer in ein Thema hinein, zum Beispiel im Master oder in Projekten."
  },
  {
    question: "Wie arbeiten viele Wissenschaftlerinnen?",
    options: [
      "Immer komplett allein",
      "Nur nachts",
      "Im Team mit anderen"
    ],
    correctIndex: 2,
    explanation: "Ganz genau. Forschung ist sehr oft Teamarbeit."
  },
  {
    question: "Was kann eine Topwissenschaftlerin sp\u00e4ter tun?",
    options: [
      "Forschungsteams leiten und Neues entdecken",
      "Nie wieder Fragen stellen",
      "Nur Schulb\u00fccher lesen"
    ],
    correctIndex: 0,
    explanation: "Stimmt. Viele leiten sp\u00e4ter Projekte, ver\u00f6ffentlichen Ergebnisse und inspirieren andere."
  }
];

const quizQuestion = document.querySelector(".quiz-question");
const quizOptions = document.querySelector(".quiz-options");
const quizResult = document.querySelector(".quiz-result");
const quizProgress = document.querySelector(".quiz-progress");
const quizScore = document.querySelector(".quiz-score");
const quizMeterFill = document.querySelector(".quiz-meter-fill");
const quizNextButton = document.querySelector(".quiz-next");
const quizRestartButton = document.querySelector(".quiz-restart");

const factButtons = document.querySelectorAll(".fact-button");
const roleCards = document.querySelectorAll(".role-card");
const roleDetail = document.querySelector(".role-detail");

let currentQuestionIndex = 0;
let score = 0;
let answered = false;

function renderQuestion() {
  const currentQuestion = quizData[currentQuestionIndex];
  answered = false;

  quizProgress.textContent = `Frage ${currentQuestionIndex + 1} von ${quizData.length}`;
  quizScore.textContent = `Punkte: ${score}`;
  quizMeterFill.style.width = `${((currentQuestionIndex + 1) / quizData.length) * 100}%`;
  quizQuestion.textContent = currentQuestion.question;
  quizResult.textContent = "";
  quizResult.classList.remove("is-correct", "is-wrong");
  quizOptions.innerHTML = "";

  currentQuestion.options.forEach((optionText, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "quiz-option";
    button.textContent = optionText;
    button.addEventListener("click", () => handleAnswer(index));
    quizOptions.appendChild(button);
  });

  quizNextButton.disabled = true;
  quizNextButton.hidden = false;
  quizRestartButton.hidden = true;
}

function handleAnswer(selectedIndex) {
  if (answered) {
    return;
  }

  answered = true;

  const currentQuestion = quizData[currentQuestionIndex];
  const optionButtons = quizOptions.querySelectorAll(".quiz-option");

  optionButtons.forEach((button, index) => {
    button.disabled = true;

    if (index === currentQuestion.correctIndex) {
      button.classList.add("answer-reveal");
    }

    if (index === selectedIndex) {
      button.classList.add(index === currentQuestion.correctIndex ? "correct" : "wrong");
    }
  });

  if (selectedIndex === currentQuestion.correctIndex) {
    score += 1;
    quizResult.textContent = currentQuestion.explanation;
    quizResult.classList.add("is-correct");
  } else {
    quizResult.textContent = `Nicht ganz. ${currentQuestion.explanation}`;
    quizResult.classList.add("is-wrong");
  }

  quizScore.textContent = `Punkte: ${score}`;
  quizNextButton.disabled = false;
}

function showFinalScreen() {
  quizQuestion.textContent = `Geschafft. Du hast ${score} von ${quizData.length} Punkten erreicht.`;
  quizOptions.innerHTML = "";
  quizProgress.textContent = "Quiz beendet";
  quizMeterFill.style.width = "100%";
  quizNextButton.hidden = true;
  quizRestartButton.hidden = false;

  if (score === quizData.length) {
    quizResult.textContent = "Mega. Du kennst dich schon richtig gut mit Wissenschaftskarrieren aus.";
  } else if (score >= 3) {
    quizResult.textContent = "Stark. Du hast schon viel verstanden und kannst noch weiterforschen.";
  } else {
    quizResult.textContent = "Guter Start. Noch einmal spielen hilft beim Lernen.";
  }

  quizResult.classList.remove("is-correct", "is-wrong");
}

quizNextButton.addEventListener("click", () => {
  if (!answered) {
    return;
  }

  if (currentQuestionIndex < quizData.length - 1) {
    currentQuestionIndex += 1;
    renderQuestion();
    return;
  }

  showFinalScreen();
});

quizRestartButton.addEventListener("click", () => {
  currentQuestionIndex = 0;
  score = 0;
  renderQuestion();
});

factButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".reveal-card");
    const factText = card.querySelector(".fact-text");
    const fact = card.dataset.fact;
    const isHidden = factText.hasAttribute("hidden");

    if (isHidden) {
      factText.innerHTML = fact;
      factText.removeAttribute("hidden");
      card.classList.add("is-open");
      button.textContent = "Extra-Fakt ausblenden";
      return;
    }

    factText.setAttribute("hidden", "");
    card.classList.remove("is-open");
    button.textContent = "Extra-Fakt anzeigen";
  });
});

roleCards.forEach((card) => {
  card.addEventListener("click", () => {
    roleCards.forEach((entry) => entry.classList.remove("is-active"));
    card.classList.add("is-active");
    roleDetail.textContent = card.dataset.detail;
  });
});

renderQuestion();
