// Operadores Lógicos em JavaScript realizam operações de conjunção (&&), disjunção (||) e negação (!) entre valores.

console.log(true && true); // true
console.log(true && false); // false
console.log(0 && 1); // 0 (falsy)

console.log(false || true); // true
console.log(false || false); // false
console.log(0 || 1); // 1 (truthy)

console.log(!true); // false
console.log(!false); // true
console.log(!0); // true (0 é falsy)
