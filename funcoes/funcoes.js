// Funções em JavaScript são blocos de código reutilizáveis que executam uma tarefa específica.

// Function Declaration (Declaração de Função)
function saudacao(nome) {
  return `Olá, ${nome}!`;
}

// Function Expression (Expressão de Função)
const soma = function (a, b) {
  return a + b;
};

// Arrow Function (Função de Seta)
const multiplicacao = (a, b) => a * b;

// Função Anônima (sem nome)
setTimeout(function () {
  console.log("Esta é uma função anônima executada após 2 segundos.");
}, 2000);

// Hoisting (Elevação)
console.log(hoistedFunction()); // Funciona devido ao hoisting

function hoistedFunction() {
  return "Esta função foi elevada!";
}
