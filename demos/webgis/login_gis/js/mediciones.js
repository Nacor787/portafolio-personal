document.addEventListener('DOMContentLoaded', function () {
  window.draw = null;
  var source = new ol.source.Vector();
  var measureTooltipElement;
  var measureTooltip;
  var sketch;
  var overlays = [];  // Almacenará todos los overlays de los tooltips

  // Crear y añadir la capa vectorial al mapa
  var vectorLayer = new ol.layer.Vector({
    source: source,
    style: new ol.style.Style({
      fill: new ol.style.Fill({ color: 'rgba(255, 255, 255, 0.2)' }),
      stroke: new ol.style.Stroke({ color: '#ffcc33', width: 2 }),
      image: new ol.style.Circle({
        radius: 7,
        fill: new ol.style.Fill({ color: '#ffcc33' })
      })
    }),
    zIndex: 999 // Asegura que esté sobre todas las capas
  });

  map.addLayer(vectorLayer);

  // Función para formatear la longitud
  var formatLength = function (line) {
    var length = ol.sphere.getLength(line);
    var output;
    if (length > 1000) {
      output = (Math.round(length / 1000 * 1000) / 1000) + ' km';
    } else {
      output = (Math.round(length * 100) / 100) + ' m';
    }
    return output;
  };

  // Función para formatear el área
  var formatArea = function (polygon) {
    var area = ol.sphere.getArea(polygon);
    var output;
    if (area > 1000000) {
      output = (Math.round(area / 1000000 * 1000) / 1000) + ' km²';
    } else if (area > 10000) {
      output = (Math.round(area / 10000 * 100) / 100) + ' ha';
    } else {
      output = (Math.round(area * 100) / 100) + ' m²';
    }
    return output;
  };

  // Crear el tooltip para mostrar la medición
  function createMeasureTooltip() {
    if (measureTooltipElement) {
      measureTooltipElement.parentNode.removeChild(measureTooltipElement);
    }
    measureTooltipElement = document.createElement('div');
    measureTooltipElement.className = 'tooltip tooltip-measure';
    measureTooltip = new ol.Overlay({
      element: measureTooltipElement,
      offset: [0, -15],
      positioning: 'bottom-center'
    });
    map.addOverlay(measureTooltip);
    overlays.push(measureTooltip);  // Agregar el overlay a la lista de overlays
  }

  // Función para agregar interacción de dibujo
  function addInteraction(type) {
    var geometryType = type === 'area' ? 'Polygon' : 'LineString';

    draw = new ol.interaction.Draw({
      source: source,
      type: geometryType,
    });

    map.addInteraction(draw);
    createMeasureTooltip();

    var listener;
    draw.on('drawstart', function (evt) {
      sketch = evt.feature;
      var tooltipCoord = evt.coordinate;

      listener = sketch.getGeometry().on('change', function (evt) {
        var geom = evt.target;
        var output;
        if (geom instanceof ol.geom.Polygon) {
          output = formatArea(geom);
          tooltipCoord = geom.getInteriorPoint().getCoordinates();
        } else if (geom instanceof ol.geom.LineString) {
          output = formatLength(geom);
          tooltipCoord = geom.getLastCoordinate();
        }
        measureTooltipElement.innerHTML = output;
        measureTooltip.setPosition(tooltipCoord);
      });
    });

    draw.on('drawend', function () {
      measureTooltipElement.className = 'tooltip tooltip-static';
      measureTooltip.setOffset([0, -7]);
      sketch = null;
      measureTooltipElement = null;
      createMeasureTooltip();
      ol.Observable.unByKey(listener);
    });
  }

  // Limpiar todas las geometrías y tooltips
  function clear_all() {
    source.clear();  // Limpiar todas las geometrías

    // Remover todos los overlays (tooltips) del mapa
    overlays.forEach(function (overlay) {
      map.removeOverlay(overlay);
    });

    overlays = [];  // Resetear el arreglo de overlays

    // Si hay una interacción activa, eliminarla
    if (draw) {
      map.removeInteraction(draw);
      draw = null;  // Resetear la interacción de dibujo
    }
  }


  // Manejo de la selección del tipo de medición
  document.getElementById('measuretype').addEventListener('change', function () {
    var measureType = this.value;
    if (draw) {
      map.removeInteraction(draw);
    }

    if (measureType === 'length') {
      addInteraction('length');
      Swal.fire({
        title: '¡Medición de Distancia Activada!',
        text: 'Haz clic en el mapa para comenzar a medir distancias y click derecho para terminar de medir',
        icon: 'info',
        confirmButtonColor: '#3085d6',
        timer: 6000,
        timerProgressBar: true
      });
    } else if (measureType === 'area') {
      addInteraction('area');
      Swal.fire({
        title: '¡Medición de Área Activada!',
        text: 'Haz clic en el mapa para comenzar a medir áreas (no necesita click derecho)',
        icon: 'info',
        confirmButtonColor: '#3085d6',
        timer: 5000,
        timerProgressBar: true
      });
    } else if (measureType === '') {
      draw = null;
      Swal.fire({
        title: 'Medición Desactivada',
        text: 'Se han desactivado las herramientas de medición',
        icon: 'warning',
        confirmButtonColor: '#d33',
        timer: 3000,
        timerProgressBar: true
      });
    }
  });




  document.getElementById('clear_btn').addEventListener('click', function() {

    if (source.getFeatures().length > 0) {
      Swal.fire({
        title: '¿Estás seguro?',
        text: "Se eliminarán todas las mediciones del mapa",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Sí, eliminar',
        cancelButtonText: 'Cancelar'
      }).then((result) => {
        if (result.isConfirmed) {
          clear_all();
          Swal.fire({
            title: '¡Eliminado!',
            text: 'Las mediciones han sido eliminadas',
            icon: 'success',
            timer: 2000,
            timerProgressBar: true
          });
        }
      });
    } else {
      Swal.fire({
        title: 'No hay mediciones',
        text: 'No hay mediciones para eliminar en el mapa',
        icon: 'info',
        confirmButtonColor: '#3085d6',
        timer: 2000,
        timerProgressBar: true
      });
    }
  });
});

