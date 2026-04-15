let numero = Number(prompt("Insira um número inteiro"));

if (isNaN(numero)) {
    alert("você não digitou um número certo");
}else{

    if(numero % 2 == 0) {
        alert (`o número é par`);
    } else {
        alert (`o número é ímpar`);
    }
}

// branch feito