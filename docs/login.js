
const formulario = document.getElementById("form-login");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const senha = document.getElementById("senha").value;

    if (usuario === "responsavel" && senha === "123456") {

        alert("Login realizado com sucesso!");

        sessionStorage.setItem("usuarioLogado", "sim");

        window.location.href = "inicio.html";

    } else {

        alert("Usuário ou senha incorretos!");

    }
});

// Recuperar senha
document.getElementById("link-recuperar-senha")
.addEventListener("click", function(event) {

    event.preventDefault();

    alert("Recuperação de senha enviado para o e-mail.");

});
