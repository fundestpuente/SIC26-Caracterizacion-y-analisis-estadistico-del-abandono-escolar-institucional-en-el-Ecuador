# SIC26 — Caracterización y Análisis Estadístico del Abandono Escolar Institucional en el Ecuador
Análisis estadístico exploratorio y dashboard interactivo sobre el abandono escolar institucional (TAI) en el Ecuador (2009–2024).

Curso: Samsung Innovation Campus – Módulo de Python (Ecuador 2026)
Sección: EC-B

---

## 🛠️ Tecnologías Utilizadas

### Análisis Estadístico y Ciencia de Datos
![Python](https://img.shields.io/badge/Python_3.13+-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Pandas](https://img.shields.io/badge/Pandas-150458?style=for-the-badge&logo=pandas&logoColor=white)
![Jupyter](https://img.shields.io/badge/Jupyter_Notebook-F37626?style=for-the-badge&logo=jupyter&logoColor=white)
![Matplotlib & Seaborn](https://img.shields.io/badge/Matplotlib_%26_Seaborn-11557C?style=for-the-badge&logo=python&logoColor=white)

### Frontend y Visualización Interactiva
![React](https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Material UI & X Charts](https://img.shields.io/badge/Material_UI_%26_X_Charts-007FFF?style=for-the-badge&logo=mui&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Lucide React](https://img.shields.io/badge/Lucide_React-F56565?style=for-the-badge&logo=lucide&logoColor=white)
![GeoJSON](https://img.shields.io/badge/GeoJSON-000000?style=for-the-badge&logo=json&logoColor=white)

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

