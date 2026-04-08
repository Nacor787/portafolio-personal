/* ==============================================
   LIGHTBOX — Capturas de Proyectos
   Modal con navegación prev/next
   Soporta múltiples proyectos con sets de imágenes
   ============================================== */

// Sets de imágenes por proyecto
const projectImages = {
    cotel: [
        '../public/img/cotel/cotel1.png',
        '../public/img/cotel/cotel2.png',
        '../public/img/cotel/cotel3.png',
        '../public/img/cotel/cotel4.png'
    ],
    ATT: [
        '../public/img/ATT/att1.png',
        '../public/img/ATT/att2.png',
        '../public/img/ATT/att3.png',
        '../public/img/ATT/att4.png',
        '../public/img/ATT/att5.png',
        '../public/img/ATT/att6.png',
        '../public/img/ATT/att7.png'
    ],
    binglish: [
        '../public/img/binglish/binglish1.png',
        '../public/img/binglish/binglish2.png',
        '../public/img/binglish/binglish3.png',
        '../public/img/binglish/binglish4.png',
        '../public/img/binglish/binglish5.png'
    ],
    sedes: [
        '../public/img/sedes/sedes1.png',
        '../public/img/sedes/sedes2.png',
        '../public/img/sedes/sedes3.png',
        '../public/img/sedes/sedes4.png',
        '../public/img/sedes/sedes5.png',
        '../public/img/sedes/sedes6.png'
    ]
};

let currentImages = [];
let lbIdx = 0;

function updateLightbox() {
    document.getElementById('lightbox-img').src = currentImages[lbIdx];
    document.getElementById('lightbox-counter').textContent = (lbIdx + 1) + ' / ' + currentImages.length;
}

function openLightbox(projectKey) {
    // Si no se pasa key, usa binglish por defecto (compatibilidad)
    const key = projectKey || 'binglish';
    currentImages = projectImages[key] || projectImages.binglish;
    lbIdx = 0;
    updateLightbox();
    document.getElementById('lightbox').classList.add('show');
    document.body.style.overflow = 'hidden';
}

function lightboxNext() {
    lbIdx = (lbIdx + 1) % currentImages.length;
    updateLightbox();
}

function lightboxPrev() {
    lbIdx = (lbIdx - 1 + currentImages.length) % currentImages.length;
    updateLightbox();
}

// Cerrar lightbox con botón X
document.getElementById('lightbox-close').addEventListener('click', () => {
    document.getElementById('lightbox').classList.remove('show');
    document.body.style.overflow = '';
});

// Cerrar al hacer click fuera del contenido
document.getElementById('lightbox').addEventListener('click', function (e) {
    if (e.target === this) {
        this.classList.remove('show');
        document.body.style.overflow = '';
    }
});

// Cerrar con tecla Escape + navegar con flechas
document.addEventListener('keydown', function (e) {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox.classList.contains('show')) return;

    if (e.key === 'Escape') {
        lightbox.classList.remove('show');
        document.body.style.overflow = '';
    } else if (e.key === 'ArrowRight') {
        lightboxNext();
    } else if (e.key === 'ArrowLeft') {
        lightboxPrev();
    }
});
