import { useEffect, useState } from 'react';
import { AnalyticsPanel } from './components/AnalyticsPanel';
import { DashboardHeader } from './components/DashboardHeader';
import { EcuadorChoroplethMap } from './components/EcuadorChoroplethMap';
import { KpiCardsRow } from './components/KpiCardsRow';
import { loadDashboardData } from './services/dashboardData';
import type { DashboardDataset, VistaAnalisis } from './types/dashboard';

export function App() {
  const [dataset, setDataset] = useState<DashboardDataset | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [vista, setVista] = useState<VistaAnalisis>('serie');
  const [selectedProvincia, setSelectedProvincia] = useState<string | null>(
    null
  );

  useEffect(() => {
    let active = true;
    loadDashboardData()
      .then((data) => {
        if (active) {
          setDataset(data);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : 'Error inesperado al cargar los datos.'
          );
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <main className="mx-auto max-w-[1360px] px-4 py-6 sm:px-6 lg:px-8">
        <DashboardHeader
          titulo="Vista general"
          subtitulo="Pythoncitos | panel de control"
        />

        {error && (
          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-800"
          >
            <p className="font-semibold">No se pudieron cargar los datos del panel</p>
            <p className="mt-1 text-red-700">{error}</p>
          </div>
        )}

        {!dataset && !error && (
          <div className="space-y-5" aria-busy="true" aria-label="Cargando panel">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {[0, 1, 2].map((idx) => (
                <div
                  key={idx}
                  className="h-36 animate-pulse rounded-2xl border border-slate-200 bg-white p-5"
                />
              ))}
            </div>
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="h-[470px] animate-pulse rounded-2xl border border-slate-200 bg-white lg:col-span-8" />
              <div className="h-[470px] animate-pulse rounded-2xl border border-slate-200 bg-white lg:col-span-4" />
            </div>
          </div>
        )}

        {dataset && (
          <>
            <KpiCardsRow kpis={dataset.kpis} />

            <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <AnalyticsPanel
                  vista={vista}
                  onChangeVista={setVista}
                  desercionHistorica={dataset.desercionHistorica}
                  dispersionTai={dataset.dispersionTai}
                />
              </div>

              <div className="lg:col-span-4">
                <EcuadorChoroplethMap
                  geoJson={dataset.mapaProvincias}
                  selectedCodigo={selectedProvincia}
                  onSelectProvincia={setSelectedProvincia}
                />
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default App;
