import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { getInteractions } from "@/lib/api-client";
import { indicadoresVivos } from "@/lib/analytics";
import { Kpi, Panel } from "@/components/dash/charts";
import { PaginationControls, usePagination } from "@/components/dash/pagination";
import { AnimatedBar, AnimatedNumber } from "@/components/dash/dashboard-animations";

export const Route = createFileRoute("/_AUTHENTICATED/dashboard/temas")({ component: TopicsPage });

function TopicsPage() {
  const { data, isLoading, error } = useQuery({ queryKey: ["interactions"], queryFn: getInteractions, refetchInterval: 30_000 });
  const rows = data?.datos ?? [];
  const metrics = indicadoresVivos(rows);
  const topics = [...metrics.por_tema].sort((a, b) => b.valor - a.valor);
  const topicPage = usePagination(topics);
  const taggedRows = rows.filter((row) => Boolean(row.tema?.trim()));
  const tags = new Map<string, number>();
  for (const row of rows) for (const tag of row.etiquetas ?? []) {
    const normalized = tag.trim();
    if (normalized) tags.set(normalized, (tags.get(normalized) ?? 0) + 1);
  }
  const popularTags = [...tags].map(([nombre, valor]) => ({ nombre, valor })).sort((a, b) => b.valor - a.valor).slice(0, 8);
  const topTopic = topics[0];

  return (
    <section className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Temas principales</h1>
        <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-positive" />
          Tendencias calculadas a partir de las interacciones actuales.
        </p>
      </header>

      {error && <p role="alert" className="rounded-md border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">No se pudieron cargar los temas: {error.message}</p>}

      <section aria-label="Indicadores de temas" className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi label="Temas activos" value={isLoading ? "—" : topics.length} />
        <Kpi label="Tema más activo" value={isLoading ? "—" : topTopic?.nombre ?? "—"} tone="positive" />
        <Kpi label="Clasificadas" value={isLoading ? "—" : taggedRows.length} />
        <Kpi label="Etiquetas" value={isLoading ? "—" : tags.size} />
      </section>

      <section aria-label="Popularidad y sentimiento por tema" className="grid grid-cols-1 items-stretch gap-4 xl:grid-cols-2">
        <Panel title="Temas más populares" hint="Volumen de interacciones">
          {topics.length ? <TopicVolume rows={topics.slice(0, 8)} /> : <ChartEmpty loading={isLoading} />}
        </Panel>
        <Panel title="Sentimiento medio por tema" hint="Escala de -1 a +1">
          {topics.some((topic) => rows.some((row) => row.tema === topic.nombre && row.sentimiento != null))
            ? <TopicSentiment rows={topics.filter((topic) => rows.some((row) => row.tema === topic.nombre && row.sentimiento != null)).slice(0, 8)} />
            : <ChartEmpty loading={isLoading} />}
        </Panel>
      </section>

      <Panel title="Etiquetas populares" hint="Frecuencia de uso">
        {popularTags.length ? <TagVolume rows={popularTags} /> : <ChartEmpty loading={isLoading} />}
      </Panel>

      <Panel title="Detalle de temas" hint={`${topics.length} temas`}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead><tr className="border-b text-xs uppercase tracking-wide text-muted-foreground">
              <th scope="col" className="py-3 pr-4 font-medium">Tema</th>
              <th scope="col" className="px-4 py-3 text-right font-medium">Interacciones</th>
              <th scope="col" className="py-3 pl-4 text-right font-medium">Sentimiento promedio</th>
            </tr></thead>
            <tbody className="divide-y divide-border">
              {topicPage.rows.map((topic) => <tr key={topic.nombre} className="transition-colors hover:bg-muted/40">
                <td className="py-3 pr-4 font-mono text-xs">{topic.nombre}</td>
                <td className="px-4 py-3 text-right font-mono tabular-nums">{topic.valor}</td>
                <td className="py-3 pl-4 text-right"><ScoreBadge value={topic.sentimiento} /></td>
              </tr>)}
              {!topics.length && <tr><td colSpan={3} className="py-10 text-center text-muted-foreground">{isLoading ? "Cargando temas…" : "Sin temas clasificados."}</td></tr>}
            </tbody>
          </table>
        </div>
        <PaginationControls page={topicPage.page} pageCount={topicPage.pageCount} total={topicPage.total} onPageChange={topicPage.setPage} />
      </Panel>
    </section>
  );
}

function TopicVolume({ rows }: { rows: { nombre: string; valor: number }[] }) {
  return <div className="space-y-3">
    {rows.map((row, index) => <div key={row.nombre} className="grid grid-cols-12 items-center gap-2 sm:gap-3">
      <span className="col-span-5 truncate text-right font-mono text-[10px] text-muted-foreground sm:text-xs" title={row.nombre}>{row.nombre}</span>
      <div className="col-span-6 h-5 overflow-hidden rounded-sm bg-muted/60" role="meter" aria-label={`Interacciones de ${row.nombre}`} aria-valuemin={0} aria-valuemax={Math.max(1, rows[0]?.valor ?? 1)} aria-valuenow={row.valor}>
        <AnimatedBar direction="horizontal" percent={Math.max(2, (row.valor / Math.max(1, rows[0]?.valor ?? 1)) * 100)} color={`var(--chart-${[1, 1, 6, 6, 2, 2, 1, 6][index]})`} delay={Math.min(index * 55, 350)} className="h-full rounded-sm" />
      </div>
      <span className="col-span-1 text-right font-mono text-xs tabular-nums"><AnimatedNumber value={row.valor} duration={700} /></span>
    </div>)}
    <Scale labels={["0", `${Math.round((rows[0]?.valor ?? 0) / 4)}`, `${Math.round((rows[0]?.valor ?? 0) / 2)}`, `${Math.round(((rows[0]?.valor ?? 0) * 3) / 4)}`, `${rows[0]?.valor ?? 0}`]} />
  </div>;
}

function TopicSentiment({ rows }: { rows: { nombre: string; sentimiento: number }[] }) {
  return <div className="space-y-3">
    {rows.map((row) => {
      const score = Math.max(-1, Math.min(1, row.sentimiento));
      const width = Math.abs(score) * 50;
      return <div key={row.nombre} className="grid grid-cols-12 items-center gap-2 sm:gap-3">
        <span className="col-span-5 truncate text-right font-mono text-[10px] text-muted-foreground sm:text-xs" title={row.nombre}>{row.nombre}</span>
        <div className="relative col-span-6 h-5 overflow-hidden rounded-sm bg-muted/60" role="meter" aria-label={`Sentimiento promedio de ${row.nombre}`} aria-valuemin={-1} aria-valuemax={1} aria-valuenow={score}>
          <span aria-hidden="true" className="absolute inset-y-0 left-1/2 border-l border-foreground/25" />
          {score !== 0 && <span className="absolute inset-y-0 rounded-sm" style={{ left: score > 0 ? "50%" : `${50 - width}%`, width: `${width}%`, backgroundColor: score > 0 ? "var(--positive)" : "var(--destructive)" }} />}
        </div>
        <span className={`col-span-1 text-right font-mono text-[10px] tabular-nums sm:text-xs ${score > 0 ? "text-positive" : score < 0 ? "text-destructive" : "text-muted-foreground"}`}>{score.toFixed(2)}</span>
      </div>;
    })}
    <div className="grid grid-cols-12 gap-2 border-t pt-2 text-[10px] text-muted-foreground sm:gap-3"><span className="col-span-5" /><span className="col-span-6 flex justify-between font-mono"><span>-1</span><span>-0.5</span><span>0</span><span>0.5</span><span>1</span></span><span /></div>
  </div>;
}

function TagVolume({ rows }: { rows: { nombre: string; valor: number }[] }) {
  const max = Math.max(1, ...rows.map((row) => row.valor));
  return <div className="space-y-3">
    {rows.map((row, index) => <div key={row.nombre} className="grid grid-cols-12 items-center gap-2 sm:gap-3">
      <span className="col-span-3 truncate text-right font-mono text-xs text-muted-foreground sm:col-span-2" title={row.nombre}>{row.nombre}</span>
      <div className="col-span-8 h-6 overflow-hidden rounded-sm bg-muted/60 sm:col-span-9" role="meter" aria-label={`Frecuencia de etiqueta ${row.nombre}`} aria-valuemin={0} aria-valuemax={max} aria-valuenow={row.valor}>
        <AnimatedBar direction="horizontal" percent={Math.max(2, (row.valor / max) * 100)} color={`var(--chart-${[1, 1, 6, 6, 2, 2, 1, 6][index]})`} delay={Math.min(index * 55, 350)} className="h-full rounded-sm" />
      </div>
      <span className="col-span-1 text-right font-mono text-xs tabular-nums"><AnimatedNumber value={row.valor} duration={700} /></span>
    </div>)}
    <Scale labels={["0", `${Math.round(max / 4)}`, `${Math.round(max / 2)}`, `${Math.round((max * 3) / 4)}`, `${max}`]} labelSpan="col-span-3 sm:col-span-2" barSpan="col-span-8 sm:col-span-9" />
  </div>;
}

function Scale({ labels, labelSpan = "col-span-5", barSpan = "col-span-6" }: { labels: string[]; labelSpan?: string; barSpan?: string }) {
  return <div className="grid grid-cols-12 gap-2 border-t pt-2 text-[10px] text-muted-foreground sm:gap-3"><span className={labelSpan} /><span className={`${barSpan} flex justify-between font-mono`}>{labels.map((label, index) => <span key={`${label}-${index}`}>{label}</span>)}</span><span /></div>;
}

function ScoreBadge({ value }: { value: number }) {
  const tone = value > 0 ? "bg-positive/10 text-positive" : value < 0 ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground";
  return <span className={`inline-flex rounded-full px-2.5 py-1 font-mono text-xs tabular-nums ${tone}`}>{value.toFixed(2)}</span>;
}

function ChartEmpty({ loading }: { loading: boolean }) {
  return <div className="flex min-h-[220px] items-center justify-center text-sm text-muted-foreground">{loading ? "Cargando datos…" : "Sin datos disponibles."}</div>;
}
