function potencia() {
    let valor = document.querySelector(".dados").value;
    if (valor !== "") {
        let resultado = Math.pow(Number(valor), 2);
        document.getElementById("res").innerHTML = `<p>O número ${valor} elevado à segunda potência é: ${resultado}</p>`;
    } else {
        document.getElementById("res").innerHTML = "<p>Digite um número válido!</p>";
    }
}

function raiz() {
    let valor = document.querySelector(".dados").value;
    if (valor !== "") {
        let resultado = Math.sqrt(Number(valor));
        document.getElementById("res").innerHTML = `<p>A raiz quadrada de ${valor} é: ${resultado}</p>`;
    } else {
        document.getElementById("res").innerHTML = "<p>Digite um número válido!</p>";
    }
}

function par() {
    let valor = document.querySelector(".dados").value;
    if (valor !== "") {
        let resultado = (Number(valor) % 2 === 0) ? "par" : "ímpar";
        document.getElementById("res").innerHTML = `<p>O número ${valor} é ${resultado}.</p>`;
    } else {
        document.getElementById("res").innerHTML = "<p>Digite um número válido!</p>";
    }
}

function limpar() {
    document.querySelector(".dados").value = "";
    document.getElementById("res").innerHTML = "<p>Seu resultado aqui:</p>";
}
