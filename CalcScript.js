console.log("Hello World")

const number1 = document.getElementById("nr1")
const number2 = document.getElementById("nr2")
const Button1 = document.getElementById("button1")
const Button2 = document.getElementById("button2")
const Output = document.getElementById("Output")

Button1.addEventListener("click", clickPlus)
Button2.addEventListener("click", clickMinus)

function clickPlus(){
const val1 = nr1.value
const val2 = nr2.value
Output.innerText = parseInt(nr1.value) + parseInt(nr2.value)
console.log(parseInt(nr1.value) + parseInt(nr2.value))
}
function clickMinus(){
const val1 = nr1.value
const val2 = nr2.value
Output.innerText = nr1.value - nr2.value
console.log(nr1.value + nr2.value)
}