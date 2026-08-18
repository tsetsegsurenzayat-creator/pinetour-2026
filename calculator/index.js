const calculatorcontainer = document.getElementById("calculator");

const value = document.createElement("div");
value.innerHTML = "0";
calculatorcontainer.appendChild(value);

let too1 = "";
let too2 = "";
let temdeg = "";
function disvalue() {
  value.innerHTML = too1 + temdeg + too2;
}

for (let i = 0; i <= 9; i++) {
  const calculatorButton = document.createElement("button");
  calculatorButton.innerHTML = i;
  calculatorcontainer.appendChild(calculatorButton);

  calculatorButton.addEventListener("click", function () {
    if (temdeg === "") {
      too1 = too1 + i;
      disvalue();
    } else {
      too2 = too2 + i;
      disvalue();
    }
  });
}
const operations = ["+", "-", "*", "/"];
for (let i = 0; i < operations.length; i++) {
  const calculatorop = document.createElement("button");
  calculatorop.innerHTML = operations[i];

  calculatorop.addEventListener("click", function () {
    temdeg = operations[i];
    disvalue();
  });
  calculatorcontainer.appendChild(calculatorop);
}



const tentsuu= document.createElement('button')
tentsuu.innerHTML= '='
tentsuu.addEventListener('click' , function() {

 let hariu='0'
 if (temdeg==='+') {
    hariu=Number(too1)+ Number(too2)
 } else if (temdeg==='-') {
    hariu=Number(too1) - Number(too2)
 } else if (temdeg==='*') {
    hariu=Number(too1)* Number(too2)
 } else if (temdeg==='/') {
    hariu=Number(too1) / Number(too2)
 }
 value.innerHTML= hariu
 too1=hariu.toString()
 too2= ''
 temdeg=''
})
calculatorcontainer.appendChild(tentsuu)