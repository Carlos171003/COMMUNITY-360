import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Activity, ArrowUpRight, MessageSquare, ShieldAlert, Users, type LucideIcon } from "lucide-react";
import { getAnalytics, getInteractions } from "@/lib/api-client";
import { indicadoresVivos } from "@/lib/analytics";
import { AnimatedBar, AnimatedNumber } from "@/components/dash/dashboard-animations";

export const Route = createFileRoute("/_AUTHENTICATED/dashboard/")({ component: DashboardHome });

type DashboardPath = "/dashboard/interacciones" | "/dashboard/participantes" | "/dashboard/sentimiento" | "/dashboard/riesgo";
type MetricCardData = { label: string; value: number | string; detail: string; href: DashboardPath; icon: LucideIcon; tone: "forest" | "teal" | "coral"; badge?: string };
const chartColors = ["var(--chart-1)", "var(--chart-1)", "var(--chart-6)", "var(--chart-6)", "var(--chart-2)", "var(--chart-2)"];

function DashboardHome() {
  const interactions = useQuery({ queryKey: ["interactions"], queryFn: getInteractions, refetchInterval: 30_000 });
  const analytics = useQuery({ queryKey: ["analytics"], queryFn: getAnalytics, refetchInterval: 30_000 });
  const rows = interactions.data?.datos ?? [];
  const metrics = indicadoresVivos(rows);
  const loading = interactions.isLoading || analytics.isLoading;
  const error = interactions.error ?? analytics.error;
  const average = metrics.sentimiento_promedio;
  const sentimentLabel = average > 0 ? "Positivo" : average < 0 ? "Negativo" : "Neutral";
  const cards: MetricCardData[] = [
    { label: "Interacciones", value: loading ? "—" : metrics.total, detail: "Registros de actividad", href: "/dashboard/interacciones", icon: MessageSquare, tone: "forest" },
    { label: "Participantes", value: loading ? "—" : analytics.data?.total_miembros ?? 0, detail: "Miembros registrados", href: "/dashboard/participantes", icon: Users, tone: "teal" },
    { label: "Sentimiento medio", value: loading ? "—" : average.toFixed(3), detail: "Promedio de interacciones", href: "/dashboard/sentimiento", icon: Activity, tone: "teal", badge: sentimentLabel },
    { label: "Usuarios en riesgo", value: loading ? "—" : analytics.data?.riesgo_total ?? 0, detail: "Requieren revisión", href: "/dashboard/riesgo", icon: ShieldAlert, tone: "coral" },
  ];
  const topics = metrics.por_tema.slice(0, 8);
  const platforms = (analytics.data?.por_plataforma ?? []).slice(0, 6);
  const topicMax = Math.max(1, ...topics.map((item) => item.valor));
  const platformMax = niceMaximum(Math.max(1, ...platforms.map((item) => item.valor)));

  return (
    <section className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="font-display text-2xl leading-tight tracking-tight text-foreground sm:text-[26px]">Actividad de la comunidad</h1>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span aria-label={error ? "Error de sincronización" : loading ? "Sincronizando" : "Sincronizado"} className={`size-2 rounded-full ${error ? "bg-destructive" : loading ? "animate-pulse bg-chart-3" : "bg-chart-6"}`} />
          <p>{error ? "No se pudo actualizar desde Neon." : loading ? "Conectando con Neon…" : "Resumen actualizado desde Neon."}</p>
        </div>
      </header>

      <section aria-label="Indicadores clave" className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => <MetricCard key={card.label} {...card} />)}
      </section>

      <section aria-label="Análisis visual" className="grid grid-cols-1 items-stretch gap-5 xl:grid-cols-2">
        <article data-dashboard-motion="card" className="dashboard-surface-card flex h-full flex-col gap-6 rounded-md border border-border/80 bg-card p-5 sm:p-6">
          <header className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h2 className="font-display text-lg font-semibold text-foreground">Temas más activos</h2>
              <p className="text-sm text-muted-foreground">Volumen de menciones por categoría temática</p>
            </div>
            <span className="rounded bg-secondary p-2 text-secondary-foreground"><Activity aria-hidden="true" className="size-[18px]" /></span>
          </header>
          {topics.length ? <div className="flex flex-col gap-3" role="img" aria-label="Interacciones por tema">
            {topics.map((item, index) => <div key={item.nombre} className="grid grid-cols-[minmax(0,1.1fr)_minmax(5rem,1.5fr)_2.5rem] items-center gap-3">
              <span title={item.nombre} className="truncate text-right font-mono text-xs text-muted-foreground">{item.nombre}</span>
              <div className="h-5 overflow-hidden rounded-sm bg-muted"><AnimatedBar direction="horizontal" percent={Math.max(2, (item.valor / topicMax) * 100)} color={chartColors[index % chartColors.length]} delay={Math.min(index * 55, 350)} className="h-full rounded-sm" /></div>
              <span className="text-right font-mono text-sm font-semibold tabular-nums text-foreground"><AnimatedNumber value={item.valor} duration={700} /></span>
            </div>)}
            <div className="grid grid-cols-[minmax(0,1.1fr)_minmax(5rem,1.5fr)_2.5rem] gap-3 border-t border-border/70 pt-2"><span /><div className="flex justify-between font-mono text-[10px] tabular-nums text-muted-foreground"><span>0</span><span>{Math.round(topicMax / 2)}</span><span>{topicMax}</span></div><span /></div>
          </div> : <EmptyChart loading={loading} />}
        </article>

        <article data-dashboard-motion="card" className="dashboard-surface-card flex h-full flex-col gap-6 rounded-md border border-border/80 bg-card p-5 sm:p-6">
          <header className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h2 className="font-display text-lg font-semibold text-foreground">Miembros por plataforma</h2>
              <p className="text-sm text-muted-foreground">Distribución de participantes por canal principal</p>
            </div>
            <span className="rounded bg-secondary p-2 text-secondary-foreground"><Users aria-hidden="true" className="size-[18px]" /></span>
          </header>
          {platforms.length ? <div className="flex min-h-64 flex-1 flex-col gap-3" role="img" aria-label="Participantes por plataforma">
            <div className="relative flex flex-1 items-end border-b border-border/80 px-2 pt-4">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex flex-col justify-between pb-px">
                {[4, 3, 2, 1].map((tick) => <div key={tick} className="relative border-t border-border/50"><span className="absolute -left-1 top-0 -translate-x-full -translate-y-1/2 font-mono text-[10px] tabular-nums text-muted-foreground">{Math.round(platformMax * tick / 4)}</span></div>)}
                <div className="border-t border-border/70" />
              </div>
              <div className="relative z-10 grid h-full w-full grid-cols-3 items-end gap-3 sm:grid-cols-6 sm:gap-4">
                {platforms.map((item, index) => <div key={item.nombre} className="flex h-full min-w-0 flex-col items-center justify-end gap-2">
                  <span className="font-mono text-xs tabular-nums text-foreground"><AnimatedNumber value={item.valor} duration={700} /></span>
                  <AnimatedBar direction="vertical" percent={Math.max(2, (item.valor / platformMax) * 75)} color={chartColors[index % chartColors.length]} delay={Math.min(index * 65, 350)} className="w-full max-w-12 rounded-t-sm" />
                </div>)}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center sm:grid-cols-6 sm:gap-4">
              {platforms.map((item) => <span key={item.nombre} title={item.nombre} className="truncate text-xs text-muted-foreground">{item.nombre}</span>)}
            </div>
          </div> : <EmptyChart loading={loading} />}
        </article>
      </section>

      {error && <p role="alert" className="rounded-md border border-destructive/25 bg-card px-4 py-3 text-sm text-destructive">Error al cargar el resumen: {error.message}</p>}
    </section>
  );
}

function MetricCard({ label, value, detail, href, icon: Icon, tone, badge }: MetricCardData) {
  const toneClasses = {
    forest: { value: "text-primary", icon: "bg-primary/10 text-primary", border: "border-border/80", hover: "hover:bg-muted/60" },
    teal: { value: "text-secondary-foreground", icon: "bg-secondary text-secondary-foreground", border: "border-border/80", hover: "hover:bg-muted/60" },
    coral: { value: "text-destructive", icon: "bg-destructive/10 text-destructive", border: "border-destructive/30", hover: "hover:bg-destructive/5" },
  }[tone];
  return (
    <Link to={href} data-dashboard-motion="card" className={`dashboard-surface-card dashboard-metric-card group flex h-full flex-col justify-between gap-5 rounded-md border bg-card p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${toneClasses.border} ${toneClasses.hover}`}>
      <div className="flex items-center justify-between gap-3">
        <h2 className={`text-[11px] font-semibold uppercase tracking-[0.12em] ${tone === "coral" ? "text-destructive" : "text-muted-foreground"}`}>{label}</h2>
        <span className={`dashboard-card-icon grid size-11 shrink-0 place-items-center rounded-xl ${toneClasses.icon}`}><Icon aria-hidden="true" className="size-5" /></span>
      </div>
      <div className="flex items-end justify-between gap-3">
        <p className={`font-display text-4xl leading-none tabular-nums tracking-tight ${toneClasses.value}`}><AnimatedNumber value={value} /></p>
        {badge ? <span className="mb-0.5 rounded-full bg-secondary px-3 py-1 text-[11px] font-semibold text-secondary-foreground">{badge}</span> : <span className="flex items-center gap-1 text-right text-xs text-muted-foreground"><span>{detail}</span><ArrowUpRight aria-hidden="true" className="size-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" /></span>}
      </div>
      {badge && <p className="-mt-3 text-xs text-muted-foreground">{detail}</p>}
    </Link>
  );
}

function EmptyChart({ loading }: { loading: boolean }) {
  return <div className="grid min-h-48 flex-1 place-items-center rounded bg-muted/50 text-sm text-muted-foreground">{loading ? "Cargando datos…" : "Sin datos disponibles"}</div>;
}

function niceMaximum(value: number) {
  const magnitude = 10 ** Math.floor(Math.log10(value));
  const normalized = value / magnitude;
  const step = normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10;
  return step * magnitude;
}
