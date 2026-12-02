export type KpiIconName = 'users' | 'trending-down' | 'map-pin' | 'school';

export interface KpiItem {
  id: string;
  titulo: string;
  valor: string;
  valorNumerico: number;
  subtitulo: string;
  icono: KpiIconName;
}

export interface DesercionPeriodo {
  periodo: string;
  etiqueta: string;
  tasa: number;
  estudiantes_inicio: number;
  estudiantes_fin: number;
  abandono: number;
  instituciones: number;
}

export interface DispersionProvincia {
  codigo: string;
  provincia: string;
  media: number;
  mediana: number;
  brecha: number;
  tai_global: number;
  estudiantes_fin: number;
  abandono: number;
  destacado: boolean;
}

export type NivelRiesgo = 'Crítico' | 'Alto' | 'Moderado' | 'Bajo';

export interface ProvinciaMapProperties {
  codigo: string;
  provincia: string;
  tai_global: number;
  tai_media: number;
  tai_mediana: number;
  abandono: number;
  estudiantes_fin: number;
  n_instituciones: number;
  ranking: number;
  nivel_riesgo: NivelRiesgo;
}

export type GeoPosition = [number, number];

export interface PolygonGeometry {
  type: 'Polygon';
  coordinates: GeoPosition[][];
}

export interface MultiPolygonGeometry {
  type: 'MultiPolygon';
  coordinates: GeoPosition[][][];
}

export interface ProvinciaFeature {
  type: 'Feature';
  properties: ProvinciaMapProperties;
  geometry: PolygonGeometry | MultiPolygonGeometry;
}

export interface MapaProvinciasGeoJSON {
  type: 'FeatureCollection';
  features: ProvinciaFeature[];
}

export type VistaAnalisis = 'serie' | 'dispersion';

export interface DashboardDataset {
  kpis: KpiItem[];
  desercionHistorica: DesercionPeriodo[];
  dispersionTai: DispersionProvincia[];
  mapaProvincias: MapaProvinciasGeoJSON;
}
