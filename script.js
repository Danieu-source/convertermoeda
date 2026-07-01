function converter(){
let opçao,valor,total;

opçao=parseInt(document.getElementById("txtopcao").value);
valor=parseFloat(document.getElementById("txtvalor").value);

switch (opçao){

case 1:
    total=valor/5.19;
    resultado.innerHTML="o Valor em Dólar é de US$"+total.toFixed(2);
    break;
case 2:
    total=valor/5.90;
    resultado.innerHTML="Valor em Euro é de €"+total.toFixed(2);
    break;
    default:
        alert("Opção inválida");
}
}