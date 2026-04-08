document.addEventListener("DOMContentLoaded", function () {
    closeNav(); // Inicialmente cierra el sidebar
});

function toggleNav() {
    const body = document.body;
    if (body.classList.contains("sidebar-open")) {
        closeNav();
    } else {
        openNav();
    }
}

function openNav() {
    document.body.classList.add("sidebar-open");
}

function closeNav() {
    document.body.classList.remove("sidebar-open");

}


