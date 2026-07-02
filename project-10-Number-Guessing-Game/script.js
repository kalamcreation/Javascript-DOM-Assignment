const guessInput = document.getElementById("guessInput");

const checkBtn = document.getElementById("checkBtn");

const restartBtn = document.getElementById("restartBtn");

const message = document.getElementById("message");

const attempts = document.getElementById("attempts");

let randomNumber = Math.floor(Math.random() * 100) + 1;

let totalAttempts = 0;

checkBtn.addEventListener("click", () => {
  const guess = Number(guessInput.value);

  if (guess < 1 || guess > 100) {
    message.innerText = "❌ Enter a number between 1 and 100";

    message.style.color = "red";

    return;
  }

  totalAttempts++;

  attempts.innerText = totalAttempts;

  if (guess === randomNumber) {
    message.innerText = "🎉 Correct Answer!";

    message.style.color = "green";

    checkBtn.disabled = true;
  } else if (guess > randomNumber) {
    message.innerText = "📈 Too High";

    message.style.color = "orange";
  } else {
    message.innerText = "📉 Too Low";

    message.style.color = "orange";
  }

  guessInput.value = "";

  guessInput.focus();
});

restartBtn.addEventListener("click", () => {
  randomNumber = Math.floor(Math.random() * 100) + 1;

  totalAttempts = 0;

  attempts.innerText = 0;

  message.innerText = "Start Guessing...";

  message.style.color = "#2563eb";

  guessInput.value = "";

  checkBtn.disabled = false;

  guessInput.focus();
});

guessInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    checkBtn.click();
  }
});
