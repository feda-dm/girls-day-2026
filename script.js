const form = document.querySelector("#quiz-form");
const result = document.querySelector("#quiz-result");
const progressBar = document.querySelector("#quiz-progress-bar");

const answers = {
  q1: "B",
  q2: "A",
  q3: "C",
  q4: "A",
  q5: "B",
  q6: "B",
};

const questionNames = Object.keys(answers);

function updateProgress() {
  const answered = questionNames.filter((name) => form.querySelector(`input[name="${name}"]:checked`)).length;
  const progress = (answered / questionNames.length) * 100;
  progressBar.style.width = `${progress}%`;
}

form.addEventListener("change", updateProgress);

form.addEventListener("submit", (event) => {
  event.preventDefault();

  let score = 0;
  let answered = 0;

  questionNames.forEach((name) => {
    const selected = form.querySelector(`input[name="${name}"]:checked`);
    if (!selected) {
      return;
    }

    answered += 1;
    if (selected.value === answers[name]) {
      score += 1;
    }
  });

  if (answered < questionNames.length) {
    result.className = "quiz-result warning";
    result.textContent = "Bitte beantworte erst alle sechs Fragen. Dann bekommst du dein Ergebnis.";
    return;
  }

  result.className = "quiz-result success";

  if (score === 6) {
    result.textContent = "Stark! Du hast alle sechs Fragen richtig beantwortet. Du hast den Weg in die Wissenschaft super im Blick.";
    return;
  }

  if (score >= 4) {
    result.textContent = `Sehr gut! ${score} von 6 Antworten stimmen. Du kennst schon viele wichtige Stationen und Vorbilder.`;
    return;
  }

  result.textContent = `Guter Start! Du hast ${score} von 6 richtig. Genau so beginnt Wissenschaft: ausprobieren, lernen und weiterfragen.`;
});

updateProgress();
