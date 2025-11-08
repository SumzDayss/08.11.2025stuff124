console.log("Hello!")

const calcField = document.getElementById("radiusInput")
const calcButton = document.getElementById("calcButton")
const calcParagraph = document.getElementById("Output")

calcButton.addEventListener("click", ClickRegisty)

function ClickRegisty(){
 let Radius = RadiusInput.value
 Output.innerText = 2 * 3.14 * RadiusInput.value
 console.log(RadiusInput.value)
}
