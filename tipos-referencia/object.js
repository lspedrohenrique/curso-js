// Objetos em JavaScript são usados para agrupar características e ações de um item.
// Eles usam chaves {} e funcionam com o sistema de "chave: valor".

// 1. Objeto Simples (Apenas propriedades)
const carro = {
  marca: 'Toyota',
  modelo: 'Corolla',
  ano: 2023
};

// Acesso a propriedades
console.log(carro.modelo);   // 'Corolla'
console.log(carro['marca']); // 'Toyota'

// 2. Objeto com Método (Comportamento)
const usuario = {
  nome: 'Pedro',
  saudacao: 'Olá',
  
  // Método: Uma função que executa uma ação
  dizerOi() {
    // 'this' acessa os dados que estão dentro deste objeto
    return `${this.saudacao}, eu sou o ${this.nome}!`;
  }
};

// Executando o método
console.log(usuario.dizerOi()); // 'Olá, eu sou o Pedro!'

// 3. Manipulação rápida
carro.cor = 'Prata';      // Adiciona uma nova propriedade
carro.ano = 2024;         // Altera um valor existente
delete carro.modelo;      // Remove uma propriedade
