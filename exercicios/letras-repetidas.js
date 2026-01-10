// Contador de frequência de caracteres em uma frase.

const frase = "Eu amo meu Palmeiras demais";
const fraseFormatada = frase.replaceAll(" ", "").toLowerCase();

const totalLetras = {};

for (let i = 0; i < fraseFormatada.length; i++) {
  if (totalLetras[fraseFormatada[i]]) {
    totalLetras[fraseFormatada[i]]++;
    continue;
  }

  totalLetras[fraseFormatada[i]] = 1;
}

console.log(totalLetras);
