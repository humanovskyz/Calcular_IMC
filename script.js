function calcularIMC() {

let ValorPeso = document.getElementById("peso").value;
let ValorAltura = document.getElementById("altura").value;
let ValorIMC = ValorPeso / (ValorAltura * ValorAltura);

console.log(ValorIMC);

document.getElementById("resultado").textContent = "Seu IMC: " + ValorIMC.toFixed(2);
}