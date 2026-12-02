import { MapPin, School, TrendingDown, Users } from 'lucide-react';
import type { KpiIconName, KpiItem } from '../types/dashboard';

interface KpiCardsRowProps {
  kpis: KpiItem[];
}

function renderKpiIcon(icon: KpiIconName) {
  const iconProps = { className: 'h-4 w-4 text-slate-600', strokeWidth: 1.9 };
  switch (icon) {
    case 'users':
      return <Users {...iconProps} />;
    case 'trending-down':
      return <TrendingDown {...iconProps} />;
    case 'map-pin':
      return <MapPin {...iconProps} />;
    case 'school':
      return <School {...iconProps} />;
  }
}

export function KpiCardsRow({ kpis }: KpiCardsRowProps) {
  return (
    <section
      aria-label="Indicadores clave"
      className="mb-5 grid grid-cols-1 gap-4 md:grid-cols-3"
    >
      {kpis.map((kpi) => (
        <article
          key={kpi.id}
          className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-shadow hover:shadow-sm"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50/80">
            {renderKpiIcon(kpi.icono)}
          </div>
          <h2 className="mt-3 text-[13px] font-medium text-slate-500">
            {kpi.titulo}
          </h2>
          <p className="mt-1 text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
            {kpi.valor}
          </p>
          <p className="mt-1.5 text-xs text-slate-400">{kpi.subtitulo}</p>
        </article>
      ))}
    </section>
  );
}
