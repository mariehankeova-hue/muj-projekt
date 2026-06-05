// JavaScript Document// Počkáme, až se načte celý obsah stránky
document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.querySelector(".navbar");

    // Sledujeme pohyb kolečka (scroll)
    window.addEventListener("scroll", () => {
        // Pokud odrolujeme o více než 50 pixelů dolů, přidáme třídu .scrolled
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            // Pokud jsme úplně nahoře, třídu zase odebereme
            navbar.classList.remove("scrolled");
        }
    });
});
