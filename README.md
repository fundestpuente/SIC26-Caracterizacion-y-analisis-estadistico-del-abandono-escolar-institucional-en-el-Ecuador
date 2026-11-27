
# SIC26 — Caracterización y Análisis Estadístico del Abandono Escolar Institucional en el Ecuador
Análisis estadístico exploratorio y dashboard interactivo sobre el abandono escolar en Ecuador (2009–2024)

Curso: Samsung Innovation Campus – Módulo de Python (Ecuador 2026)
Sección: EC...

---

## 👥 Integrantes del Grupo

- Samuel Villagomez
- Sebastián Lara
- Ainhoa Campoverde
- Anahí rojas
- María Fernanda Ramírez

---

## 📋 Descripción del Proyecto

Este proyecto tiene como objetivo caracterizar y analizar estadísticamente el abandono escolar institucional en el Ecuador, utilizando datos históricos del Registro Administrativo del Ministerio de Educación entre 2009 y 2024.

El análisis se centra en identificar patrones de deserción escolar según variables como región, nivel educativo, sostenimiento, género y año lectivo. Los resultados se presentan en un dashboard interactivo desarrollado en React + TypeScript.

El proyecto se estructura en dos fases:

1. **Análisis estadístico (Python / Jupyter Notebook):** Exploración, limpieza y visualización de los datos con Pandas, Matplotlib y Seaborn.
2. **Dashboard interactivo (React):** Presentación visual de los hallazgos para facilitar la exploración de la información de forma dinámica y accesible.

---

## ⚙️ Instrucciones de Instalación y Ejecución

### Requisitos

- Python 3.13+
- Librerías: incluidas en `requirements.txt`
- Jupyter Notebook o VS Code con la extensión de Jupyter
- Node.js 18+ y npm (para el dashboard React)

---

### 🗒️ Pasos de Ejecución

#### Análisis estadístico (Notebook)

1. Clonar el repositorio o ubicarte en la carpeta del proyecto:

```bash
git clone
```

2. Instalar dependencias:

```bash
pip install -r requirements.txt
```

3. Abrir el notebook principal:

```bash
jupyter notebook public/script/main.ipynb
```

o directamente desde VS Code con la extensión de Jupyter.

---

#### Dashboard React (Frontend)

1. Instalar dependencias:

```bash
npm install
```

2. Iniciar el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`.

---

## 📁 Estructura del Código (sugerida)

```
SIC26-AbandonoEscolar/
├── public/
│   ├── Input/                  # Archivos de datos
│   │   ├── registro-administrativo-historico_2009-2024-inicio.csv
│   │   └── registro-administrativo-historico_2009-2024-fin.csv
│   └── script/
│       └── main.ipynb          # Notebook principal del proyecto
├── src/                        # Código fuente del dashboard
│   ├── App.tsx
│   └── main.tsx
├── requirements.txt            # Dependencias del entorno Python
├── package.json
├── .gitignore
└── README.md
```

---

## ✅ Herramientas Implementadas

- Lenguaje: Python 3.13+
- Librerías principales: pandas, matplotlib, seaborn
- Frontend: React 19, TypeScript, Vite
- Otras herramientas: Jupyter Notebook / VS Code, Git + GitHub

---

## 🌱 Impacto del Proyecto

Este proyecto busca aportar evidencia cuantitativa sobre la problemática del abandono escolar en Ecuador, facilitando la identificación de grupos vulnerables y tendencias históricas que puedan orientar políticas educativas. La combinación de análisis estadístico riguroso con una visualización interactiva accesible permite comunicar los hallazgos a distintos tipos de audiencia.

---

## 🗺️ Próximos Pasos

- [ ] Completar el pipeline de análisis exploratorio en el notebook
- [ ] Calcular tasas de abandono por provincia, nivel educativo y año
- [ ] Generar visualizaciones con Seaborn: heatmaps, distribuciones, tendencias temporales
- [ ] Exportar datos procesados a JSON para consumo desde React
- [ ] Implementar gráficos interactivos en el dashboard (Recharts / Chart.js)
- [ ] Integrar filtros dinámicos por año, región y nivel educativo
- [ ] Documentar hallazgos estadísticos relevantes
