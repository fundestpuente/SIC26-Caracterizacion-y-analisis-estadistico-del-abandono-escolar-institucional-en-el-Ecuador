import { LineChart } from '@mui/x-charts/LineChart';
import { useDrawingArea, useXScale, useYScale } from '@mui/x-charts/hooks';
import type { DesercionPeriodo } from '../types/dashboard';

interface TimeSeriesPanelProps {
  data: DesercionPeriodo[];
}

interface PointValueLabelsProps {
  data: DesercionPeriodo[];
}

function formatPct(val: number): string {
  return `${val.toFixed(2).replace('.', ',')} %`;
}

function PointValueLabels({ data }: PointValueLabelsProps) {
  const xScale = useXScale<'point'>();
  const yScale = useYScale<'linear'>();
  const { top } = useDrawingArea();

  return (
    <g pointerEvents="none">
      {data.map((item) => {
        const x = xScale(item.etiqueta);
        const y = yScale(item.tasa);
        if (x === undefined || y === undefined) return null;
        const labelY = Math.max(top + 12, y - 12);
        return (
          <text
            key={item.periodo}
            x={x}
            y={labelY}
            textAnchor="middle"
            fill="#1e3a8a"
            fontSize={11}
            fontWeight={600}
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            {formatPct(item.tasa)}
          </text>
        );
      })}
    </g>
  );
}

export function TimeSeriesPanel({ data }: TimeSeriesPanelProps) {
  const first = data[0];
  const latest = data[data.length - 1];
  const delta = latest && first ? latest.tasa - first.tasa : 0;
  const deltaFormatted = `${delta > 0 ? '+' : ''}${delta.toFixed(2).replace('.', ',')} pp`;

  return (
    <div className="flex h-full flex-col justify-between">
      {/* Encabezado del panel */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold tracking-wider text-slate-600 uppercase">
            Ecuador | Educación
          </span>
          <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-[22px]">
            Deserción escolar en Ecuador
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Tasa de deserción escolar anual (12-17 años) entre 2013 y 2023
          </p>
        </div>

        {/* Badge flotante destacado en la esquina derecha */}
        {latest && (
          <div className="shrink-0 rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow-sm">
            <div className="flex items-center gap-2.5">
              <span className="text-2xl font-bold tracking-tight text-slate-900 tabular-nums">
                {formatPct(latest.tasa)}
              </span>
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600 tabular-nums">
                {latest.periodo}
              </span>
            </div>
            {first && (
              <p className="mt-0.5 text-[11px] font-semibold text-orange-600 tabular-nums">
                {deltaFormatted} respecto a {first.periodo}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Gráfico de área/línea interactivo con MUI X Charts */}
      <div className="mt-5">
        <p className="mb-1 text-xs font-medium text-slate-500">
          Estudiantes que abandonan (%)
        </p>
        <div className="h-[290px] w-full">
          <LineChart
            xAxis={[
              {
                scaleType: 'point',
                data: data.map((d) => d.etiqueta),
                tickLabelStyle: {
                  fontSize: 11,
                  fill: '#64748b',
                },
                valueFormatter: (value: string, context) => {
                  if (context.location === 'tooltip') {
                    const match = data.find((d) => d.etiqueta === value);
                    return match ? `Periodo ${match.periodo}` : value;
                  }
                  return value;
                },
              },
            ]}
            yAxis={[
              {
                min: 0,
                max: 4.8,
                width: 44,
                tickNumber: 5,
                tickLabelStyle: {
                  fontSize: 11,
                  fill: '#64748b',
                },
                valueFormatter: (val: number | null) =>
                  val === null ? '' : `${val.toFixed(0)} %`,
              },
            ]}
            series={[
              {
                id: 'desercion-serie',
                data: data.map((d) => d.tasa),
                label: 'Tasa de deserción',
                area: true,
                showMark: true,
                curve: 'linear',
                color: '#2563eb',
                valueFormatter: (val: number | null) =>
                  val === null ? '' : formatPct(val),
              },
            ]}
            grid={{ horizontal: true }}
            hideLegend
            margin={{ top: 28, right: 20, bottom: 28, left: 4 }}
            sx={{
              '& .MuiAreaElement-root': {
                fill: 'url(#desercionAreaGradient)',
              },
              '& .MuiLineElement-root': {
                strokeWidth: 2.5,
                stroke: '#2563eb',
              },
              '& .MuiMarkElement-root': {
                fill: '#1d4ed8',
                stroke: '#ffffff',
                strokeWidth: 2,
                scale: '0.85',
              },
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
            <defs>
              <linearGradient
                id="desercionAreaGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#2563eb" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <PointValueLabels data={data} />
          </LineChart>
        </div>
      </div>

      {/* Nota al pie con fuente de datos */}
      <footer className="mt-2 border-t border-slate-100 pt-3 text-[11px] leading-relaxed text-slate-400">
        <p>
          Cada punto corresponde a un año lectivo (p. ej., 13-14 = 2013-2014).
        </p>
        <p>
          Fuente: INEC / Ministerio de Educación · Registro Administrativo
          Histórico (TAI nacional).
        </p>
      </footer>
    </div>
  );
}
