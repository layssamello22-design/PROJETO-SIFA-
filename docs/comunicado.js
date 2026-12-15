
// Verifica se o usuário está conectado
if (sessionStorage.getItem("usuarioLogado") !== "sim") {
    window.location.href = "index.html";
}

// Conta os comunicados disponíveis
const comunicados = document.querySelectorAll(".card-comunicado");

console.log("Total de comunicados: " + comunicados.length);

// Mensagem de confirmação
console.log("Página de comunicados carregada com sucesso!");
