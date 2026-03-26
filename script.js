// Incrementar e Decrementar
let botaoIncrementar = document.getElementById("botaoIncrementar");
let botaoDecrementar = document.getElementById("botaoDecrementar");
let resultado = document.getElementById("resultado");

let valor = 0;

botaoIncrementar.onclick = function() {
    valor++;
    resultado.innerText = valor;
};

botaoDecrementar.onclick = function() {
    if (valor > 0) {
        valor--;
        resultado.innerText = valor;
    } else {
        alert("O contador já está em 0");
    }
};

// Contador de caracteres
let campoEntrada = document.getElementById("campoEntrada");
let contador = document.getElementById("contador");
let textos = document.getElementById("textos");

campoEntrada.addEventListener("input", function() {
    let texto = campoEntrada.value;

    // \s pega todos os tipos de espaço
    // g pega todos os espaços, não só o primeiro
    let semEspacos = texto.replace(/\s/g, "");

    contador.innerText = semEspacos.length;
});

// Adicionar textos
campoEntrada.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        let texto = campoEntrada.value;

        if (texto.trim() !== "") {
            let novoParagrafo = document.createElement("p");
            novoParagrafo.innerText = texto;

            textos.appendChild(novoParagrafo);
        }

        campoEntrada.value = "";
        contador.innerText = 0;
    }

});

// Escolher tipo de lista
let tipoLista = document.getElementById("tipoLista");
let botaoLista = document.getElementById("botaoLista");
let listas = document.getElementById("listas");

botaoLista.onclick = function() {
    let tipo = tipoLista.value; 

    let novaLista = document.createElement(tipo);

    for (let i = 1; i <= 3; i++) {
        let item = document.createElement("li");
        item.innerText = "Item " + i;
        novaLista.appendChild(item);
    }

    listas.appendChild(novaLista);
};

// Resetar
let botaoResetar = document.getElementById("resetar")

botaoResetar.onclick = function() {
    valor = 0;
    resultado.innerText = valor;

    textos.innerHTML = "";

    listas.innerHTML = "";

    campoEntrada.value = "";
    contador.innerText = 0;
}