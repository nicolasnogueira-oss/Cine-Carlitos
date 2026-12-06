// Página de assentos
// Página de assentos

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
function escolher(botao, assento) {
    botao.classList.remove("livre");
    botao.classList.add("escolhido");
    botao.disabled = true;

    let tipo = document.getElementById("tipo").value;
    let preco = 40;
    if (tipo == "Meia") {
        preco = 20;
    }

    total = total + preco;

    document.getElementById("lista-ingressos").innerHTML += "<li>" + assento + " - " + tipo + " - R$ " + preco + "</li>";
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
