import { useMemo, useState } from 'react';
import type {
  GeoPosition,
  MapaProvinciasGeoJSON,
  ProvinciaFeature,
  ProvinciaMapProperties,
} from '../types/dashboard';

interface EcuadorChoroplethMapProps {
  geoJson: MapaProvinciasGeoJSON;
  selectedCodigo?: string | null;
  onSelectProvincia?: (codigo: string | null) => void;
}

const SVG_WIDTH = 380;
const SVG_HEIGHT = 410;

// Bounding box de Ecuador continental
const CONT_BOUNDS = {
  minLon: -81.05,
  maxLon: -75.15,
  minLat: -5.08,
  maxLat: 1.5,
};

// Bounding box de Galápagos (recuadro superior izquierdo)
const GAL_BOUNDS = {
  minLon: -91.75,
  maxLon: -89.15,
  minLat: -1.45,
  maxLat: 0.45,
};

function projectPoint(
  [lon, lat]: GeoPosition,
  isGalapagos: boolean
): [number, number] {
  if (isGalapagos) {
    const boxX = 12;
    const boxY = 12;
    const boxW = 92;
    const boxH = 68;
    const x =
      boxX +
      ((lon - GAL_BOUNDS.minLon) / (GAL_BOUNDS.maxLon - GAL_BOUNDS.minLon)) *
        boxW;
    const y =
      boxY +
      ((GAL_BOUNDS.maxLat - lat) / (GAL_BOUNDS.maxLat - GAL_BOUNDS.minLat)) *
        boxH;
    return [x, y];
  }

  const padLeft = 24;
  const padRight = 14;
  const padTop = 14;
  const padBottom = 14;
  const drawW = SVG_WIDTH - padLeft - padRight;
  const drawH = SVG_HEIGHT - padTop - padBottom;

  const lonSpan = CONT_BOUNDS.maxLon - CONT_BOUNDS.minLon;
  const latSpan = CONT_BOUNDS.maxLat - CONT_BOUNDS.minLat;
  const scale = Math.min(drawW / lonSpan, drawH / latSpan);

  const offsetX = padLeft + (drawW - lonSpan * scale) / 2;
  const offsetY = padTop + (drawH - latSpan * scale) / 2;

  const x = offsetX + (lon - CONT_BOUNDS.minLon) * scale;
  const y = offsetY + (CONT_BOUNDS.maxLat - lat) * scale;
  return [x, y];
}

function ringToSvgPath(ring: GeoPosition[], isGalapagos: boolean): string {
  return (
    ring
      .map((pt, idx) => {
        const [x, y] = projectPoint(pt, isGalapagos);
        return `${idx === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ') + ' Z'
  );
}

function featureToSvgPath(feature: ProvinciaFeature): string {
  const isGalapagos = feature.properties.codigo === '20';
  if (feature.geometry.type === 'Polygon') {
    return feature.geometry.coordinates
      .map((ring) => ringToSvgPath(ring, isGalapagos))
      .join(' ');
  }
  return feature.geometry.coordinates
    .map((poly) =>
      poly.map((ring) => ringToSvgPath(ring, isGalapagos)).join(' ')
    )
    .join(' ');
}

function getChoroplethColor(tai: number): string {
  if (tai >= 5.0) return '#dc2626'; // Rojo crítico (Morona Santiago, Pastaza)
  if (tai >= 4.0) return '#ea580c'; // Naranja intenso (Esmeraldas, Zamora)
  if (tai >= 3.5) return '#f97316'; // Naranja medio-alto (Cañar, Orellana, Napo, Sucumbíos)
  if (tai >= 3.0) return '#fb923c'; // Naranja cálido (SD Tsáchilas, Loja, Los Ríos, El Oro, Chimborazo, Bolívar, Carchi, Guayas)
  if (tai >= 2.5) return '#fde047'; // Amarillo medio (Tungurahua, Cotopaxi, Manabí, Azuay)
  return '#fef08a'; // Amarillo claro (Pichincha, Imbabura, Santa Elena, Galápagos)
}

function getRiskBadgeClasses(nivel: ProvinciaMapProperties['nivel_riesgo']): string {
  switch (nivel) {
    case 'Crítico':
      return 'bg-red-50 text-red-700 ring-red-200';
    case 'Alto':
      return 'bg-orange-50 text-orange-700 ring-orange-200';
    case 'Moderado':
      return 'bg-amber-50 text-amber-700 ring-amber-200';
    case 'Bajo':
      return 'bg-emerald-50 text-emerald-700 ring-emerald-200';
  }
}

export function EcuadorChoroplethMap({
  geoJson,
  selectedCodigo,
  onSelectProvincia,
}: EcuadorChoroplethMapProps) {
  const [hoveredProv, setHoveredProv] = useState<ProvinciaMapProperties | null>(
    null
  );
  const [pointerPos, setPointerPos] = useState<{ x: number; y: number } | null>(
    null
  );

  const paths = useMemo(() => {
    return geoJson.features.map((feature) => ({
      feature,
      d: featureToSvgPath(feature),
      fill: getChoroplethColor(feature.properties.tai_global),
    }));
  }, [geoJson]);

  const topThree = useMemo(() => {
    return [...geoJson.features]
      .map((f) => f.properties)
      .sort((a, b) => b.tai_global - a.tai_global)
      .slice(0, 3);
  }, [geoJson]);

  const activeProv = useMemo(() => {
    if (hoveredProv) return hoveredProv;
    if (selectedCodigo) {
      return (
        geoJson.features.find((f) => f.properties.codigo === selectedCodigo)
          ?.properties ?? null
      );
    }
    return topThree[0] ?? null;
  }, [hoveredProv, selectedCodigo, geoJson, topThree]);

  return (
    <section
      aria-label="Mapa temático de abandono escolar en Ecuador"
      className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] sm:p-6"
    >
      {/* Título del mapa */}
      <div>
        <h2 className="text-base font-bold leading-snug tracking-tight text-slate-900">
          Provincias con mayor tasa de abandono escolar...
        </h2>
        <p className="mt-0.5 text-xs text-slate-500">
          Distribución territorial de TAI global (2009-2024) · Ecuador
        </p>
      </div>

      {/* Contenedor SVG del mapa de coropletas */}
      <div
        className="relative my-3 flex flex-1 items-center justify-center"
        onMouseLeave={() => {
          setHoveredProv(null);
          setPointerPos(null);
        }}
      >
        <svg
          viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
          className="h-auto max-h-[340px] w-full select-none"
          role="img"
          aria-label="Mapa coroplético de las 24 provincias de Ecuador"
        >
          {/* Marco de recuadro para Galápagos */}
          <rect
            x={8}
            y={8}
            width={100}
            height={76}
            rx={8}
            fill="#f8fafc"
            stroke="#cbd5e1"
            strokeWidth={1}
            strokeDasharray="3 3"
          />
          <text
            x={14}
            y={80}
            fontSize={8.5}
            fontWeight={600}
            fill="#64748b"
          >
            Galápagos
          </text>

          {/* Polígonos de las 24 provincias */}
          {paths.map(({ feature, d, fill }) => {
            const props = feature.properties;
            const isHovered = hoveredProv?.codigo === props.codigo;
            const isSelected = selectedCodigo === props.codigo;
            return (
              <path
                key={props.codigo}
                d={d}
                fill={fill}
                stroke={isHovered || isSelected ? '#0f172a' : '#475569'}
                strokeWidth={isHovered || isSelected ? 1.6 : 0.7}
                strokeLinejoin="round"
                className="cursor-pointer transition-colors duration-150"
                opacity={
                  hoveredProv && !isHovered ? 0.82 : 1
                }
                onMouseEnter={(e) => {
                  setHoveredProv(props);
                  const rect = e.currentTarget.ownerSVGElement?.getBoundingClientRect();
                  if (rect) {
                    setPointerPos({
                      x: e.clientX - rect.left,
                      y: e.clientY - rect.top,
                    });
                  }
                }}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.ownerSVGElement?.getBoundingClientRect();
                  if (rect) {
                    setPointerPos({
                      x: e.clientX - rect.left,
                      y: e.clientY - rect.top,
                    });
                  }
                }}
                onClick={() => {
                  if (!onSelectProvincia) return;
                  onSelectProvincia(
                    selectedCodigo === props.codigo ? null : props.codigo
                  );
                }}
              >
                <title>
                  {`${props.provincia}: ${props.tai_global.toFixed(2).replace('.', ',')} % TAI`}
                </title>
              </path>
            );
          })}
        </svg>

        {/* Tooltip flotante al pasar el cursor */}
        {hoveredProv && pointerPos && (
          <div
            className="pointer-events-none absolute z-20 w-52 rounded-xl border border-slate-200 bg-white/95 p-2.5 text-xs shadow-lg backdrop-blur-xs"
            style={{
              left: Math.min(Math.max(pointerPos.x + 12, 8), 160),
              top: Math.max(pointerPos.y - 76, 8),
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-slate-900">
                {hoveredProv.provincia}
              </span>
              <span
                className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ring-1 ${getRiskBadgeClasses(
                  hoveredProv.nivel_riesgo
                )}`}
              >
                {hoveredProv.nivel_riesgo}
              </span>
            </div>
            <div className="mt-1.5 space-y-0.5 text-[11px] text-slate-600 tabular-nums">
              <p className="flex justify-between">
                <span>TAI global:</span>
                <strong className="text-slate-900">
                  {hoveredProv.tai_global.toFixed(2).replace('.', ',')} %
                </strong>
              </p>
              <p className="flex justify-between">
                <span>Abandonos acum.:</span>
                <strong className="text-slate-900">
                  {hoveredProv.abandono.toLocaleString('es-EC')}
                </strong>
              </p>
              <p className="flex justify-between">
                <span>Ranking nacional:</span>
                <strong className="text-slate-900">
                  #{hoveredProv.ranking} de 24
                </strong>
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Escala de colores y tarjeta de detalle provincial */}
      <div className="space-y-3 border-t border-slate-100 pt-3">
        <div>
          <div className="mb-1 flex items-center justify-between text-[11px] font-medium text-slate-500">
            <span>Menor (1,5 %)</span>
            <span>Escala TAI (%)</span>
            <span>Mayor (6,1 %)</span>
          </div>
          <div className="grid h-2.5 grid-cols-5 overflow-hidden rounded-full border border-slate-200/70">
            <span className="bg-[#fef08a]" title="< 2,5 %" />
            <span className="bg-[#fde047]" title="2,5 % – 3,0 %" />
            <span className="bg-[#fb923c]" title="3,0 % – 3,5 %" />
            <span className="bg-[#ea580c]" title="3,5 % – 5,0 %" />
            <span className="bg-[#dc2626]" title="≥ 5,0 %" />
          </div>
        </div>

        {activeProv && (
          <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-slate-900">
                  #{activeProv.ranking} · {activeProv.provincia}
                </p>
                <p className="text-[11px] text-slate-500 tabular-nums">
                  {activeProv.n_instituciones.toLocaleString('es-EC')} inst. ·{' '}
                  {activeProv.abandono.toLocaleString('es-EC')} abandonos
                </p>
              </div>
              <div className="shrink-0 text-right">
                <span className="text-sm font-bold text-slate-900 tabular-nums">
                  {activeProv.tai_global.toFixed(2).replace('.', ',')} %
                </span>
                <p className="text-[10px] font-medium text-slate-500">
                  Riesgo {activeProv.nivel_riesgo.toLowerCase()}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
