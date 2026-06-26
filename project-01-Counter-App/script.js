const counter = document.getElementById("counter");

const increaseBtn = document.getElementById("increase");

const decreaseBtn = document.getElementById("decrease");

const resetBtn = document.getElementById("reset");

let count = 0;

function updateCounter(){

    counter.innerText = count;

    counter.style.transform = "scale(1.2)";

    setTimeout(()=>{

        counter.style.transform = "scale(1)";

    },150);

}

increaseBtn.addEventListener("click",()=>{

    count++;

    updateCounter();

});

decreaseBtn.addEventListener("click",()=>{

    if(count>0){

        count--;

    }

    updateCounter();

});

resetBtn.addEventListener("click",()=>{

    count=0;

    updateCounter();

});

document.addEventListener("keydown",(event)=>{

    if(event.key==="ArrowUp"){

        count++;

    }

    if(event.key==="ArrowDown"){

        if(count>0){

            count--;

        }

    }

    if(event.key==="0"){

        count=0;

    }

    updateCounter();

});