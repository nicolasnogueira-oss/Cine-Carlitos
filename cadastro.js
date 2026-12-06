// cadastro.js - página de cadastro


const formCadastro = document.getElementById("form-cadastro");
const mensagem = document.getElementById("mensagem");


formCadastro.addEventListener("submit", function (evento) {
    
    evento.preventDefault();

    const senha = document.getElementById("senha").value;
    const confirmarSenha = document.getElementById("confirmar-senha").value;

    // Confere se as duas senhas são iguais
    if (senha !== confirmarSenha) {
        mensagem.textContent = "As senhas não são iguais. Digite de novo.";
        return; // para aqui e não vai para o login
    }

    mensagem.textContent = "";
    alert("Cadastro concluído! Agora faça o seu login.");

    
    window.location.href = "login.html";
});
