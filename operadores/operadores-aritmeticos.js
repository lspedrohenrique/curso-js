// Operadores aritméticos em JavaScript são usados para realizar operações matemáticas básicas.

const a = 50;
const b = 2;

// Adição
const soma = a + b;
console.log('Soma:', soma); // 52

// Subtração
const subtracao = a - b;
console.log('Subtração:', subtracao); // 48

// Multiplicação
const multiplicacao = a * b;
console.log('Multiplicação:', multiplicacao); // 100

// Divisão
const divisao = a / b;
console.log('Divisão:', divisao); // 25

// Módulo (Resto da divisão)
const modulo = a % b;
console.log('Módulo:', modulo); // 0

// Exponenciação
const exponenciacao = a ** b;
console.log('Exponenciação:', exponenciacao); // 2500

// Quando usamos '+', o JS prioriza a concatenação se houver uma string envolvida
const resultado1 = '100' + 50;
console.log('Resultado 1:', resultado1); // '10050' (concatenação de strings)

// Quando usamos '-', o JS tenta converter a string em número (Coerção Implícita)
const resultado2 = '100' - 50;
console.log('Resultado 2:', resultado2); // 50 (subtração numérica)
