const leia = require('readline-sync');

let nome = leia.question("Qual o seu nome: ");
let salario = leia.questionInt(nome + ", qual o seu salario: ");
let abono = leia.questionInt("Qual o valor do abono: ");
let soma = salario+abono;

console.log(nome + ", você recebia: " +salario + "\nCom o abono no valor de: " +abono + "\nPassará a receber o total de: " +soma);