const valorConta = 200;
const percentualGorjeta = 8;

const valorGorjeta = valorConta * (percentualGorjeta / 100);
const totalAPagar = valorConta + valorGorjeta;

console.log("Valor da Conta: R$" + valorConta.toFixed(2) + 
            ", Gorjeta (" + percentualGorjeta + "%): R$" + valorGorjeta.toFixed(2) + 
            ", Total a pagar: R$" + totalAPagar.toFixed(2));
