const preview = document.getElementById("preview");

const color1 = document.getElementById("color1");

const color2 = document.getElementById("color2");

const cssCode = document.getElementById("cssCode");

const generateBtn = document.getElementById("generateBtn");

const copyBtn = document.getElementById("copyBtn");

function randomColor(){

const letters="0123456789ABCDEF";

let color="#";

for(let i=0;i<6;i++){

color+=letters[Math.floor(Math.random()*16)];

}

return color;

}

function generateGradient(){

const first=randomColor();

const second=randomColor();

const gradient=`linear-gradient(to right, ${first}, ${second})`;

preview.style.background=gradient;

document.body.style.background=gradient;

color1.innerText=first;

color2.innerText=second;

cssCode.value=`background: ${gradient};`;

}

generateBtn.addEventListener("click",generateGradient);

copyBtn.addEventListener("click",()=>{

navigator.clipboard.writeText(cssCode.value);

copyBtn.innerText="Copied ✔";

setTimeout(()=>{

copyBtn.innerText="Copy CSS";

},1500);

});

generateGradient();