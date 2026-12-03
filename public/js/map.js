/* ==============================================
   OPENLAYERS MAP — Visor GIS Interactivo
   - Toggle entre OpenStreetMap y Vista Satelital
   - Lectura de coordenadas EPSG:4326 al hacer clic
   - Botón accesible para copiar coordenadas
   ============================================== */
(function () {
    'use strict';

    const mapTarget = document.getElementById('map');
    if (!mapTarget || typeof ol === 'undefined') return;

    const osmBtn = document.getElementById('osm-btn');
    const satelliteBtn = document.getElementById('satellite-btn');
    const coordsTextEl = document.getElementById('map-coords-text');
    const copyCoordsBtn = document.getElementById('map-copy-coords');
    let lastCoordsString = '';

    const osmLayer = new ol.layer.Tile({
        source: new ol.source.OSM(),
        visible: true
    });

    const satelliteLayer = new ol.layer.Tile({
        source: new ol.source.XYZ({
            url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
            maxZoom: 19,
            attributions: 'Tiles &copy; Esri'
        }),
        visible: false
    });

    const map = new ol.Map({
        target: 'map',
        layers: [osmLayer, satelliteLayer],
        view: new ol.View({
            center: ol.proj.fromLonLat([-68.1193, -16.4897]),
            zoom: 13
        })
    });

    function setActiveLayer(mode) {
        const isOsm = mode === 'osm';
        osmLayer.setVisible(isOsm);
        satelliteLayer.setVisible(!isOsm);

        if (osmBtn) {
            osmBtn.classList.toggle('active', isOsm);
            osmBtn.setAttribute('aria-pressed', String(isOsm));
        }
        if (satelliteBtn) {
            satelliteBtn.classList.toggle('active', !isOsm);
            satelliteBtn.setAttribute('aria-pressed', String(!isOsm));
        }
    }

    if (osmBtn) {
        osmBtn.addEventListener('click', function () {
            setActiveLayer('osm');
        });
    }

    if (satelliteBtn) {
        satelliteBtn.addEventListener('click', function () {
            setActiveLayer('satellite');
        });
    }

    if (copyCoordsBtn) {
        copyCoordsBtn.addEventListener('click', async function () {
            if (!lastCoordsString) return;
            try {
                await navigator.clipboard.writeText(lastCoordsString);
                copyCoordsBtn.textContent = 'Copiado';
                setTimeout(function () {
                    copyCoordsBtn.textContent = 'Copiar';
                }, 2000);
            } catch {
                copyCoordsBtn.textContent = 'No disponible';
            }
        });
    }

    map.on('click', function (evt) {
        const lonLat = ol.proj.transform(evt.coordinate, 'EPSG:3857', 'EPSG:4326');
        const lon = lonLat[0].toFixed(5);
        const lat = lonLat[1].toFixed(5);
        lastCoordsString = lat + ', ' + lon;

        if (coordsTextEl) {
            coordsTextEl.textContent = 'Lat: ' + lat + ' · Lon: ' + lon + ' (EPSG:4326)';
        }
        if (copyCoordsBtn) {
            copyCoordsBtn.disabled = false;
        }

        const popup = document.createElement('div');
        popup.className = 'ol-popup';

        const closer = document.createElement('button');
        closer.type = 'button';
        closer.className = 'popup-closer';
        closer.setAttribute('aria-label', 'Cerrar coordenadas');
        closer.innerHTML = '&times;';
        closer.addEventListener('click', function () {
            map.getOverlays().clear();
        });

        const content = document.createElement('div');
        content.className = 'popup-content';

        const pLat = document.createElement('p');
        pLat.textContent = 'Lat: ' + lat;
        const pLon = document.createElement('p');
        pLon.textContent = 'Lon: ' + lon;

        content.appendChild(pLat);
        content.appendChild(pLon);
        popup.appendChild(closer);
        popup.appendChild(content);

        const overlay = new ol.Overlay({
            element: popup,
            position: evt.coordinate,
            positioning: 'bottom-center',
            offset: [0, -10],
            autoPan: true,
            autoPanAnimation: { duration: 220 }
        });

        map.getOverlays().clear();
        map.addOverlay(overlay);
    });
})();
