**Tecnologías implementadas:** Python 3.13+ (Pandas, Matplotlib, Seaborn, Jupyter Notebook) · React 19 · TypeScript · Vite 8 · MUI X Charts (`@mui/x-charts`) · Material UI · Tailwind CSS v4 · Lucide React · GeoJSON

# SIC26 — Caracterización y Análisis Estadístico del Abandono Escolar Institucional en el Ecuador
Análisis estadístico exploratorio y dashboard interactivo sobre el abandono escolar institucional (TAI) en el Ecuador (2009–2024).

Curso: Samsung Innovation Campus – Módulo de Python (Ecuador 2026)

---

## 👥 Integrantes del Grupo

- Samuel Villagomez
- Sebastián Lara
- Ainhoa Campoverde
- Anahí Rojas
- María Fernanda Ramírez

---

## 📋 Descripción del Proyecto

Este proyecto caracteriza y analiza estadísticamente el abandono escolar institucional en el Ecuador a partir de los Registros Administrativos Históricos del Ministerio de Educación (2009–2024).

El proyecto se estructura en dos fases integradas:

1. **Análisis estadístico y generación de datasets (Python / Jupyter Notebook):** Limpieza, validación de calidad (`reporte_calidad.csv`), cálculo de indicadores (TAI global, media, mediana, desviación estándar, tasa de promoción y RAD) y exportación de agregados y gráficos estadísticos en `public/Output/`.
2. **Dashboard interactivo (`Vista general` — React + TypeScript + MUI X Charts):** Panel de analítica educativa que consume archivos `.json` independientes desde `public/data/` para mostrar:
   - **Tarjetas KPI superiores:** Total de estudiantes (`4.187.377` en `2022-2023`), tasa promedio acumulada de deserción (`3,03 %`) y provincias monitoreadas (`24`).
   - **Panel izquierdo con cambio de vista sin recarga:**
     - **B1. Serie temporal:** Evolución histórica de la tasa de deserción anual (2013–2023) con gráfico de área/línea interactivo (`LineChart` de MUI X Charts) y badge de cierre (`1,88 %` en `2022-2023`).
     - **B2. Dispersión TAI:** Gráfico de dispersión (`ScatterChart` de MUI X Charts) comparando `TAI media` vs. `TAI mediana` por provincia, línea diagonal de referencia `Media = Mediana`, provincias con mayor brecha destacadas y guía lateral de lectura.
   - **Mapa temático derecho:** Mapa coroplético interactivo de las 24 provincias de Ecuador (incluido recuadro de Galápagos) en escala `YlOrRd`, con tooltip y selección por provincia.

---

## ⚙️ Instrucciones de Instalación y Ejecución

### Requisitos

- Python 3.13+ (con `pandas`, `matplotlib`, `seaborn` y Jupyter Notebook o VS Code)
- Node.js 18+ y npm

### 🗒️ Pasos de Ejecución

#### 1. Análisis estadístico (Notebook)

1. Abrir el notebook principal en `public/script/main.ipynb` con Jupyter Notebook o VS Code.
2. Ejecutar las celdas para regenerar los archivos procesados y gráficos estáticos en `public/Output/`.

#### 2. Dashboard React (Frontend)

1. Instalar dependencias:

```bash
npm install
```

2. Iniciar el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`.

3. Comandos adicionales de verificación y producción:

```bash
npm run build   # Compilación TypeScript + bundle de producción con Vite
npm run lint    # Verificación estática con ESLint
```

---

## 📁 Estructura del Proyecto

```
SIC26-Caracterizacion-y-analisis-estadistico-del-abandono-escolar-institucional-en-el-Ecuador/
├── public/
│   ├── Input/                         # Registros administrativos históricos (CSV)
│   ├── Output/                        # Agregados estadísticos (.json/.csv), guía de estilos y gráficos PNG/SVG
│   ├── data/                          # Datasets JSON independientes consumidos por el dashboard
│   │   ├── kpis.json
│   │   ├── desercion_historica.json
│   │   ├── dispersion_tai.json
│   │   └── mapa_provincias.json
│   └── script/
│       └── main.ipynb                 # Notebook principal de análisis estadístico
├── src/
│   ├── components/
│   │   ├── AnalyticsPanel.tsx         # Contenedor y selector de vistas B1 / B2
│   │   ├── DashboardHeader.tsx        # Encabezado ("Vista general / Pythoncitos | panel de control")
│   │   ├── EcuadorChoroplethMap.tsx   # Mapa coroplético interactivo de Ecuador (GeoJSON → SVG)
│   │   ├── KpiCardsRow.tsx            # Fila de 3 tarjetas de indicadores clave
│   │   ├── ScatterTaiPanel.tsx        # Vista B2: Dispersión TAI media vs. mediana (MUI X Charts)
│   │   └── TimeSeriesPanel.tsx        # Vista B1: Serie temporal histórica (MUI X Charts)
│   ├── services/
│   │   └── dashboardData.ts           # Carga paralela vía fetch de los 4 JSON
│   ├── types/
│   │   └── dashboard.ts               # Tipado estricto TypeScript para datos y GeoJSON
│   ├── App.tsx                        # Layout responsivo y estado principal
│   ├── index.css                      # Configuración de Tailwind CSS v4 y estilos base
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 🌱 Impacto del Proyecto

Este proyecto aporta evidencia cuantitativa sobre el abandono escolar institucional en el Ecuador, facilitando la identificación de provincias vulnerables, asimetrías territoriales y tendencias históricas que puedan orientar políticas educativas basadas en datos.

---

## 🗺️ Estado y Próximos Pasos

- [x] Completar el pipeline de limpieza, calidad y análisis exploratorio en `public/script/main.ipynb`
- [x] Calcular indicadores TAI y RAD por provincia, cantón, área, sostenimiento y período
- [x] Generar visualizaciones estadísticas estáticas (`public/Output/graficos/`) y guía de estilos
- [x] Exportar archivos `.json` independientes para el dashboard (`public/data/`)
- [x] Implementar el dashboard interactivo en React + TypeScript + MUI X Charts + Tailwind CSS (KPIs, vistas B1/B2 y mapa coroplético de Ecuador)
- [ ] Integrar filtros dinámicos adicionales por período, área (urbana/rural) y sostenimiento
- [ ] Documentar hallazgos estadísticos finales y conclusiones de política educativa
