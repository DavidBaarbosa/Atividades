const leia = require('readline-sync');

const n1 = leia.questionFloat("Informe primeiro valor: ");
const n2 = leia.questionFloat("Informe segundo valor: ");
const n3 = leia.questionFloat("Informe terceiro valor: ");
const n4 = leia.questionFloat("Informe quarto valor: ");

let diferenca = (n1*n2)-(n3*n4);

console.log("\nDiferença: " +diferenca.toFixed(1));