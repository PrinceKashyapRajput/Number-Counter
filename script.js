const plsbtn = document.querySelector("#plusbtn");
const mnsbtn = document.querySelector("#minusbtn");
const rstbtn = document.querySelector("#rstbtn");
const number = document.querySelector("#number");

let num = 0;

plsbtn.addEventListener("click", () => {
    num++;
    number.innerHTML = num;
});

mnsbtn.addEventListener("click", () => {
    if (num > 0) {
        num--;
        number.innerHTML = num;
    }
});

rstbtn.addEventListener("click", () => {
    num = 0;
    number.innerHTML = num;
})