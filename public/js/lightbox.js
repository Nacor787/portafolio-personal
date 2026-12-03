/* ==============================================
   LIGHTBOX — Capturas de Proyectos
   Modal accesible con teclado, subtítulos y foco
   ============================================== */
(function (global) {
    'use strict';

    const lightboxEl = document.getElementById('lightbox');
    const closeBtn = document.getElementById('lightbox-close');
    const titleEl = document.getElementById('lightbox-title');
    const imgEl = document.getElementById('lightbox-img');
    const captionEl = document.getElementById('lightbox-caption');
    const counterEl = document.getElementById('lightbox-counter');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');

    let currentImages = [];
    let currentTitle = 'Capturas del proyecto';
    let lbIdx = 0;
    let lastTriggerEl = null;

    function normalizeImages(project) {
        if (!project || !Array.isArray(project.images)) return [];
        return project.images.map(function (item) {
            if (typeof item === 'string') {
                return { src: item, caption: '' };
            }
            return item;
        });
    }

    function updateLightbox() {
        if (!currentImages.length || !imgEl) return;
        const item = currentImages[lbIdx];
        imgEl.src = item.src;
        imgEl.alt = currentTitle + ' — captura ' + (lbIdx + 1) + ' de ' + currentImages.length +
            (item.caption ? ': ' + item.caption : '');

        if (titleEl) {
            titleEl.textContent = currentTitle;
        }
        if (captionEl) {
            captionEl.textContent = item.caption || '';
        }
        if (counterEl) {
            counterEl.textContent = 'Captura ' + (lbIdx + 1) + ' / ' + currentImages.length;
        }
    }

    function openLightbox(projectKey, triggerEl) {
        const catalog = global.PROJECTS_DATA || {};
        const key = catalog[projectKey] ? projectKey : 'bolog';
        const project = catalog[key];
        currentImages = normalizeImages(project);
        if (!currentImages.length || !lightboxEl) return;

        lastTriggerEl = triggerEl || document.activeElement;
        currentTitle = project.title || 'Capturas del proyecto';
        lbIdx = 0;

        updateLightbox();
        lightboxEl.classList.add('show');
        document.body.style.overflow = 'hidden';
        if (typeof global.pauseSmoothScroll === 'function') {
            global.pauseSmoothScroll();
        }
        if (closeBtn) {
            closeBtn.focus();
        }
    }

    function closeLightbox() {
        if (!lightboxEl || !lightboxEl.classList.contains('show')) return;
        lightboxEl.classList.remove('show');
        if (imgEl) {
            imgEl.removeAttribute('src');
        }
        document.body.style.overflow = '';
        if (typeof global.resumeSmoothScroll === 'function') {
            global.resumeSmoothScroll();
        }
        if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
            lastTriggerEl.focus();
        }
    }

    function lightboxNext() {
        if (!currentImages.length) return;
        lbIdx = (lbIdx + 1) % currentImages.length;
        updateLightbox();
    }

    function lightboxPrev() {
        if (!currentImages.length) return;
        lbIdx = (lbIdx - 1 + currentImages.length) % currentImages.length;
        updateLightbox();
    }

    document.querySelectorAll('[data-open-lightbox]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            openLightbox(btn.getAttribute('data-open-lightbox'), btn);
        });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', lightboxPrev);
    if (nextBtn) nextBtn.addEventListener('click', lightboxNext);

    if (lightboxEl) {
        lightboxEl.addEventListener('click', function (e) {
            if (e.target === lightboxEl) {
                closeLightbox();
            }
        });
    }

    document.addEventListener('keydown', function (e) {
        if (!lightboxEl || !lightboxEl.classList.contains('show')) return;

        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowRight') {
            lightboxNext();
        } else if (e.key === 'ArrowLeft') {
            lightboxPrev();
        } else if (typeof global.trapDialogFocus === 'function') {
            global.trapDialogFocus(lightboxEl, e);
        }
    });

    global.openLightbox = openLightbox;
    global.lightboxNext = lightboxNext;
    global.lightboxPrev = lightboxPrev;
})(window);
