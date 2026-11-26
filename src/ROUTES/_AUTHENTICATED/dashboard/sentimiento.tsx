import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { getInteractions } from "@/lib/api-client";
import { indicadoresVivos } from "@/lib/analytics";
import { AreaLine, Bars, Donut, Kpi, Panel } from "@/components/dash/charts";
import { PaginationControls, usePagination } from "@/components/dash/pagination";

export const Route = createFileRoute("/_AUTHENTICATED/dashboard/sentimiento")({ component: SentimentPage });

const SENTIMENT_COLORS = ["var(--positive)", "var(--muted-foreground)", "var(--destructive)"];
const CHANNEL_COLORS: Record<string, string> = {
  telegram: "var(--chart-1)", facebook: "var(--chart-6)", instagram: "var(--chart-4)",
  tiktok: "var(--chart-3)", "twitter/x": "var(--chart-5)", twitter: "var(--chart-5)", x: "var(--chart-5)", discord: "var(--chart-2)",
};

function SentimentPage() {
  const { data, isLoading, error } = useQuery({ queryKey: ["interactions"], queryFn: getInteractions, refetchInterval: 30_000 });
  const rows = data?.datos ?? [];
  const scored = rows.filter((row) => row.sentimiento != null);
  const metrics = indicadoresVivos(scored);
  const pagination = usePagination(scored);
  const mean = scored.length
    ? (scored.reduce((sum, row) => sum + Number(row.sentimiento), 0) / scored.length).toFixed(2)
    : "—";
  const sentimentTotal = metrics.por_sentimiento.reduce((sum, item) => sum + item.valor, 0);
  const byDay = new Map<string, number[]>();
  for (const row of scored) {
    const day = row.timestamp.slice(0, 10);
    const values = byDay.get(day) ?? [];
    values.push(Number(row.sentimiento));
    byDay.set(day, values);
  }
  const trend = [...byDay.entries()].sort(([a], [b]) => a.localeCompare(b)).slice(-30)
    .map(([mes, values]) => ({ mes, valor: Number((values.reduce((sum, value) => sum + value, 0) / values.length).toFixed(3)) }));
  const topics = metrics.por_tema.filter((topic) => scored.some((row) => row.tema === topic.nombre))
    .map((topic) => ({ nombre: topic.nombre, valor: topic.sentimiento })).sort((a, b) => b.valor - a.valor);
  const channels = countByChannel(scored);

  return (
    <section className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">Sentimiento</h1>
        <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-positive" />
          Clasificación directa de los valores numéricos almacenados (-1 a 1).
        </p>
      </header>

      {error && <p role="alert" className="rounded-md border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">No se pudo cargar sentimiento: {error.message}</p>}

      <section aria-label="Indicadores de sentimiento" className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi label="Promedio" value={isLoading ? "—" : mean} tone="positive" />
        <Kpi label="Positivas" value={isLoading ? "—" : metrics.por_sentimiento[0]?.valor ?? 0} tone="positive" />
        <Kpi label="Neutrales" value={isLoading ? "—" : metrics.por_sentimiento[1]?.valor ?? 0} />
        <Kpi label="Negativas" value={isLoading ? "—" : metrics.por_sentimiento[2]?.valor ?? 0} tone="destructive" />
      </section>

      <section aria-label="Distribución y tendencia de sentimiento" className="grid grid-cols-1 items-stretch gap-4 xl:grid-cols-2">
        <Panel title="Distribución" hint={`${sentimentTotal} interacciones analizadas`}>
          <div className="min-h-[250px]">
            {sentimentTotal ? <Donut data={metrics.por_sentimiento} colors={SENTIMENT_COLORS} height={240} /> : <ChartEmpty loading={isLoading} />}
          </div>
        </Panel>
        <Panel title="Promedio diario" hint="Últimos 30 días con actividad">
          {trend.length ? <AreaLine data={trend} /> : <ChartEmpty loading={isLoading} />}
        </Panel>
      </section>

      <section aria-label="Sentimiento por tema y canal" className="grid grid-cols-1 items-stretch gap-4 xl:grid-cols-2">
        <Panel title="Por tema" hint="Puntuación media (-1 a 1)">
          {topics.length ? <Bars data={topics} horizontal /> : <ChartEmpty loading={isLoading} />}
        </Panel>
        <Panel title="Por canal" hint="Interacciones clasificadas">
          {channels.length ? <Bars data={channels} colorForName={(name) => CHANNEL_COLORS[name.toLowerCase()] ?? "var(--chart-1)"} /> : <ChartEmpty loading={isLoading} />}
        </Panel>
      </section>

      <Panel title="Interacciones analizadas" hint={`${scored.length} con sentimiento`}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead><tr className="border-b text-xs uppercase tracking-wide text-muted-foreground">
              <th scope="col" className="py-3 pr-4 font-medium">ID</th>
              <th scope="col" className="px-4 py-3 font-medium">Canal</th>
              <th scope="col" className="px-4 py-3 font-medium">Tema</th>
              <th scope="col" className="px-4 py-3 font-medium">Sentimiento</th>
              <th scope="col" className="py-3 pl-4 text-right font-medium">Clase</th>
            </tr></thead>
            <tbody className="divide-y divide-border">
              {pagination.rows.map((row) => {
                const value = Number(row.sentimiento);
                const className = value > 0 ? "Positivo" : value < 0 ? "Negativo" : "Neutral";
                return <tr key={row.id_interaccion} className="transition-colors hover:bg-muted/40">
                  <td className="py-3 pr-4 font-mono text-xs tabular-nums">{row.id_interaccion}</td>
                  <td className="px-4 py-3">{row.canal}</td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{row.tema || "—"}</td>
                  <td className={`px-4 py-3 font-mono tabular-nums ${value > 0 ? "text-positive" : value < 0 ? "text-destructive" : "text-muted-foreground"}`}>{value.toFixed(2)}</td>
                  <td className="py-3 pl-4 text-right"><SentimentBadge label={className} /></td>
                </tr>;
              })}
              {!scored.length && <tr><td colSpan={5} className="py-10 text-center text-muted-foreground">{isLoading ? "Cargando interacciones…" : "No hay interacciones con sentimiento registrado."}</td></tr>}
            </tbody>
          </table>
        </div>
        <PaginationControls page={pagination.page} pageCount={pagination.pageCount} total={pagination.total} onPageChange={pagination.setPage} />
      </Panel>
    </section>
  );
}

function countByChannel(rows: { canal: string }[]) {
  const counts = new Map<string, number>();
  for (const row of rows) counts.set(row.canal || "Sin canal", (counts.get(row.canal || "Sin canal") ?? 0) + 1);
  return [...counts].map(([nombre, valor]) => ({ nombre, valor })).sort((a, b) => b.valor - a.valor);
}

function ChartEmpty({ loading }: { loading: boolean }) {
  return <div className="flex h-[240px] items-center justify-center text-sm text-muted-foreground">{loading ? "Cargando datos…" : "Sin datos disponibles."}</div>;
}

function SentimentBadge({ label }: { label: string }) {
  const classes = label === "Positivo" ? "bg-positive/10 text-positive" : label === "Negativo" ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground";
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs ${classes}`}>{label}</span>;
}
