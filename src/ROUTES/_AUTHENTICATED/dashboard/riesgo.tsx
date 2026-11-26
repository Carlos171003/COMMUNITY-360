import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { getAnalytics } from "@/lib/api-client";
import { Kpi, Panel } from "@/components/dash/charts";
import { PaginationControls, usePagination } from "@/components/dash/pagination";
import { AnimatedBar, AnimatedNumber } from "@/components/dash/dashboard-animations";

export const Route = createFileRoute("/_AUTHENTICATED/dashboard/riesgo")({ component: RiskPage });

const PLATFORM_COLORS: Record<string, string> = {
  facebook: "var(--chart-6)", discord: "var(--chart-2)", telegram: "var(--chart-1)",
  instagram: "var(--chart-4)", "twitter/x": "var(--chart-5)", twitter: "var(--chart-5)", x: "var(--chart-5)",
  tiktok: "var(--chart-3)",
};

function RiskPage() {
  const { data, isLoading, error } = useQuery({ queryKey: ["analytics"], queryFn: getAnalytics, refetchInterval: 30_000 });
  const users = data?.usuarios ?? [];
  const risk = users.filter((user) => user.estatus === "en_riesgo");
  const inactive = users.filter((user) => user.estatus === "inactivo");
  const active = users.filter((user) => user.estatus === "activo");
  const attention = [...risk, ...inactive].sort((a, b) => {
    if (a.estatus !== b.estatus) return a.estatus === "en_riesgo" ? -1 : 1;
    return (a.ultima_actividad ?? "").localeCompare(b.ultima_actividad ?? "");
  });
  const pagination = usePagination(attention);
  const platformCounts = new Map<string, number>();
  for (const user of risk) {
    const name = user.plataforma_principal?.trim() || "Sin plataforma";
    platformCounts.set(name, (platformCounts.get(name) ?? 0) + 1);
  }
  const platformData = [...platformCounts].map(([nombre, valor]) => ({ nombre, valor })).sort((a, b) => b.valor - a.valor);
  const percentAtRisk = users.length ? (risk.length / users.length) * 100 : 0;

  return (
    <section className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Alertas de riesgo</h1>
        <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-positive" />
          Se muestra el estado guardado en la base; no es una predicción.
        </p>
      </header>

      {error && <p role="alert" className="rounded-md border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">No se pudieron cargar las alertas: {error.message}</p>}

      <section aria-label="Indicadores de riesgo" className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi label="En riesgo" value={isLoading ? "—" : risk.length} tone="destructive" />
        <Kpi label="Inactivos" value={isLoading ? "—" : inactive.length} />
        <Kpi label="Activos" value={isLoading ? "—" : active.length} tone="positive" />
        <Kpi label="% en riesgo" value={isLoading ? "—" : percentAtRisk.toFixed(1)} suffix="%" tone="destructive" />
      </section>

      <section aria-label="Distribución de riesgo" className="grid grid-cols-1 items-stretch gap-4 xl:grid-cols-2">
        <Panel title="Usuarios por estado" hint="Clasificación actual">
          <StatusChart data={[
            { nombre: "en_riesgo", valor: risk.length, color: "var(--destructive)" },
            { nombre: "activo", valor: active.length, color: "var(--positive)" },
            { nombre: "inactivo", valor: inactive.length, color: "var(--muted-foreground)" },
          ]} />
        </Panel>
        <Panel title="En riesgo por plataforma" hint="Participantes">
          {platformData.length ? <PlatformChart data={platformData} /> : <ChartEmpty loading={isLoading} />}
        </Panel>
      </section>

      <Panel title="Participantes que requieren atención" hint={`${attention.length} participantes`}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b text-xs uppercase tracking-wide text-muted-foreground">
                <th scope="col" className="py-3 pr-4 font-medium">Alias</th>
                <th scope="col" className="px-4 py-3 font-medium">Estado</th>
                <th scope="col" className="px-4 py-3 font-medium">Mensajes 30 días</th>
                <th scope="col" className="px-4 py-3 font-medium">Última actividad</th>
                <th scope="col" className="py-3 pl-4 text-right font-medium">Interés</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {pagination.rows.map((user) => (
                <tr key={user.id_usuario} className="transition-colors hover:bg-muted/40">
                  <td className="py-3 pr-4 font-medium">{user.alias || "Sin alias"}</td>
                  <td className="px-4 py-3"><StatusBadge status={user.estatus} /></td>
                  <td className="px-4 py-3 font-mono tabular-nums">{user.mensajes_30d ?? 0}</td>
                  <td className="px-4 py-3 font-mono text-muted-foreground tabular-nums">{formatDate(user.ultima_actividad)}</td>
                  <td className="py-3 pl-4 text-right text-muted-foreground">{user.interes_principal || "—"}</td>
                </tr>
              ))}
              {!attention.length && <tr><td colSpan={5} className="py-10 text-center text-muted-foreground">{isLoading ? "Cargando participantes…" : "No hay participantes que requieran atención."}</td></tr>}
            </tbody>
          </table>
        </div>
        <PaginationControls page={pagination.page} pageCount={pagination.pageCount} total={pagination.total} onPageChange={pagination.setPage} />
      </Panel>
    </section>
  );
}

function StatusChart({ data }: { data: { nombre: string; valor: number; color: string }[] }) {
  const max = Math.max(1, ...data.map((item) => item.valor));
  const ticks = [1, 0.75, 0.5, 0.25, 0];
  return (
    <div className="flex h-[260px] gap-3" role="img" aria-label={`Usuarios por estado: ${data.map((item) => `${item.nombre} ${item.valor}`).join(", ")}`}>
      <div className="flex flex-col justify-between pb-8 text-right font-mono text-[10px] tabular-nums text-muted-foreground">{ticks.map((tick) => <span key={tick}>{Math.round(max * tick)}</span>)}</div>
      <div className="relative flex flex-1 flex-col justify-between">
        <div className="absolute inset-x-0 top-0 bottom-8 flex flex-col justify-between" aria-hidden="true">{ticks.slice(0, -1).map((tick) => <span key={tick} className="border-t border-border/70" />)}</div>
        <div className="relative grid flex-1 grid-cols-3 items-end gap-4 border-b border-border px-3 pt-4">
          {data.map((item, index) => <div key={item.nombre} className="z-10 flex h-full flex-col items-center justify-end gap-1">
            <span className="font-mono text-xs tabular-nums text-muted-foreground"><AnimatedNumber value={item.valor} duration={700} /></span>
            <AnimatedBar direction="vertical" percent={item.valor ? Math.max(3, (item.valor / max) * 88) : 0} color={item.color} delay={index * 80} className="w-full max-w-16 rounded-t-sm" />
          </div>)}
        </div>
        <div className="grid grid-cols-3 gap-4 pt-2 text-center font-mono text-[10px] text-muted-foreground">{data.map((item) => <span key={item.nombre} className="truncate" title={item.nombre}>{item.nombre}</span>)}</div>
      </div>
    </div>
  );
}

function PlatformChart({ data }: { data: { nombre: string; valor: number }[] }) {
  const max = Math.max(1, ...data.map((item) => item.valor));
  return (
    <div className="flex h-[260px] gap-3" role="img" aria-label={`Participantes en riesgo por plataforma: ${data.map((item) => `${item.nombre} ${item.valor}`).join(", ")}`}>
      <div className="flex flex-col justify-between pb-8 text-right font-mono text-[10px] tabular-nums text-muted-foreground">{[1, 0.75, 0.5, 0.25, 0].map((tick) => <span key={tick}>{Math.round(max * tick)}</span>)}</div>
      <div className="relative flex flex-1 flex-col justify-between">
        <div className="absolute inset-x-0 top-0 bottom-8 flex flex-col justify-between" aria-hidden="true">{[1, 0.75, 0.5, 0.25].map((tick) => <span key={tick} className="border-t border-border/70" />)}</div>
        <div className="relative grid flex-1 items-end gap-2 border-b border-border px-1 pt-4" style={{ gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))` }}>
          {data.map((item, index) => {
            const color = PLATFORM_COLORS[item.nombre.toLowerCase()] ?? "var(--chart-1)";
            return <div key={item.nombre} className="z-10 flex h-full min-w-0 flex-col items-center justify-end gap-1" title={`${item.nombre}: ${item.valor}`}>
              <span className="font-mono text-[10px] tabular-nums text-muted-foreground"><AnimatedNumber value={item.valor} duration={700} /></span>
              <AnimatedBar direction="vertical" percent={item.valor ? Math.max(3, (item.valor / max) * 88) : 0} color={color} delay={Math.min(index * 55, 350)} className="w-full max-w-12 rounded-t-sm" />
            </div>;
          })}
        </div>
        <div className="grid gap-2 pt-2 text-center text-[10px] text-muted-foreground" style={{ gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))` }}>
          {data.map((item) => <span key={item.nombre} className="truncate" title={item.nombre}>{item.nombre}</span>)}
        </div>
      </div>
    </div>
  );
}

function ChartEmpty({ loading }: { loading: boolean }) {
  return <div className="flex h-[260px] items-center justify-center text-sm text-muted-foreground">{loading ? "Cargando distribución…" : "No hay participantes en riesgo."}</div>;
}

function StatusBadge({ status }: { status: string }) {
  const classes = status === "en_riesgo" ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground";
  return <span className={`inline-flex rounded-full px-2.5 py-1 font-mono text-[10px] ${classes}`}>{status}</span>;
}

function formatDate(value: string | null | undefined) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat("es-MX", { dateStyle: "medium", timeZone: "UTC" }).format(date);
}
