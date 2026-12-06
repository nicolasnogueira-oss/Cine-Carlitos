
//  login.js - página de login


const formLogin = document.getElementById("form-login");


formLogin.addEventListener("submit", function (evento) {
    
    evento.preventDefault();

    const email = document.getElementById("email").value;

    alert("Login feito com sucesso! Bem-vindo(a), " + email);

    window.location.href = "index.html";
});
