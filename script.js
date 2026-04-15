let numero = Number(prompt("Insira um número inteiro"));

if (isNaN(numero)) {
    alert("você não digitou um número");
}else{

    if(numero % 2 == 0) {
        alert (`o número é par`);
    } else {
        alert (`o número é ímpar`);
    }
}


