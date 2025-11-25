// Seleciona TODOS os botões que devem abrir o modal
const openModalButtons = document.querySelectorAll(".openModalBtn");
const modalBg = document.querySelector("#modalBg");

// Abrir modal ao clicar em qualquer botão marcado
openModalButtons.forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.preventDefault(); // impede o link de recarregar a página
    modalBg.style.display = "flex";
  });
});

// Fechar ao clicar fora da caixa
modalBg.addEventListener("click", (e) => {
  if (e.target === modalBg) {
    modalBg.style.display = "none";
  }
});
