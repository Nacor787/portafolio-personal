// Mostrar mensaje de demo
document.addEventListener('DOMContentLoaded', function() {
    Swal.fire({
        title: '¡Bienvenido al Demo!',
        html: `
            <p>Sistema GIS Sedes La Paz</p>
            <div style="text-align: left; margin-top: 20px;">
                <p>Este es un demo del sistema de geolocalización de centros de salud.</p>
                <p>Características disponibles:</p>
                <ul style="list-style-type: none; padding-left: 0;">
                    <li>🔍 Búsqueda por nombre de centro de salud</li>
                    <li>🏷️ Filtros por red, municipio, nivel y subsector</li>
                    <li>📍 Ver ubicación de centros de salud en Google Maps</li>
                    <li>🎯 Animación al localizar centros</li>
                </ul>
            </div>
        `,
        icon: 'info',
        confirmButtonText: 'Entendido',
        confirmButtonColor: '#3085d6',
        allowOutsideClick: false,
        backdrop: `rgba(0,0,123,0.4)`,
        customClass: {
            container: 'demo-modal',
            popup: 'demo-popup',
            content: 'demo-content'
        }
    });
});