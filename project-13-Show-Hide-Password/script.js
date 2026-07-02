const password = document.getElementById("password");

const showPassword = document.getElementById("showPassword");

const toggleBtn = document.getElementById("toggleBtn");

const copyBtn = document.getElementById("copyBtn");

const strengthText = document.getElementById("strengthText");

function togglePassword() {
  if (password.type === "password") {
    password.type = "text";

    toggleBtn.innerText = "🙈";

    showPassword.checked = true;
  } else {
    password.type = "password";

    toggleBtn.innerText = "👁";

    showPassword.checked = false;
  }
}

toggleBtn.addEventListener("click", togglePassword);

showPassword.addEventListener("change", togglePassword);

copyBtn.addEventListener("click", () => {
  if (password.value === "") {
    alert("Please enter a password.");

    return;
  }

  navigator.clipboard.writeText(password.value);

  copyBtn.innerText = "✔ Copied";

  setTimeout(() => {
    copyBtn.innerText = "📋 Copy";
  }, 1500);
});

password.addEventListener("input", () => {
  const value = password.value;

  let strength = "Weak";

  let color = "red";

  let score = 0;

  if (value.length >= 8) score++;

  if (/[A-Z]/.test(value)) score++;

  if (/[a-z]/.test(value)) score++;

  if (/[0-9]/.test(value)) score++;

  if (/[^A-Za-z0-9]/.test(value)) score++;

  if (score <= 2) {
    strength = "Weak";

    color = "red";
  } else if (score <= 4) {
    strength = "Medium";

    color = "orange";
  } else {
    strength = "Strong";

    color = "green";
  }

  strengthText.innerText = strength;

  strengthText.style.color = color;
});
