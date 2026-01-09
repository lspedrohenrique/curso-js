// Operadores Unários em JavaScript operam sobre um único operando.

// Incremento (++) e Decremento (--)
let x = 5;
console.log(++x);         // 6 (Pré-incremento: aumenta antes de usar)
console.log(x++);         // 6 (Pós-incremento: usa o valor atual e aumenta depois)
console.log(x);           // 7 (Valor atualizado após o pós-incremento)

let y = 5;
console.log(--y);         // 4 (Pré-decremento)
console.log(y--);         // 4 (Pós-decremento)

// Positivo (+) e Negativo (-)
// O sinal de + também é usado para converter strings em números rapidamente.
console.log(+"5");        // 5 (Converte string para number)
console.log(-"10");       // -10 (Converte e inverte o sinal)
console.log(-true);       // -1 (true vale 1, o sinal de - inverte)

// Operador typeof (Verifica o tipo do dado)
console.log(typeof "Olá"); // "string"
console.log(typeof 10);    // "number"
console.log(typeof true);  // "boolean"

// Operador delete (Remove uma propriedade de um objeto)
const pessoa = { nome: "Ana" };
delete pessoa.nome;
console.log(pessoa);      // {} (Objeto vazio)
