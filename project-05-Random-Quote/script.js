const quote = document.getElementById("quote");

const generateBtn = document.getElementById("generateBtn");

const copyBtn = document.getElementById("copyBtn");

const quotes = [
  "Success is not final; failure is not fatal: it is the courage to continue that counts.",

  "Dream big and dare to fail.",

  "Push yourself because no one else is going to do it for you.",

  "Great things never come from comfort zones.",

  "Believe you can and you're halfway there.",

  "Don't watch the clock; do what it does. Keep going.",

  "The future depends on what you do today.",

  "Your limitation—it's only your imagination.",

  "Hard work beats talent when talent doesn't work hard.",

  "Stay positive, work hard, and make it happen.",
];

function generateQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);

  quote.style.opacity = 0;

  setTimeout(() => {
    quote.innerText = quotes[randomIndex];

    quote.style.opacity = 1;
  }, 200);
}

generateBtn.addEventListener("click", generateQuote);

copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(quote.innerText);

  copyBtn.innerText = "Copied ✔";

  setTimeout(() => {
    copyBtn.innerText = "Copy Quote";
  }, 1500);
});

// Show one quote automatically when page loads

generateQuote();

// Auto change quote every 10 seconds

setInterval(generateQuote, 10000);
