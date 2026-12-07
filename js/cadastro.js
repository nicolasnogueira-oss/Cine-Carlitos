// cadastro.js - página de cadastro

const formCadastro = document.getElementById("form-cadastro");
const mensagem = document.getElementById("mensagem");

// Mostra o erro embaixo do campo e deixa a borda vermelha
function mostrarErro(idCampo, texto) {
    document.getElementById(idCampo).classList.add("campo-erro");
    document.getElementById("erro-" + idCampo).textContent = texto;
}

// Apaga o erro do campo
function limparErro(idCampo) {
    document.getElementById(idCampo).classList.remove("campo-erro");
    document.getElementById("erro-" + idCampo).textContent = "";
}

formCadastro.addEventListener("submit", function (evento) {
    evento.preventDefault();

    limparErro("nome");
    limparErro("email");
    limparErro("confirmar-senha");

    // trim() tira os espaços do começo e do fim
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;
    const confirmarSenha = document.getElementById("confirmar-senha").value;

    if (nome.length < 3) {
        mostrarErro("nome", "O nome precisa ter pelo menos 3 letras.");
    } else if (!email.includes("@")) {
        mostrarErro("email", "Digite um e-mail com @.");
    } else if (senha !== confirmarSenha) {
        mostrarErro("confirmar-senha", "As senhas não são iguais.");
    } else {
        mensagem.textContent = "Cadastro concluído! Indo para o login...";
        setTimeout(function () {
            window.location.href = "login.html";
        }, 2000);
    }
});
