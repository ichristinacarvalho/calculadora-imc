function calcularImc() {

    //Dados de entrada
    let peso = parseFloat(document.getElementById("peso").value);
    let altura = parseFloat(document.getElementById("altura").value);

    //Regras
    if (peso <= 0) {
        alert("Digite um valor maior que zero.");
        return;
    }
    if (altura <= 0) {
        alert("Digite uma altura válida.");
        return;
    }

    //Cálculo de IMC
    let imc = peso / (altura * altura);

    document.getElementById("resultado").innerHTML =
        "Seu IMC é: " + imc.toFixed(2);

    //Regras da classificacao 
    if (imc < 18.5) {
        document.getElementById("classificacao").innerHTML =
            "Classificação: Abaixo do peso";
    } else if (imc < 25) {
        document.getElementById("classificacao").innerHTML =
            "Classificação: Peso normal";
    } else if (imc < 30) {
        document.getElementById("classificacao").innerHTML =
            "Classificação: Sobrepeso";
    } else if (imc < 35) {
        document.getElementById("classificacao").innerHTML =
            "Classificação: Obesidade Grau I";
    } else if (imc < 40) {
        document.getElementById("classificacao").innerHTML =
            "Classificação: Obesidade Grau II";
    } else {
        document.getElementById("classificacao").innerHTML =
            "Classificação: Obesidade Grau III";
    }
}