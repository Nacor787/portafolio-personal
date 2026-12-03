/* ==============================================
   MAIN PORTFOLIO SCRIPT
   - Navbar scroll state & scroll spy
   - Mobile menu collapse
   - Back to top button
   - IntersectionObserver reveal
   - Project category filters
   - Project technical detail modal
   - Clipboard email copy
   ============================================== */
(function () {
    'use strict';

    const navbar = document.getElementById('main-navbar');
    const navCollapseEl = document.getElementById('navbarNav');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const sections = document.querySelectorAll('main section[id]');
    const backToTopBtn = document.getElementById('backToTop');

    function onScroll() {
        const y = window.scrollY || window.pageYOffset;

        if (navbar) {
            navbar.classList.toggle('scrolled', y > 24);
        }

        if (backToTopBtn) {
            backToTopBtn.classList.toggle('show', y > 400);
        }

        let activeId = '';
        sections.forEach(function (sec) {
            if (y >= sec.offsetTop - 160) {
                activeId = sec.id;
            }
        });

        const nearBottom = (window.innerHeight + y) >= (document.documentElement.scrollHeight - 40);
        if (nearBottom && sections.length) {
            activeId = sections[sections.length - 1].id;
        }

        navLinks.forEach(function (link) {
            const href = link.getAttribute('href');
            const isMatch = href === '#' + activeId;
            link.classList.toggle('active', isMatch);
            if (isMatch) {
                link.setAttribute('aria-current', 'page');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    }

    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis = null;

    if (!prefersReducedMotion && typeof window.Lenis === 'function') {
        lenis = new window.Lenis({
            duration: 1.05,
            smoothWheel: true,
            autoRaf: true
        });
        lenis.on('scroll', onScroll);
    }

    window.pauseSmoothScroll = function () {
        if (lenis) lenis.stop();
    };

    window.resumeSmoothScroll = function () {
        if (lenis) lenis.start();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Smooth anchor navigation integrated with Lenis
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const href = anchor.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.querySelector(href);
            if (!target) return;

            if (lenis) {
                e.preventDefault();
                const offset = href === '#home' || href === '#main-content' ? 0 : -76;
                lenis.scrollTo(target, { offset: offset });
                if (anchor.classList.contains('skip-link')) {
                    target.setAttribute('tabindex', '-1');
                    target.focus({ preventScroll: true });
                }
                if (history && history.replaceState) {
                    history.replaceState(null, '', href);
                }
            }
        });
    });

    // Collapse mobile nav after link click
    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            if (navCollapseEl && navCollapseEl.classList.contains('show')) {
                if (window.bootstrap && window.bootstrap.Collapse) {
                    const instance = window.bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
                    instance.hide();
                } else {
                    navCollapseEl.classList.remove('show');
                }
            }
        });
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', function () {
            if (lenis) {
                lenis.scrollTo(0);
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    }

    // Subtle section reveal respecting reduced motion
    const animatedSections = document.querySelectorAll('.animate-on-scroll');

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        animatedSections.forEach(function (el) {
            el.classList.add('visible');
        });
    } else {
        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });

        animatedSections.forEach(function (el) {
            observer.observe(el);
        });
    }

    // Project category filter pills
    const filterButtons = document.querySelectorAll('[data-project-filter]');
    const projectGroups = document.querySelectorAll('[data-project-group]');

    filterButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const filter = btn.getAttribute('data-project-filter');

            filterButtons.forEach(function (b) {
                const isSelected = b === btn;
                b.classList.toggle('active', isSelected);
                b.setAttribute('aria-pressed', String(isSelected));
            });

            projectGroups.forEach(function (group) {
                const groupType = group.getAttribute('data-project-group');
                const shouldShow = filter === 'all' || filter === groupType;
                group.classList.toggle('is-hidden', !shouldShow);
            });
        });
    });

    // Copy email helper
    const copyEmailBtn = document.getElementById('copy-email-btn');
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', async function () {
            const email = copyEmailBtn.getAttribute('data-email') || 'ayalanacor@gmail.com';
            const labelSpan = copyEmailBtn.querySelector('.copy-label');
            try {
                await navigator.clipboard.writeText(email);
                if (labelSpan) {
                    labelSpan.textContent = 'Correo copiado';
                    setTimeout(function () {
                        labelSpan.textContent = 'Copiar correo';
                    }, 2200);
                }
            } catch {
                window.location.href = 'mailto:' + email;
            }
        });
    }

    // Technical Detail Modal
    const detailModal = document.getElementById('project-modal');
    const detailCloseBtn = document.getElementById('project-modal-close');
    const detailTitle = document.getElementById('project-modal-title');
    const detailSubtitle = document.getElementById('project-modal-subtitle');
    const detailBody = document.getElementById('project-modal-body');
    const detailGalleryBtn = document.getElementById('project-modal-gallery');
    let lastTriggerEl = null;
    let activeProjectKey = null;

    function createDetailBox(title, content, isList) {
        const box = document.createElement('div');
        box.className = 'detail-section-box';

        const heading = document.createElement('h4');
        heading.textContent = title;
        box.appendChild(heading);

        if (isList && Array.isArray(content)) {
            const ul = document.createElement('ul');
            content.forEach(function (item) {
                const li = document.createElement('li');
                li.textContent = item;
                ul.appendChild(li);
            });
            box.appendChild(ul);
        } else {
            const p = document.createElement('p');
            p.textContent = content;
            box.appendChild(p);
        }
        return box;
    }

    function openProjectDetail(projectKey, triggerEl) {
        const catalog = window.PROJECTS_DATA || {};
        const project = catalog[projectKey];
        if (!project || !detailModal || !detailBody) return;

        lastTriggerEl = triggerEl || document.activeElement;
        activeProjectKey = projectKey;

        detailTitle.textContent = project.title;
        detailSubtitle.textContent = project.categoryLabel + ' · ' + project.role;

        detailBody.innerHTML = '';
        const grid = document.createElement('div');
        grid.className = 'detail-modal-grid';
        grid.appendChild(createDetailBox('Problema abordado', project.problem, false));
        grid.appendChild(createDetailBox('Solución implementada', project.solution, false));
        grid.appendChild(createDetailBox('Arquitectura tecnológica', project.architecture, false));
        grid.appendChild(createDetailBox(
            project.category === 'fullstack' ? 'Funcionalidades y módulos' : 'Funcionalidades implementadas',
            project.highlights,
            true
        ));
        grid.appendChild(createDetailBox('Mi participación', project.role + ' — ' + project.summary, false));

        const techBox = document.createElement('div');
        techBox.className = 'detail-section-box';
        const techHeading = document.createElement('h4');
        techHeading.textContent = 'Tecnologías utilizadas';
        techBox.appendChild(techHeading);

        const chipsWrap = document.createElement('div');
        chipsWrap.className = 'project-chips';
        chipsWrap.style.marginBottom = '0';
        project.technologies.forEach(function (tech) {
            const chip = document.createElement('span');
            chip.className = 'tech-chip';
            chip.textContent = tech;
            chipsWrap.appendChild(chip);
        });
        techBox.appendChild(chipsWrap);
        grid.appendChild(techBox);

        detailBody.appendChild(grid);

        if (detailGalleryBtn) {
            const hasImages = Array.isArray(project.images) && project.images.length > 0;
            detailGalleryBtn.style.display = hasImages ? 'inline-flex' : 'none';
            detailGalleryBtn.textContent = hasImages
                ? 'Ver capturas (' + project.images.length + ')'
                : 'Ver capturas';
        }

        detailModal.classList.add('show');
        document.body.style.overflow = 'hidden';
        if (typeof window.pauseSmoothScroll === 'function') {
            window.pauseSmoothScroll();
        }
        if (detailCloseBtn) {
            detailCloseBtn.focus();
        }
    }

    function closeProjectDetail(restoreFocus) {
        if (!detailModal || !detailModal.classList.contains('show')) return;
        detailModal.classList.remove('show');
        document.body.style.overflow = '';
        if (typeof window.resumeSmoothScroll === 'function') {
            window.resumeSmoothScroll();
        }
        if (restoreFocus && lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
            lastTriggerEl.focus();
        }
    }

    document.querySelectorAll('[data-project-detail]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            openProjectDetail(btn.getAttribute('data-project-detail'), btn);
        });
    });

    if (detailCloseBtn) {
        detailCloseBtn.addEventListener('click', function () {
            closeProjectDetail(true);
        });
    }

    if (detailModal) {
        detailModal.addEventListener('click', function (e) {
            if (e.target === detailModal) {
                closeProjectDetail(true);
            }
        });
    }

    if (detailGalleryBtn) {
        detailGalleryBtn.addEventListener('click', function () {
            const key = activeProjectKey;
            const trigger = lastTriggerEl;
            closeProjectDetail(false);
            if (key && typeof window.openLightbox === 'function') {
                window.openLightbox(key, trigger);
            }
        });
    }

    function trapDialogFocus(dialogRoot, e) {
        if (e.key !== 'Tab' || !dialogRoot) return;
        const focusables = Array.from(dialogRoot.querySelectorAll(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )).filter(function (el) {
            return el.offsetParent !== null;
        });
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    }

    window.trapDialogFocus = trapDialogFocus;

    document.addEventListener('keydown', function (e) {
        if (!detailModal || !detailModal.classList.contains('show')) return;
        if (e.key === 'Escape') {
            closeProjectDetail(true);
        } else {
            trapDialogFocus(detailModal, e);
        }
    });
})();
