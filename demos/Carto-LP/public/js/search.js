document.addEventListener('DOMContentLoaded', () => {
    const searchModal = document.getElementById('searchModal');
    const searchBtn = document.getElementById('search-btn');
    const closeSearchBtn = document.querySelector('.close-search');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    let debounceTimer;

    // Datos de ejemplo para la búsqueda
    const demoSearchData = {
        type: "FeatureCollection",
        features: [
            {
                type: "Feature",
                properties: {
                    nombre: "Centro de Salud A",
                    red: "Red 1",
                    nivel: "Nivel 1",
                    municipio: "Municipio A"
                },
                geometry: {
                    type: "Point",
                    coordinates: [-68.1193, -16.4897]
                }
            },
            {
                type: "Feature",
                properties: {
                    nombre: "Hospital B",
                    red: "Red 2",
                    nivel: "Nivel 2",
                    municipio: "Municipio B"
                },
                geometry: {
                    type: "Point",
                    coordinates: [-68.1293, -16.4997]
                }
            },
            {
                type: "Feature",
                properties: {
                    nombre: "Clínica C",
                    red: "Red 1",
                    nivel: "Nivel 3",
                    municipio: "Municipio A"
                },
                geometry: {
                    type: "Point",
                    coordinates: [-68.1393, -16.5097]
                }
            }
        ]
    };

    // Mostrar modal
    function showSearchModal(e) {
        e.preventDefault();
        searchModal.style.display = "block";
        searchInput.focus();
        searchBtn.classList.add('clicked');

        const sidebar = document.querySelector('.sidebar');
        if (sidebar) {
            sidebar.classList.remove('expanded');
            sidebar.style.pointerEvents = 'none';
            setTimeout(() => {
                sidebar.style.pointerEvents = 'auto';
            }, 500);
        }
    }

    // Cerrar modal
    function closeSearchModal() {
        searchModal.style.display = "none";
        searchInput.value = '';
        searchResults.style.display = 'none';
        searchBtn.classList.remove('clicked');
    }

    // Búsqueda en tiempo real
    async function performSearch() {
        const searchTerm = searchInput.value.trim().toLowerCase();
        if (!searchTerm) {
            searchResults.style.display = 'none';
            return;
        }

        try {
            // Simular búsqueda en los datos de ejemplo
            const filteredFeatures = demoSearchData.features.filter(feature => 
                feature.properties.nombre.toLowerCase().includes(searchTerm) ||
                feature.properties.red.toLowerCase().includes(searchTerm) ||
                feature.properties.nivel.toLowerCase().includes(searchTerm) ||
                feature.properties.municipio.toLowerCase().includes(searchTerm)
            );

            if (filteredFeatures.length > 0) {
                searchResults.innerHTML = '';
                filteredFeatures.forEach(feature => {
                    const div = document.createElement('div');
                    div.className = 'search-result-item';
                    div.innerHTML = `
                        <strong>${feature.properties.nombre}</strong><br>
                        <small>${feature.properties.red} - ${feature.properties.nivel}</small>
                    `;
                    div.addEventListener('click', () => {
                        zoomToFeature(feature);
                        closeSearchModal();
                    });
                    searchResults.appendChild(div);
                });
                searchResults.style.display = 'block';
            } else {
                searchResults.innerHTML = '<div class="search-result-item">No se encontraron resultados</div>';
                searchResults.style.display = 'block';
            }
        } catch (error) {
            console.error('Error en búsqueda:', error);
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Error al realizar la búsqueda',
                timer: 2000,
                showConfirmButton: false
            });
        }
    }

 // Primero agregamos los estilos necesarios para el marcador
const markerStyle = document.createElement('style');
markerStyle.textContent = `
    .marker-animation {
        width: 52px;
        height: 52px;
        position: absolute;
        pointer-events: none;
        z-index: 1000;
        transform: translate(-50%, -70%);
    }
`;
document.head.appendChild(markerStyle);

function showMarkerAnimation(olFeature) {
    if (!olFeature || !olFeature.getGeometry()) {
        console.error('Feature inválido o sin geometría');
        return;
    }

    const markerElement = document.createElement('div');
    markerElement.className = 'marker-animation';
    document.body.appendChild(markerElement);

    const marker = lottie.loadAnimation({
        container: markerElement,
        renderer: 'svg',
        loop: true,
        autoplay: true,
        path: '../demos/Carto-LP/public/libs/lottie/icons/location.json',
        rendererSettings: {
            preserveAspectRatio: 'xMidYMid meet'
        }
    });

    marker.addEventListener('error', function(error) {
        console.error('Error al cargar la animación:', error);
    });

    const overlay = new ol.Overlay({
        element: markerElement,
        position: olFeature.getGeometry().getCoordinates(),
        positioning: 'center-center',
        offset: [0, 0]
    });
    
    if (window.map) {
        window.map.addOverlay(overlay);
    } else {
        console.error('Mapa no encontrado');
        return;
    }

    setTimeout(() => {
        if (marker) marker.destroy();
        if (overlay) window.map.removeOverlay(overlay);
        if (markerElement && markerElement.parentNode) {
            markerElement.remove();
        }
    }, 3000);
}

function zoomToFeature(feature) {
    Swal.fire({
        title: 'Moviendo al punto...',
        text: 'Por favor espere',
        allowOutsideClick: false,
        showConfirmButton: false,
        backdrop: `rgba(0,0,0,0.1)`,
        background: 'rgba(0,0,0,0.7)',
        didOpen: () => {
            Swal.showLoading();
        }
    });

    const format = new ol.format.GeoJSON();
    const olFeature = format.readFeature(feature, {
        featureProjection: 'EPSG:3857'
    });

    const extent = olFeature.getGeometry().getExtent();

    window.map.getView().fit(extent, {
        padding: [100, 100, 100, 100],
        maxZoom: 17,
        duration: 1500,
        easing: ol.easing.easeOut,
        callback: () => {
            Swal.close();
            // Mostrar la animación del marcador después de que el zoom termine
            showMarkerAnimation(olFeature);
        }
    });
}

    // Event Listeners
    searchBtn.addEventListener('click', showSearchModal);
    closeSearchBtn.addEventListener('click', closeSearchModal);
    
    window.addEventListener('click', (event) => {
        if (event.target === searchModal) closeSearchModal();
    });

    // Búsqueda con debounce
    searchInput.addEventListener('input', () => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(performSearch, 300);
    });

    // Prevenir envío de formulario
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
        }
    });
});