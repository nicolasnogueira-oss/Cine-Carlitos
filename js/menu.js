// Dropdown dos combos do Snack Bar
const botaoCombos = document.querySelector(".dropdown-botao");
const listaCombos = document.querySelector(".dropdown-menu");

// Clique no botão: abre ou fecha
botaoCombos.addEventListener("click", function () {
    listaCombos.classList.toggle("aberto");
});

// Clique fora do dropdown: fecha
document.addEventListener("click", function (evento) {
    if (!evento.target.closest(".dropdown")) {
        listaCombos.classList.remove("aberto");
    }
});
