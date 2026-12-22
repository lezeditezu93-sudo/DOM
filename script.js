
const plus = document.querySelector(".plus")
const minus = document.querySelector(".minus")
const number = document.querySelector(".number")

plus.addEventListener("click", ()=> {
    if (Number(number.innerHTML) < 10) {
        number.innerHTML =  Number(number.innerHTML) + 1;
    }
    
    
})

minus.addEventListener("click", ()=> {
    if (Number(number.innerHTML) > 0) {
        number.innerHTML = Number(number.innerHTML) - 1;

    }
    
    
})

