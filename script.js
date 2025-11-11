let score = 0;
let timeLeft = 10;
const scoreDisplay = document.getElementById('score');
const timerDisplay = document.getElementById('timer');
const clickButton = document.getElementById('click-btn');

clickButton.addEventListener('click', () => {
  if (timeLeft > 0) {
    score++;
    scoreDisplay.textContent = score;
  }
});

const countdown = setInterval(() => {
  timeLeft--;
  timerDisplay.textContent = `Time left: ${timeLeft}s`;

  if (timeLeft <= 0) {
    clearInterval(countdown);
    clickButton.disabled = true;
    timerDisplay.textContent = 'Time’s up! 🎉';
  }
}, 1000);
