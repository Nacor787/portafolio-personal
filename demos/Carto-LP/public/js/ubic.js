// Variable para controlar si el modo ubicación está activo
let ubicacionModeActive = false;

// Función para manejar el clic en el botón de ubicación
document.getElementById('ubicacion').addEventListener('click', function(e) {
    e.preventDefault();
    
    // Toggle del modo ubicación
    ubicacionModeActive = !ubicacionModeActive;
    
    // Cambiar el estilo del botón para indicar si está activo
    this.classList.toggle('active', ubicacionModeActive);

    if (ubicacionModeActive) {
        Swal.fire({
            title: 'Modo ubicación activado',
            text: 'Haz clic en cualquier centro de salud para ver su ubicación en Google Maps',
            icon: 'info',
            confirmButtonText: 'Entendido'
        });
    } else {
        Swal.fire({
            title: 'Modo ubicación desactivado',
            icon: 'info',
            timer: 1500,
            showConfirmButton: false
        });
    }
});

// Función para inicializar el manejador de clics del mapa
function initializeMapClickHandler() {
    if (!window.map) {
        console.error('El mapa no está inicializado');
        return;
    }

    // Agregar el manejador de clics al mapa usando addEventListener
    window.map.addEventListener('click', function(evt) {
        if (!ubicacionModeActive) return; // Solo procesar si el modo ubicación está activo

        // Obtener el feature en el punto del clic
        const feature = window.map.forEachFeatureAtPixel(evt.pixel, function(feature) {
            return feature;
        });

        if (feature) {
            // Obtener las coordenadas del feature
            const geometry = feature.getGeometry();
            const coordinates = geometry.getCoordinates();
            
            // Convertir coordenadas de EPSG:3857 a EPSG:4326 (lat/lon)
            const lonLat = ol.proj.transform(coordinates, 'EPSG:3857', 'EPSG:4326');
            const [lon, lat] = lonLat;

            // Obtener el nombre del centro de salud
            const nombreCentro = feature.get('nombre') || 'Centro de Salud';

            // Mostrar diálogo con la información
            Swal.fire({
                title: nombreCentro,
                html: `
                    <p>Latitud: ${lat.toFixed(6)}</p>
                    <p>Longitud: ${lon.toFixed(6)}</p>
                    <p>¿Deseas ver esta ubicación en Google Maps?</p>
                `,
                icon: 'info',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Abrir en Google Maps',
                cancelButtonText: 'Cancelar'
            }).then((result) => {
                if (result.isConfirmed) {
                    // Abrir Google Maps en una nueva pestaña
                    const googleMapsUrl = `https://www.google.com/maps?q=${lat},${lon}`;
                    window.open(googleMapsUrl, '_blank');
                }
            });

        }
    });
}

// Agregar estilos CSS para el botón
const style = document.createElement('style');
style.textContent = `
    #ubicacion.active {
        background-color: #4CAF50;
        color: white;
    }
`;
document.head.appendChild(style);

// Esperar a que el DOM esté cargado y el mapa inicializado
document.addEventListener('DOMContentLoaded', function() {
    // Intentar inicializar cada 100ms hasta que el mapa esté disponible
    const initInterval = setInterval(function() {
        if (window.map) {
            initializeMapClickHandler();
            clearInterval(initInterval);
        }
    }, 100);

    // Timeout después de 10 segundos para evitar bucle infinito
    setTimeout(function() {
        clearInterval(initInterval);
        if (!window.map) {
            console.error('No se pudo inicializar el manejador del mapa después de 10 segundos');
        }
    }, 10000);
});