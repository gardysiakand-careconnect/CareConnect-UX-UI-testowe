const toggle = document.querySelector(".menu-toggle");
const panel = document.querySelector(".mobile-panel");

if (toggle && panel) {
  toggle.addEventListener("click", () => {
    const isOpen = panel.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    panel.setAttribute("aria-hidden", isOpen ? "false" : "true");
    toggle.classList.toggle("active", isOpen);
  });
}
