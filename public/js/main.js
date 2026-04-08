/* ==============================================
   TYPEWRITER EFFECT — Infinite Loop
   Frases: Desarrollador GIS, Especialista en Datos Espaciales, Web Developer
   Escribe letra por letra → pausa 2s → borra → siguiente → bucle infinito
   ============================================== */
(function () {
    const phrases = ['Desarrollador GIS', 'Especialista en Datos Espaciales', 'Web Developer'];
    const el = document.getElementById('typewriter');
    let phraseIdx = 0, charIdx = 0, isDeleting = false;
    const TYPE_SPEED = 80, DELETE_SPEED = 40, PAUSE = 2000;

    function tick() {
        const current = phrases[phraseIdx];
        if (!isDeleting) {
            el.textContent = current.substring(0, charIdx + 1);
            charIdx++;
            if (charIdx === current.length) {
                isDeleting = true;
                setTimeout(tick, PAUSE);
                return;
            }
            setTimeout(tick, TYPE_SPEED);
        } else {
            el.textContent = current.substring(0, charIdx - 1);
            charIdx--;
            if (charIdx === 0) {
                isDeleting = false;
                phraseIdx = (phraseIdx + 1) % phrases.length;
                setTimeout(tick, 300);
                return;
            }
            setTimeout(tick, DELETE_SPEED);
        }
    }
    tick();
})();

/* ==============================================
   SCROLL SPY — Active Nav Link
   Resalta la sección visible en el menú
   ============================================== */
(function () {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const navCollapse = document.querySelector('.navbar-collapse');

    // Cerrar menú móvil al hacer click en un link
    navLinks.forEach(l => l.addEventListener('click', () => {
        if (navCollapse.classList.contains('show')) navCollapse.classList.remove('show');
    }));

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(s => {
            if (scrollY >= s.offsetTop - 200) current = s.id;
        });
        navLinks.forEach(l => {
            l.classList.toggle('active', l.getAttribute('href') === '#' + current);
        });
    });
})();

/* ==============================================
   BACK TO TOP — Aparece después de 400px
   ============================================== */
(function () {
    const btn = document.getElementById('backToTop');
    window.addEventListener('scroll', () => btn.classList.toggle('show', scrollY > 400));
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

/* ==============================================
   INTERSECTION OBSERVER — Animaciones de scroll
   Fade-in + slide-up para cada sección
   ============================================== */
(function () {
    // Animación general de secciones
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.1 });
    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

    // Animación de barras de progreso de habilidades
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.querySelectorAll('.skill-item').forEach(item => {
                    const pct = item.dataset.percent || 50;
                    item.querySelector('.skill-bar-fill').style.width = pct + '%';
                });
                skillObserver.unobserve(e.target);
            }
        });
    }, { threshold: 0.2 });
    const skillsSection = document.getElementById('skills');
    if (skillsSection) skillObserver.observe(skillsSection);
})();