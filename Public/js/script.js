const boton = document.getElementById("btnSumar");
boton.addEventListener("click", () => {
let num1 = parseFloat(document.getElementById("numero1").value);
let num2 = parseFloat(document.getElementById("numero2").value);
if (isNaN(num1) || isNaN(num2)) {
document.getElementById("resultado").textContent = "Ingrese ambos números";
} else {
let suma = num1 + num2;
document.getElementById("resultado").textContent = suma;
}
});