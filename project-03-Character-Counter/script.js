const textarea = document.getElementById("textInput");

const characters = document.getElementById("characters");

const words = document.getElementById("words");

const lines = document.getElementById("lines");

const remaining = document.getElementById("remaining");

const progressBar = document.getElementById("progressBar");

const maxLength = 500;

textarea.addEventListener("input", () => {

    const text = textarea.value;

    // Character Count
    const characterCount = text.length;

    characters.innerText = characterCount;

    // Word Count
    const wordCount = text.trim() === ""
        ? 0
        : text.trim().split(/\s+/).length;

    words.innerText = wordCount;

    // Line Count
    const lineCount = text === ""
        ? 0
        : text.split("\n").length;

    lines.innerText = lineCount;

    // Remaining Character
    remaining.innerText = maxLength - characterCount;

    // Progress Bar
    progressBar.style.width =
        (characterCount / maxLength) * 100 + "%";

    // Progress Bar Color
    if(characterCount > 400){

        progressBar.style.background="#dc2626";

    }

    else if(characterCount > 250){

        progressBar.style.background="#f59e0b";

    }

    else{

        progressBar.style.background="#2563eb";

    }

});