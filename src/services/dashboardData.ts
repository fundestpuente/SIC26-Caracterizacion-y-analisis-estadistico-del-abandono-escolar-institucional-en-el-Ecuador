import type {
  DashboardDataset,
  DesercionPeriodo,
  DispersionProvincia,
  KpiItem,
  MapaProvinciasGeoJSON,
} from '../types/dashboard';

async function fetchJson<T>(path: string): Promise<T> {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`No se pudo cargar ${path} (HTTP ${response.status})`);
  }
  return response.json() as Promise<T>;
}

/**
 * Carga en paralelo los cuatro archivos JSON independientes del dashboard.
 */
export async function loadDashboardData(): Promise<DashboardDataset> {
  const baseUrl = import.meta.env.BASE_URL;
  const [kpis, desercionHistorica, dispersionTai, mapaProvincias] =
    await Promise.all([
      fetchJson<KpiItem[]>(`${baseUrl}data/kpis.json`),
      fetchJson<DesercionPeriodo[]>(`${baseUrl}data/desercion_historica.json`),
      fetchJson<DispersionProvincia[]>(`${baseUrl}data/dispersion_tai.json`),
      fetchJson<MapaProvinciasGeoJSON>(`${baseUrl}data/mapa_provincias.json`),
    ]);

  return {
    kpis,
    desercionHistorica,
    dispersionTai,
    mapaProvincias,
  };
}
