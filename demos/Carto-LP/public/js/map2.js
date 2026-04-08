let map;

// Función para alternar la barra lateral
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const menuBtn = document.querySelector('.mobile-menu-btn');

    if (sidebar && menuBtn) {
        sidebar.classList.toggle('expanded');
        const isExpanded = sidebar.classList.contains('expanded');
        menuBtn.style.transform = isExpanded ? 'translateX(200px)' : 'translateX(0)';
        
        setTimeout(() => {
            if (map) map.updateSize();
        }, 300);
    }
}

// Configuración de mapas base
function createBaseMaps() {
    return new ol.layer.Group({
        title: 'Mapas Base',
        layers: [
            new ol.layer.Tile({
                source: new ol.source.OSM(),
                title: 'OpenStreetMap',
                visible: false,
                type: 'base'
            }),
            new ol.layer.Tile({
                source: new ol.source.XYZ({
                    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
                    maxZoom: 19
                }),
                title: 'Satélite',
                visible: true,
                type: 'base'
            })
        ]
    });
}

// Crear capas de ejemplo
function createDemoLayers() {
    // Crear algunos puntos de ejemplo
    const points = [
        {coords: [-68.1193, -16.4897], name: 'Punto A', red: 'Red 1', nivel: 'Nivel 1'},
        {coords: [-68.1293, -16.4997], name: 'Punto B', red: 'Red 2', nivel: 'Nivel 2'},
        {coords: [-68.1393, -16.5097], name: 'Punto C', red: 'Red 1', nivel: 'Nivel 3'}
    ];

    const features = points.map(point => {
        return new ol.Feature({
            geometry: new ol.geom.Point(ol.proj.fromLonLat(point.coords)),
            name: point.name,
            red: point.red,
            nivel: point.nivel
        });
    });

    const vectorSource = new ol.source.Vector({
        features: features
    });

    return new ol.layer.Group({
        title: 'Capas Demo',
        layers: [
            new ol.layer.Vector({
                source: vectorSource,
                title: 'Puntos de Interés',
                style: new ol.style.Style({
                    image: new ol.style.Circle({
                        radius: 7,
                        fill: new ol.style.Fill({color: '#ff0000'}),
                        stroke: new ol.style.Stroke({color: '#ffffff', width: 2})
                    })
                })
            })
        ]
    });
}

// Control de ventana emergente (Popup)
function createPopup() {
    const container = document.createElement('div');
    container.id = 'popup';
    container.className = 'ol-popup';

    const content = document.createElement('div');
    content.id = 'popup-content';

    const closer = document.createElement('a');
    closer.href = '#';
    closer.id = 'popup-closer';
    closer.className = 'ol-popup-closer';
    closer.innerHTML = '×';

    container.appendChild(closer);
    container.appendChild(content);
    document.body.appendChild(container);

    const overlay = new ol.Overlay({
        element: container,
        autoPan: {
            animation: { duration: 250 }
        }
    });

    closer.onclick = () => {
        overlay.setPosition(undefined);
        closer.blur();
        return false;
    };

    return overlay;
}

// Configuración de eventos del mapa
function setupMapEvents(map, overlay) {
    let infoModeActive = false;

    document.getElementById('info-btn')?.addEventListener('click', function(e) {
        e.preventDefault();
        infoModeActive = !infoModeActive;
        this.classList.toggle('active');
        map.getViewport().style.cursor = infoModeActive ? 'help' : 'default';

        Swal.fire({
            toast: true,
            position: 'top-end',
            icon: infoModeActive ? 'info' : 'warning',
            title: infoModeActive ? 'Modo información activado' : 'Modo información desactivado',
            showConfirmButton: false,
            timer: 1500
        });
    });

    map.on('singleclick', function(evt) {
        if (!infoModeActive) return;
        
        const feature = map.forEachFeatureAtPixel(evt.pixel, function(feature) {
            return feature;
        });

        if (feature) {
            const coordinate = evt.coordinate;
            const content = `
                <div class="popup-info">
                    <p><strong>Nombre:</strong> ${feature.get('name')}</p>
                    <p><strong>Red:</strong> ${feature.get('red')}</p>
                    <p><strong>Nivel:</strong> ${feature.get('nivel')}</p>
                </div>
            `;
            document.getElementById('popup-content').innerHTML = content;
            overlay.setPosition(coordinate);
        }
    });
}

// Inicialización del mapa
function initMap() {
    try {
        const baseMaps = createBaseMaps();
        const demoLayers = createDemoLayers();
        const overlay = createPopup();

        // Hacer el mapa disponible globalmente
        window.map = new ol.Map({
            target: 'map',
            layers: [baseMaps, demoLayers],
            overlays: [overlay],
            controls: [
                new ol.control.Zoom(),
                new ol.control.ZoomSlider()
            ],
            view: new ol.View({
                center: ol.proj.fromLonLat([-68.1193, -16.4897]),
                zoom: 12,
                maxZoom: 19,
                minZoom: 7
            })
        });

        setupMapEvents(window.map, overlay);
        setupLayerControls(baseMaps, demoLayers);

    } catch (error) {
        console.error('Error al inicializar el mapa:', error);
        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'No se pudo cargar el mapa correctamente'
        });
    }
}


// Control de capas
function setupLayerControls(baseMaps, demoLayers) {
    const layersDiv = document.getElementById('layers-control');
    if (!layersDiv) return;

    layersDiv.style.display = 'none';

    const toggleButton = document.createElement('button');
    toggleButton.className = 'layers-toggle-btn';
    toggleButton.setAttribute('title', 'Mostrar/Ocultar Capas');
    toggleButton.innerHTML = '<ion-icon name="layers-outline"></ion-icon>';
    
    toggleButton.addEventListener('click', () => {
        layersDiv.style.display = layersDiv.style.display === 'none' ? 'block' : 'none';
        toggleButton.classList.toggle('active');
    });

    document.body.appendChild(toggleButton);

    [baseMaps, demoLayers].forEach(group => {
        const section = document.createElement('div');
        section.className = 'layer-group';
        
        const title = document.createElement('h3');
        title.textContent = group.get('title');
        section.appendChild(title);

        group.getLayers().forEach(layer => {
            const div = document.createElement('div');
            div.className = 'layer-item';

            const input = document.createElement('input');
            input.type = group === baseMaps ? 'radio' : 'checkbox';
            input.name = group === baseMaps ? 'baseMap' : 'overlay';
            input.checked = layer.getVisible();

            const label = document.createElement('label');
            label.textContent = layer.get('title');

            input.addEventListener('change', () => {
                if (group === baseMaps) {
                    baseMaps.getLayers().forEach(baseLayer => {
                        baseLayer.setVisible(baseLayer === layer);
                    });
                } else {
                    layer.setVisible(input.checked);
                }
            });

            div.appendChild(input);
            div.appendChild(label);
            section.appendChild(div);
        });

        layersDiv.appendChild(section);
    });
}

// Botón de leyenda
function createLeyendaButton() {
    const button = document.createElement('button');
    button.className = 'leyenda-toggle-btn';
    button.setAttribute('title', 'Mostrar/Ocultar Leyenda');
    button.innerHTML = '<ion-icon name="book-outline"></ion-icon>';
    
    const leyendaDiv = document.createElement('div');
    leyendaDiv.id = 'leyenda';
    leyendaDiv.style.display = 'none';
    leyendaDiv.innerHTML = `
        <h4>Leyenda</h4>
        <div class="leyenda-item">
            <div class="leyenda-punto"></div>
            <span>Punto de interés</span>
        </div>
    `;
    
    document.body.appendChild(leyendaDiv);
    document.body.appendChild(button);

    button.addEventListener('click', () => {
        leyendaDiv.style.display = leyendaDiv.style.display === 'none' ? 'block' : 'none';
        button.classList.toggle('active');
    });
}

// Iniciar el mapa cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', initMap);