const menu = document.querySelector(".menu");
const navigation = document.querySelector("#navigation");
const compacto = window.matchMedia("(max-width: 38rem)");

function mostrarMenu(aberto) {
  navigation.hidden = compacto.matches && !aberto;
  menu.setAttribute("aria-expanded", String(compacto.matches && aberto));
}

function ajustarTela() {
  menu.hidden = !compacto.matches;
  mostrarMenu(compacto.matches && navigation.contains(document.activeElement));
}

menu.addEventListener("click", () => {
  mostrarMenu(menu.getAttribute("aria-expanded") !== "true");
});

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    mostrarMenu(false);
    menu.focus();
  }
});

compacto.addEventListener("change", ajustarTela);
ajustarTela();
