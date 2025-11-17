const calculation = document.querySelector('#calculation');
const operator = document.querySelector('#operators')
const numbers = document.querySelector('#numbers');
const holder = document.createElement('div');
const operators = document.querySelectorAll('#operators button')


let calculated = false;

operators.forEach((sign) => {
    sign.addEventListener('click', () => {


        if(sign.id === "="){

            calculation.textContent = calculate(calculation.textContent) === "NaN"? "SYNTAX ERROR": calculate(calculation.textContent);
            calculated = true;

        } else {
            calculation.textContent += sign.textContent;
            calculated = false;
        }
    })

    
})
    
    



for(let i = 9; i >= -2; i--){
    const number = document.createElement("button");

    number.classList.add('numbers');
    number.style.width = `${323 / 3 - 8}px`;
    number.style.height = `${323 / 3 - 8}px`;

    (i === -1)? number.textContent= ".":
    (i === -2)? number.textContent= "<-": number.textContent = i;

    number.addEventListener('click', () => {
        if(calculated === true){
            calculation.textContent = "";
            calculated = false;
        }
        (i === -1)? calculation.textContent+= ".": 
        (i === -2)? calculation.textContent = calculation.textContent.slice(0, -1): calculation.textContent += i;

    })

    holder.appendChild(number);
}



holder.classList.add('holder');
numbers.appendChild(holder);


function calculate(calculation){

    let check = calculation
                            .split(' ')
                            .filter((item) => item === "");
                
    if(check.length > 0){
        return "SYNTAX ERROR";
    }

    let formattedCal = calculation.split(" ");

    formattedCal.forEach((item,index) => {
        if(item === "*"){
            let multiply = +formattedCal[index - 1] * +formattedCal[index + 1];
            formattedCal.splice(index - 1, 3, multiply);
        }
        if(item === "/"){
            if(!+formattedCal[index + 1]){
                check = false;
            }
            let divide = +formattedCal[index - 1] / +formattedCal[index + 1];
            formattedCal.splice(index - 1, 3, divide);
        }
    })
    formattedCal.forEach((item,index) => {
        if(item === "+"){
            let add = +formattedCal[index - 1] + +formattedCal[index + 1];
            formattedCal.splice(index - 1, 3, add);
        }
        if(item === "-"){
            let subtract = +formattedCal[index - 1] - +formattedCal[index + 1];
            formattedCal.splice(index - 1, 3, subtract);
        }
    })

    if(!check){
        return "ERROR";
    }

    return formattedCal.join();
}