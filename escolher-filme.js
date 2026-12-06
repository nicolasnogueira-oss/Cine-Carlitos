// Usado no index.html e no filmes.html

// Roda quando clica em "Ver horários" de um filme
function escolherFilme(nome) {
    localStorage.setItem("filme", nome);
}

// troca a sede 
function escolherSede() {
    let sede = document.getElementById("sede");
    localStorage.setItem("sede", sede.options[sede.selectedIndex].text);
}
