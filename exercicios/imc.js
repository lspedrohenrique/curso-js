// Cálculo de IMC e classificação de peso.

const peso = 76; // em kg
const altura = 1.81; // em mt

const imc = peso / altura ** 2;

console.log(`Seu IMC: ${imc.toFixed(2)}`);

if (imc < 17) {
  console.log("Muito abaixo do peso");
} else if (imc < 18.5) {
  console.log("Abaixo do peso");
} else if (imc < 25) {
  console.log("Peso normal");
} else if (imc < 30) {
  console.log("Acima do peso");
} else if (imc < 35) {
  console.log("Obesidade I");
} else {
  console.log("Obesidade II");
}
