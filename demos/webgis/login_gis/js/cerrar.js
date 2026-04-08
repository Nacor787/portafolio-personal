function closeTab() {
    // Primero preguntamos al usuario si está seguro
    Swal.fire({
        title: '¿Estás seguro?',
        text: "¿Deseas cerrar la sesión?",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Sí, cerrar',
        cancelButtonText: 'Cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
            // Si el usuario confirma, intentamos cerrar la pestaña
            window.close();
            
            // Como algunos navegadores bloquean window.close(),
            // proporcionamos un mensaje alternativo
            setTimeout(() => {
                if (!window.closed) {
                    Swal.fire({
                        title: 'Información',
                        text: 'Por políticas de seguridad del navegador, no se pudo cerrar automáticamente. Por favor, cierra la pestaña manualmente.',
                        icon: 'info',
                        confirmButtonText: 'Entendido'
                    });
                }
            }, 1000);
        }
    });
}