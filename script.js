let valor = Number(prompt("Escreva um valor da compra"));
let desconto = valor * 0.02
let final = valor - desconto

if (isNaN(valor)) {
    alert("Você não digitou um número certo");
} else {
    if(valor >= 150){
        alert(`o valor do desconto é de ${desconto}% e o valor final da compra é de ${final}`);
    }else {
        alert(`o valor da compra é ${final}`);
    }
}
