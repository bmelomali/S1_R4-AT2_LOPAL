let altura = Number(prompt("coloque sua altura em metros"));
if (isNaN(altura)) {
    alert("você não digitou um número");
}else {
    if(altura >= 1.40){
        alert(`Pode entrar no brinquedo!`);
    }else {
        alert(`Altura insuficiente`);
    }
}