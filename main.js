// =========================================================
// Portfolio · JavaScript
// 1) Open and close the menu on phones
// 2) Show the current year in the footer
// =========================================================

// 1. Mobile menu
const menuButton = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuButton.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("abierto");
  menuButton.setAttribute("aria-expanded", isOpen);
});

// Close the menu when a section is selected
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("abierto");
    menuButton.setAttribute("aria-expanded", false);
  });
});

// 2. Current year in the footer
document.getElementById("anio").textContent = new Date().getFullYear();


// 3. Controles del carrusel de Hope Hands
const hopeCarrusel = document.getElementById("hope-carrusel");
const hopeAnterior = document.getElementById("hope-anterior");
const hopeSiguiente = document.getElementById("hope-siguiente");

if (hopeCarrusel && hopeAnterior && hopeSiguiente) {
  hopeAnterior.addEventListener("click", () => {
    hopeCarrusel.scrollBy({ left: -hopeCarrusel.clientWidth * 0.8, behavior: "smooth" });
  });
  hopeSiguiente.addEventListener("click", () => {
    hopeCarrusel.scrollBy({ left: hopeCarrusel.clientWidth * 0.8, behavior: "smooth" });
  });
}
