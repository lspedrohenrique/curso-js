// Em javaScript, 'undefined' e 'null' são dois tipos primitivos que representam a ausência de valor, mas de maneiras diferentes.

// 'undefined' é o valor padrão atribuído a variáveis que foram declaradas, mas não inicializadas.
let variavelIndefinida;
console.log(variavelIndefinida); // undefined

// 'null' é um valor atribuído explicitamente a uma variável para indicar que ela não possui nenhum valor.
let variavelNula = null;
console.log(variavelNula); // null

console.log(variavelIndefinida === variavelNula); // false
