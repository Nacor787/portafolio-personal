/* ==============================================
   CONTACT FORM — Validación en tiempo real + Envío
   Integrado con Formspree
   ============================================== */
(function () {
    const form = document.getElementById('contact-form');
    const btn = document.getElementById('submit-btn');
    const successDiv = document.getElementById('form-success');
    const required = form.querySelectorAll('[required]');

    // Validación en tiempo real
    required.forEach(input => {
        input.addEventListener('input', () => {
            if (input.value.trim() !== '') {
                input.classList.remove('invalid');
                input.classList.add('valid');
            } else {
                input.classList.remove('valid');
            }
        });
        input.addEventListener('blur', () => {
            if (input.value.trim() === '') {
                input.classList.add('invalid');
                input.classList.remove('valid');
            }
        });
    });

    form.addEventListener('submit', async function (e) {
        e.preventDefault();
        let valid = true;

        // Validar campos requeridos
        required.forEach(input => {
            if (input.value.trim() === '') {
                input.classList.add('invalid');
                input.classList.remove('valid');
                valid = false;
            } else {
                input.classList.remove('invalid');
                input.classList.add('valid');
            }
        });

        // Validar formato de email
        const emailInput = document.getElementById('cf-email');
        if (emailInput.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) {
            emailInput.classList.add('invalid');
            emailInput.classList.remove('valid');
            valid = false;
        }

        if (!valid) return;

        // Estado de carga
        btn.classList.add('loading');
        btn.disabled = true;

        try {
            const resp = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: { 'Accept': 'application/json' }
            });
            if (resp.ok) {
                form.style.display = 'none';
                successDiv.classList.add('show');
                form.reset();
            } else {
                throw new Error();
            }
        } catch {
            alert('Error al enviar. Intenta nuevamente.');
        } finally {
            btn.classList.remove('loading');
            btn.disabled = false;
        }
    });
})();
