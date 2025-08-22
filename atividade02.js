const leia = require('readline-sync');

const n1 = leia.questionFloat("Qual sua primeira nota: ");
const n2 = leia.questionFloat("Qual sua segunda nota: ");
const n3 = leia.questionFloat("Qual sua terceira nota: ");
const n4 = leia.questionFloat("Qual sua quarta nota: ");

let media = (n1+n2+n3+n4) / 4;

console.log("Nota 01: "+n1+"\nNota 02: "+n2+ "\nNota 03: " +n3+ "\nNota 04: " +n4 + "\nMédia final: " +media.toFixed(1));