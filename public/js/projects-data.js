/* ==============================================
   PROJECTS DATA — Fuente única de datos
   Centraliza fichas técnicas y capturas para evitar
   duplicación entre tarjetas, modal técnico y lightbox.
   ============================================== */
(function (global) {
    'use strict';

    const PROJECTS_DATA = {
        bolog: {
            key: 'bolog',
            category: 'fullstack',
            categoryLabel: 'Plataforma Corporativa · Full Stack',
            title: 'BOLOG Logistics — Plataforma web corporativa',
            status: 'En Producción',
            role: 'Desarrollo Full Stack y Modernización Web',
            summary: 'Participación en la modernización y desarrollo de la plataforma web corporativa de BOLOG Logistics, integrando servicios backend en FastAPI, visualización de rutas internacionales y panel administrativo de contenidos.',
            problem: 'La presencia digital corporativa requería modernizar la experiencia de usuario, incorporar contenido dinámico multi-idioma, ofrecer visibilidad interactiva de rutas logísticas internacionales y automatizar información operativa relevante como el tipo de cambio oficial.',
            solution: 'Se desarrolló e integró una plataforma web moderna con frontend compilado en Vite, interfaz basada en Tailwind CSS y Flowbite, visualización geográfica con amCharts 5, backend en FastAPI y panel administrativo con editor enriquecido y protección anti-bots.',
            architecture: 'Frontend SPA/corporativo construido con JavaScript, Vite, Tailwind CSS, Flowbite e i18next; capa de servicios REST en Python/FastAPI con persistencia en PostgreSQL cuando corresponde; proxy inverso y servicio de producción gestionado con Nginx.',
            highlights: [
                'Modernización de interfaz y experiencia de usuario.',
                'Integración de mapas interactivos de cobertura y rutas internacionales (amCharts 5).',
                'Backend y servicios mediante FastAPI.',
                'Panel administrativo para gestión de noticias con editor Quill.',
                'Internacionalización mediante i18next.',
                'Automatización de actualización de tipo de cambio con datos oficiales del BCB.',
                'Autenticación y protección mediante CAPTCHA (Cloudflare Turnstile).',
                'Preparación del entorno de producción con Nginx.'
            ],
            technologies: [
                'Python', 'FastAPI', 'JavaScript', 'Vite', 'Tailwind CSS',
                'Flowbite', 'PostgreSQL', 'amCharts 5', 'i18next', 'Quill', 'Nginx'
            ],
            images: [
                {
                    src: '/public/img/bolog/bolog1.png',
                    caption: 'Portada corporativa con acceso a cotización, tracking y widget de tipo de cambio oficial del BCB.'
                },
                {
                    src: '/public/img/bolog/bolog2.png',
                    caption: 'Mapa interactivo de cobertura internacional y filtrado de rutas multimodales.'
                },
                {
                    src: '/public/img/bolog/bolog3.png',
                    caption: 'Sección institucional de clientes empresariales y pie de página corporativo.'
                },
                {
                    src: '/public/img/bolog/bolog4.png',
                    caption: 'Acceso al panel administrativo protegido con autenticación y verificación Cloudflare Turnstile.'
                }
            ]
        },
        binglish: {
            key: 'binglish',
            category: 'fullstack',
            categoryLabel: 'Plataforma Académica · Full Stack',
            title: 'Binglish — Sistema de gestión académica',
            status: 'En Producción',
            role: 'Diseño, Desarrollo Full Stack e Infraestructura',
            summary: 'Diseño, desarrollo e implementación de una plataforma integral para la administración académica y operativa de un centro de idiomas, integrando módulos académicos, financieros, de biblioteca y respaldo.',
            problem: 'El centro de idiomas necesitaba centralizar en un solo sistema la gestión académica de estudiantes, docentes, cursos, asistencia, calificaciones, cobros y recursos digitales, con control de acceso por rol y acceso seguro en producción.',
            solution: 'Se diseñó e implementó un sistema Full Stack modular con autenticación basada en JWT, API REST estructurada sobre FastAPI y SQLAlchemy, base de datos relacional PostgreSQL e interfaz administrativa responsiva en Bootstrap 5 y JavaScript ES6.',
            architecture: 'Backend en Python con FastAPI y ORM SQLAlchemy conectado a PostgreSQL; autenticación stateless con JWT y permisos por rol (Administrador, Docente, Estudiante); frontend en JavaScript ES6 y Bootstrap 5; publicación segura mediante Nginx y Cloudflare Tunnel.',
            highlights: [
                'Gestión integral de estudiantes y docentes con códigos institucionales.',
                'Administración de cursos, niveles y asignaciones académicas.',
                'Registro y consulta de calificaciones y control de asistencia.',
                'Módulo de pagos, consignas y seguimiento de estados financieros.',
                'Biblioteca digital para material académico.',
                'Sistema de mensajería y notificaciones internas.',
                'Administración de usuarios, roles y permisos mediante JWT.',
                'Respaldo y restauración SQL con automatización programada (Cron) y despliegue con Nginx + Cloudflare Tunnel.'
            ],
            technologies: [
                'Python', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'JavaScript ES6',
                'Bootstrap 5', 'JWT', 'Nginx', 'Cloudflare Tunnel'
            ],
            images: [
                {
                    src: '/public/img/binglish/binglish1.png',
                    caption: 'Portal institucional y modal de acceso por código de usuario.'
                },
                {
                    src: '/public/img/binglish/binglish2.png',
                    caption: 'Módulo de gestión de usuarios con control de roles (Admin, Docente, Estudiante).'
                },
                {
                    src: '/public/img/binglish/binglish3.png',
                    caption: 'Centro de pagos con seguimiento de consignas y estados de cobro.'
                },
                {
                    src: '/public/img/binglish/binglish4.png',
                    caption: 'Centro de notas para registro y consulta de calificaciones por curso.'
                },
                {
                    src: '/public/img/binglish/binglish5.png',
                    caption: 'Módulo de copias de seguridad SQL, restauración y automatización vía Cron.'
                }
            ]
        },
        cotel: {
            key: 'cotel',
            category: 'gis',
            categoryLabel: 'Sistema GIS · Telecomunicaciones',
            title: 'Sistema GIS Cotel (SIGRC)',
            status: 'En Producción',
            role: 'Pasante en Ingeniería de Sistemas · Desarrollador GIS Full Stack',
            summary: 'Sistema de información geográfica para la gestión, georreferenciación y actualización en tiempo real de infraestructura de telecomunicaciones (postes, cables y empalmes de fibra óptica).',
            problem: 'La gestión de infraestructura de planta externa requería georreferenciar datos tabulares dispersos y unificar la consulta y actualización del estado técnico de postes, cables y empalmes en un entorno cartográfico compartido.',
            solution: 'Se estructuró una base de datos espacial en PostgreSQL/PostGIS conectada a GeoServer y a una aplicación web GIS en OpenLayers para consultar, editar atributos en sitio y administrar usuarios con exportación de reportes.',
            architecture: 'Capa de datos espaciales en PostgreSQL/PostGIS; preparación y análisis cartográfico en QGIS; publicación de capas mediante GeoServer (WMS/WFS); backend en Node.js y frontend web con OpenLayers, JavaScript y Bootstrap.',
            highlights: [
                'Georreferenciación e integración de datos tabulares y espaciales de planta externa.',
                'Visualización de capas de GeoServer (postes, cables, empalmes y zonas de trabajo).',
                'Alternancia de mapas base (OpenStreetMap, Esri World Imagery, CartoDB).',
                'Consulta y edición de atributos técnicos del poste (material, distrito, estado operativo).',
                'Gestión de usuarios por rol (administrador y editor) y exportación a PDF/Excel.'
            ],
            technologies: [
                'QGIS', 'GeoServer', 'PostgreSQL', 'PostGIS', 'Node.js',
                'JavaScript', 'OpenLayers', 'Bootstrap'
            ],
            images: [
                {
                    src: '/public/img/cotel/cotel1.png',
                    caption: 'Visor cartográfico de postes, cables y empalmes publicados desde GeoServer.'
                },
                {
                    src: '/public/img/cotel/cotel2.png',
                    caption: 'Formulario espacial para consulta y edición del estado técnico de postes.'
                },
                {
                    src: '/public/img/cotel/cotel3.png',
                    caption: 'Panel de gestión de usuarios con roles y exportación a PDF y Excel.'
                },
                {
                    src: '/public/img/cotel/cotel4.png',
                    caption: 'Pantalla de autenticación del sistema SIGRC.'
                }
            ]
        },
        ATT: {
            key: 'ATT',
            category: 'gis',
            categoryLabel: 'Sistema GIS · Monitoreo y Control',
            title: 'Sistema GIS ATT',
            status: 'En Producción',
            role: 'Desarrollador GIS Full Stack',
            summary: 'Plataforma web GIS orientada al análisis espacial, administración de capas cartográficas en GeoServer, auditoría de eventos y monitoreo de rendimiento de servicios geográficos.',
            problem: 'Se requería centralizar la administración de múltiples capas geográficas, supervisar el desempeño de los servicios WMS/WFS de GeoServer y mantener trazabilidad de sesiones y ediciones sobre los objetos espaciales.',
            solution: 'Se implementó una plataforma administrativa y cartográfica integrada que combina visor OpenLayers con herramientas de medición y edición junto a módulos de métricas, monitoreo en tiempo real y registros de auditoría.',
            architecture: 'Servidor cartográfico GeoServer conectado a base de datos espacial PostgreSQL/PostGIS, servicios web de gestión y monitoreo, y cliente cartográfico interactivo construido con OpenLayers.',
            highlights: [
                'Panel de resumen con inventario de capas GeoServer (línea, punto, polígono) y ediciones.',
                'Monitoreo del sistema con métricas de rendimiento de GeoServer y tiempos WMS/WFS.',
                'Módulo de registros del sistema y auditoría de accesos e intentos fallidos.',
                'Gestión de usuarios y permisos por rol (Administrador, Editor, Visor).',
                'Visor OpenLayers con control de opacidad de capas WMS, medición, búsqueda e identificación de atributos.'
            ],
            technologies: [
                'QGIS', 'GeoServer', 'PostgreSQL', 'PostGIS', 'OpenLayers',
                'WMS / WFS', 'JavaScript'
            ],
            images: [
                {
                    src: '/public/img/ATT/att1.png',
                    caption: 'Acceso seguro al sistema administrativo GIS.'
                },
                {
                    src: '/public/img/ATT/att2.png',
                    caption: 'Dashboard administrativo con conteo de capas GeoServer, ediciones y registros recientes.'
                },
                {
                    src: '/public/img/ATT/att3.png',
                    caption: 'Monitoreo en tiempo real de rendimiento de GeoServer y tiempos de respuesta WMS/WFS.'
                },
                {
                    src: '/public/img/ATT/att4.png',
                    caption: 'Bitácora de registros del sistema y eventos de seguridad exportables.'
                },
                {
                    src: '/public/img/ATT/att5.png',
                    caption: 'Administración de usuarios y roles (Administrador, Editor, Visor).'
                },
                {
                    src: '/public/img/ATT/att6.png',
                    caption: 'Visor cartográfico con control de opacidad de capas WMS y herramientas espaciales.'
                },
                {
                    src: '/public/img/ATT/att7.png',
                    caption: 'Inspección y edición de coordenadas y atributos alfanuméricos sobre el mapa.'
                }
            ]
        },
        sedes: {
            key: 'sedes',
            category: 'gis',
            categoryLabel: 'Sistema GIS · Salud Pública',
            title: 'Sistema GIS SEDES La Paz',
            status: 'En Producción',
            role: 'Desarrollador Full Stack GIS',
            summary: 'Sistema de información geográfica desarrollado para SEDES La Paz enfocado en la localización, filtrado territorial y consulta operativa de establecimientos de salud.',
            problem: 'Los equipos técnicos necesitaban ubicar y filtrar rápidamente centros de salud según red, municipio, nivel de atención y subsector para planificar muestreos y decisiones en campo.',
            solution: 'Se construyó un visor geográfico web ligero con búsqueda predictiva por nombre, filtros combinados multicriterio, vista satelital/callejera y enlace directo de navegación por coordenadas.',
            architecture: 'Base de datos PostgreSQL/PostGIS para almacenamiento georreferenciado, servicios web en Node.js, publicación de capas en GeoServer y cliente OpenLayers con cartografía OpenStreetMap y vista satelital.',
            highlights: [
                'Visualización geoespacial de establecimientos de salud sobre OpenStreetMap y capa satelital.',
                'Filtros combinados por Red, Municipio, Nivel y Subsector con búsqueda global.',
                'Buscador predictivo por nombre con centrado automático sobre el mapa.',
                'Consulta de ficha de establecimiento y enlace directo de ubicación en Google Maps.',
                'Gestión de perfil de usuario asociado a la red correspondiente.'
            ],
            technologies: [
                'QGIS', 'GeoServer', 'PostgreSQL', 'PostGIS', 'Node.js',
                'OpenLayers', 'OpenStreetMap'
            ],
            images: [
                {
                    src: '/public/img/sedes/sedes1.png',
                    caption: 'Mapa satelital de La Paz con selector de capas base y puntos de interés.'
                },
                {
                    src: '/public/img/sedes/sedes2.png',
                    caption: 'Popup de consulta rápida con red y nivel del establecimiento.'
                },
                {
                    src: '/public/img/sedes/sedes3.png',
                    caption: 'Buscador interactivo por nombre de centro de salud.'
                },
                {
                    src: '/public/img/sedes/sedes4.png',
                    caption: 'Localización de establecimiento sobre cartografía OpenStreetMap.'
                },
                {
                    src: '/public/img/sedes/sedes5.png',
                    caption: 'Consulta de coordenadas con acceso directo a Google Maps para navegación en campo.'
                },
                {
                    src: '/public/img/sedes/sedes6.png',
                    caption: 'Gestión de perfil de usuario por red de salud.'
                }
            ]
        }
    };

    global.PROJECTS_DATA = PROJECTS_DATA;
})(window);
