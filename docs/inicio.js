
// Verifica se o usuário realizou o login
if (sessionStorage.getItem("usuarioLogado") !== "sim") {
    window.location.href = "index.html";
}

// Mensagem de boas-vindas
alert("Bem-vindo(a) ao sistema SIFA!");

// Ação do botão sair
const botaoSair = document.querySelector(
    '.opcoes-menu a[href="index.html"]'
);

if (botaoSair) {
    botaoSair.addEventListener("click", function() {
        sessionStorage.removeItem("usuarioLogado");
    });
}
