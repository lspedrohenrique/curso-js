// Arrays em JavaScript são usados para armazenar múltiplos valores em uma única variável.
// Eles são definidos usando colchetes [] e podem conter qualquer tipo de dado.

const nomes = ['Pedro', 'Livia', 'Murilo'];

// Acesso a elementos e propriedades
console.log(nomes[0]);      // 'Pedro' (índice 0)
console.log(nomes.length);  // 3 (total de itens)

// Manipulação do final do array
nomes.push('Ana');          // Adiciona ao final: ['Pedro', 'Livia', 'Murilo', 'Ana']
nomes.pop();                // Remove do final: ['Pedro', 'Livia', 'Murilo']

// Manipulação do início do array
nomes.shift();              // Remove o primeiro: ['Livia', 'Murilo']
nomes.unshift('Carlos');    // Adiciona ao início: ['Carlos', 'Livia', 'Murilo']

// Exemplo de array heterogêneo (múltiplos tipos de dados)
const aleatorios = [
  true, 
  42, 
  'JavaScript', 
  null, 
  { nome: 'Objeto' }, 
  [1, 2, 3]
];
