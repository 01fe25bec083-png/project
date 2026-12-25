const checklist = document.querySelectorAll('#safetyChecklist input[type="checkbox"]');
const checkProgress = document.getElementById('checkProgress');

function updateChecklistProgress() {
  const completed = [...checklist].filter((item) => item.checked).length;
  checkProgress.textContent = `${completed} of ${checklist.length} checked`;
}
checklist.forEach((item) => item.addEventListener('change', updateChecklistProgress));

const quizForm = document.getElementById('quizForm');
const quizResult = document.getElementById('quizResult');
const correctAnswers = { q1: 'b', q2: 'c', q3: 'a', q4: 'b', q5: 'c' };

quizForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(quizForm);
  let score = 0;
  let answered = 0;

  Object.entries(correctAnswers).forEach(([question, answer]) => {
    const selected = formData.get(question);
    if (selected) answered += 1;
    if (selected === answer) score += 1;
  });

  if (answered < Object.keys(correctAnswers).length) {
    quizResult.textContent = `Please answer all five questions. You have answered ${answered} of 5.`;
    return;
  }

  quizResult.textContent = `Your score: ${score} / 5. ${
    score === 5 ? 'Excellent work!' : 'Review the guide and try again.'
  }`;
});
