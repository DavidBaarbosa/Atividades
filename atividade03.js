const leia = require('readline-sync');

const bruto = leia.questionFloat("Qual seu salario bruto: ");
const adicional = leia.questionFloat("Quanto de adicional: ");
const extra = leia.questionFloat("Quantas horas extras: ");
const descontos = leia.questionFloat("Quanto de desconto: ");

let liquido = (bruto+adicional+(extra * 5)) - descontos;

console.log("/nSalario Liquido: " +liquido.toFixed(2));