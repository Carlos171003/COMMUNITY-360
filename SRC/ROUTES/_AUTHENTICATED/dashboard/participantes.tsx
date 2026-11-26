import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Database, ShieldAlert, Users, Activity } from "lucide-react";
import { getAnalytics } from "@/lib/api-client";
import { Panel } from "@/components/dash/charts";
import { PaginationControls, usePagination } from "@/components/dash/pagination";
import { AnimatedBar, AnimatedNumber, AnimatedPolyline } from "@/components/dash/dashboard-animations";

export const Route = createFileRoute("/_AUTHENTICATED/dashboard/participantes")({ component: ParticipantsPage });
const chartColors = ["var(--chart-1)", "var(--chart-6)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"];

function ParticipantsPage() {
  const { data, isLoading, error } = useQuery({ queryKey: ["analytics"], queryFn: getAnalytics, refetchInterval: 30_000 });
  const users = data?.usuarios ?? [];
  const pagination = usePagination(users);
  const total = data?.total_miembros ?? users.length;
  const active = data?.por_estatus.find((item) => item.nombre === "activo")?.valor ?? 0;
  const atRisk = data?.riesgo_total ?? 0;
  const inactive = data?.por_estatus.find((item) => item.nombre === "inactivo")?.valor ?? 0;
  const loading = isLoading;

  return (
    <section className="flex flex-col gap-6 lg:gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="font-display text-2xl leading-tight tracking-tight text-foreground sm:text-[26px]">Participantes</h1>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span aria-label={error ? "Error de sincronización" : loading ? "Sincronizando" : "Padrón actualizado"} className={`size-2 shrink-0 rounded-full ${error ? "bg-destructive" : loading ? "animate-pulse bg-chart-3" : "bg-chart-6"}`} />
          <p>Padrón de usuarios e indicadores de actividad.</p>
        </div>
      </header>

      <section aria-label="Indicadores de participantes" className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Participantes" value={loading ? "—" : total} detail="Padrón total" icon={Users} tone="forest" />
        <MetricCard label="Activos" value={loading ? "—" : active} detail={`${percent(active, total)}% del padrón`} icon={Activity} tone="teal" />
        <MetricCard label="En riesgo" value={loading ? "—" : atRisk} detail={`${percent(atRisk, total)}% requieren atención`} icon={ShieldAlert} tone="coral" />
        <MetricCard label="Inactivos" value={loading ? "—" : inactive} detail={`${percent(inactive, total)}% sin actividad`} icon={Database} tone="neutral" />
      </section>

      <section aria-label="Distribución de participantes" className="grid grid-cols-1 items-stretch gap-5 xl:grid-cols-2">
        <Panel title="Plataforma principal" hint="miembros" className="rounded-md border-border/80 p-5 shadow-sm sm:p-6">
          {(data?.por_plataforma.length ?? 0) ? <VerticalBars data={data!.por_plataforma.slice(0, 6)} /> : <EmptyChart loading={loading} />}
        </Panel>
        <Panel title="Actividad mensual" hint="últimos 12 meses" className="rounded-md border-border/80 p-5 shadow-sm sm:p-6">
          {(data?.actividad_mensual.length ?? 0) ? <MonthlyChart data={data!.actividad_mensual} /> : <EmptyChart loading={loading} />}
        </Panel>
        <Panel title="Rango de edad" hint="miembros" className="rounded-md border-border/80 p-5 shadow-sm sm:p-6">
          {(data?.por_edad.length ?? 0) ? <VerticalBars data={data!.por_edad} /> : <EmptyChart loading={loading} />}
        </Panel>
        <Panel title="Intereses principales" hint="miembros" className="rounded-md border-border/80 p-5 shadow-sm sm:p-6">
          {(data?.por_interes.length ?? 0) ? <HorizontalBars data={data!.por_interes.slice(0, 10)} /> : <EmptyChart loading={loading} />}
        </Panel>
      </section>

      <Panel title="Miembros" hint="padrón de participantes" className="rounded-md border-border/80 p-5 shadow-sm sm:p-6">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead><tr className="border-b border-border text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
              <th className="py-3 pr-4">Alias</th><th className="px-4 py-3">Edad</th><th className="px-4 py-3">Plataforma</th><th className="px-4 py-3">Interés</th><th className="px-4 py-3">Estado</th><th className="py-3 pl-4 text-right">Última actividad</th>
            </tr></thead>
            <tbody className="divide-y divide-border/70">
              {pagination.rows.map((user) => <tr key={user.id_usuario} className="transition-colors hover:bg-muted/50">
                <td className="py-3 pr-4 text-sm font-medium text-foreground">{user.alias}</td>
                <td className="px-4 py-3 font-mono text-xs tabular-nums text-muted-foreground">{user.rango_edad ?? "—"}</td>
                <td className="px-4 py-3 text-sm text-foreground">{user.plataforma_principal ?? "—"}</td>
                <td className="max-w-56 truncate px-4 py-3 text-sm text-muted-foreground" title={user.interes_principal ?? ""}>{user.interes_principal ?? "—"}</td>
                <td className="px-4 py-3"><StatusBadge status={user.estatus} /></td>
                <td className="py-3 pl-4 text-right font-mono text-xs tabular-nums text-muted-foreground">{user.ultima_actividad ?? "—"}</td>
              </tr>)}
              {!users.length && <tr><td colSpan={6} className="px-4 py-8 text-center text-sm text-muted-foreground">{loading ? "Cargando participantes…" : "No hay participantes registrados."}</td></tr>}
            </tbody>
          </table>
        </div>
        <PaginationControls page={pagination.page} pageCount={pagination.pageCount} total={pagination.total} onPageChange={pagination.setPage} />
      </Panel>

      {error && <p role="alert" className="rounded-md border border-destructive/25 bg-card px-4 py-3 text-sm text-destructive">No se pudieron cargar los participantes: {error.message}</p>}
    </section>
  );
}

function MetricCard({ label, value, detail, icon: Icon, tone }: { label: string; value: number | string; detail: string; icon: typeof Users; tone: "forest" | "teal" | "coral" | "neutral" }) {
  const styles = {
    forest: { value: "text-primary", icon: "bg-primary/10 text-primary", border: "border-border/80" },
    teal: { value: "text-secondary-foreground", icon: "bg-secondary text-secondary-foreground", border: "border-border/80" },
    coral: { value: "text-destructive", icon: "bg-destructive/10 text-destructive", border: "border-destructive/30" },
    neutral: { value: "text-muted-foreground", icon: "bg-muted text-muted-foreground", border: "border-border/80" },
  }[tone];
  return <article data-dashboard-motion="card" className={`dashboard-surface-card dashboard-metric-card flex h-full flex-col justify-between gap-4 rounded-md border bg-card p-5 ${styles.border}`}>
    <header className="flex items-center justify-between gap-2"><h2 className={`text-[11px] font-semibold uppercase tracking-[0.12em] ${tone === "coral" ? "text-destructive" : "text-muted-foreground"}`}>{label}</h2><span className={`dashboard-card-icon grid size-10 shrink-0 place-items-center rounded-md ${styles.icon}`}><Icon aria-hidden="true" className="size-[18px]" /></span></header>
    <div className="flex flex-col gap-1"><p className={`font-display text-4xl leading-none tabular-nums tracking-tight ${styles.value}`}><AnimatedNumber value={value} /></p><span className="text-xs text-muted-foreground">{detail}</span></div>
  </article>;
}

function VerticalBars({ data }: { data: { nombre: string; valor: number }[] }) {
  const maximum = niceMaximum(Math.max(1, ...data.map((item) => item.valor)));
  const ticks = [maximum, Math.round(maximum * 0.75), Math.round(maximum * 0.5), Math.round(maximum * 0.25), 0];
  return <div className="flex h-[230px] gap-3 pt-2" role="img" aria-label="Distribución de participantes">
    <div className="flex shrink-0 flex-col justify-between pb-7 text-right font-mono text-[10px] tabular-nums text-muted-foreground">{ticks.map((tick, index) => <span key={`${tick}-${index}`}>{tick}</span>)}</div>
    <div className="relative flex min-w-0 flex-1 flex-col">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 bottom-7 flex flex-col justify-between">{ticks.slice(0, -1).map((tick, index) => <div key={`${tick}-${index}`} className="border-t border-border/50" />)}<div className="border-t border-border/70" /></div>
      <div className="relative z-10 grid min-h-0 flex-1 grid-cols-3 items-end gap-3 pb-7 sm:grid-cols-6 sm:gap-4">
        {data.map((item, index) => <div key={item.nombre} className="relative flex h-full min-w-0 flex-col items-center justify-end gap-1.5">
          <span className="font-mono text-[10px] tabular-nums text-foreground"><AnimatedNumber value={item.valor} duration={700} /></span>
          <AnimatedBar direction="vertical" percent={Math.max(2, (item.valor / maximum) * 72)} color={chartColors[index % chartColors.length]} delay={index * 55} title={`${item.nombre}: ${item.valor}`} className="w-full max-w-10 rounded-t-sm" />
          <span title={item.nombre} className="absolute -bottom-7 max-w-full truncate text-center text-[10px] text-muted-foreground">{item.nombre}</span>
        </div>)}
      </div>
    </div>
  </div>;
}

function HorizontalBars({ data }: { data: { nombre: string; valor: number }[] }) {
  const maximum = Math.max(1, ...data.map((item) => item.valor));
  return <div className="flex min-h-[230px] flex-col justify-center gap-3" role="img" aria-label="Intereses principales de participantes">
    {data.map((item, index) => <div key={item.nombre} className="grid grid-cols-[minmax(0,1fr)_minmax(4rem,1.4fr)_2rem] items-center gap-3">
      <span title={item.nombre} className="truncate text-right font-mono text-[11px] text-muted-foreground">{item.nombre}</span>
      <div className="h-5 overflow-hidden rounded-sm bg-muted"><AnimatedBar direction="horizontal" percent={Math.max(2, item.valor / maximum * 100)} color={chartColors[index % chartColors.length]} delay={index * 55} className="h-full rounded-sm" /></div>
      <span className="text-right font-mono text-xs tabular-nums text-foreground"><AnimatedNumber value={item.valor} duration={700} /></span>
    </div>)}
  </div>;
}

function MonthlyChart({ data }: { data: { mes: string; valor: number }[] }) {
  const points = data.slice(-12);
  const max = niceMaximum(Math.max(1, ...points.map((item) => item.valor)));
  const width = 600, height = 190, left = 8, right = 12, top = 12, bottom = 18;
  const chartWidth = width - left - right, chartHeight = height - top - bottom;
  const coordinates = points.map((item, index) => ({
    x: left + (points.length <= 1 ? chartWidth / 2 : (index / (points.length - 1)) * chartWidth),
    y: top + chartHeight - (item.valor / max) * chartHeight,
    label: item.mes,
    value: item.valor,
  }));
  const line = coordinates.map((point) => `${point.x},${point.y}`).join(" ");
  const area = `${left},${top + chartHeight} ${line} ${left + chartWidth},${top + chartHeight}`;
  return <div className="flex min-h-[230px] flex-col justify-between" role="img" aria-label="Miembros agrupados por mes de última actividad">
    <svg viewBox={`0 0 ${width} ${height}`} className="h-[190px] w-full overflow-visible">
      {[0, 0.25, 0.5, 0.75, 1].map((tick) => { const y = top + chartHeight - tick * chartHeight; return <g key={tick}><line x1={left} x2={left + chartWidth} y1={y} y2={y} stroke="var(--border)" strokeOpacity="0.6" /><text x={left + chartWidth} y={y - 4} textAnchor="end" fill="var(--muted-foreground)" fontSize="10">{Math.round(max * tick)}</text></g>; })}
      <polygon points={area} fill="var(--chart-6)" fillOpacity="0.12" />
      {coordinates.length > 1 && <AnimatedPolyline points={line} fill="none" stroke="var(--chart-6)" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />}
      {coordinates.map((point) => <g key={point.label}><circle cx={point.x} cy={point.y} r="3.5" fill="var(--card)" stroke="var(--chart-6)" strokeWidth="2"/><title>{point.label}: {point.value}</title></g>)}
      {coordinates.map((point, index) => index % Math.max(1, Math.ceil(coordinates.length / 6)) === 0 || index === coordinates.length - 1 ? <text key={`${point.label}-label`} x={point.x} y={height - 1} textAnchor="middle" fill="var(--muted-foreground)" fontSize="10">{shortMonth(point.label)}</text> : null)}
    </svg>
    <p className="text-xs text-muted-foreground">Conteo por mes de la última actividad registrada.</p>
  </div>;
}

function EmptyChart({ loading }: { loading: boolean }) {
  return <div className="grid min-h-[220px] place-items-center rounded bg-muted/40 text-sm text-muted-foreground">{loading ? "Cargando datos…" : "Sin datos disponibles"}</div>;
}

function StatusBadge({ status }: { status: string | null }) {
  const classes = status === "en_riesgo" ? "bg-destructive/10 text-destructive" : status === "activo" ? "bg-secondary text-secondary-foreground" : "bg-muted text-muted-foreground";
  return <span className={`inline-flex rounded-full px-2.5 py-1 font-mono text-[10px] ${classes}`}>{status ?? "sin estado"}</span>;
}

function percent(value: number, total: number) { return total ? (value / total * 100).toFixed(1) : "0.0"; }
function niceMaximum(value: number) { const magnitude = 10 ** Math.floor(Math.log10(value)); const n = value / magnitude; return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * magnitude; }
function shortMonth(month: string) { const parsed = new Date(`${month}-01T12:00:00`); return new Intl.DateTimeFormat("es-MX", { month: "short" }).format(parsed); }
