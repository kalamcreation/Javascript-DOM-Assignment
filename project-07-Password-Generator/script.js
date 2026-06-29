const password = document.getElementById("password");

const length = document.getElementById("length");

const lengthValue = document.getElementById("lengthValue");

const upper = document.getElementById("uppercase");

const lower = document.getElementById("lowercase");

const number = document.getElementById("numbers");

const symbol = document.getElementById("symbols");

const generate = document.getElementById("generate");

const copy = document.getElementById("copy");

const showBtn = document.getElementById("showBtn");

const strength = document.getElementById("strength");

length.addEventListener("input", () => {
  lengthValue.innerText = length.value;
});

function generatePassword() {
  let chars = "";

  if (upper.checked) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  if (lower.checked) chars += "abcdefghijklmnopqrstuvwxyz";

  if (number.checked) chars += "0123456789";

  if (symbol.checked) chars += "!@#$%^&*()_+?><:{}[]";

  if (chars === "") {
    alert("Select at least one option.");

    return;
  }

  let pass = "";

  for (let i = 0; i < length.value; i++) {
    pass += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  password.value = pass;

  checkStrength(pass);
}

function checkStrength(pass) {
  let score = 0;

  if (/[A-Z]/.test(pass)) score++;

  if (/[a-z]/.test(pass)) score++;

  if (/[0-9]/.test(pass)) score++;

  if (/[^A-Za-z0-9]/.test(pass)) score++;

  if (pass.length >= 12) score++;

  if (score <= 2) {
    strength.innerText = "Strength : Weak";

    strength.style.color = "red";
  } else if (score <= 4) {
    strength.innerText = "Strength : Medium";

    strength.style.color = "orange";
  } else {
    strength.innerText = "Strength : Strong";

    strength.style.color = "green";
  }
}

generate.addEventListener("click", generatePassword);

copy.addEventListener("click", () => {
  navigator.clipboard.writeText(password.value);

  copy.innerText = "Copied ✔";

  setTimeout(() => {
    copy.innerText = "Copy";
  }, 1500);
});

showBtn.addEventListener("click", () => {
  if (password.type === "password") {
    password.type = "text";

    showBtn.innerText = "🙈";
  } else {
    password.type = "password";

    showBtn.innerText = "👁";
  }
});

generatePassword();
