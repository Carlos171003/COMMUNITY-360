import { t as getAnalytics } from "./api-client-hBuSWfIt.js";
import { n as AnimatedNumber, t as AnimatedBar } from "./dashboard-animations-CbnkX0mC.js";
import { n as usePagination, o as Kpi, s as Panel, t as PaginationControls } from "./pagination-BVhL5-Za.js";
import { jsx, jsxs } from "react/jsx-runtime";
import { useQuery } from "@tanstack/react-query";
//#region src/routes/_AUTHENTICATED/dashboard/riesgo.tsx?tsr-split=component
var PLATFORM_COLORS = {
	facebook: "var(--chart-6)",
	discord: "var(--chart-2)",
	telegram: "var(--chart-1)",
	instagram: "var(--chart-4)",
	"twitter/x": "var(--chart-5)",
	twitter: "var(--chart-5)",
	x: "var(--chart-5)",
	tiktok: "var(--chart-3)"
};
function RiskPage() {
	const { data, isLoading, error } = useQuery({
		queryKey: ["analytics"],
		queryFn: getAnalytics,
		refetchInterval: 3e4
	});
	const users = data?.usuarios ?? [];
	const risk = users.filter((user) => user.estatus === "en_riesgo");
	const inactive = users.filter((user) => user.estatus === "inactivo");
	const active = users.filter((user) => user.estatus === "activo");
	const attention = [...risk, ...inactive].sort((a, b) => {
		if (a.estatus !== b.estatus) return a.estatus === "en_riesgo" ? -1 : 1;
		return (a.ultima_actividad ?? "").localeCompare(b.ultima_actividad ?? "");
	});
	const pagination = usePagination(attention);
	const platformCounts = /* @__PURE__ */ new Map();
	for (const user of risk) {
		const name = user.plataforma_principal?.trim() || "Sin plataforma";
		platformCounts.set(name, (platformCounts.get(name) ?? 0) + 1);
	}
	const platformData = [...platformCounts].map(([nombre, valor]) => ({
		nombre,
		valor
	})).sort((a, b) => b.valor - a.valor);
	const percentAtRisk = users.length ? risk.length / users.length * 100 : 0;
	return /* @__PURE__ */ jsxs("section", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ jsxs("header", { children: [/* @__PURE__ */ jsx("h1", {
				className: "text-2xl font-semibold tracking-tight",
				children: "Alertas de riesgo"
			}), /* @__PURE__ */ jsxs("p", {
				className: "mt-2 flex items-center gap-2 text-sm text-muted-foreground",
				children: [/* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					className: "h-2 w-2 rounded-full bg-positive"
				}), "Se muestra el estado guardado en la base; no es una predicción."]
			})] }),
			error && /* @__PURE__ */ jsxs("p", {
				role: "alert",
				className: "rounded-md border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive",
				children: ["No se pudieron cargar las alertas: ", error.message]
			}),
			/* @__PURE__ */ jsxs("section", {
				"aria-label": "Indicadores de riesgo",
				className: "grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4",
				children: [
					/* @__PURE__ */ jsx(Kpi, {
						label: "En riesgo",
						value: isLoading ? "—" : risk.length,
						tone: "destructive"
					}),
					/* @__PURE__ */ jsx(Kpi, {
						label: "Inactivos",
						value: isLoading ? "—" : inactive.length
					}),
					/* @__PURE__ */ jsx(Kpi, {
						label: "Activos",
						value: isLoading ? "—" : active.length,
						tone: "positive"
					}),
					/* @__PURE__ */ jsx(Kpi, {
						label: "% en riesgo",
						value: isLoading ? "—" : percentAtRisk.toFixed(1),
						suffix: "%",
						tone: "destructive"
					})
				]
			}),
			/* @__PURE__ */ jsxs("section", {
				"aria-label": "Distribución de riesgo",
				className: "grid grid-cols-1 items-stretch gap-4 xl:grid-cols-2",
				children: [/* @__PURE__ */ jsx(Panel, {
					title: "Usuarios por estado",
					hint: "Clasificación actual",
					children: /* @__PURE__ */ jsx(StatusChart, { data: [
						{
							nombre: "en_riesgo",
							valor: risk.length,
							color: "var(--destructive)"
						},
						{
							nombre: "activo",
							valor: active.length,
							color: "var(--positive)"
						},
						{
							nombre: "inactivo",
							valor: inactive.length,
							color: "var(--muted-foreground)"
						}
					] })
				}), /* @__PURE__ */ jsx(Panel, {
					title: "En riesgo por plataforma",
					hint: "Participantes",
					children: platformData.length ? /* @__PURE__ */ jsx(PlatformChart, { data: platformData }) : /* @__PURE__ */ jsx(ChartEmpty, { loading: isLoading })
				})]
			}),
			/* @__PURE__ */ jsxs(Panel, {
				title: "Participantes que requieren atención",
				hint: `${attention.length} participantes`,
				children: [/* @__PURE__ */ jsx("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ jsxs("table", {
						className: "w-full min-w-[700px] border-collapse text-left text-sm",
						children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
							className: "border-b text-xs uppercase tracking-wide text-muted-foreground",
							children: [
								/* @__PURE__ */ jsx("th", {
									scope: "col",
									className: "py-3 pr-4 font-medium",
									children: "Alias"
								}),
								/* @__PURE__ */ jsx("th", {
									scope: "col",
									className: "px-4 py-3 font-medium",
									children: "Estado"
								}),
								/* @__PURE__ */ jsx("th", {
									scope: "col",
									className: "px-4 py-3 font-medium",
									children: "Mensajes 30 días"
								}),
								/* @__PURE__ */ jsx("th", {
									scope: "col",
									className: "px-4 py-3 font-medium",
									children: "Última actividad"
								}),
								/* @__PURE__ */ jsx("th", {
									scope: "col",
									className: "py-3 pl-4 text-right font-medium",
									children: "Interés"
								})
							]
						}) }), /* @__PURE__ */ jsxs("tbody", {
							className: "divide-y divide-border",
							children: [pagination.rows.map((user) => /* @__PURE__ */ jsxs("tr", {
								className: "transition-colors hover:bg-muted/40",
								children: [
									/* @__PURE__ */ jsx("td", {
										className: "py-3 pr-4 font-medium",
										children: user.alias || "Sin alias"
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-4 py-3",
										children: /* @__PURE__ */ jsx(StatusBadge, { status: user.estatus })
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-4 py-3 font-mono tabular-nums",
										children: user.mensajes_30d ?? 0
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-4 py-3 font-mono text-muted-foreground tabular-nums",
										children: formatDate(user.ultima_actividad)
									}),
									/* @__PURE__ */ jsx("td", {
										className: "py-3 pl-4 text-right text-muted-foreground",
										children: user.interes_principal || "—"
									})
								]
							}, user.id_usuario)), !attention.length && /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
								colSpan: 5,
								className: "py-10 text-center text-muted-foreground",
								children: isLoading ? "Cargando participantes…" : "No hay participantes que requieran atención."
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
function StatusChart({ data }) {
	const max = Math.max(1, ...data.map((item) => item.valor));
	const ticks = [
		1,
		.75,
		.5,
		.25,
		0
	];
	return /* @__PURE__ */ jsxs("div", {
		className: "flex h-[260px] gap-3",
		role: "img",
		"aria-label": `Usuarios por estado: ${data.map((item) => `${item.nombre} ${item.valor}`).join(", ")}`,
		children: [/* @__PURE__ */ jsx("div", {
			className: "flex flex-col justify-between pb-8 text-right font-mono text-[10px] tabular-nums text-muted-foreground",
			children: ticks.map((tick) => /* @__PURE__ */ jsx("span", { children: Math.round(max * tick) }, tick))
		}), /* @__PURE__ */ jsxs("div", {
			className: "relative flex flex-1 flex-col justify-between",
			children: [
				/* @__PURE__ */ jsx("div", {
					className: "absolute inset-x-0 top-0 bottom-8 flex flex-col justify-between",
					"aria-hidden": "true",
					children: ticks.slice(0, -1).map((tick) => /* @__PURE__ */ jsx("span", { className: "border-t border-border/70" }, tick))
				}),
				/* @__PURE__ */ jsx("div", {
					className: "relative grid flex-1 grid-cols-3 items-end gap-4 border-b border-border px-3 pt-4",
					children: data.map((item, index) => /* @__PURE__ */ jsxs("div", {
						className: "z-10 flex h-full flex-col items-center justify-end gap-1",
						children: [/* @__PURE__ */ jsx("span", {
							className: "font-mono text-xs tabular-nums text-muted-foreground",
							children: /* @__PURE__ */ jsx(AnimatedNumber, {
								value: item.valor,
								duration: 700
							})
						}), /* @__PURE__ */ jsx(AnimatedBar, {
							direction: "vertical",
							percent: item.valor ? Math.max(3, item.valor / max * 88) : 0,
							color: item.color,
							delay: index * 80,
							className: "w-full max-w-16 rounded-t-sm"
						})]
					}, item.nombre))
				}),
				/* @__PURE__ */ jsx("div", {
					className: "grid grid-cols-3 gap-4 pt-2 text-center font-mono text-[10px] text-muted-foreground",
					children: data.map((item) => /* @__PURE__ */ jsx("span", {
						className: "truncate",
						title: item.nombre,
						children: item.nombre
					}, item.nombre))
				})
			]
		})]
	});
}
function PlatformChart({ data }) {
	const max = Math.max(1, ...data.map((item) => item.valor));
	return /* @__PURE__ */ jsxs("div", {
		className: "flex h-[260px] gap-3",
		role: "img",
		"aria-label": `Participantes en riesgo por plataforma: ${data.map((item) => `${item.nombre} ${item.valor}`).join(", ")}`,
		children: [/* @__PURE__ */ jsx("div", {
			className: "flex flex-col justify-between pb-8 text-right font-mono text-[10px] tabular-nums text-muted-foreground",
			children: [
				1,
				.75,
				.5,
				.25,
				0
			].map((tick) => /* @__PURE__ */ jsx("span", { children: Math.round(max * tick) }, tick))
		}), /* @__PURE__ */ jsxs("div", {
			className: "relative flex flex-1 flex-col justify-between",
			children: [
				/* @__PURE__ */ jsx("div", {
					className: "absolute inset-x-0 top-0 bottom-8 flex flex-col justify-between",
					"aria-hidden": "true",
					children: [
						1,
						.75,
						.5,
						.25
					].map((tick) => /* @__PURE__ */ jsx("span", { className: "border-t border-border/70" }, tick))
				}),
				/* @__PURE__ */ jsx("div", {
					className: "relative grid flex-1 items-end gap-2 border-b border-border px-1 pt-4",
					style: { gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))` },
					children: data.map((item, index) => {
						const color = PLATFORM_COLORS[item.nombre.toLowerCase()] ?? "var(--chart-1)";
						return /* @__PURE__ */ jsxs("div", {
							className: "z-10 flex h-full min-w-0 flex-col items-center justify-end gap-1",
							title: `${item.nombre}: ${item.valor}`,
							children: [/* @__PURE__ */ jsx("span", {
								className: "font-mono text-[10px] tabular-nums text-muted-foreground",
								children: /* @__PURE__ */ jsx(AnimatedNumber, {
									value: item.valor,
									duration: 700
								})
							}), /* @__PURE__ */ jsx(AnimatedBar, {
								direction: "vertical",
								percent: item.valor ? Math.max(3, item.valor / max * 88) : 0,
								color,
								delay: Math.min(index * 55, 350),
								className: "w-full max-w-12 rounded-t-sm"
							})]
						}, item.nombre);
					})
				}),
				/* @__PURE__ */ jsx("div", {
					className: "grid gap-2 pt-2 text-center text-[10px] text-muted-foreground",
					style: { gridTemplateColumns: `repeat(${data.length}, minmax(0, 1fr))` },
					children: data.map((item) => /* @__PURE__ */ jsx("span", {
						className: "truncate",
						title: item.nombre,
						children: item.nombre
					}, item.nombre))
				})
			]
		})]
	});
}
function ChartEmpty({ loading }) {
	return /* @__PURE__ */ jsx("div", {
		className: "flex h-[260px] items-center justify-center text-sm text-muted-foreground",
		children: loading ? "Cargando distribución…" : "No hay participantes en riesgo."
	});
}
function StatusBadge({ status }) {
	return /* @__PURE__ */ jsx("span", {
		className: `inline-flex rounded-full px-2.5 py-1 font-mono text-[10px] ${status === "en_riesgo" ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground"}`,
		children: status
	});
}
function formatDate(value) {
	if (!value) return "—";
	const date = new Date(value);
	return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat("es-MX", {
		dateStyle: "medium",
		timeZone: "UTC"
	}).format(date);
}
//#endregion
export { RiskPage as component };
