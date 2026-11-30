const menuButton = document.querySelector(".site-header__menu-button");
const navigation = document.querySelector("#site-navigation");

function setMenuOpen(isOpen) {
  navigation.classList.toggle("is-open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute(
    "aria-label",
    isOpen ? "Закрыть меню" : "Открыть меню"
  );
  menuButton.textContent = isOpen ? "×" : "☰";
}

if (menuButton && navigation) {
  menuButton.addEventListener("click", function () {
    const isCurrentlyOpen =
      menuButton.getAttribute("aria-expanded") === "true";

    setMenuOpen(!isCurrentlyOpen);
  });

  navigation.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setMenuOpen(false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      setMenuOpen(false);
    }
  });
}

const closeButton = document.querySelector(".site-menu__close");
const backdrop = document.querySelector(".site-menu-backdrop");

closeButton?.addEventListener("click", () => setMenuOpen(false));
backdrop?.addEventListener("click", () => setMenuOpen(false));
