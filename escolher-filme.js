// Usado no index.html e no filmes.html

// Roda quando clica em "Ver horários" de um filme
function escolherFilme(nome) {
    localStorage.setItem("filme", nome);
}

// Roda quando troca a sede no index.html
function escolherSede() {
    let sede = document.getElementById("sede");
    localStorage.setItem("sede", sede.options[sede.selectedIndex].text);
}
