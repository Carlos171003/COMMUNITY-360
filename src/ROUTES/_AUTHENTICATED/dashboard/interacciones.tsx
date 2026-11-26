import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Activity, BarChart3, MessageSquare, MessagesSquare, ThumbsUp } from "lucide-react";
import { getInteractions } from "@/lib/api-client";
import { indicadoresVivos } from "@/lib/analytics";
import { PaginationControls, usePagination } from "@/components/dash/pagination";
import { Panel } from "@/components/dash/charts";
import { AnimatedBar, AnimatedNumber } from "@/components/dash/dashboard-animations";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const Route = createFileRoute("/_AUTHENTICATED/dashboard/interacciones")({ component: InteractionsPage });

const ALL = "__todos__";
const seriesColors = ["var(--chart-1)", "var(--chart-6)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"];

function InteractionsPage() {
  const { data, isLoading, error } = useQuery({ queryKey: ["interactions"], queryFn: getInteractions, refetchInterval: 30_000 });
  const [channel, setChannel] = useState(ALL);
  const [kind, setKind] = useState(ALL);
  const [since, setSince] = useState("");
  const allRows = data?.datos ?? [];
  const rows = useMemo(() => allRows.filter((row) =>
    (channel === ALL || row.canal === channel) &&
    (kind === ALL || row.tipo === kind) &&
    (!since || row.timestamp.slice(0, 10) >= since),
  ), [allRows, channel, kind, since]);
  const metrics = indicadoresVivos(rows);
  const pagination = usePagination(rows, 5, `${channel}|${kind}|${since}`);
  const channels = data?.filtros?.canales ?? [...new Set(allRows.map((row) => row.canal))].sort();
  const kinds = data?.filtros?.tipos ?? [...new Set(allRows.map((row) => row.tipo))].sort();
  const messageCount = metrics.por_tipo.find((item) => /mensaje/i.test(item.nombre))?.valor ?? 0;
  const commentCount = metrics.por_tipo.find((item) => /comentario/i.test(item.nombre))?.valor ?? 0;
  const reactionCount = metrics.por_tipo.find((item) => /reacci/i.test(item.nombre))?.valor ?? 0;
  const chartsError = error?.message;

  return (
    <section className="flex flex-col gap-6 lg:gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="font-display text-2xl leading-tight tracking-tight text-foreground sm:text-[26px]">Interacciones</h1>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span aria-label={error ? "Error de sincronización" : isLoading ? "Sincronizando" : "Actualización automática activa"} className={`size-2 shrink-0 rounded-full ${error ? "bg-destructive" : isLoading ? "animate-pulse bg-chart-3" : "bg-chart-6"}`} />
          <p>Participación por canal, tipo y fecha. Actualización cada 30 segundos.</p>
        </div>
      </header>

      <section data-dashboard-motion="card" aria-label="Filtros de interacciones" className="dashboard-surface-card rounded-md border border-border/80 bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Filter label="Canal" value={channel} onChange={setChannel} options={channels} />
          <Filter label="Tipo" value={kind} onChange={setKind} options={kinds} />
          <label className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
            <span>Desde</span>
            <input type="date" aria-label="Fecha desde" value={since} onChange={(event) => setSince(event.target.value)} className="h-9 rounded border border-border bg-muted/60 px-3 font-mono text-xs text-foreground outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary" />
          </label>
        </div>
      </section>

      <section aria-label="Resumen filtrado" className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Total filtrado" value={isLoading ? "—" : metrics.total} detail="Eventos registrados" icon={BarChart3} tone="forest" />
        <MetricCard label="Mensajes" value={isLoading ? "—" : messageCount} detail={`${percent(messageCount, metrics.total)}% del total`} icon={MessageSquare} tone="teal" />
        <MetricCard label="Comentarios" value={isLoading ? "—" : commentCount} detail={`${percent(commentCount, metrics.total)}% del total`} icon={MessagesSquare} tone="neutral" />
        <MetricCard label="Reacciones" value={isLoading ? "—" : reactionCount} detail={`${percent(reactionCount, metrics.total)}% del total`} icon={ThumbsUp} tone="neutral" />
      </section>

      <section aria-label="Análisis visual de interacciones" className="grid grid-cols-1 items-stretch gap-5 xl:grid-cols-2">
        <Panel title="Interacciones por día" hint="últimos 30 días" className="rounded-md border-border/80 p-5 shadow-sm sm:p-6">
          {metrics.por_dia.length ? <DailyChart data={metrics.por_dia} /> : <EmptyChart loading={isLoading} />}
        </Panel>
        <Panel title="Interacciones por canal" hint="registros" className="rounded-md border-border/80 p-5 shadow-sm sm:p-6">
          {metrics.por_canal.length ? <ChannelChart data={metrics.por_canal.slice(0, 6)} /> : <EmptyChart loading={isLoading} />}
        </Panel>
        <Panel title="Tipos de interacción" hint={`${metrics.total.toLocaleString("es-MX")} total`} className="rounded-md border-border/80 p-5 shadow-sm sm:p-6">
          <DonutChart data={metrics.por_tipo} emptyLabel="Sin tipos de interacción" />
        </Panel>
        <Panel title="Sentimiento" hint="interacciones con análisis" className="rounded-md border-border/80 p-5 shadow-sm sm:p-6">
          <DonutChart data={metrics.por_sentimiento} emptyLabel="Sin valores de sentimiento" />
        </Panel>
      </section>

      <Panel title="Últimas interacciones" hint="ordenadas de más recientes" className="rounded-md border-border/80 p-5 shadow-sm sm:p-6">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead><tr className="border-b border-border text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
              <th className="py-3 pr-4">ID</th><th className="px-4 py-3">Usuario</th><th className="px-4 py-3">Canal</th><th className="px-4 py-3">Tipo</th><th className="px-4 py-3">Tema</th><th className="py-3 pl-4 text-right">Fecha</th>
            </tr></thead>
            <tbody className="divide-y divide-border/70">
              {pagination.rows.map((row) => <tr key={row.id_interaccion} className="transition-colors hover:bg-muted/50">
                <td className="py-3 pr-4 font-mono text-xs tabular-nums text-foreground">{row.id_interaccion}</td>
                <td className="px-4 py-3 font-mono text-xs tabular-nums text-muted-foreground">{row.id_usuario}</td>
                <td className="px-4 py-3 text-sm text-foreground">{row.canal}</td>
                <td className="px-4 py-3 font-mono text-xs text-primary">{row.tipo}</td>
                <td className="max-w-52 truncate px-4 py-3 font-mono text-xs text-muted-foreground" title={row.tema}>{row.tema}</td>
                <td className="py-3 pl-4 text-right text-xs tabular-nums text-muted-foreground">{new Date(row.timestamp).toLocaleString("es-MX")}</td>
              </tr>)}
              {!rows.length && <tr><td colSpan={6} className="px-4 py-8 text-center text-sm text-muted-foreground">{isLoading ? "Cargando interacciones…" : "No hay interacciones para estos filtros."}</td></tr>}
            </tbody>
          </table>
        </div>
        <PaginationControls page={pagination.page} pageCount={pagination.pageCount} total={pagination.total} onPageChange={pagination.setPage} />
      </Panel>

      {chartsError && <p role="alert" className="rounded-md border border-destructive/25 bg-card px-4 py-3 text-sm text-destructive">No se pudieron cargar las interacciones: {chartsError}</p>}
    </section>
  );
}

function Filter({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: string[] }) {
  return <label className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
    <span>{label}</span>
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="h-9 w-40 rounded border-border bg-muted/60 px-3 text-xs font-normal text-foreground shadow-none focus:ring-1 focus:ring-primary"><SelectValue /></SelectTrigger>
      <SelectContent><SelectItem value={ALL}>Todos</SelectItem>{options.map((option) => <SelectItem key={option} value={option}>{option}</SelectItem>)}</SelectContent>
    </Select>
  </label>;
}

function MetricCard({ label, value, detail, icon: Icon, tone }: { label: string; value: number | string; detail: string; icon: typeof BarChart3; tone: "forest" | "teal" | "neutral" }) {
  const styles = {
    forest: { value: "text-primary", icon: "bg-primary/10 text-primary" },
    teal: { value: "text-secondary-foreground", icon: "bg-secondary text-secondary-foreground" },
    neutral: { value: "text-foreground", icon: "bg-muted text-muted-foreground" },
  }[tone];
  return <article data-dashboard-motion="card" className="dashboard-surface-card dashboard-metric-card flex h-full flex-col justify-between gap-4 rounded-md border border-border/80 bg-card p-5">
    <header className="flex items-center justify-between gap-2"><h2 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">{label}</h2><span className={`dashboard-card-icon grid size-11 shrink-0 place-items-center rounded-xl ${styles.icon}`}><Icon aria-hidden="true" className="size-5" /></span></header>
    <div className="flex flex-col gap-1"><p className={`font-display text-4xl leading-none tabular-nums tracking-tight ${styles.value}`}><AnimatedNumber value={value} /></p><span className="text-xs text-muted-foreground">{detail}</span></div>
  </article>;
}

function DailyChart({ data }: { data: { nombre: string; valor: number }[] }) {
  const shown = data.slice(-26);
  const maximum = niceMaximum(Math.max(1, ...shown.map((item) => item.valor)));
  const ticks = [maximum, Math.round(maximum * 0.75), Math.round(maximum * 0.5), Math.round(maximum * 0.25), 0];
  const labelEvery = Math.max(1, Math.ceil(shown.length / 7));
  return <div className="flex h-[248px] gap-3 pt-2" role="img" aria-label="Interacciones por día">
    <div className="flex shrink-0 flex-col justify-between pb-6 text-right font-mono text-[10px] tabular-nums text-muted-foreground">{ticks.map((tick, index) => <span key={`${tick}-${index}`}>{tick}</span>)}</div>
    <div className="relative flex min-w-0 flex-1 flex-col">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 bottom-6 flex flex-col justify-between">{ticks.slice(0, -1).map((tick, index) => <div key={`${tick}-${index}`} className="border-t border-border/50" />)}<div className="border-t border-border/70" /></div>
      <div className="relative z-10 flex min-h-0 flex-1 items-end gap-[3px] sm:gap-1">
        {shown.map((item, index) => <div key={item.nombre} className="group relative flex h-full min-w-0 flex-1 flex-col items-center justify-end">
          <AnimatedBar direction="vertical" percent={Math.max(item.valor ? 2 : 0, (item.valor / maximum) * 90)} color={seriesColors[index % 3]} delay={Math.min(index * 25, 300)} title={`${item.nombre}: ${item.valor}`} className="w-full max-w-5 rounded-t-[2px] transition-opacity duration-200 group-hover:opacity-75" />
          {index % labelEvery === 0 || index === shown.length - 1 ? <span className="absolute -bottom-6 w-12 truncate text-center font-mono text-[9px] tabular-nums text-muted-foreground">{shortDate(item.nombre)}</span> : null}
        </div>)}
      </div>
    </div>
  </div>;
}

function ChannelChart({ data }: { data: { nombre: string; valor: number }[] }) {
  const maximum = niceMaximum(Math.max(1, ...data.map((item) => item.valor)));
  const ticks = [maximum, Math.round(maximum * 0.75), Math.round(maximum * 0.5), Math.round(maximum * 0.25), 0];
  return <div className="flex h-[248px] gap-3 pt-2" role="img" aria-label="Interacciones por canal">
    <div className="flex shrink-0 flex-col justify-between pb-7 text-right font-mono text-[10px] tabular-nums text-muted-foreground">{ticks.map((tick, index) => <span key={`${tick}-${index}`}>{tick}</span>)}</div>
    <div className="relative flex min-w-0 flex-1 flex-col">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 bottom-7 flex flex-col justify-between">{ticks.slice(0, -1).map((tick, index) => <div key={`${tick}-${index}`} className="border-t border-border/50" />)}<div className="border-t border-border/70" /></div>
      <div className="relative z-10 grid min-h-0 flex-1 grid-cols-3 items-end gap-3 sm:grid-cols-6 sm:gap-4">
        {data.map((item, index) => <div key={item.nombre} className="flex h-full min-w-0 flex-col items-center justify-end gap-1.5">
          <span className="font-mono text-[10px] tabular-nums text-foreground"><AnimatedNumber value={item.valor} duration={700} /></span>
          <AnimatedBar direction="vertical" percent={Math.max(2, (item.valor / maximum) * 78)} color={seriesColors[index % seriesColors.length]} delay={Math.min(index * 60, 300)} title={`${item.nombre}: ${item.valor}`} className="w-full max-w-10 rounded-t-sm" />
          <span title={item.nombre} className="absolute bottom-0 max-w-full truncate text-center text-[10px] text-muted-foreground">{item.nombre}</span>
        </div>)}
      </div>
    </div>
  </div>;
}

function DonutChart({ data, emptyLabel }: { data: { nombre: string; valor: number }[]; emptyLabel: string }) {
  const total = data.reduce((sum, item) => sum + item.valor, 0);
  if (!total) return <EmptyChart loading={false} label={emptyLabel} />;
  const circumference = 2 * Math.PI * 48;
  let previous = 0;
  return <div className="flex min-h-[220px] flex-col items-center justify-center gap-6 sm:flex-row sm:justify-start">
    <div className="relative size-44 shrink-0">
      <svg viewBox="0 0 120 120" className="size-full -rotate-90" role="img" aria-label={`Distribución de ${total} registros`}>
        <circle cx="60" cy="60" r="48" fill="none" stroke="var(--muted)" strokeWidth="14" />
        {data.filter((item) => item.valor > 0).map((item) => {
          const length = (item.valor / total) * circumference;
          const dashOffset = previous;
          previous += length;
          return <circle key={item.nombre} cx="60" cy="60" r="48" fill="none" stroke={seriesColors[data.indexOf(item) % seriesColors.length]} strokeWidth="14" strokeDasharray={`${length} ${circumference - length}`} strokeDashoffset={-dashOffset} />;
        })}
      </svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"><span className="font-display text-3xl tabular-nums text-foreground"><AnimatedNumber value={total} /></span><span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">total</span></div>
    </div>
    <ul className="w-full space-y-2 text-sm">
      {data.map((item, index) => <li key={item.nombre} className="flex items-center justify-between gap-4">
        <span className="flex min-w-0 items-center gap-2.5"><span className="size-2.5 shrink-0 rounded-sm" style={{ backgroundColor: seriesColors[index % seriesColors.length] }} /><span className="truncate text-foreground">{item.nombre}</span></span>
        <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">{item.valor} <span className="ml-1">{Math.round((item.valor / total) * 100)}%</span></span>
      </li>)}
    </ul>
  </div>;
}

function EmptyChart({ loading, label = "Sin datos disponibles" }: { loading: boolean; label?: string }) {
  return <div className="grid min-h-[220px] place-items-center rounded bg-muted/40 text-sm text-muted-foreground">{loading ? "Cargando datos…" : label}</div>;
}

function percent(value: number, total: number) {
  return total ? Math.round((value / total) * 100) : 0;
}

function niceMaximum(value: number) {
  const magnitude = 10 ** Math.floor(Math.log10(value));
  const normalized = value / magnitude;
  const step = normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10;
  return step * magnitude;
}

function shortDate(date: string) {
  const parsed = new Date(`${date}T12:00:00`);
  return new Intl.DateTimeFormat("es-MX", { day: "2-digit", month: "short" }).format(parsed);
}
