import { n as getInteractions } from "./api-client-p1qAGnHD.js";
import { n as indicadoresVivos } from "./analytics-C_cLsKsE.js";
import { n as AnimatedNumber, t as AnimatedBar } from "./dashboard-animations-CRf6xNrE.js";
import { n as usePagination, o as Kpi, s as Panel, t as PaginationControls } from "./pagination-CPyCmpmz.js";
import { jsx, jsxs } from "react/jsx-runtime";
import { useQuery } from "@tanstack/react-query";
//#region src/routes/_AUTHENTICATED/dashboard/temas.tsx?tsr-split=component
function TopicsPage() {
	const { data, isLoading, error } = useQuery({
		queryKey: ["interactions"],
		queryFn: getInteractions,
		refetchInterval: 3e4
	});
	const rows = data?.datos ?? [];
	const topics = [...indicadoresVivos(rows).por_tema].sort((a, b) => b.valor - a.valor);
	const topicPage = usePagination(topics);
	const taggedRows = rows.filter((row) => Boolean(row.tema?.trim()));
	const tags = /* @__PURE__ */ new Map();
	for (const row of rows) for (const tag of row.etiquetas ?? []) {
		const normalized = tag.trim();
		if (normalized) tags.set(normalized, (tags.get(normalized) ?? 0) + 1);
	}
	const popularTags = [...tags].map(([nombre, valor]) => ({
		nombre,
		valor
	})).sort((a, b) => b.valor - a.valor).slice(0, 8);
	const topTopic = topics[0];
	return /* @__PURE__ */ jsxs("section", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ jsxs("header", { children: [/* @__PURE__ */ jsx("h1", {
				className: "text-2xl font-semibold tracking-tight",
				children: "Temas principales"
			}), /* @__PURE__ */ jsxs("p", {
				className: "mt-2 flex items-center gap-2 text-sm text-muted-foreground",
				children: [/* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					className: "h-2 w-2 rounded-full bg-positive"
				}), "Tendencias calculadas a partir de las interacciones actuales."]
			})] }),
			error && /* @__PURE__ */ jsxs("p", {
				role: "alert",
				className: "rounded-md border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive",
				children: ["No se pudieron cargar los temas: ", error.message]
			}),
			/* @__PURE__ */ jsxs("section", {
				"aria-label": "Indicadores de temas",
				className: "grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4",
				children: [
					/* @__PURE__ */ jsx(Kpi, {
						label: "Temas activos",
						value: isLoading ? "—" : topics.length
					}),
					/* @__PURE__ */ jsx(Kpi, {
						label: "Tema más activo",
						value: isLoading ? "—" : topTopic?.nombre ?? "—",
						tone: "positive"
					}),
					/* @__PURE__ */ jsx(Kpi, {
						label: "Clasificadas",
						value: isLoading ? "—" : taggedRows.length
					}),
					/* @__PURE__ */ jsx(Kpi, {
						label: "Etiquetas",
						value: isLoading ? "—" : tags.size
					})
				]
			}),
			/* @__PURE__ */ jsxs("section", {
				"aria-label": "Popularidad y sentimiento por tema",
				className: "grid grid-cols-1 items-stretch gap-4 xl:grid-cols-2",
				children: [/* @__PURE__ */ jsx(Panel, {
					title: "Temas más populares",
					hint: "Volumen de interacciones",
					children: topics.length ? /* @__PURE__ */ jsx(TopicVolume, { rows: topics.slice(0, 8) }) : /* @__PURE__ */ jsx(ChartEmpty, { loading: isLoading })
				}), /* @__PURE__ */ jsx(Panel, {
					title: "Sentimiento medio por tema",
					hint: "Escala de -1 a +1",
					children: topics.some((topic) => rows.some((row) => row.tema === topic.nombre && row.sentimiento != null)) ? /* @__PURE__ */ jsx(TopicSentiment, { rows: topics.filter((topic) => rows.some((row) => row.tema === topic.nombre && row.sentimiento != null)).slice(0, 8) }) : /* @__PURE__ */ jsx(ChartEmpty, { loading: isLoading })
				})]
			}),
			/* @__PURE__ */ jsx(Panel, {
				title: "Etiquetas populares",
				hint: "Frecuencia de uso",
				children: popularTags.length ? /* @__PURE__ */ jsx(TagVolume, { rows: popularTags }) : /* @__PURE__ */ jsx(ChartEmpty, { loading: isLoading })
			}),
			/* @__PURE__ */ jsxs(Panel, {
				title: "Detalle de temas",
				hint: `${topics.length} temas`,
				children: [/* @__PURE__ */ jsx("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ jsxs("table", {
						className: "w-full min-w-[560px] border-collapse text-left text-sm",
						children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
							className: "border-b text-xs uppercase tracking-wide text-muted-foreground",
							children: [
								/* @__PURE__ */ jsx("th", {
									scope: "col",
									className: "py-3 pr-4 font-medium",
									children: "Tema"
								}),
								/* @__PURE__ */ jsx("th", {
									scope: "col",
									className: "px-4 py-3 text-right font-medium",
									children: "Interacciones"
								}),
								/* @__PURE__ */ jsx("th", {
									scope: "col",
									className: "py-3 pl-4 text-right font-medium",
									children: "Sentimiento promedio"
								})
							]
						}) }), /* @__PURE__ */ jsxs("tbody", {
							className: "divide-y divide-border",
							children: [topicPage.rows.map((topic) => /* @__PURE__ */ jsxs("tr", {
								className: "transition-colors hover:bg-muted/40",
								children: [
									/* @__PURE__ */ jsx("td", {
										className: "py-3 pr-4 font-mono text-xs",
										children: topic.nombre
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-4 py-3 text-right font-mono tabular-nums",
										children: topic.valor
									}),
									/* @__PURE__ */ jsx("td", {
										className: "py-3 pl-4 text-right",
										children: /* @__PURE__ */ jsx(ScoreBadge, { value: topic.sentimiento })
									})
								]
							}, topic.nombre)), !topics.length && /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
								colSpan: 3,
								className: "py-10 text-center text-muted-foreground",
								children: isLoading ? "Cargando temas…" : "Sin temas clasificados."
							}) })]
						})]
					})
				}), /* @__PURE__ */ jsx(PaginationControls, {
					page: topicPage.page,
					pageCount: topicPage.pageCount,
					total: topicPage.total,
					onPageChange: topicPage.setPage
				})]
			})
		]
	});
}
function TopicVolume({ rows }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-3",
		children: [rows.map((row, index) => /* @__PURE__ */ jsxs("div", {
			className: "grid grid-cols-12 items-center gap-2 sm:gap-3",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: "col-span-5 truncate text-right font-mono text-[10px] text-muted-foreground sm:text-xs",
					title: row.nombre,
					children: row.nombre
				}),
				/* @__PURE__ */ jsx("div", {
					className: "col-span-6 h-5 overflow-hidden rounded-sm bg-muted/60",
					role: "meter",
					"aria-label": `Interacciones de ${row.nombre}`,
					"aria-valuemin": 0,
					"aria-valuemax": Math.max(1, rows[0]?.valor ?? 1),
					"aria-valuenow": row.valor,
					children: /* @__PURE__ */ jsx(AnimatedBar, {
						direction: "horizontal",
						percent: Math.max(2, row.valor / Math.max(1, rows[0]?.valor ?? 1) * 100),
						color: `var(--chart-${[
							1,
							1,
							6,
							6,
							2,
							2,
							1,
							6
						][index]})`,
						delay: Math.min(index * 55, 350),
						className: "h-full rounded-sm"
					})
				}),
				/* @__PURE__ */ jsx("span", {
					className: "col-span-1 text-right font-mono text-xs tabular-nums",
					children: /* @__PURE__ */ jsx(AnimatedNumber, {
						value: row.valor,
						duration: 700
					})
				})
			]
		}, row.nombre)), /* @__PURE__ */ jsx(Scale, { labels: [
			"0",
			`${Math.round((rows[0]?.valor ?? 0) / 4)}`,
			`${Math.round((rows[0]?.valor ?? 0) / 2)}`,
			`${Math.round((rows[0]?.valor ?? 0) * 3 / 4)}`,
			`${rows[0]?.valor ?? 0}`
		] })]
	});
}
function TopicSentiment({ rows }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-3",
		children: [rows.map((row) => {
			const score = Math.max(-1, Math.min(1, row.sentimiento));
			const width = Math.abs(score) * 50;
			return /* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-12 items-center gap-2 sm:gap-3",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: "col-span-5 truncate text-right font-mono text-[10px] text-muted-foreground sm:text-xs",
						title: row.nombre,
						children: row.nombre
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "relative col-span-6 h-5 overflow-hidden rounded-sm bg-muted/60",
						role: "meter",
						"aria-label": `Sentimiento promedio de ${row.nombre}`,
						"aria-valuemin": -1,
						"aria-valuemax": 1,
						"aria-valuenow": score,
						children: [/* @__PURE__ */ jsx("span", {
							"aria-hidden": "true",
							className: "absolute inset-y-0 left-1/2 border-l border-foreground/25"
						}), score !== 0 && /* @__PURE__ */ jsx("span", {
							className: "absolute inset-y-0 rounded-sm",
							style: {
								left: score > 0 ? "50%" : `${50 - width}%`,
								width: `${width}%`,
								backgroundColor: score > 0 ? "var(--positive)" : "var(--destructive)"
							}
						})]
					}),
					/* @__PURE__ */ jsx("span", {
						className: `col-span-1 text-right font-mono text-[10px] tabular-nums sm:text-xs ${score > 0 ? "text-positive" : score < 0 ? "text-destructive" : "text-muted-foreground"}`,
						children: score.toFixed(2)
					})
				]
			}, row.nombre);
		}), /* @__PURE__ */ jsxs("div", {
			className: "grid grid-cols-12 gap-2 border-t pt-2 text-[10px] text-muted-foreground sm:gap-3",
			children: [
				/* @__PURE__ */ jsx("span", { className: "col-span-5" }),
				/* @__PURE__ */ jsxs("span", {
					className: "col-span-6 flex justify-between font-mono",
					children: [
						/* @__PURE__ */ jsx("span", { children: "-1" }),
						/* @__PURE__ */ jsx("span", { children: "-0.5" }),
						/* @__PURE__ */ jsx("span", { children: "0" }),
						/* @__PURE__ */ jsx("span", { children: "0.5" }),
						/* @__PURE__ */ jsx("span", { children: "1" })
					]
				}),
				/* @__PURE__ */ jsx("span", {})
			]
		})]
	});
}
function TagVolume({ rows }) {
	const max = Math.max(1, ...rows.map((row) => row.valor));
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-3",
		children: [rows.map((row, index) => /* @__PURE__ */ jsxs("div", {
			className: "grid grid-cols-12 items-center gap-2 sm:gap-3",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: "col-span-3 truncate text-right font-mono text-xs text-muted-foreground sm:col-span-2",
					title: row.nombre,
					children: row.nombre
				}),
				/* @__PURE__ */ jsx("div", {
					className: "col-span-8 h-6 overflow-hidden rounded-sm bg-muted/60 sm:col-span-9",
					role: "meter",
					"aria-label": `Frecuencia de etiqueta ${row.nombre}`,
					"aria-valuemin": 0,
					"aria-valuemax": max,
					"aria-valuenow": row.valor,
					children: /* @__PURE__ */ jsx(AnimatedBar, {
						direction: "horizontal",
						percent: Math.max(2, row.valor / max * 100),
						color: `var(--chart-${[
							1,
							1,
							6,
							6,
							2,
							2,
							1,
							6
						][index]})`,
						delay: Math.min(index * 55, 350),
						className: "h-full rounded-sm"
					})
				}),
				/* @__PURE__ */ jsx("span", {
					className: "col-span-1 text-right font-mono text-xs tabular-nums",
					children: /* @__PURE__ */ jsx(AnimatedNumber, {
						value: row.valor,
						duration: 700
					})
				})
			]
		}, row.nombre)), /* @__PURE__ */ jsx(Scale, {
			labels: [
				"0",
				`${Math.round(max / 4)}`,
				`${Math.round(max / 2)}`,
				`${Math.round(max * 3 / 4)}`,
				`${max}`
			],
			labelSpan: "col-span-3 sm:col-span-2",
			barSpan: "col-span-8 sm:col-span-9"
		})]
	});
}
function Scale({ labels, labelSpan = "col-span-5", barSpan = "col-span-6" }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "grid grid-cols-12 gap-2 border-t pt-2 text-[10px] text-muted-foreground sm:gap-3",
		children: [
			/* @__PURE__ */ jsx("span", { className: labelSpan }),
			/* @__PURE__ */ jsx("span", {
				className: `${barSpan} flex justify-between font-mono`,
				children: labels.map((label, index) => /* @__PURE__ */ jsx("span", { children: label }, `${label}-${index}`))
			}),
			/* @__PURE__ */ jsx("span", {})
		]
	});
}
function ScoreBadge({ value }) {
	return /* @__PURE__ */ jsx("span", {
		className: `inline-flex rounded-full px-2.5 py-1 font-mono text-xs tabular-nums ${value > 0 ? "bg-positive/10 text-positive" : value < 0 ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground"}`,
		children: value.toFixed(2)
	});
}
function ChartEmpty({ loading }) {
	return /* @__PURE__ */ jsx("div", {
		className: "flex min-h-[220px] items-center justify-center text-sm text-muted-foreground",
		children: loading ? "Cargando datos…" : "Sin datos disponibles."
	});
}
//#endregion
export { TopicsPage as component };
