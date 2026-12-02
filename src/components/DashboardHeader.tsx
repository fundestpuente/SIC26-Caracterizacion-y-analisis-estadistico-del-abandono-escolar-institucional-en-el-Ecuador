interface DashboardHeaderProps {
  titulo?: string;
  subtitulo?: string;
}

export function DashboardHeader({
  titulo = 'Vista general',
  subtitulo = 'Pythoncitos | panel de control',
}: DashboardHeaderProps) {
  return (
    <header className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[26px]">
          {titulo}
        </h1>
        <p className="mt-0.5 text-sm font-medium text-slate-500">
          {subtitulo}
        </p>
      </div>
    </header>
  );
}
