// Precedência de Operadores em JavaScript define a ordem de prioridade na execução de expressões.

// 1. Parênteses () têm prioridade total
console.log((5 + 5) * 2); // 20

// 2. Exponenciação (**)
// Importante: Associatividade da DIREITA para a ESQUERDA
console.log(2 ** 3 ** 2); // 512 (Calcula 3² = 9 primeiro, depois 2⁹)

// 3. Aritmética Mult/Div (* / antes de + -)
console.log(10 + 5 * 2);  // 20 (Multiplica antes de somar)

// 4. Aritmética Soma/Sub (+ -)
// Associatividade da esquerda para a direita
console.log(10 - 5 - 2); // 3 (10-5 primeiro)

// 5. Lógica (&& antes de ||)
console.log(true || false && false); // true (O && é avaliado primeiro)

// 6. Atribuição (=) é um dos últimos
// Associatividade da DIREITA para a ESQUERDA
let a, b;
a = b = 5; // b recebe 5, depois a recebe o valor de b
let x = 10 + 5; // Primeiro soma, depois atribui o valor a x
