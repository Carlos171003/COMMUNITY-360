import { n as getInteractions } from "./api-client-p1qAGnHD.js";
import { n as indicadoresVivos } from "./analytics-C_cLsKsE.js";
import { a as Donut, i as Bars, n as usePagination, o as Kpi, r as AreaLine, s as Panel, t as PaginationControls } from "./pagination-CPyCmpmz.js";
import { jsx, jsxs } from "react/jsx-runtime";
import { useQuery } from "@tanstack/react-query";
//#region src/routes/_AUTHENTICATED/dashboard/sentimiento.tsx?tsr-split=component
var SENTIMENT_COLORS = [
	"var(--positive)",
	"var(--muted-foreground)",
	"var(--destructive)"
];
var CHANNEL_COLORS = {
	telegram: "var(--chart-1)",
	facebook: "var(--chart-6)",
	instagram: "var(--chart-4)",
	tiktok: "var(--chart-3)",
	"twitter/x": "var(--chart-5)",
	twitter: "var(--chart-5)",
	x: "var(--chart-5)",
	discord: "var(--chart-2)"
};
function SentimentPage() {
	const { data, isLoading, error } = useQuery({
		queryKey: ["interactions"],
		queryFn: getInteractions,
		refetchInterval: 3e4
	});
	const scored = (data?.datos ?? []).filter((row) => row.sentimiento != null);
	const metrics = indicadoresVivos(scored);
	const pagination = usePagination(scored);
	const mean = scored.length ? (scored.reduce((sum, row) => sum + Number(row.sentimiento), 0) / scored.length).toFixed(2) : "—";
	const sentimentTotal = metrics.por_sentimiento.reduce((sum, item) => sum + item.valor, 0);
	const byDay = /* @__PURE__ */ new Map();
	for (const row of scored) {
		const day = row.timestamp.slice(0, 10);
		const values = byDay.get(day) ?? [];
		values.push(Number(row.sentimiento));
		byDay.set(day, values);
	}
	const trend = [...byDay.entries()].sort(([a], [b]) => a.localeCompare(b)).slice(-30).map(([mes, values]) => ({
		mes,
		valor: Number((values.reduce((sum, value) => sum + value, 0) / values.length).toFixed(3))
	}));
	const topics = metrics.por_tema.filter((topic) => scored.some((row) => row.tema === topic.nombre)).map((topic) => ({
		nombre: topic.nombre,
		valor: topic.sentimiento
	})).sort((a, b) => b.valor - a.valor);
	const channels = countByChannel(scored);
	return /* @__PURE__ */ jsxs("section", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ jsxs("header", { children: [/* @__PURE__ */ jsx("h1", {
				className: "text-2xl font-semibold tracking-tight",
				children: "Sentimiento"
			}), /* @__PURE__ */ jsxs("p", {
				className: "mt-2 flex items-center gap-2 text-sm text-muted-foreground",
				children: [/* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					className: "h-2 w-2 rounded-full bg-positive"
				}), "Clasificación directa de los valores numéricos almacenados (-1 a 1)."]
			})] }),
			error && /* @__PURE__ */ jsxs("p", {
				role: "alert",
				className: "rounded-md border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive",
				children: ["No se pudo cargar sentimiento: ", error.message]
			}),
			/* @__PURE__ */ jsxs("section", {
				"aria-label": "Indicadores de sentimiento",
				className: "grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4",
				children: [
					/* @__PURE__ */ jsx(Kpi, {
						label: "Promedio",
						value: isLoading ? "—" : mean,
						tone: "positive"
					}),
					/* @__PURE__ */ jsx(Kpi, {
						label: "Positivas",
						value: isLoading ? "—" : metrics.por_sentimiento[0]?.valor ?? 0,
						tone: "positive"
					}),
					/* @__PURE__ */ jsx(Kpi, {
						label: "Neutrales",
						value: isLoading ? "—" : metrics.por_sentimiento[1]?.valor ?? 0
					}),
					/* @__PURE__ */ jsx(Kpi, {
						label: "Negativas",
						value: isLoading ? "—" : metrics.por_sentimiento[2]?.valor ?? 0,
						tone: "destructive"
					})
				]
			}),
			/* @__PURE__ */ jsxs("section", {
				"aria-label": "Distribución y tendencia de sentimiento",
				className: "grid grid-cols-1 items-stretch gap-4 xl:grid-cols-2",
				children: [/* @__PURE__ */ jsx(Panel, {
					title: "Distribución",
					hint: `${sentimentTotal} interacciones analizadas`,
					children: /* @__PURE__ */ jsx("div", {
						className: "min-h-[250px]",
						children: sentimentTotal ? /* @__PURE__ */ jsx(Donut, {
							data: metrics.por_sentimiento,
							colors: SENTIMENT_COLORS,
							height: 240
						}) : /* @__PURE__ */ jsx(ChartEmpty, { loading: isLoading })
					})
				}), /* @__PURE__ */ jsx(Panel, {
					title: "Promedio diario",
					hint: "Últimos 30 días con actividad",
					children: trend.length ? /* @__PURE__ */ jsx(AreaLine, { data: trend }) : /* @__PURE__ */ jsx(ChartEmpty, { loading: isLoading })
				})]
			}),
			/* @__PURE__ */ jsxs("section", {
				"aria-label": "Sentimiento por tema y canal",
				className: "grid grid-cols-1 items-stretch gap-4 xl:grid-cols-2",
				children: [/* @__PURE__ */ jsx(Panel, {
					title: "Por tema",
					hint: "Puntuación media (-1 a 1)",
					children: topics.length ? /* @__PURE__ */ jsx(Bars, {
						data: topics,
						horizontal: true
					}) : /* @__PURE__ */ jsx(ChartEmpty, { loading: isLoading })
				}), /* @__PURE__ */ jsx(Panel, {
					title: "Por canal",
					hint: "Interacciones clasificadas",
					children: channels.length ? /* @__PURE__ */ jsx(Bars, {
						data: channels,
						colorForName: (name) => CHANNEL_COLORS[name.toLowerCase()] ?? "var(--chart-1)"
					}) : /* @__PURE__ */ jsx(ChartEmpty, { loading: isLoading })
				})]
			}),
			/* @__PURE__ */ jsxs(Panel, {
				title: "Interacciones analizadas",
				hint: `${scored.length} con sentimiento`,
				children: [/* @__PURE__ */ jsx("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ jsxs("table", {
						className: "w-full min-w-[680px] border-collapse text-left text-sm",
						children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
							className: "border-b text-xs uppercase tracking-wide text-muted-foreground",
							children: [
								/* @__PURE__ */ jsx("th", {
									scope: "col",
									className: "py-3 pr-4 font-medium",
									children: "ID"
								}),
								/* @__PURE__ */ jsx("th", {
									scope: "col",
									className: "px-4 py-3 font-medium",
									children: "Canal"
								}),
								/* @__PURE__ */ jsx("th", {
									scope: "col",
									className: "px-4 py-3 font-medium",
									children: "Tema"
								}),
								/* @__PURE__ */ jsx("th", {
									scope: "col",
									className: "px-4 py-3 font-medium",
									children: "Sentimiento"
								}),
								/* @__PURE__ */ jsx("th", {
									scope: "col",
									className: "py-3 pl-4 text-right font-medium",
									children: "Clase"
								})
							]
						}) }), /* @__PURE__ */ jsxs("tbody", {
							className: "divide-y divide-border",
							children: [pagination.rows.map((row) => {
								const value = Number(row.sentimiento);
								const className = value > 0 ? "Positivo" : value < 0 ? "Negativo" : "Neutral";
								return /* @__PURE__ */ jsxs("tr", {
									className: "transition-colors hover:bg-muted/40",
									children: [
										/* @__PURE__ */ jsx("td", {
											className: "py-3 pr-4 font-mono text-xs tabular-nums",
											children: row.id_interaccion
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-4 py-3",
											children: row.canal
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-4 py-3 font-mono text-xs text-muted-foreground",
											children: row.tema || "—"
										}),
										/* @__PURE__ */ jsx("td", {
											className: `px-4 py-3 font-mono tabular-nums ${value > 0 ? "text-positive" : value < 0 ? "text-destructive" : "text-muted-foreground"}`,
											children: value.toFixed(2)
										}),
										/* @__PURE__ */ jsx("td", {
											className: "py-3 pl-4 text-right",
											children: /* @__PURE__ */ jsx(SentimentBadge, { label: className })
										})
									]
								}, row.id_interaccion);
							}), !scored.length && /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
								colSpan: 5,
								className: "py-10 text-center text-muted-foreground",
								children: isLoading ? "Cargando interacciones…" : "No hay interacciones con sentimiento registrado."
							}) })]
						})]
					})
				}), /* @__PURE__ */ jsx(PaginationControls, {
					page: pagination.page,
					pageCount: pagination.pageCount,
					total: pagination.total,
					onPageChange: pagination.setPage
				})]
			})
		]
	});
}
function countByChannel(rows) {
	const counts = /* @__PURE__ */ new Map();
	for (const row of rows) counts.set(row.canal || "Sin canal", (counts.get(row.canal || "Sin canal") ?? 0) + 1);
	return [...counts].map(([nombre, valor]) => ({
		nombre,
		valor
	})).sort((a, b) => b.valor - a.valor);
}
function ChartEmpty({ loading }) {
	return /* @__PURE__ */ jsx("div", {
		className: "flex h-[240px] items-center justify-center text-sm text-muted-foreground",
		children: loading ? "Cargando datos…" : "Sin datos disponibles."
	});
}
function SentimentBadge({ label }) {
	return /* @__PURE__ */ jsx("span", {
		className: `inline-flex rounded-full px-2.5 py-1 text-xs ${label === "Positivo" ? "bg-positive/10 text-positive" : label === "Negativo" ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground"}`,
		children: label
	});
}
//#endregion
export { SentimentPage as component };
