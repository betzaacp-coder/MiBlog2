document.addEventListener("DOMContentLoaded", () => {
    const menu = document.querySelector(".menu");

    if (menu) {
        menu.addEventListener('click', () => {
            const expanded = menu.getAttribute("aria-expanded") === "true";
            menu.setAttribute("aria-expanded", `${!expanded}`);
        });
    }
});
