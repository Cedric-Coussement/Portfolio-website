const menuKnop = document.getElementById("menu-knop");

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        if (menuKnop) {
            menuKnop.checked = false;
        }
        if (document.activeElement && document.activeElement !== document.body) {
            document.activeElement.blur();
        }
    }
});