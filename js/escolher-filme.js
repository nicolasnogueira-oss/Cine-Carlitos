// Usado no index.html e no filmes.html

const botoesFilme = document.querySelectorAll(".cartao-filme .botao");
const selectSede = document.getElementById("sede");

// Clique em "Ver horários": guarda o nome do filme
botoesFilme.forEach(function (botao) {
    botao.addEventListener("click", function () {
        localStorage.setItem("filme", botao.dataset.filme);
    });
});

// Troca a sede (o select só existe no index)
if (selectSede) {
    selectSede.addEventListener("change", function () {
        localStorage.setItem("sede", selectSede.options[selectSede.selectedIndex].text);
    });
}
