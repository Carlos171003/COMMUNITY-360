import { t as getAnalytics } from "./api-client-p1qAGnHD.js";
import { n as AnimatedNumber, r as AnimatedPolyline, t as AnimatedBar } from "./dashboard-animations-CRf6xNrE.js";
import { n as usePagination, s as Panel, t as PaginationControls } from "./pagination-CPyCmpmz.js";
import { jsx, jsxs } from "react/jsx-runtime";
import { useQuery } from "@tanstack/react-query";
import { Activity, Database, ShieldAlert, Users } from "lucide-react";
//#region src/routes/_AUTHENTICATED/dashboard/participantes.tsx?tsr-split=component
var chartColors = [
	"var(--chart-1)",
	"var(--chart-6)",
	"var(--chart-2)",
	"var(--chart-3)",
	"var(--chart-4)",
	"var(--chart-5)"
];
function ParticipantsPage() {
	const { data, isLoading, error } = useQuery({
		queryKey: ["analytics"],
		queryFn: getAnalytics,
		refetchInterval: 3e4
	});
	const users = data?.usuarios ?? [];
	const pagination = usePagination(users);
	const total = data?.total_miembros ?? users.length;
	const active = data?.por_estatus.find((item) => item.nombre === "activo")?.valor ?? 0;
	const atRisk = data?.riesgo_total ?? 0;
	const inactive = data?.por_estatus.find((item) => item.nombre === "inactivo")?.valor ?? 0;
	const loading = isLoading;
	return /* @__PURE__ */ jsxs("section", {
		className: "flex flex-col gap-6 lg:gap-8",
		children: [
			/* @__PURE__ */ jsxs("header", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ jsx("h1", {
					className: "font-display text-2xl leading-tight tracking-tight text-foreground sm:text-[26px]",
					children: "Participantes"
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-2 text-sm text-muted-foreground",
					children: [/* @__PURE__ */ jsx("span", {
						"aria-label": error ? "Error de sincronización" : loading ? "Sincronizando" : "Padrón actualizado",
						className: `size-2 shrink-0 rounded-full ${error ? "bg-destructive" : loading ? "animate-pulse bg-chart-3" : "bg-chart-6"}`
					}), /* @__PURE__ */ jsx("p", { children: "Padrón de usuarios e indicadores de actividad." })]
				})]
			}),
			/* @__PURE__ */ jsxs("section", {
				"aria-label": "Indicadores de participantes",
				className: "grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-4",
				children: [
					/* @__PURE__ */ jsx(MetricCard, {
						label: "Participantes",
						value: loading ? "—" : total,
						detail: "Padrón total",
						icon: Users,
						tone: "forest"
					}),
					/* @__PURE__ */ jsx(MetricCard, {
						label: "Activos",
						value: loading ? "—" : active,
						detail: `${percent(active, total)}% del padrón`,
						icon: Activity,
						tone: "teal"
					}),
					/* @__PURE__ */ jsx(MetricCard, {
						label: "En riesgo",
						value: loading ? "—" : atRisk,
						detail: `${percent(atRisk, total)}% requieren atención`,
						icon: ShieldAlert,
						tone: "coral"
					}),
					/* @__PURE__ */ jsx(MetricCard, {
						label: "Inactivos",
						value: loading ? "—" : inactive,
						detail: `${percent(inactive, total)}% sin actividad`,
						icon: Database,
						tone: "neutral"
					})
				]
			}),
			/* @__PURE__ */ jsxs("section", {
				"aria-label": "Distribución de participantes",
				className: "grid grid-cols-1 items-stretch gap-5 xl:grid-cols-2",
				children: [
					/* @__PURE__ */ jsx(Panel, {
						title: "Plataforma principal",
						hint: "miembros",
						className: "rounded-md border-border/80 p-5 shadow-sm sm:p-6",
						children: data?.por_plataforma.length ?? 0 ? /* @__PURE__ */ jsx(VerticalBars, { data: data.por_plataforma.slice(0, 6) }) : /* @__PURE__ */ jsx(EmptyChart, { loading })
					}),
					/* @__PURE__ */ jsx(Panel, {
						title: "Actividad mensual",
						hint: "últimos 12 meses",
						className: "rounded-md border-border/80 p-5 shadow-sm sm:p-6",
						children: data?.actividad_mensual.length ?? 0 ? /* @__PURE__ */ jsx(MonthlyChart, { data: data.actividad_mensual }) : /* @__PURE__ */ jsx(EmptyChart, { loading })
					}),
					/* @__PURE__ */ jsx(Panel, {
						title: "Rango de edad",
						hint: "miembros",
						className: "rounded-md border-border/80 p-5 shadow-sm sm:p-6",
						children: data?.por_edad.length ?? 0 ? /* @__PURE__ */ jsx(VerticalBars, { data: data.por_edad }) : /* @__PURE__ */ jsx(EmptyChart, { loading })
					}),
					/* @__PURE__ */ jsx(Panel, {
						title: "Intereses principales",
						hint: "miembros",
						className: "rounded-md border-border/80 p-5 shadow-sm sm:p-6",
						children: data?.por_interes.length ?? 0 ? /* @__PURE__ */ jsx(HorizontalBars, { data: data.por_interes.slice(0, 10) }) : /* @__PURE__ */ jsx(EmptyChart, { loading })
					})
				]
			}),
			/* @__PURE__ */ jsxs(Panel, {
				title: "Miembros",
				hint: "padrón de participantes",
				className: "rounded-md border-border/80 p-5 shadow-sm sm:p-6",
				children: [/* @__PURE__ */ jsx("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ jsxs("table", {
						className: "w-full min-w-[720px] border-collapse text-left",
						children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
							className: "border-b border-border text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground",
							children: [
								/* @__PURE__ */ jsx("th", {
									className: "py-3 pr-4",
									children: "Alias"
								}),
								/* @__PURE__ */ jsx("th", {
									className: "px-4 py-3",
									children: "Edad"
								}),
								/* @__PURE__ */ jsx("th", {
									className: "px-4 py-3",
									children: "Plataforma"
								}),
								/* @__PURE__ */ jsx("th", {
									className: "px-4 py-3",
									children: "Interés"
								}),
								/* @__PURE__ */ jsx("th", {
									className: "px-4 py-3",
									children: "Estado"
								}),
								/* @__PURE__ */ jsx("th", {
									className: "py-3 pl-4 text-right",
									children: "Última actividad"
								})
							]
						}) }), /* @__PURE__ */ jsxs("tbody", {
							className: "divide-y divide-border/70",
							children: [pagination.rows.map((user) => /* @__PURE__ */ jsxs("tr", {
								className: "transition-colors hover:bg-muted/50",
								children: [
									/* @__PURE__ */ jsx("td", {
										className: "py-3 pr-4 text-sm font-medium text-foreground",
										children: user.alias
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-4 py-3 font-mono text-xs tabular-nums text-muted-foreground",
										children: user.rango_edad ?? "—"
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-4 py-3 text-sm text-foreground",
										children: user.plataforma_principal ?? "—"
									}),
									/* @__PURE__ */ jsx("td", {
										className: "max-w-56 truncate px-4 py-3 text-sm text-muted-foreground",
										title: user.interes_principal ?? "",
										children: user.interes_principal ?? "—"
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-4 py-3",
										children: /* @__PURE__ */ jsx(StatusBadge, { status: user.estatus })
									}),
									/* @__PURE__ */ jsx("td", {
										className: "py-3 pl-4 text-right font-mono text-xs tabular-nums text-muted-foreground",
										children: user.ultima_actividad ?? "—"
									})
								]
							}, user.id_usuario)), !users.length && /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
								colSpan: 6,
								className: "px-4 py-8 text-center text-sm text-muted-foreground",
								children: loading ? "Cargando participantes…" : "No hay participantes registrados."
							}) })]
						})]
					})
				}), /* @__PURE__ */ jsx(PaginationControls, {
					page: pagination.page,
					pageCount: pagination.pageCount,
					total: pagination.total,
					onPageChange: pagination.setPage
				})]
			}),
			error && /* @__PURE__ */ jsxs("p", {
				role: "alert",
				className: "rounded-md border border-destructive/25 bg-card px-4 py-3 text-sm text-destructive",
				children: ["No se pudieron cargar los participantes: ", error.message]
			})
		]
	});
}
function MetricCard({ label, value, detail, icon: Icon, tone }) {
	const styles = {
		forest: {
			value: "text-primary",
			icon: "bg-primary/10 text-primary",
			border: "border-border/80"
		},
		teal: {
			value: "text-secondary-foreground",
			icon: "bg-secondary text-secondary-foreground",
			border: "border-border/80"
		},
		coral: {
			value: "text-destructive",
			icon: "bg-destructive/10 text-destructive",
			border: "border-destructive/30"
		},
		neutral: {
			value: "text-muted-foreground",
			icon: "bg-muted text-muted-foreground",
			border: "border-border/80"
		}
	}[tone];
	return /* @__PURE__ */ jsxs("article", {
		"data-dashboard-motion": "card",
		className: `dashboard-surface-card dashboard-metric-card flex h-full flex-col justify-between gap-4 rounded-md border bg-card p-5 ${styles.border}`,
		children: [/* @__PURE__ */ jsxs("header", {
			className: "flex items-center justify-between gap-2",
			children: [/* @__PURE__ */ jsx("h2", {
				className: `text-[11px] font-semibold uppercase tracking-[0.12em] ${tone === "coral" ? "text-destructive" : "text-muted-foreground"}`,
				children: label
			}), /* @__PURE__ */ jsx("span", {
				className: `dashboard-card-icon grid size-10 shrink-0 place-items-center rounded-md ${styles.icon}`,
				children: /* @__PURE__ */ jsx(Icon, {
					"aria-hidden": "true",
					className: "size-[18px]"
				})
			})]
		}), /* @__PURE__ */ jsxs("div", {
			className: "flex flex-col gap-1",
			children: [/* @__PURE__ */ jsx("p", {
				className: `font-display text-4xl leading-none tabular-nums tracking-tight ${styles.value}`,
				children: /* @__PURE__ */ jsx(AnimatedNumber, { value })
			}), /* @__PURE__ */ jsx("span", {
				className: "text-xs text-muted-foreground",
				children: detail
			})]
		})]
	});
}
function VerticalBars({ data }) {
	const maximum = niceMaximum(Math.max(1, ...data.map((item) => item.valor)));
	const ticks = [
		maximum,
		Math.round(maximum * .75),
		Math.round(maximum * .5),
		Math.round(maximum * .25),
		0
	];
	return /* @__PURE__ */ jsxs("div", {
		className: "flex h-[230px] gap-3 pt-2",
		role: "img",
		"aria-label": "Distribución de participantes",
		children: [/* @__PURE__ */ jsx("div", {
			className: "flex shrink-0 flex-col justify-between pb-7 text-right font-mono text-[10px] tabular-nums text-muted-foreground",
			children: ticks.map((tick, index) => /* @__PURE__ */ jsx("span", { children: tick }, `${tick}-${index}`))
		}), /* @__PURE__ */ jsxs("div", {
			className: "relative flex min-w-0 flex-1 flex-col",
			children: [/* @__PURE__ */ jsxs("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute inset-x-0 top-0 bottom-7 flex flex-col justify-between",
				children: [ticks.slice(0, -1).map((tick, index) => /* @__PURE__ */ jsx("div", { className: "border-t border-border/50" }, `${tick}-${index}`)), /* @__PURE__ */ jsx("div", { className: "border-t border-border/70" })]
			}), /* @__PURE__ */ jsx("div", {
				className: "relative z-10 grid min-h-0 flex-1 grid-cols-3 items-end gap-3 pb-7 sm:grid-cols-6 sm:gap-4",
				children: data.map((item, index) => /* @__PURE__ */ jsxs("div", {
					className: "relative flex h-full min-w-0 flex-col items-center justify-end gap-1.5",
					children: [
						/* @__PURE__ */ jsx("span", {
							className: "font-mono text-[10px] tabular-nums text-foreground",
							children: /* @__PURE__ */ jsx(AnimatedNumber, {
								value: item.valor,
								duration: 700
							})
						}),
						/* @__PURE__ */ jsx(AnimatedBar, {
							direction: "vertical",
							percent: Math.max(2, item.valor / maximum * 72),
							color: chartColors[index % chartColors.length],
							delay: index * 55,
							title: `${item.nombre}: ${item.valor}`,
							className: "w-full max-w-10 rounded-t-sm"
						}),
						/* @__PURE__ */ jsx("span", {
							title: item.nombre,
							className: "absolute -bottom-7 max-w-full truncate text-center text-[10px] text-muted-foreground",
							children: item.nombre
						})
					]
				}, item.nombre))
			})]
		})]
	});
}
function HorizontalBars({ data }) {
	const maximum = Math.max(1, ...data.map((item) => item.valor));
	return /* @__PURE__ */ jsx("div", {
		className: "flex min-h-[230px] flex-col justify-center gap-3",
		role: "img",
		"aria-label": "Intereses principales de participantes",
		children: data.map((item, index) => /* @__PURE__ */ jsxs("div", {
			className: "grid grid-cols-[minmax(0,1fr)_minmax(4rem,1.4fr)_2rem] items-center gap-3",
			children: [
				/* @__PURE__ */ jsx("span", {
					title: item.nombre,
					className: "truncate text-right font-mono text-[11px] text-muted-foreground",
					children: item.nombre
				}),
				/* @__PURE__ */ jsx("div", {
					className: "h-5 overflow-hidden rounded-sm bg-muted",
					children: /* @__PURE__ */ jsx(AnimatedBar, {
						direction: "horizontal",
						percent: Math.max(2, item.valor / maximum * 100),
						color: chartColors[index % chartColors.length],
						delay: index * 55,
						className: "h-full rounded-sm"
					})
				}),
				/* @__PURE__ */ jsx("span", {
					className: "text-right font-mono text-xs tabular-nums text-foreground",
					children: /* @__PURE__ */ jsx(AnimatedNumber, {
						value: item.valor,
						duration: 700
					})
				})
			]
		}, item.nombre))
	});
}
function MonthlyChart({ data }) {
	const points = data.slice(-12);
	const max = niceMaximum(Math.max(1, ...points.map((item) => item.valor))), width = 600, height = 190, left = 8;
	const chartWidth = 580, chartHeight = 160;
	const coordinates = points.map((item, index) => ({
		x: left + (points.length <= 1 ? chartWidth / 2 : index / (points.length - 1) * chartWidth),
		y: 172 - item.valor / max * chartHeight,
		label: item.mes,
		value: item.valor
	}));
	const line = coordinates.map((point) => `${point.x},${point.y}`).join(" ");
	const area = `${left},172 ${line} 588,172`;
	return /* @__PURE__ */ jsxs("div", {
		className: "flex min-h-[230px] flex-col justify-between",
		role: "img",
		"aria-label": "Miembros agrupados por mes de última actividad",
		children: [/* @__PURE__ */ jsxs("svg", {
			viewBox: `0 0 ${width} ${height}`,
			className: "h-[190px] w-full overflow-visible",
			children: [
				[
					0,
					.25,
					.5,
					.75,
					1
				].map((tick) => {
					const y = 172 - tick * chartHeight;
					return /* @__PURE__ */ jsxs("g", { children: [/* @__PURE__ */ jsx("line", {
						x1: left,
						x2: 588,
						y1: y,
						y2: y,
						stroke: "var(--border)",
						strokeOpacity: "0.6"
					}), /* @__PURE__ */ jsx("text", {
						x: 588,
						y: y - 4,
						textAnchor: "end",
						fill: "var(--muted-foreground)",
						fontSize: "10",
						children: Math.round(max * tick)
					})] }, tick);
				}),
				/* @__PURE__ */ jsx("polygon", {
					points: area,
					fill: "var(--chart-6)",
					fillOpacity: "0.12"
				}),
				coordinates.length > 1 && /* @__PURE__ */ jsx(AnimatedPolyline, {
					points: line,
					fill: "none",
					stroke: "var(--chart-6)",
					strokeWidth: "3",
					strokeLinejoin: "round",
					strokeLinecap: "round"
				}),
				coordinates.map((point) => /* @__PURE__ */ jsxs("g", { children: [/* @__PURE__ */ jsx("circle", {
					cx: point.x,
					cy: point.y,
					r: "3.5",
					fill: "var(--card)",
					stroke: "var(--chart-6)",
					strokeWidth: "2"
				}), /* @__PURE__ */ jsxs("title", { children: [
					point.label,
					": ",
					point.value
				] })] }, point.label)),
				coordinates.map((point, index) => index % Math.max(1, Math.ceil(coordinates.length / 6)) === 0 || index === coordinates.length - 1 ? /* @__PURE__ */ jsx("text", {
					x: point.x,
					y: 189,
					textAnchor: "middle",
					fill: "var(--muted-foreground)",
					fontSize: "10",
					children: shortMonth(point.label)
				}, `${point.label}-label`) : null)
			]
		}), /* @__PURE__ */ jsx("p", {
			className: "text-xs text-muted-foreground",
			children: "Conteo por mes de la última actividad registrada."
		})]
	});
}
function EmptyChart({ loading }) {
	return /* @__PURE__ */ jsx("div", {
		className: "grid min-h-[220px] place-items-center rounded bg-muted/40 text-sm text-muted-foreground",
		children: loading ? "Cargando datos…" : "Sin datos disponibles"
	});
}
function StatusBadge({ status }) {
	return /* @__PURE__ */ jsx("span", {
		className: `inline-flex rounded-full px-2.5 py-1 font-mono text-[10px] ${status === "en_riesgo" ? "bg-destructive/10 text-destructive" : status === "activo" ? "bg-secondary text-secondary-foreground" : "bg-muted text-muted-foreground"}`,
		children: status ?? "sin estado"
	});
}
function percent(value, total) {
	return total ? (value / total * 100).toFixed(1) : "0.0";
}
function niceMaximum(value) {
	const magnitude = 10 ** Math.floor(Math.log10(value));
	const n = value / magnitude;
	return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * magnitude;
}
function shortMonth(month) {
	const parsed = /* @__PURE__ */ new Date(`${month}-01T12:00:00`);
	return new Intl.DateTimeFormat("es-MX", { month: "short" }).format(parsed);
}
//#endregion
export { ParticipantsPage as component };
