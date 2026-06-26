const body = document.body;

const colorBox = document.getElementById("colorBox");

const changeBtn = document.getElementById("changeBtn");

const copyBtn = document.getElementById("copyBtn");

function randomColor(){

    const letters = "0123456789ABCDEF";

    let color = "#";

    for(let i=0;i<6;i++){

        color += letters[Math.floor(Math.random()*16)];

    }

    return color;

}

changeBtn.addEventListener("click",()=>{

    const color = randomColor();

    body.style.background = color;

    colorBox.style.background = color;

    colorBox.innerText = color;

});

copyBtn.addEventListener("click",()=>{

    navigator.clipboard.writeText(colorBox.innerText);

    copyBtn.innerText="Copied ✔";

    setTimeout(()=>{

        copyBtn.innerText="Copy Color";

    },1500);

});