// Página de assentos

const assentos = document.querySelectorAll(".mapa-dos-assentos .assento.livre");
const botaoContinuar = document.getElementById("continuar");
let total = 0;

// Mostra lá em cima o filme e a sede que foram escolhidos antes
let filme = localStorage.getItem("filme");
let sede = localStorage.getItem("sede");

if (filme) {
    document.getElementById("resumo-filme").textContent = filme;
}
if (sede) {
    document.getElementById("resumo-sede").textContent = sede;
}

// Roda quando clica em um assento
function escolher(evento) {
    let botao = evento.target;
    botao.classList.remove("livre");
    botao.classList.add("escolhido");
    botao.disabled = true;

    let tipo = document.getElementById("tipo").value;
    let preco = 40;
    if (tipo == "Meia") {
        preco = 20;
    }

    total = total + preco;

    document.getElementById("lista-ingressos").innerHTML += "<li>" + botao.dataset.assento + " - " + tipo + " - R$ " + preco + "</li>";
    document.getElementById("total").textContent = "R$ " + total;
}

// Roda quando clica em Continuar
function continuar() {
    if (total == 0) {
        alert("Escolha pelo menos um assento.");
        return;
    }

    alert("Compra confirmada! Total: R$ " + total + "\nOs alimentos do Snack Bar são comprados na hora da sessão.");
    window.location.href = "index.html";
}

// Liga os cliques às funções
assentos.forEach(function (botao) {
    botao.addEventListener("click", escolher);
});
botaoContinuar.addEventListener("click", continuar);
