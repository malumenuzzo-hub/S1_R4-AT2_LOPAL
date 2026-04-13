let valor;
valor = Number (prompt("Insira o valor da compra"));
if (valor >= 150) {
    let desc;
    desc = Number (valor * 0.98);
    alert("Você recebeu 2% de desconto, com isso, o valor final foi " + desc)
}
else {
    let cash;
    cash = Number (valor * 0.02);
    alert ("O valor da compra é " +valor + " e você recebeu um desconto de " +cash)
}