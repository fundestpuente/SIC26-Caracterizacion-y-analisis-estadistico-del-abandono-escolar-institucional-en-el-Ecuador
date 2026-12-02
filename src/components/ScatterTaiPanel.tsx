import { ScatterChart } from '@mui/x-charts/ScatterChart';
import {
  useDrawingArea,
  useXScale,
  useYScale,
} from '@mui/x-charts/hooks';
import type { DispersionProvincia } from '../types/dashboard';

interface ScatterTaiPanelProps {
  data: DispersionProvincia[];
}

interface DiagonalAndLabelsProps {
  highlighted: DispersionProvincia[];
}

const LABEL_OFFSETS: Record<string, { dx: number; dy: number }> = {
  'Morona Santiago': { dx: 8, dy: -6 },
  Esmeraldas: { dx: 8, dy: -4 },
  Pastaza: { dx: 8, dy: 4 },
  Sucumbíos: { dx: 8, dy: -5 },
  Orellana: { dx: 8, dy: 11 },
};

function DiagonalReferenceAndLabels({ highlighted }: DiagonalAndLabelsProps) {
  const xScale = useXScale<'linear'>();
  const yScale = useYScale<'linear'>();
  const { left, top, width, height } = useDrawingArea();

  const maxDiag = 2.0;
  const x0 = xScale(0);
  const y0 = yScale(0);
  const x1 = xScale(maxDiag);
  const y1 = yScale(maxDiag);

  return (
    <g pointerEvents="none">
      <defs>
        <clipPath id="scatter-plot-clip">
          <rect x={left} y={top} width={width} height={height} />
        </clipPath>
      </defs>
      {x0 !== undefined &&
        y0 !== undefined &&
        x1 !== undefined &&
        y1 !== undefined && (
          <g clipPath="url(#scatter-plot-clip)">
            <line
              x1={x0}
              y1={y0}
              x2={x1}
              y2={y1}
              stroke="#94a3b8"
              strokeWidth={1.5}
              strokeDasharray="5 4"
            />
            <text
              x={x1 - 4}
              y={y1 - 8}
              textAnchor="end"
              fill="#64748b"
              fontSize={10}
              fontWeight={500}
            >
              Media = Mediana
            </text>
          </g>
        )}

      {highlighted.map((prov) => {
        const cx = xScale(prov.mediana);
        const cy = yScale(prov.media);
        if (cx === undefined || cy === undefined) return null;
        const offset = LABEL_OFFSETS[prov.provincia] ?? { dx: 8, dy: 4 };
        return (
          <text
            key={prov.codigo}
            x={cx + offset.dx}
            y={cy + offset.dy}
            fill="#b91c1c"
            fontSize={10.5}
            fontWeight={600}
          >
            {prov.provincia}
          </text>
        );
      })}
    </g>
  );
}

export function ScatterTaiPanel({ data }: ScatterTaiPanelProps) {
  const basePoints = data.filter((d) => !d.destacado);
  const highlightedPoints = data.filter((d) => d.destacado);
  const byId = new Map<string, DispersionProvincia>(
    data.map((d) => [d.codigo, d])
  );

  return (
    <div className="flex h-full flex-col justify-between">
      {/* Encabezado del panel B2 */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold tracking-wider text-slate-600 uppercase">
            Ecuador | Educación
          </span>
          <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-[22px]">
            Dispersión de TAI: media vs. mediana
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Tasa de abandono institucional · Por provincia · Datos consolidados
            (24 provincias)
          </p>
        </div>

        <span className="inline-flex shrink-0 items-center rounded-md bg-amber-50 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-amber-700 uppercase ring-1 ring-amber-200/80">
          MINEDUC · 2009-2024
        </span>
      </div>

      {/* Cuerpo dividido: Scatter Plot a la izquierda + Panel explicativo a la derecha */}
      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="mb-1 text-xs font-medium text-slate-500">
            TAI media (%)
          </p>
          <div className="h-[260px] w-full">
            <ScatterChart
              xAxis={[
                {
                  min: 0,
                  max: 2.0,
                  label: 'TAI mediana (%)',
                  labelStyle: { fontSize: 11, fill: '#64748b' },
                  tickLabelStyle: { fontSize: 11, fill: '#64748b' },
                  valueFormatter: (val: number | null) =>
                    val === null ? '' : `${val.toFixed(1).replace('.', ',')} %`,
                },
              ]}
              yAxis={[
                {
                  min: 0,
                  max: 6.8,
                  width: 44,
                  tickLabelStyle: { fontSize: 11, fill: '#64748b' },
                  valueFormatter: (val: number | null) =>
                    val === null ? '' : `${val.toFixed(0)} %`,
                },
              ]}
              series={[
                {
                  id: 'provincias-base',
                  label: 'Provincia',
                  color: '#334155',
                  markerSize: 4.5,
                  data: basePoints.map((d) => ({
                    id: d.codigo,
                    x: d.mediana,
                    y: d.media,
                  })),
                  valueFormatter: (item) => {
                    if (!item || item.id === undefined) return '';
                    const p = byId.get(String(item.id));
                    if (!p) return '';
                    return `${p.provincia}: Media ${p.media.toFixed(2).replace('.', ',')} % · Mediana ${p.mediana.toFixed(2).replace('.', ',')} %`;
                  },
                },
                {
                  id: 'provincias-asimetria',
                  label: 'Alta brecha',
                  color: '#E4572E',
                  markerSize: 5.5,
                  data: highlightedPoints.map((d) => ({
                    id: d.codigo,
                    x: d.mediana,
                    y: d.media,
                  })),
                  valueFormatter: (item) => {
                    if (!item || item.id === undefined) return '';
                    const p = byId.get(String(item.id));
                    if (!p) return '';
                    return `${p.provincia}: Media ${p.media.toFixed(2).replace('.', ',')} % · Mediana ${p.mediana.toFixed(2).replace('.', ',')} % (brecha ${p.brecha.toFixed(2).replace('.', ',')} pp)`;
                  },
                },
              ]}
              grid={{ horizontal: true, vertical: true }}
              hideLegend
              margin={{ top: 16, right: 20, bottom: 38, left: 4 }}
              sx={{
                '& .MuiChartsGrid-line': {
                  stroke: '#e2e8f0',
                  strokeDasharray: '3 3',
                },
                '& .MuiChartsAxis-line': {
                  stroke: '#cbd5e1',
                },
                '& .MuiChartsAxis-tick': {
                  stroke: '#cbd5e1',
                },
              }}
            >
              <DiagonalReferenceAndLabels highlighted={highlightedPoints} />
            </ScatterChart>
          </div>

          {/* Leyenda inferior del gráfico */}
          <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[11px] text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block w-4 border-t-2 border-dashed border-slate-400" />
              Media = mediana (referencia)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
              Provincia
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#E4572E]" />
              Mayor brecha media-mediana
            </span>
          </div>
        </div>

        {/* Panel explicativo lateral */}
        <aside className="flex flex-col justify-between rounded-xl border border-slate-200/90 bg-slate-50/80 p-4 lg:col-span-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Cómo leer la dispersión
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Cada punto representa una provincia del Ecuador.
            </p>

            <ul className="mt-3 space-y-2 text-xs text-slate-700">
              <li className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-slate-700" />
                <span>Provincia monitoreada</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#E4572E]" />
                <span>Brecha ≥ 4,0 pp (alta asimetría)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="inline-block w-3.5 shrink-0 border-t-2 border-dashed border-slate-400" />
                <span>Media = Mediana</span>
              </li>
            </ul>

            <div className="mt-4 border-t border-slate-200 pt-3">
              <p className="text-xs font-semibold text-slate-800">
                Encima de la diagonal: media &gt; mediana
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Una brecha mayor indica asimetría positiva: la mayoría de
                instituciones tiene abandono cercano a cero, pero pocos planteles
                concentran tasas elevadas.
              </p>
            </div>
          </div>
        </aside>
      </div>

      {/* Nota al pie */}
      <footer className="mt-3 border-t border-slate-100 pt-3 text-[11px] leading-relaxed text-slate-400">
        <p>
          En ejes: TAI = tasa de abandono institucional. · Eje Y = media; eje X
          = mediana.
        </p>
        <p>
          Fuente: Ministerio de Educación · Registro Administrativo Histórico
          (2009-2024).
        </p>
      </footer>
    </div>
  );
}
