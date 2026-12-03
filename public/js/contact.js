/* ==============================================
   CONTACT FORM — Validación accesible + Envío
   Integrado con Formspree
   ============================================== */
(function () {
    'use strict';

    const form = document.getElementById('contact-form');
    if (!form) return;

    const submitBtn = document.getElementById('submit-btn');
    const successDiv = document.getElementById('form-success');
    const errorBanner = document.getElementById('form-error-banner');
    const resetBtn = document.getElementById('form-reset-btn');
    const requiredInputs = form.querySelectorAll('[required]');
    const emailInput = document.getElementById('cf-email');

    function setFieldState(input, errorMessage) {
        const errorEl = document.getElementById(input.id + '-error');
        if (errorMessage) {
            input.classList.add('invalid');
            input.classList.remove('valid');
            input.setAttribute('aria-invalid', 'true');
            if (errorEl) errorEl.textContent = errorMessage;
            return false;
        }

        input.classList.remove('invalid');
        input.removeAttribute('aria-invalid');
        if (input.value.trim() !== '') {
            input.classList.add('valid');
        } else {
            input.classList.remove('valid');
        }
        if (errorEl) errorEl.textContent = '';
        return true;
    }

    function validateField(input) {
        const value = input.value.trim();
        if (input.hasAttribute('required') && value === '') {
            return setFieldState(input, 'Este campo es obligatorio.');
        }
        if (input === emailInput && value !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            return setFieldState(input, 'Ingresa un correo electrónico válido.');
        }
        return setFieldState(input, '');
    }

    requiredInputs.forEach(function (input) {
        input.addEventListener('input', function () {
            if (input.classList.contains('invalid') || input.value.trim() !== '') {
                validateField(input);
            }
        });
        input.addEventListener('blur', function () {
            validateField(input);
        });
    });

    form.addEventListener('submit', async function (e) {
        e.preventDefault();
        if (errorBanner) errorBanner.classList.remove('show');

        let allValid = true;
        let firstInvalid = null;

        requiredInputs.forEach(function (input) {
            const ok = validateField(input);
            if (!ok) {
                allValid = false;
                if (!firstInvalid) firstInvalid = input;
            }
        });

        if (!allValid) {
            if (firstInvalid) firstInvalid.focus();
            return;
        }

        if (submitBtn) {
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;
        }

        try {
            const resp = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: { Accept: 'application/json' }
            });

            if (!resp.ok) {
                throw new Error('HTTP ' + resp.status);
            }

            form.style.display = 'none';
            if (successDiv) successDiv.classList.add('show');
            form.reset();
            requiredInputs.forEach(function (input) {
                input.classList.remove('valid', 'invalid');
                input.removeAttribute('aria-invalid');
            });
        } catch {
            if (errorBanner) {
                errorBanner.classList.add('show');
            }
        } finally {
            if (submitBtn) {
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
            }
        }
    });

    if (resetBtn) {
        resetBtn.addEventListener('click', function () {
            if (successDiv) successDiv.classList.remove('show');
            if (errorBanner) errorBanner.classList.remove('show');
            requiredInputs.forEach(function (input) {
                setFieldState(input, '');
            });
            form.style.display = 'block';
            const firstField = document.getElementById('cf-name');
            if (firstField) firstField.focus();
        });
    }
})();
