const num1 = document.getElementById("num1");

const num2 = document.getElementById("num2");

const result = document.getElementById("result");

function calculate(operator){

    const first = Number(num1.value);

    const second = Number(num2.value);

    if(num1.value==="" || num2.value===""){

        result.innerText="Result : Please enter both numbers.";

        result.style.color="red";

        return;

    }

    let answer;

    switch(operator){

        case "+":
            answer = first + second;
            break;

        case "-":
            answer = first - second;
            break;

        case "*":
            answer = first * second;
            break;

        case "/":

            if(second===0){

                result.innerText="Result : Cannot divide by zero.";

                result.style.color="red";

                return;

            }

            answer = first / second;
            break;

    }

    result.innerText=`Result : ${answer}`;

    result.style.color="#2563eb";

}

function clearAll(){

    num1.value="";

    num2.value="";

    result.innerText="Result : 0";

    result.style.color="#2563eb";

}

// Press Enter to Add
document.addEventListener("keydown",(e)=>{

    if(e.key==="Enter"){

        calculate("+");

    }

});