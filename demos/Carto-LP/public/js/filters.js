// Datos de ejemplo para los filtros
const demoFilterData = {
    redes: ['Red 1', 'Red 2', 'Red 3'],
    municipios: ['Municipio A', 'Municipio B', 'Municipio C'],
    niveles: ['Nivel 1', 'Nivel 2', 'Nivel 3'],
    subsectores: ['Subsector X', 'Subsector Y', 'Subsector Z']
};

async function loadFilterOptions() {
    try {
        // Simulamos la carga de datos
        const data = demoFilterData;

        // Función auxiliar para poblar los checkboxes
        const populateSelect = (containerId, options) => {
            const container = document.getElementById(`${containerId}-container`);
            if (!container) {
                console.error(`Container ${containerId}-container not found`);
                return;
            }
            // Limpiar el contenedor
            container.innerHTML = '';

            // Agregar opción "Todas"
            const allOption = document.createElement('div');
            allOption.className = 'checkbox-option';
            allOption.innerHTML = `
                <label>
                    <input type="checkbox" name="${containerId}" value="todas" checked>
                    <span>Todas</span>
                </label>
            `;
            container.appendChild(allOption);

            // Agregar las demás opciones
            options.forEach(option => {
                const optionDiv = document.createElement('div');
                optionDiv.className = 'checkbox-option';
                optionDiv.innerHTML = `
                    <label>
                        <input type="checkbox" name="${containerId}" value="${option}">
                        <span>${option}</span>
                    </label>
                `;
                container.appendChild(optionDiv);
            });

            // Manejar la lógica de "Todas"
            const allCheckbox = allOption.querySelector('input');
            const optionCheckboxes = container.querySelectorAll('input[type="checkbox"]:not([value="todas"])');

            allCheckbox.addEventListener('change', () => {
                optionCheckboxes.forEach(cb => {
                    cb.checked = allCheckbox.checked;
                });
            });

            optionCheckboxes.forEach(cb => {
                cb.addEventListener('change', () => {
                    const allChecked = Array.from(optionCheckboxes).every(cb => cb.checked);
                    allCheckbox.checked = allChecked;
                });
            });
        };

        // Poblar todos los contenedores
        populateSelect('red', data.redes);
        populateSelect('municipio', data.municipios);
        populateSelect('nivel', data.niveles);
        populateSelect('subsector', data.subsectores);

    } catch (error) {
        console.error('Error loading filter options:', error);
        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'No se pudieron cargar las opciones de filtro'
        });
    }
}

// Función para aplicar los filtros
function applyFilters() {
    const getSelectedValues = (containerId) => {
        const container = document.getElementById(`${containerId}-container`);
        const allCheckbox = container.querySelector('input[value="todas"]');
        
        if (allCheckbox.checked) {
            return 'todas';
        }
        
        const selectedCheckboxes = container.querySelectorAll('input[type="checkbox"]:checked:not([value="todas"])');
        return Array.from(selectedCheckboxes).map(cb => cb.value);
    };

    const filters = {
        redes: getSelectedValues('red'),
        municipios: getSelectedValues('municipio'),
        niveles: getSelectedValues('nivel'),
        subsectores: getSelectedValues('subsector')
    };

    // Mostrar los filtros aplicados
    Swal.fire({
        icon: 'success',
        title: 'Filtros aplicados',
        html: `
            <div style="text-align: left">
                <p><strong>Redes:</strong> ${filters.redes === 'todas' ? 'Todas' : filters.redes.join(', ')}</p>
                <p><strong>Municipios:</strong> ${filters.municipios === 'todas' ? 'Todos' : filters.municipios.join(', ')}</p>
                <p><strong>Niveles:</strong> ${filters.niveles === 'todas' ? 'Todos' : filters.niveles.join(', ')}</p>
                <p><strong>Subsectores:</strong> ${filters.subsectores === 'todas' ? 'Todos' : filters.subsectores.join(', ')}</p>
            </div>
        `
    });

    // Cerrar el modal
    const modal = document.getElementById('filterModal');
    if (modal) modal.style.display = "none";
}

// Función para resetear los filtros
function resetFilters() {
    const containers = ['red', 'municipio', 'nivel', 'subsector'];
    
    containers.forEach(containerId => {
        const container = document.getElementById(`${containerId}-container`);
        if (container) {
            const checkboxes = container.querySelectorAll('input[type="checkbox"]');
            checkboxes.forEach(cb => {
                cb.checked = cb.value === 'todas';
            });
        }
    });

    Swal.fire({
        icon: 'info',
        title: 'Filtros reseteados',
        text: 'Todos los filtros han sido restablecidos a sus valores predeterminados',
        showConfirmButton: false,
        timer: 1500
    });
}

// Inicialización cuando el DOM está listo
document.addEventListener('DOMContentLoaded', () => {
    loadFilterOptions();

    const applyButton = document.getElementById('apply-filters');
    const resetButton = document.getElementById('reset-filters');

    if (applyButton) applyButton.addEventListener('click', applyFilters);
    if (resetButton) resetButton.addEventListener('click', resetFilters);
});

// Control del modal de filtros
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('filterModal');
    const filterBtn = document.getElementById('filter-btn');
    const closeBtn = document.querySelector('.close');

    if (filterBtn) {
        filterBtn.onclick = function(e) {
            e.preventDefault();
            modal.style.display = "block";
            filterBtn.classList.add('clicked');

            // Cerrar el sidebar cuando se abre el modal
            const sidebar = document.querySelector('.sidebar');
            if (sidebar) {
                sidebar.classList.remove('expanded');
                sidebar.style.pointerEvents = 'none';
                setTimeout(() => {
                    sidebar.style.pointerEvents = 'auto';
                }, 500);
            }
        };
    }

    if (closeBtn) {
        closeBtn.onclick = function() {
            modal.style.display = "none";
            filterBtn.classList.remove('clicked');
        };
    }

    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
            filterBtn.classList.remove('clicked');
        }
    };
});