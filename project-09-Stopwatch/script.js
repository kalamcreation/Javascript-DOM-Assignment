const display = document.getElementById("display");

const startBtn = document.getElementById("startBtn");

const stopBtn = document.getElementById("stopBtn");

const resetBtn = document.getElementById("resetBtn");

const lapBtn = document.getElementById("lapBtn");

const laps = document.getElementById("laps");

let seconds = 0;

let interval = null;

function updateDisplay(){

const hrs = String(Math.floor(seconds/3600)).padStart(2,"0");

const mins = String(Math.floor((seconds%3600)/60)).padStart(2,"0");

const secs = String(seconds%60).padStart(2,"0");

display.innerText=`${hrs}:${mins}:${secs}`;

}

startBtn.addEventListener("click",()=>{

if(interval!==null) return;

interval=setInterval(()=>{

seconds++;

updateDisplay();

},1000);

});

stopBtn.addEventListener("click",()=>{

clearInterval(interval);

interval=null;

});

resetBtn.addEventListener("click",()=>{

clearInterval(interval);

interval=null;

seconds=0;

updateDisplay();

laps.innerHTML="";

});

lapBtn.addEventListener("click",()=>{

if(seconds===0) return;

const li=document.createElement("li");

li.innerText=`Lap ${laps.children.length+1} : ${display.innerText}`;

laps.prepend(li);

});

updateDisplay();