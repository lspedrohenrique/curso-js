// Estrutura condicional if...else if...else

let idade = 15;

if(idade >= 18) {
    console.log('Entrada permitida!');
} else if(idade >= 16){
    console.log('Entrada permitida apenas com acompanhante de maior!');
} else {
    console.log('Entrada não permitida!');
}

// Operador Ternário

let velocidade = 80;
const limiteVelocidade = 80;

const resultado = velocidade > limiteVelocidade ? 'Acima do limite!' : 'Dentro do limite!';
console.log(resultado);

// Switch case

let diaSemana = 4;
let nomeDia;

switch (diaSemana) {
    case 1:
        nomeDia = 'Domingo' ;
        break;
    case 2:
        nomeDia = 'Segunda-feira' ;
        break;
    case 3:
        nomeDia = 'Terça-feira' ;
        break;
    case 4:
        nomeDia = 'Quarta-feira' ;
        break;
    case 5:
        nomeDia = 'Quinta-feira' ;
        break;
    case 6:
        nomeDia = 'Sexta-feira' ;
        break;
    case 7:
        nomeDia = 'Sábado' ;
        break;
    default:
        nomeDia = 'Dia inválido' ;
        break;
}

console.log(`Hoje é ${nomeDia}.`);
