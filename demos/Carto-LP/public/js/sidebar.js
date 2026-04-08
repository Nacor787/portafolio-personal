document.addEventListener('DOMContentLoaded', function () {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const sidebar = document.querySelector('.sidebar');

    if (menuBtn && sidebar) {
        menuBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            sidebar.classList.toggle('expanded');
            menuBtn.style.transform = sidebar.classList.contains('expanded') ? 'translateX(200px)' : 'translateX(0)';
        });

        // Cerrar el sidebar al hacer clic en cualquier parte fuera
        document.addEventListener('click', function (e) {
            if (!sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
                sidebar.classList.remove('expanded');
                menuBtn.style.transform = 'translateX(0)';
            }
        });

        // Prevenir que los clics en el sidebar cierren el mismo
        sidebar.addEventListener('click', function (e) {
            e.stopPropagation();
        });
    }
});