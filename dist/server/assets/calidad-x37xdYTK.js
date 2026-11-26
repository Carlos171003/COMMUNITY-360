import { t as getAnalytics } from "./api-client-p1qAGnHD.js";
import { n as AnimatedNumber, t as AnimatedBar } from "./dashboard-animations-CRf6xNrE.js";
import { n as usePagination, o as Kpi, s as Panel, t as PaginationControls } from "./pagination-CPyCmpmz.js";
import { jsx, jsxs } from "react/jsx-runtime";
import { useQuery } from "@tanstack/react-query";
//#region src/routes/_AUTHENTICATED/dashboard/calidad.tsx?tsr-split=component
function QualityPage() {
	const { data, isLoading, error } = useQuery({
		queryKey: ["analytics"],
		queryFn: getAnalytics,
		refetchInterval: 3e4
	});
	const runs = data?.bitacora ?? [];
	const rejected = data?.cuarentena ?? [];
	const runsPage = usePagination(runs);
	const rejectedPage = usePagination(rejected);
	const received = runs.reduce((sum, run) => sum + (run.recibidos ?? 0), 0);
	const accepted = runs.reduce((sum, run) => sum + (run.aceptados ?? 0), 0);
	const rejectedFromRuns = runs.reduce((sum, run) => sum + (run.rechazados ?? 0), 0);
	const knownTotal = accepted + rejectedFromRuns;
	const acceptedPct = knownTotal ? accepted / knownTotal * 100 : 0;
	const rejectedPct = knownTotal ? rejectedFromRuns / knownTotal * 100 : 0;
	const reasons = /* @__PURE__ */ new Map();
	for (const item of rejected) reasons.set(item.motivo, (reasons.get(item.motivo) ?? 0) + 1);
	const reasonRows = [...reasons].map(([nombre, valor]) => ({
		nombre,
		valor
	})).sort((a, b) => b.valor - a.valor);
	return /* @__PURE__ */ jsxs("section", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ jsxs("header", { children: [/* @__PURE__ */ jsx("h1", {
				className: "text-2xl font-semibold tracking-tight",
				children: "Calidad de datos"
			}), /* @__PURE__ */ jsxs("p", {
				className: "mt-2 flex items-center gap-2 text-sm text-muted-foreground",
				children: [/* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					className: "h-2 w-2 rounded-full bg-positive"
				}), "Trazabilidad disponible en la bitácora ETL y cuarentena."]
			})] }),
			error && /* @__PURE__ */ jsxs("p", {
				role: "alert",
				className: "rounded-md border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive",
				children: ["No se pudo consultar la bitácora: ", error.message]
			}),
			/* @__PURE__ */ jsxs("section", {
				"aria-label": "Indicadores de calidad ETL",
				className: "grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4",
				children: [
					/* @__PURE__ */ jsx(Kpi, {
						label: "Recibidos (ETL)",
						value: isLoading ? "—" : received
					}),
					/* @__PURE__ */ jsx(Kpi, {
						label: "Aceptados",
						value: isLoading ? "—" : accepted,
						suffix: knownTotal ? ` · ${acceptedPct.toFixed(1)}%` : "",
						tone: "positive"
					}),
					/* @__PURE__ */ jsx(Kpi, {
						label: "Rechazados",
						value: isLoading ? "—" : rejectedFromRuns,
						suffix: knownTotal ? ` · ${rejectedPct.toFixed(1)}%` : "",
						tone: "destructive"
					}),
					/* @__PURE__ */ jsx(Kpi, {
						label: "Cuarentena total",
						value: isLoading ? "—" : data?.cuarentena_total ?? 0,
						tone: "accent"
					})
				]
			}),
			/* @__PURE__ */ jsx(Panel, {
				title: "Rechazos recientes por motivo",
				hint: "Registros en cuarentena",
				children: reasonRows.length ? /* @__PURE__ */ jsx(ReasonBreakdown, { rows: reasonRows }) : /* @__PURE__ */ jsx("div", {
					className: "flex min-h-40 items-center justify-center text-sm text-muted-foreground",
					children: isLoading ? "Cargando rechazos…" : "No hay rechazos recientes en cuarentena."
				})
			}),
			/* @__PURE__ */ jsxs(Panel, {
				title: "Historial ETL",
				hint: `${runs.length} ejecuciones`,
				children: [/* @__PURE__ */ jsx("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ jsxs("table", {
						className: "w-full min-w-[760px] border-collapse text-left text-sm",
						children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
							className: "border-b text-xs uppercase tracking-wide text-muted-foreground",
							children: [
								/* @__PURE__ */ jsx("th", {
									scope: "col",
									className: "py-3 pr-4 font-medium",
									children: "Fecha"
								}),
								/* @__PURE__ */ jsx("th", {
									scope: "col",
									className: "px-4 py-3 font-medium",
									children: "Etapa"
								}),
								/* @__PURE__ */ jsx("th", {
									scope: "col",
									className: "px-4 py-3 font-medium",
									children: "Archivo"
								}),
								/* @__PURE__ */ jsx("th", {
									scope: "col",
									className: "px-4 py-3 text-right font-medium",
									children: "Recibidos"
								}),
								/* @__PURE__ */ jsx("th", {
									scope: "col",
									className: "px-4 py-3 text-right font-medium",
									children: "Aceptados"
								}),
								/* @__PURE__ */ jsx("th", {
									scope: "col",
									className: "py-3 pl-4 text-right font-medium",
									children: "Rechazados"
								})
							]
						}) }), /* @__PURE__ */ jsxs("tbody", {
							className: "divide-y divide-border",
							children: [runsPage.rows.map((run) => /* @__PURE__ */ jsxs("tr", {
								className: "transition-colors hover:bg-muted/40",
								children: [
									/* @__PURE__ */ jsx("td", {
										className: "whitespace-nowrap py-3 pr-4 text-xs text-muted-foreground tabular-nums",
										children: formatDate(run.createdAt)
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-4 py-3 font-mono text-xs",
										children: run.etapa
									}),
									/* @__PURE__ */ jsx("td", {
										className: "max-w-[260px] truncate px-4 py-3 font-mono text-xs text-muted-foreground",
										title: run.archivo ?? void 0,
										children: run.archivo ?? "—"
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-4 py-3 text-right font-mono tabular-nums",
										children: formatCount(run.recibidos)
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-4 py-3 text-right font-mono text-positive tabular-nums",
										children: formatCount(run.aceptados)
									}),
									/* @__PURE__ */ jsx("td", {
										className: "py-3 pl-4 text-right",
										children: /* @__PURE__ */ jsx(CountBadge, { value: run.rechazados })
									})
								]
							}, run.id)), !runs.length && /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
								colSpan: 6,
								className: "py-10 text-center text-muted-foreground",
								children: isLoading ? "Cargando historial ETL…" : "No hay ejecuciones registradas en la bitácora ETL."
							}) })]
						})]
					})
				}), /* @__PURE__ */ jsx(PaginationControls, {
					page: runsPage.page,
					pageCount: runsPage.pageCount,
					total: runsPage.total,
					onPageChange: runsPage.setPage
				})]
			}),
			/* @__PURE__ */ jsxs(Panel, {
				title: "Registros en cuarentena",
				hint: `${rejected.length} registros recientes`,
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
									children: "Interacción"
								}),
								/* @__PURE__ */ jsx("th", {
									scope: "col",
									className: "px-4 py-3 font-medium",
									children: "Motivo"
								}),
								/* @__PURE__ */ jsx("th", {
									scope: "col",
									className: "py-3 pl-4 text-right font-medium",
									children: "Fecha"
								})
							]
						}) }), /* @__PURE__ */ jsxs("tbody", {
							className: "divide-y divide-border",
							children: [rejectedPage.rows.map((item, index) => /* @__PURE__ */ jsxs("tr", {
								className: "transition-colors hover:bg-muted/40",
								children: [
									/* @__PURE__ */ jsx("td", {
										className: "py-3 pr-4 font-mono text-xs tabular-nums",
										children: item.id_interaccion
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-4 py-3",
										children: /* @__PURE__ */ jsx("span", {
											className: "inline-flex rounded-full bg-destructive/10 px-2.5 py-1 font-mono text-[10px] text-destructive",
											children: item.motivo
										})
									}),
									/* @__PURE__ */ jsx("td", {
										className: "whitespace-nowrap py-3 pl-4 text-right text-xs text-muted-foreground tabular-nums",
										children: formatDate(item.createdAt)
									})
								]
							}, `${item.id_interaccion}-${item.createdAt}-${index}`)), !rejected.length && /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
								colSpan: 3,
								className: "py-10 text-center text-muted-foreground",
								children: isLoading ? "Cargando cuarentena…" : "Sin rechazos recientes."
							}) })]
						})]
					})
				}), /* @__PURE__ */ jsx(PaginationControls, {
					page: rejectedPage.page,
					pageCount: rejectedPage.pageCount,
					total: rejectedPage.total,
					onPageChange: rejectedPage.setPage
				})]
			})
		]
	});
}
function ReasonBreakdown({ rows }) {
	const max = Math.max(1, ...rows.map((row) => row.valor));
	return /* @__PURE__ */ jsxs("div", {
		className: "space-y-4",
		children: [rows.slice(0, 8).map((row, index) => /* @__PURE__ */ jsxs("div", {
			className: "grid grid-cols-12 items-center gap-3",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: "col-span-4 truncate text-right font-mono text-xs text-muted-foreground",
					title: row.nombre,
					children: row.nombre
				}),
				/* @__PURE__ */ jsx("div", {
					className: "col-span-7 h-7 overflow-hidden rounded-sm bg-muted/60",
					role: "meter",
					"aria-label": row.nombre,
					"aria-valuemin": 0,
					"aria-valuemax": max,
					"aria-valuenow": row.valor,
					children: /* @__PURE__ */ jsx(AnimatedBar, {
						direction: "horizontal",
						percent: Math.max(3, row.valor / max * 100),
						color: "var(--destructive)",
						delay: Math.min(index * 55, 350),
						className: "h-full rounded-sm"
					})
				}),
				/* @__PURE__ */ jsx("span", {
					className: "col-span-1 text-right font-mono text-xs font-medium text-destructive tabular-nums",
					children: /* @__PURE__ */ jsx(AnimatedNumber, {
						value: row.valor,
						duration: 700
					})
				})
			]
		}, row.nombre)), /* @__PURE__ */ jsxs("div", {
			className: "grid grid-cols-12 gap-3 border-t pt-2 text-[10px] text-muted-foreground",
			children: [
				/* @__PURE__ */ jsx("span", { className: "col-span-4" }),
				/* @__PURE__ */ jsxs("span", {
					className: "col-span-7 flex justify-between font-mono",
					children: [
						/* @__PURE__ */ jsx("span", { children: "0" }),
						/* @__PURE__ */ jsx("span", { children: Math.round(max / 3) }),
						/* @__PURE__ */ jsx("span", { children: Math.round(max * 2 / 3) }),
						/* @__PURE__ */ jsx("span", { children: max })
					]
				}),
				/* @__PURE__ */ jsx("span", {})
			]
		})]
	});
}
function CountBadge({ value }) {
	const count = value ?? 0;
	return count > 0 ? /* @__PURE__ */ jsx("span", {
		className: "inline-flex rounded-full bg-destructive/10 px-2.5 py-1 font-mono text-xs text-destructive tabular-nums",
		children: count
	}) : /* @__PURE__ */ jsx("span", {
		className: "font-mono text-xs text-muted-foreground tabular-nums",
		children: value == null ? "—" : count
	});
}
function formatCount(value) {
	return value == null ? "—" : new Intl.NumberFormat("es-MX").format(value);
}
function formatDate(value) {
	const date = new Date(value);
	return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat("es-MX", {
		dateStyle: "medium",
		timeStyle: "short",
		timeZone: "America/Mexico_City"
	}).format(date);
}
//#endregion
export { QualityPage as component };
