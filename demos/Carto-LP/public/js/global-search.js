document.addEventListener('DOMContentLoaded', () => {
    const searchGlobalInput = document.getElementById('searchGlobal');
    const searchResultsGlobal = document.querySelector('.search-results-Global');
    let debounceTimerGlobal;

    // Datos simulados
    const mockData = {
        redes: ['Red Principal', 'Red Secundaria', 'Red Terciaria', 'Red Local'],
        municipios: ['Bogotá', 'Medellín', 'Cali', 'Barranquilla', 'Cartagena'],
        niveles: ['Nivel 1', 'Nivel 2', 'Nivel 3', 'Nivel 4'],
        subsectores: ['Comercial', 'Industrial', 'Residencial', 'Institucional']
    };

    // Búsqueda simulada
    async function performGlobalSearch() {
        const searchTerm = searchGlobalInput.value.trim();
        if (!searchTerm) {
            searchResultsGlobal.style.display = 'none';
            return;
        }

        try {
            // Simulamos un pequeño retraso para imitar la llamada a la API
            await new Promise(resolve => setTimeout(resolve, 100));

            // Convertir los arrays en objetos con formato uniforme
            const redArray = mockData.redes.map(nombre => ({ nombre, tipo: 'red' }));
            const municipioArray = mockData.municipios.map(nombre => ({ nombre, tipo: 'municipio' }));
            const nivelArray = mockData.niveles.map(nombre => ({ nombre, tipo: 'nivel' }));
            const subsectorArray = mockData.subsectores.map(nombre => ({ nombre, tipo: 'subsector' }));

            // Combinar todos los arrays
            const allItems = [...redArray, ...municipioArray, ...nivelArray, ...subsectorArray];

            // Filtrar los resultados
            const filteredResults = allItems.filter(item =>
                item.nombre.toLowerCase().includes(searchTerm.toLowerCase())
            );

            if (filteredResults.length > 0) {
                searchResultsGlobal.innerHTML = '';
                filteredResults.forEach(item => {
                    const div = document.createElement('div');
                    div.className = 'search-result-item';

                    const texto = document.createElement('span');
                    const tipoFormateado = item.tipo.charAt(0).toUpperCase() + item.tipo.slice(1);
                    texto.textContent = `${item.nombre} (${tipoFormateado})`;

                    div.appendChild(texto);

                    div.addEventListener('click', () => {
                        const filterCheckbox = document.querySelector(`input[name="${item.tipo}"][value="${item.nombre}"]`);
                        if (filterCheckbox) {
                            const newState = !filterCheckbox.checked;
                            filterCheckbox.checked = newState;

                            // Resaltar el elemento seleccionado
                            div.style.backgroundColor = newState ? 'rgba(69, 243, 255, 0.1)' : '';

                            // Resaltar en la tabla de filtros
                            const parentElement = filterCheckbox.closest('.checkbox-option');
                            if (parentElement) {
                                parentElement.style.backgroundColor = newState ? 'rgba(69, 243, 255, 0.1)' : '';
                            }

                            // Simular scroll suave
                            if (parentElement) {
                                parentElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            }

                            // Disparar evento change
                            filterCheckbox.dispatchEvent(new Event('change'));
                        }
                    });

                    searchResultsGlobal.appendChild(div);
                });
                searchResultsGlobal.style.display = 'block';
            } else {
                searchResultsGlobal.innerHTML = '<div class="search-result-item">No se encontraron resultados</div>';
                searchResultsGlobal.style.display = 'block';
            }
        } catch (error) {
            console.error('Error en búsqueda global simulada:', error);
        }
    }

    // Event Listeners
    searchGlobalInput.addEventListener('input', () => {
        clearTimeout(debounceTimerGlobal);
        debounceTimerGlobal = setTimeout(performGlobalSearch, 300);
    });

    // Cerrar resultados al hacer clic fuera
    document.addEventListener('click', (e) => {
        if (!searchGlobalInput.contains(e.target) && !searchResultsGlobal.contains(e.target)) {
            searchResultsGlobal.style.display = 'none';
        }
    });
});