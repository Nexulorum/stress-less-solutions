/* =========================================================
   CORE JS — Navbar Utility
   Used for:
   - mobile nav toggles
   - open / close menus
========================================================= */

document.querySelectorAll("[data-navbar]").forEach((navbar) => {
  const toggle = navbar.querySelector("[data-navbar-toggle]");
  const menu = navbar.querySelector("[data-navbar-menu]");

  if (!toggle || !menu) return;

  toggle.setAttribute("aria-expanded", "false");

  toggle.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("is-open");

    toggle.setAttribute("aria-expanded", String(isOpen));
  });
});