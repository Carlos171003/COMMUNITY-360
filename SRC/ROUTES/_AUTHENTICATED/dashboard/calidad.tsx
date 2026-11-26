import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { getAnalytics } from "@/lib/api-client";
import { Kpi, Panel } from "@/components/dash/charts";
import { PaginationControls, usePagination } from "@/components/dash/pagination";
import { AnimatedBar, AnimatedNumber } from "@/components/dash/dashboard-animations";

export const Route = createFileRoute("/_AUTHENTICATED/dashboard/calidad")({ component: QualityPage });

function QualityPage() {
  const { data, isLoading, error } = useQuery({ queryKey: ["analytics"], queryFn: getAnalytics, refetchInterval: 30_000 });
  const runs = data?.bitacora ?? [];
  const rejected = data?.cuarentena ?? [];
  const runsPage = usePagination(runs);
  const rejectedPage = usePagination(rejected);
  const received = runs.reduce((sum, run) => sum + (run.recibidos ?? 0), 0);
  const accepted = runs.reduce((sum, run) => sum + (run.aceptados ?? 0), 0);
  const rejectedFromRuns = runs.reduce((sum, run) => sum + (run.rechazados ?? 0), 0);
  const knownTotal = accepted + rejectedFromRuns;
  const acceptedPct = knownTotal ? (accepted / knownTotal) * 100 : 0;
  const rejectedPct = knownTotal ? (rejectedFromRuns / knownTotal) * 100 : 0;
  const reasons = new Map<string, number>();
  for (const item of rejected) reasons.set(item.motivo, (reasons.get(item.motivo) ?? 0) + 1);
  const reasonRows = [...reasons].map(([nombre, valor]) => ({ nombre, valor })).sort((a, b) => b.valor - a.valor);

  return (
    <section className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Calidad de datos</h1>
        <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-positive" />
          Trazabilidad disponible en la bitácora ETL y cuarentena.
        </p>
      </header>

      {error && <p role="alert" className="rounded-md border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">No se pudo consultar la bitácora: {error.message}</p>}

      <section aria-label="Indicadores de calidad ETL" className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi label="Recibidos (ETL)" value={isLoading ? "—" : received} />
        <Kpi label="Aceptados" value={isLoading ? "—" : accepted} suffix={knownTotal ? ` · ${acceptedPct.toFixed(1)}%` : ""} tone="positive" />
        <Kpi label="Rechazados" value={isLoading ? "—" : rejectedFromRuns} suffix={knownTotal ? ` · ${rejectedPct.toFixed(1)}%` : ""} tone="destructive" />
        <Kpi label="Cuarentena total" value={isLoading ? "—" : data?.cuarentena_total ?? 0} tone="accent" />
      </section>

      <Panel title="Rechazos recientes por motivo" hint="Registros en cuarentena">
        {reasonRows.length ? <ReasonBreakdown rows={reasonRows} /> : <div className="flex min-h-40 items-center justify-center text-sm text-muted-foreground">{isLoading ? "Cargando rechazos…" : "No hay rechazos recientes en cuarentena."}</div>}
      </Panel>

      <Panel title="Historial ETL" hint={`${runs.length} ejecuciones`}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead><tr className="border-b text-xs uppercase tracking-wide text-muted-foreground">
              <th scope="col" className="py-3 pr-4 font-medium">Fecha</th>
              <th scope="col" className="px-4 py-3 font-medium">Etapa</th>
              <th scope="col" className="px-4 py-3 font-medium">Archivo</th>
              <th scope="col" className="px-4 py-3 text-right font-medium">Recibidos</th>
              <th scope="col" className="px-4 py-3 text-right font-medium">Aceptados</th>
              <th scope="col" className="py-3 pl-4 text-right font-medium">Rechazados</th>
            </tr></thead>
            <tbody className="divide-y divide-border">
              {runsPage.rows.map((run) => <tr key={run.id} className="transition-colors hover:bg-muted/40">
                <td className="whitespace-nowrap py-3 pr-4 text-xs text-muted-foreground tabular-nums">{formatDate(run.createdAt)}</td>
                <td className="px-4 py-3 font-mono text-xs">{run.etapa}</td>
                <td className="max-w-[260px] truncate px-4 py-3 font-mono text-xs text-muted-foreground" title={run.archivo ?? undefined}>{run.archivo ?? "—"}</td>
                <td className="px-4 py-3 text-right font-mono tabular-nums">{formatCount(run.recibidos)}</td>
                <td className="px-4 py-3 text-right font-mono text-positive tabular-nums">{formatCount(run.aceptados)}</td>
                <td className="py-3 pl-4 text-right"><CountBadge value={run.rechazados} /></td>
              </tr>)}
              {!runs.length && <tr><td colSpan={6} className="py-10 text-center text-muted-foreground">{isLoading ? "Cargando historial ETL…" : "No hay ejecuciones registradas en la bitácora ETL."}</td></tr>}
            </tbody>
          </table>
        </div>
        <PaginationControls page={runsPage.page} pageCount={runsPage.pageCount} total={runsPage.total} onPageChange={runsPage.setPage} />
      </Panel>

      <Panel title="Registros en cuarentena" hint={`${rejected.length} registros recientes`}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead><tr className="border-b text-xs uppercase tracking-wide text-muted-foreground">
              <th scope="col" className="py-3 pr-4 font-medium">Interacción</th>
              <th scope="col" className="px-4 py-3 font-medium">Motivo</th>
              <th scope="col" className="py-3 pl-4 text-right font-medium">Fecha</th>
            </tr></thead>
            <tbody className="divide-y divide-border">
              {rejectedPage.rows.map((item, index) => <tr key={`${item.id_interaccion}-${item.createdAt}-${index}`} className="transition-colors hover:bg-muted/40">
                <td className="py-3 pr-4 font-mono text-xs tabular-nums">{item.id_interaccion}</td>
                <td className="px-4 py-3"><span className="inline-flex rounded-full bg-destructive/10 px-2.5 py-1 font-mono text-[10px] text-destructive">{item.motivo}</span></td>
                <td className="whitespace-nowrap py-3 pl-4 text-right text-xs text-muted-foreground tabular-nums">{formatDate(item.createdAt)}</td>
              </tr>)}
              {!rejected.length && <tr><td colSpan={3} className="py-10 text-center text-muted-foreground">{isLoading ? "Cargando cuarentena…" : "Sin rechazos recientes."}</td></tr>}
            </tbody>
          </table>
        </div>
        <PaginationControls page={rejectedPage.page} pageCount={rejectedPage.pageCount} total={rejectedPage.total} onPageChange={rejectedPage.setPage} />
      </Panel>
    </section>
  );
}

function ReasonBreakdown({ rows }: { rows: { nombre: string; valor: number }[] }) {
  const max = Math.max(1, ...rows.map((row) => row.valor));
  return <div className="space-y-4">
    {rows.slice(0, 8).map((row, index) => <div key={row.nombre} className="grid grid-cols-12 items-center gap-3">
      <span className="col-span-4 truncate text-right font-mono text-xs text-muted-foreground" title={row.nombre}>{row.nombre}</span>
      <div className="col-span-7 h-7 overflow-hidden rounded-sm bg-muted/60" role="meter" aria-label={row.nombre} aria-valuemin={0} aria-valuemax={max} aria-valuenow={row.valor}>
        <AnimatedBar direction="horizontal" percent={Math.max(3, (row.valor / max) * 100)} color="var(--destructive)" delay={Math.min(index * 55, 350)} className="h-full rounded-sm" />
      </div>
      <span className="col-span-1 text-right font-mono text-xs font-medium text-destructive tabular-nums"><AnimatedNumber value={row.valor} duration={700} /></span>
    </div>)}
    <div className="grid grid-cols-12 gap-3 border-t pt-2 text-[10px] text-muted-foreground">
      <span className="col-span-4" /><span className="col-span-7 flex justify-between font-mono"><span>0</span><span>{Math.round(max / 3)}</span><span>{Math.round((max * 2) / 3)}</span><span>{max}</span></span><span />
    </div>
  </div>;
}

function CountBadge({ value }: { value: number | null }) {
  const count = value ?? 0;
  return count > 0
    ? <span className="inline-flex rounded-full bg-destructive/10 px-2.5 py-1 font-mono text-xs text-destructive tabular-nums">{count}</span>
    : <span className="font-mono text-xs text-muted-foreground tabular-nums">{value == null ? "—" : count}</span>;
}

function formatCount(value: number | null) {
  return value == null ? "—" : new Intl.NumberFormat("es-MX").format(value);
}

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat("es-MX", { dateStyle: "medium", timeStyle: "short", timeZone: "America/Mexico_City" }).format(date);
}
