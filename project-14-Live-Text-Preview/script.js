const textInput = document.getElementById("textInput");

const previewText = document.getElementById("previewText");

const charCount = document.getElementById("charCount");

const wordCount = document.getElementById("wordCount");

const clearBtn = document.getElementById("clearBtn");

textInput.addEventListener("input", () => {

    const text = textInput.value;

    if (text.trim() === "") {

        previewText.innerText = "Type Something...";

    } else {

        previewText.innerText = text;

    }

    charCount.innerText = text.length;

    const words = text.trim() === ""
        ? 0
        : text.trim().split(/\s+/).length;

    wordCount.innerText = words;

});

clearBtn.addEventListener("click", () => {

    textInput.value = "";

    previewText.innerText = "Type Something...";

    charCount.innerText = 0;

    wordCount.innerText = 0;

    textInput.focus();

});