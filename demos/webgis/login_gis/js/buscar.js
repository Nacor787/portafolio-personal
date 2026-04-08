function mostrarFormulario() {
  const formulario = document.getElementById("formularioDetalles");
  formulario.style.display = "block"; // Mostrar el formulario
}

function ocultarFormulario() {
  const formulario = document.getElementById("formularioDetalles");
  formulario.style.display = "none"; // Ocultar el formulario
}

function searchByFilter(){
  var layer = $("#layer").val();
  var distrito = $("#distrito").val();
  var nroPoste = $("#nro_poste").val();
  var areaCentral = $("#area_central").val();

    // Ocultar el formulario de búsqueda
    $("#formularioDetalles").hide();

    // Mostrar mensaje de carga con SweetAlert2
    Swal.fire({
      title: "Cargando...",
      text: "Por favor espera mientras procesamos la búsqueda.",
      icon: "info",
      allowOutsideClick: false,
      showConfirmButton: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });

}
function searchByFilter() {
  var layer = $("#layer").val();
  var distrito = $("#distrito").val();
  var nroPoste = $("#nro_poste").val();
  var areaCentral = $("#area_central").val();

  $("#formularioDetalles").hide();

  Swal.fire({
      title: "Cargando...",
      text: "Por favor espera mientras procesamos la búsqueda.",
      icon: "info",
      allowOutsideClick: false,
      showConfirmButton: false,
      didOpen: () => {
          Swal.showLoading();
      },
  });

  // Simular búsqueda con datos de ejemplo
  setTimeout(() => {
      const mockData = [
          { distrito: "D1", nroPoste: "P001", areaCentral: "AC1", redNro: "R1" },
          { distrito: "D2", nroPoste: "P002", areaCentral: "AC2", redNro: "R2" },
          // ... más datos de ejemplo
      ];
      displayResults(mockData);
  }, 1500);
}

function searchByFilter() {

  $("#formularioDetalles").hide();

  Swal.fire({
      title: "Cargando...",
      text: "Por favor espera mientras procesamos la búsqueda.",
      icon: "info",
      allowOutsideClick: false,
      showConfirmButton: false,
      didOpen: () => {
          Swal.showLoading();
      },
  });

  setTimeout(() => {
      const mockData = [
          { distrito: "D1", nroPoste: "P001", areaCentral: "AC1", redNro: "R1" },
          { distrito: "D2", nroPoste: "P002", areaCentral: "AC2", redNro: "R2" },
      ];
      displayResults(mockData);
  }, 1500);
}

function displayResults(data) {
  const resultsContainer = $("#table tbody");
  const tableHeader = $("#table-header");
  
  $("#outer-table-container").show();
  resultsContainer.empty();
  
  if (data && data.length > 0) {
      tableHeader.empty();
      const headers = ["Campo1", "Campo2", "Campo3", "Campo4"];
      let headerRow = "<tr>";
      headers.forEach((header) => {
          headerRow += `<th>${header}</th>`;
      });
      headerRow += "</tr>";
      tableHeader.append(headerRow);

      data.forEach(item => {
          resultsContainer.append(`
              <tr>
                  <td>${item.distrito}</td>
                  <td>${item.nroPoste}</td>
                  <td>${item.areaCentral}</td>
                  <td>${item.redNro}</td>
              </tr>
          `);
      });

      // Close loading dialog
      if (Swal.isVisible()) {
          Swal.close();
      }
  } else {
      resultsContainer.append("<tr><td colspan='4'>No se encontraron resultados.</td></tr>");
      // Close loading dialog
      if (Swal.isVisible()) {
          Swal.close();
      }
  }
}

$(document).ready(function () {

  $("#close-table-btn").click(function () {
    $("#outer-table-container").hide(); 
  });
});
