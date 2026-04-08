/* ==============================================
   OPENLAYERS MAP — Mapa interactivo
   Toggle entre OpenStreetMap y Vista Satelital
   Click para obtener coordenadas
   ============================================== */
(function () {
    const osmLayer = new ol.layer.Tile({
        source: new ol.source.OSM(),
        visible: true
    });

    const satelliteLayer = new ol.layer.Tile({
        source: new ol.source.XYZ({
            url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
            maxZoom: 19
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

    // Toggle OSM
    document.getElementById('osm-btn').addEventListener('click', function () {
        osmLayer.setVisible(true);
        satelliteLayer.setVisible(false);
        this.classList.add('active');
        document.getElementById('satellite-btn').classList.remove('active');
    });

    // Toggle Satelital
    document.getElementById('satellite-btn').addEventListener('click', function () {
        osmLayer.setVisible(false);
        satelliteLayer.setVisible(true);
        this.classList.add('active');
        document.getElementById('osm-btn').classList.remove('active');
    });

    // Click en el mapa para mostrar coordenadas
    map.on('click', function (evt) {
        const lonLat = ol.proj.transform(evt.coordinate, 'EPSG:3857', 'EPSG:4326');
        const popup = document.createElement('div');
        popup.className = 'ol-popup';
        popup.innerHTML = `
            <div class="popup-closer">&times;</div>
            <div class="popup-content">
                <p>Lon: ${lonLat[0].toFixed(4)}</p>
                <p>Lat: ${lonLat[1].toFixed(4)}</p>
            </div>
        `;
        popup.querySelector('.popup-closer').addEventListener('click', () => map.getOverlays().clear());

        const overlay = new ol.Overlay({
            element: popup,
            position: evt.coordinate,
            positioning: 'bottom-center',
            offset: [0, -10],
            autoPan: true,
            autoPanAnimation: { duration: 250 }
        });

        map.getOverlays().clear();
        map.addOverlay(overlay);
    });
})();