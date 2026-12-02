import { ScatterChart as ScatterIcon, TrendingUp } from 'lucide-react';
import type {
  DesercionPeriodo,
  DispersionProvincia,
  VistaAnalisis,
} from '../types/dashboard';
import { ScatterTaiPanel } from './ScatterTaiPanel';
import { TimeSeriesPanel } from './TimeSeriesPanel';

interface AnalyticsPanelProps {
  vista: VistaAnalisis;
  onChangeVista: (vista: VistaAnalisis) => void;
  desercionHistorica: DesercionPeriodo[];
  dispersionTai: DispersionProvincia[];
}

export function AnalyticsPanel({
  vista,
  onChangeVista,
  desercionHistorica,
  dispersionTai,
}: AnalyticsPanelProps) {
  return (
    <div className="flex flex-col">
      {/* Contenedor principal blanco redondeado */}
      <section
        aria-label="Análisis interactivo de deserción escolar"
        className="min-h-[470px] rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] sm:p-6"
      >
        {vista === 'serie' ? (
          <TimeSeriesPanel data={desercionHistorica} />
        ) : (
          <ScatterTaiPanel data={dispersionTai} />
        )}
      </section>

      {/* Control de Vistas inferior (Tabs/Toggles) */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-1">
        <span className="text-xs font-medium text-slate-400">
          {vista === 'serie' ? 'Vista 1 de 2' : 'Vista 2 de 2'}
        </span>

        <div
          role="tablist"
          aria-label="Cambiar vista de análisis"
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1 shadow-xs"
        >
          <button
            type="button"
            role="tab"
            aria-selected={vista === 'serie'}
            onClick={() => onChangeVista('serie')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
              vista === 'serie'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <TrendingUp className="h-3.5 w-3.5" />
            B1. Serie temporal
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={vista === 'dispersion'}
            onClick={() => onChangeVista('dispersion')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
              vista === 'dispersion'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <ScatterIcon className="h-3.5 w-3.5" />
            B2. Dispersión TAI
          </button>
        </div>

        <div className="hidden w-16 sm:block" aria-hidden="true" />
      </div>
    </div>
  );
}
