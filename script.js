const botao = document.getElementById("botaoMenu");
const menu = document.getElementById("meuMenu");

// Abre ou fecha o menu ao clicar no botão
botao.addEventListener("click", function() {
  menu.classList.toggle("mostrar");
});

// Fecha o menu se o usuário clicar fora dele
window.addEventListener("click", function(event) {
  if (!event.target.matches("#botaoMenu")) {
    if (menu.classList.contains("mostrar")) {
      menu.classList.remove("mostrar");
    }
  }
});

function mostrarAviso() {
  alert("Olá! Bem-vindo ao meu site.");
}
