import { n as getInteractions, t as getAnalytics } from "./api-client-p1qAGnHD.js";
import { n as indicadoresVivos } from "./analytics-C_cLsKsE.js";
import { n as AnimatedNumber, t as AnimatedBar } from "./dashboard-animations-CRf6xNrE.js";
import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { useQuery } from "@tanstack/react-query";
import { Activity, ArrowUpRight, MessageSquare, ShieldAlert, Users } from "lucide-react";
//#region src/routes/_AUTHENTICATED/dashboard/index.tsx?tsr-split=component
var chartColors = [
	"var(--chart-1)",
	"var(--chart-1)",
	"var(--chart-6)",
	"var(--chart-6)",
	"var(--chart-2)",
	"var(--chart-2)"
];
function DashboardHome() {
	const interactions = useQuery({
		queryKey: ["interactions"],
		queryFn: getInteractions,
		refetchInterval: 3e4
	});
	const analytics = useQuery({
		queryKey: ["analytics"],
		queryFn: getAnalytics,
		refetchInterval: 3e4
	});
	const rows = interactions.data?.datos ?? [];
	const metrics = indicadoresVivos(rows);
	const loading = interactions.isLoading || analytics.isLoading;
	const error = interactions.error ?? analytics.error;
	const average = metrics.sentimiento_promedio;
	const sentimentLabel = average > 0 ? "Positivo" : average < 0 ? "Negativo" : "Neutral";
	const cards = [
		{
			label: "Interacciones",
			value: loading ? "—" : metrics.total,
			detail: "Registros de actividad",
			href: "/dashboard/interacciones",
			icon: MessageSquare,
			tone: "forest"
		},
		{
			label: "Participantes",
			value: loading ? "—" : analytics.data?.total_miembros ?? 0,
			detail: "Miembros registrados",
			href: "/dashboard/participantes",
			icon: Users,
			tone: "teal"
		},
		{
			label: "Sentimiento medio",
			value: loading ? "—" : average.toFixed(3),
			detail: "Promedio de interacciones",
			href: "/dashboard/sentimiento",
			icon: Activity,
			tone: "teal",
			badge: sentimentLabel
		},
		{
			label: "Usuarios en riesgo",
			value: loading ? "—" : analytics.data?.riesgo_total ?? 0,
			detail: "Requieren revisión",
			href: "/dashboard/riesgo",
			icon: ShieldAlert,
			tone: "coral"
		}
	];
	const topics = metrics.por_tema.slice(0, 8);
	const platforms = (analytics.data?.por_plataforma ?? []).slice(0, 6);
	const topicMax = Math.max(1, ...topics.map((item) => item.valor));
	const platformMax = niceMaximum(Math.max(1, ...platforms.map((item) => item.valor)));
	return /* @__PURE__ */ jsxs("section", {
		className: "flex flex-col gap-8",
		children: [
			/* @__PURE__ */ jsxs("header", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ jsx("h1", {
					className: "font-display text-2xl leading-tight tracking-tight text-foreground sm:text-[26px]",
					children: "Actividad de la comunidad"
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-2 text-sm text-muted-foreground",
					children: [/* @__PURE__ */ jsx("span", {
						"aria-label": error ? "Error de sincronización" : loading ? "Sincronizando" : "Sincronizado",
						className: `size-2 rounded-full ${error ? "bg-destructive" : loading ? "animate-pulse bg-chart-3" : "bg-chart-6"}`
					}), /* @__PURE__ */ jsx("p", { children: error ? "No se pudo actualizar desde Neon." : loading ? "Conectando con Neon…" : "Resumen actualizado desde Neon." })]
				})]
			}),
			/* @__PURE__ */ jsx("section", {
				"aria-label": "Indicadores clave",
				className: "grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-4",
				children: cards.map((card) => /* @__PURE__ */ jsx(MetricCard, { ...card }, card.label))
			}),
			/* @__PURE__ */ jsxs("section", {
				"aria-label": "Análisis visual",
				className: "grid grid-cols-1 items-stretch gap-5 xl:grid-cols-2",
				children: [/* @__PURE__ */ jsxs("article", {
					"data-dashboard-motion": "card",
					className: "dashboard-surface-card flex h-full flex-col gap-6 rounded-md border border-border/80 bg-card p-5 sm:p-6",
					children: [/* @__PURE__ */ jsxs("header", {
						className: "flex items-start justify-between gap-4",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex flex-col gap-1",
							children: [/* @__PURE__ */ jsx("h2", {
								className: "font-display text-lg font-semibold text-foreground",
								children: "Temas más activos"
							}), /* @__PURE__ */ jsx("p", {
								className: "text-sm text-muted-foreground",
								children: "Volumen de menciones por categoría temática"
							})]
						}), /* @__PURE__ */ jsx("span", {
							className: "rounded bg-secondary p-2 text-secondary-foreground",
							children: /* @__PURE__ */ jsx(Activity, {
								"aria-hidden": "true",
								className: "size-[18px]"
							})
						})]
					}), topics.length ? /* @__PURE__ */ jsxs("div", {
						className: "flex flex-col gap-3",
						role: "img",
						"aria-label": "Interacciones por tema",
						children: [topics.map((item, index) => /* @__PURE__ */ jsxs("div", {
							className: "grid grid-cols-[minmax(0,1.1fr)_minmax(5rem,1.5fr)_2.5rem] items-center gap-3",
							children: [
								/* @__PURE__ */ jsx("span", {
									title: item.nombre,
									className: "truncate text-right font-mono text-xs text-muted-foreground",
									children: item.nombre
								}),
								/* @__PURE__ */ jsx("div", {
									className: "h-5 overflow-hidden rounded-sm bg-muted",
									children: /* @__PURE__ */ jsx(AnimatedBar, {
										direction: "horizontal",
										percent: Math.max(2, item.valor / topicMax * 100),
										color: chartColors[index % chartColors.length],
										delay: Math.min(index * 55, 350),
										className: "h-full rounded-sm"
									})
								}),
								/* @__PURE__ */ jsx("span", {
									className: "text-right font-mono text-sm font-semibold tabular-nums text-foreground",
									children: /* @__PURE__ */ jsx(AnimatedNumber, {
										value: item.valor,
										duration: 700
									})
								})
							]
						}, item.nombre)), /* @__PURE__ */ jsxs("div", {
							className: "grid grid-cols-[minmax(0,1.1fr)_minmax(5rem,1.5fr)_2.5rem] gap-3 border-t border-border/70 pt-2",
							children: [
								/* @__PURE__ */ jsx("span", {}),
								/* @__PURE__ */ jsxs("div", {
									className: "flex justify-between font-mono text-[10px] tabular-nums text-muted-foreground",
									children: [
										/* @__PURE__ */ jsx("span", { children: "0" }),
										/* @__PURE__ */ jsx("span", { children: Math.round(topicMax / 2) }),
										/* @__PURE__ */ jsx("span", { children: topicMax })
									]
								}),
								/* @__PURE__ */ jsx("span", {})
							]
						})]
					}) : /* @__PURE__ */ jsx(EmptyChart, { loading })]
				}), /* @__PURE__ */ jsxs("article", {
					"data-dashboard-motion": "card",
					className: "dashboard-surface-card flex h-full flex-col gap-6 rounded-md border border-border/80 bg-card p-5 sm:p-6",
					children: [/* @__PURE__ */ jsxs("header", {
						className: "flex items-start justify-between gap-4",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex flex-col gap-1",
							children: [/* @__PURE__ */ jsx("h2", {
								className: "font-display text-lg font-semibold text-foreground",
								children: "Miembros por plataforma"
							}), /* @__PURE__ */ jsx("p", {
								className: "text-sm text-muted-foreground",
								children: "Distribución de participantes por canal principal"
							})]
						}), /* @__PURE__ */ jsx("span", {
							className: "rounded bg-secondary p-2 text-secondary-foreground",
							children: /* @__PURE__ */ jsx(Users, {
								"aria-hidden": "true",
								className: "size-[18px]"
							})
						})]
					}), platforms.length ? /* @__PURE__ */ jsxs("div", {
						className: "flex min-h-64 flex-1 flex-col gap-3",
						role: "img",
						"aria-label": "Participantes por plataforma",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "relative flex flex-1 items-end border-b border-border/80 px-2 pt-4",
							children: [/* @__PURE__ */ jsxs("div", {
								"aria-hidden": "true",
								className: "pointer-events-none absolute inset-0 flex flex-col justify-between pb-px",
								children: [[
									4,
									3,
									2,
									1
								].map((tick) => /* @__PURE__ */ jsx("div", {
									className: "relative border-t border-border/50",
									children: /* @__PURE__ */ jsx("span", {
										className: "absolute -left-1 top-0 -translate-x-full -translate-y-1/2 font-mono text-[10px] tabular-nums text-muted-foreground",
										children: Math.round(platformMax * tick / 4)
									})
								}, tick)), /* @__PURE__ */ jsx("div", { className: "border-t border-border/70" })]
							}), /* @__PURE__ */ jsx("div", {
								className: "relative z-10 grid h-full w-full grid-cols-3 items-end gap-3 sm:grid-cols-6 sm:gap-4",
								children: platforms.map((item, index) => /* @__PURE__ */ jsxs("div", {
									className: "flex h-full min-w-0 flex-col items-center justify-end gap-2",
									children: [/* @__PURE__ */ jsx("span", {
										className: "font-mono text-xs tabular-nums text-foreground",
										children: /* @__PURE__ */ jsx(AnimatedNumber, {
											value: item.valor,
											duration: 700
										})
									}), /* @__PURE__ */ jsx(AnimatedBar, {
										direction: "vertical",
										percent: Math.max(2, item.valor / platformMax * 75),
										color: chartColors[index % chartColors.length],
										delay: Math.min(index * 65, 350),
										className: "w-full max-w-12 rounded-t-sm"
									})]
								}, item.nombre))
							})]
						}), /* @__PURE__ */ jsx("div", {
							className: "grid grid-cols-3 gap-3 text-center sm:grid-cols-6 sm:gap-4",
							children: platforms.map((item) => /* @__PURE__ */ jsx("span", {
								title: item.nombre,
								className: "truncate text-xs text-muted-foreground",
								children: item.nombre
							}, item.nombre))
						})]
					}) : /* @__PURE__ */ jsx(EmptyChart, { loading })]
				})]
			}),
			error && /* @__PURE__ */ jsxs("p", {
				role: "alert",
				className: "rounded-md border border-destructive/25 bg-card px-4 py-3 text-sm text-destructive",
				children: ["Error al cargar el resumen: ", error.message]
			})
		]
	});
}
function MetricCard({ label, value, detail, href, icon: Icon, tone, badge }) {
	const toneClasses = {
		forest: {
			value: "text-primary",
			icon: "bg-primary/10 text-primary",
			border: "border-border/80",
			hover: "hover:bg-muted/60"
		},
		teal: {
			value: "text-secondary-foreground",
			icon: "bg-secondary text-secondary-foreground",
			border: "border-border/80",
			hover: "hover:bg-muted/60"
		},
		coral: {
			value: "text-destructive",
			icon: "bg-destructive/10 text-destructive",
			border: "border-destructive/30",
			hover: "hover:bg-destructive/5"
		}
	}[tone];
	return /* @__PURE__ */ jsxs(Link, {
		to: href,
		"data-dashboard-motion": "card",
		className: `dashboard-surface-card dashboard-metric-card group flex h-full flex-col justify-between gap-5 rounded-md border bg-card p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${toneClasses.border} ${toneClasses.hover}`,
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ jsx("h2", {
					className: `text-[11px] font-semibold uppercase tracking-[0.12em] ${tone === "coral" ? "text-destructive" : "text-muted-foreground"}`,
					children: label
				}), /* @__PURE__ */ jsx("span", {
					className: `dashboard-card-icon grid size-11 shrink-0 place-items-center rounded-xl ${toneClasses.icon}`,
					children: /* @__PURE__ */ jsx(Icon, {
						"aria-hidden": "true",
						className: "size-5"
					})
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "flex items-end justify-between gap-3",
				children: [/* @__PURE__ */ jsx("p", {
					className: `font-display text-4xl leading-none tabular-nums tracking-tight ${toneClasses.value}`,
					children: /* @__PURE__ */ jsx(AnimatedNumber, { value })
				}), badge ? /* @__PURE__ */ jsx("span", {
					className: "mb-0.5 rounded-full bg-secondary px-3 py-1 text-[11px] font-semibold text-secondary-foreground",
					children: badge
				}) : /* @__PURE__ */ jsxs("span", {
					className: "flex items-center gap-1 text-right text-xs text-muted-foreground",
					children: [/* @__PURE__ */ jsx("span", { children: detail }), /* @__PURE__ */ jsx(ArrowUpRight, {
						"aria-hidden": "true",
						className: "size-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
					})]
				})]
			}),
			badge && /* @__PURE__ */ jsx("p", {
				className: "-mt-3 text-xs text-muted-foreground",
				children: detail
			})
		]
	});
}
function EmptyChart({ loading }) {
	return /* @__PURE__ */ jsx("div", {
		className: "grid min-h-48 flex-1 place-items-center rounded bg-muted/50 text-sm text-muted-foreground",
		children: loading ? "Cargando datos…" : "Sin datos disponibles"
	});
}
function niceMaximum(value) {
	const magnitude = 10 ** Math.floor(Math.log10(value));
	const normalized = value / magnitude;
	return (normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10) * magnitude;
}
//#endregion
export { DashboardHome as component };
