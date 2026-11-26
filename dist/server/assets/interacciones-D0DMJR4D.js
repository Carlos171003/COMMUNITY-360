import { n as getInteractions } from "./api-client-p1qAGnHD.js";
import { n as indicadoresVivos } from "./analytics-C_cLsKsE.js";
import { n as cn } from "./button-Bzb1Y9Lz.js";
import { n as AnimatedNumber, t as AnimatedBar } from "./dashboard-animations-CRf6xNrE.js";
import { n as usePagination, s as Panel, t as PaginationControls } from "./pagination-CPyCmpmz.js";
import * as React from "react";
import { useMemo, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import { useQuery } from "@tanstack/react-query";
import { BarChart3, Check, ChevronDown, ChevronUp, MessageSquare, MessagesSquare, ThumbsUp } from "lucide-react";
import * as SelectPrimitive from "@radix-ui/react-select";
//#region src/COMPONENTS/UI/select.tsx
var Select = SelectPrimitive.Root;
var SelectValue = SelectPrimitive.Value;
var SelectTrigger = React.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxs(SelectPrimitive.Trigger, {
	ref,
	className: cn("flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background cursor-pointer data-[placeholder]:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1", className),
	...props,
	children: [children, /* @__PURE__ */ jsx(SelectPrimitive.Icon, {
		asChild: true,
		children: /* @__PURE__ */ jsx(ChevronDown, { className: "h-4 w-4 opacity-50" })
	})]
}));
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName;
var SelectScrollUpButton = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(SelectPrimitive.ScrollUpButton, {
	ref,
	className: cn("flex cursor-default items-center justify-center py-1", className),
	...props,
	children: /* @__PURE__ */ jsx(ChevronUp, { className: "h-4 w-4" })
}));
SelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName;
var SelectScrollDownButton = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(SelectPrimitive.ScrollDownButton, {
	ref,
	className: cn("flex cursor-default items-center justify-center py-1", className),
	...props,
	children: /* @__PURE__ */ jsx(ChevronDown, { className: "h-4 w-4" })
}));
SelectScrollDownButton.displayName = SelectPrimitive.ScrollDownButton.displayName;
var SelectContent = React.forwardRef(({ className, children, position = "popper", ...props }, ref) => /* @__PURE__ */ jsx(SelectPrimitive.Portal, { children: /* @__PURE__ */ jsxs(SelectPrimitive.Content, {
	ref,
	className: cn("relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-select-content-transform-origin)", position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", className),
	position,
	...props,
	children: [
		/* @__PURE__ */ jsx(SelectScrollUpButton, {}),
		/* @__PURE__ */ jsx(SelectPrimitive.Viewport, {
			className: cn("p-1", position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"),
			children
		}),
		/* @__PURE__ */ jsx(SelectScrollDownButton, {})
	]
}) }));
SelectContent.displayName = SelectPrimitive.Content.displayName;
var SelectLabel = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(SelectPrimitive.Label, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold", className),
	...props
}));
SelectLabel.displayName = SelectPrimitive.Label.displayName;
var SelectItem = React.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxs(SelectPrimitive.Item, {
	ref,
	className: cn("relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ jsx("span", {
		className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ jsx(SelectPrimitive.ItemIndicator, { children: /* @__PURE__ */ jsx(Check, { className: "h-4 w-4" }) })
	}), /* @__PURE__ */ jsx(SelectPrimitive.ItemText, { children })]
}));
SelectItem.displayName = SelectPrimitive.Item.displayName;
var SelectSeparator = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(SelectPrimitive.Separator, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-muted", className),
	...props
}));
SelectSeparator.displayName = SelectPrimitive.Separator.displayName;
//#endregion
//#region src/routes/_AUTHENTICATED/dashboard/interacciones.tsx?tsr-split=component
var ALL = "__todos__";
var seriesColors = [
	"var(--chart-1)",
	"var(--chart-6)",
	"var(--chart-2)",
	"var(--chart-3)",
	"var(--chart-4)",
	"var(--chart-5)"
];
function InteractionsPage() {
	const { data, isLoading, error } = useQuery({
		queryKey: ["interactions"],
		queryFn: getInteractions,
		refetchInterval: 3e4
	});
	const [channel, setChannel] = useState(ALL);
	const [kind, setKind] = useState(ALL);
	const [since, setSince] = useState("");
	const allRows = data?.datos ?? [];
	const rows = useMemo(() => allRows.filter((row) => (channel === ALL || row.canal === channel) && (kind === ALL || row.tipo === kind) && (!since || row.timestamp.slice(0, 10) >= since)), [
		allRows,
		channel,
		kind,
		since
	]);
	const metrics = indicadoresVivos(rows);
	const pagination = usePagination(rows, 5, `${channel}|${kind}|${since}`);
	const channels = data?.filtros?.canales ?? [...new Set(allRows.map((row) => row.canal))].sort();
	const kinds = data?.filtros?.tipos ?? [...new Set(allRows.map((row) => row.tipo))].sort();
	const messageCount = metrics.por_tipo.find((item) => /mensaje/i.test(item.nombre))?.valor ?? 0;
	const commentCount = metrics.por_tipo.find((item) => /comentario/i.test(item.nombre))?.valor ?? 0;
	const reactionCount = metrics.por_tipo.find((item) => /reacci/i.test(item.nombre))?.valor ?? 0;
	const chartsError = error?.message;
	return /* @__PURE__ */ jsxs("section", {
		className: "flex flex-col gap-6 lg:gap-8",
		children: [
			/* @__PURE__ */ jsxs("header", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ jsx("h1", {
					className: "font-display text-2xl leading-tight tracking-tight text-foreground sm:text-[26px]",
					children: "Interacciones"
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-2 text-sm text-muted-foreground",
					children: [/* @__PURE__ */ jsx("span", {
						"aria-label": error ? "Error de sincronización" : isLoading ? "Sincronizando" : "Actualización automática activa",
						className: `size-2 shrink-0 rounded-full ${error ? "bg-destructive" : isLoading ? "animate-pulse bg-chart-3" : "bg-chart-6"}`
					}), /* @__PURE__ */ jsx("p", { children: "Participación por canal, tipo y fecha. Actualización cada 30 segundos." })]
				})]
			}),
			/* @__PURE__ */ jsx("section", {
				"data-dashboard-motion": "card",
				"aria-label": "Filtros de interacciones",
				className: "dashboard-surface-card rounded-md border border-border/80 bg-card p-4 sm:p-5",
				children: /* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap items-center gap-x-6 gap-y-3",
					children: [
						/* @__PURE__ */ jsx(Filter, {
							label: "Canal",
							value: channel,
							onChange: setChannel,
							options: channels
						}),
						/* @__PURE__ */ jsx(Filter, {
							label: "Tipo",
							value: kind,
							onChange: setKind,
							options: kinds
						}),
						/* @__PURE__ */ jsxs("label", {
							className: "flex items-center gap-2 text-sm font-semibold text-muted-foreground",
							children: [/* @__PURE__ */ jsx("span", { children: "Desde" }), /* @__PURE__ */ jsx("input", {
								type: "date",
								"aria-label": "Fecha desde",
								value: since,
								onChange: (event) => setSince(event.target.value),
								className: "h-9 rounded border border-border bg-muted/60 px-3 font-mono text-xs text-foreground outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ jsxs("section", {
				"aria-label": "Resumen filtrado",
				className: "grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-4",
				children: [
					/* @__PURE__ */ jsx(MetricCard, {
						label: "Total filtrado",
						value: isLoading ? "—" : metrics.total,
						detail: "Eventos registrados",
						icon: BarChart3,
						tone: "forest"
					}),
					/* @__PURE__ */ jsx(MetricCard, {
						label: "Mensajes",
						value: isLoading ? "—" : messageCount,
						detail: `${percent(messageCount, metrics.total)}% del total`,
						icon: MessageSquare,
						tone: "teal"
					}),
					/* @__PURE__ */ jsx(MetricCard, {
						label: "Comentarios",
						value: isLoading ? "—" : commentCount,
						detail: `${percent(commentCount, metrics.total)}% del total`,
						icon: MessagesSquare,
						tone: "neutral"
					}),
					/* @__PURE__ */ jsx(MetricCard, {
						label: "Reacciones",
						value: isLoading ? "—" : reactionCount,
						detail: `${percent(reactionCount, metrics.total)}% del total`,
						icon: ThumbsUp,
						tone: "neutral"
					})
				]
			}),
			/* @__PURE__ */ jsxs("section", {
				"aria-label": "Análisis visual de interacciones",
				className: "grid grid-cols-1 items-stretch gap-5 xl:grid-cols-2",
				children: [
					/* @__PURE__ */ jsx(Panel, {
						title: "Interacciones por día",
						hint: "últimos 30 días",
						className: "rounded-md border-border/80 p-5 shadow-sm sm:p-6",
						children: metrics.por_dia.length ? /* @__PURE__ */ jsx(DailyChart, { data: metrics.por_dia }) : /* @__PURE__ */ jsx(EmptyChart, { loading: isLoading })
					}),
					/* @__PURE__ */ jsx(Panel, {
						title: "Interacciones por canal",
						hint: "registros",
						className: "rounded-md border-border/80 p-5 shadow-sm sm:p-6",
						children: metrics.por_canal.length ? /* @__PURE__ */ jsx(ChannelChart, { data: metrics.por_canal.slice(0, 6) }) : /* @__PURE__ */ jsx(EmptyChart, { loading: isLoading })
					}),
					/* @__PURE__ */ jsx(Panel, {
						title: "Tipos de interacción",
						hint: `${metrics.total.toLocaleString("es-MX")} total`,
						className: "rounded-md border-border/80 p-5 shadow-sm sm:p-6",
						children: /* @__PURE__ */ jsx(DonutChart, {
							data: metrics.por_tipo,
							emptyLabel: "Sin tipos de interacción"
						})
					}),
					/* @__PURE__ */ jsx(Panel, {
						title: "Sentimiento",
						hint: "interacciones con análisis",
						className: "rounded-md border-border/80 p-5 shadow-sm sm:p-6",
						children: /* @__PURE__ */ jsx(DonutChart, {
							data: metrics.por_sentimiento,
							emptyLabel: "Sin valores de sentimiento"
						})
					})
				]
			}),
			/* @__PURE__ */ jsxs(Panel, {
				title: "Últimas interacciones",
				hint: "ordenadas de más recientes",
				className: "rounded-md border-border/80 p-5 shadow-sm sm:p-6",
				children: [/* @__PURE__ */ jsx("div", {
					className: "overflow-x-auto",
					children: /* @__PURE__ */ jsxs("table", {
						className: "w-full min-w-[680px] border-collapse text-left",
						children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
							className: "border-b border-border text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground",
							children: [
								/* @__PURE__ */ jsx("th", {
									className: "py-3 pr-4",
									children: "ID"
								}),
								/* @__PURE__ */ jsx("th", {
									className: "px-4 py-3",
									children: "Usuario"
								}),
								/* @__PURE__ */ jsx("th", {
									className: "px-4 py-3",
									children: "Canal"
								}),
								/* @__PURE__ */ jsx("th", {
									className: "px-4 py-3",
									children: "Tipo"
								}),
								/* @__PURE__ */ jsx("th", {
									className: "px-4 py-3",
									children: "Tema"
								}),
								/* @__PURE__ */ jsx("th", {
									className: "py-3 pl-4 text-right",
									children: "Fecha"
								})
							]
						}) }), /* @__PURE__ */ jsxs("tbody", {
							className: "divide-y divide-border/70",
							children: [pagination.rows.map((row) => /* @__PURE__ */ jsxs("tr", {
								className: "transition-colors hover:bg-muted/50",
								children: [
									/* @__PURE__ */ jsx("td", {
										className: "py-3 pr-4 font-mono text-xs tabular-nums text-foreground",
										children: row.id_interaccion
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-4 py-3 font-mono text-xs tabular-nums text-muted-foreground",
										children: row.id_usuario
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-4 py-3 text-sm text-foreground",
										children: row.canal
									}),
									/* @__PURE__ */ jsx("td", {
										className: "px-4 py-3 font-mono text-xs text-primary",
										children: row.tipo
									}),
									/* @__PURE__ */ jsx("td", {
										className: "max-w-52 truncate px-4 py-3 font-mono text-xs text-muted-foreground",
										title: row.tema,
										children: row.tema
									}),
									/* @__PURE__ */ jsx("td", {
										className: "py-3 pl-4 text-right text-xs tabular-nums text-muted-foreground",
										children: new Date(row.timestamp).toLocaleString("es-MX")
									})
								]
							}, row.id_interaccion)), !rows.length && /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", {
								colSpan: 6,
								className: "px-4 py-8 text-center text-sm text-muted-foreground",
								children: isLoading ? "Cargando interacciones…" : "No hay interacciones para estos filtros."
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
			chartsError && /* @__PURE__ */ jsxs("p", {
				role: "alert",
				className: "rounded-md border border-destructive/25 bg-card px-4 py-3 text-sm text-destructive",
				children: ["No se pudieron cargar las interacciones: ", chartsError]
			})
		]
	});
}
function Filter({ label, value, onChange, options }) {
	return /* @__PURE__ */ jsxs("label", {
		className: "flex items-center gap-2 text-sm font-semibold text-muted-foreground",
		children: [/* @__PURE__ */ jsx("span", { children: label }), /* @__PURE__ */ jsxs(Select, {
			value,
			onValueChange: onChange,
			children: [/* @__PURE__ */ jsx(SelectTrigger, {
				className: "h-9 w-40 rounded border-border bg-muted/60 px-3 text-xs font-normal text-foreground shadow-none focus:ring-1 focus:ring-primary",
				children: /* @__PURE__ */ jsx(SelectValue, {})
			}), /* @__PURE__ */ jsxs(SelectContent, { children: [/* @__PURE__ */ jsx(SelectItem, {
				value: ALL,
				children: "Todos"
			}), options.map((option) => /* @__PURE__ */ jsx(SelectItem, {
				value: option,
				children: option
			}, option))] })]
		})]
	});
}
function MetricCard({ label, value, detail, icon: Icon, tone }) {
	const styles = {
		forest: {
			value: "text-primary",
			icon: "bg-primary/10 text-primary"
		},
		teal: {
			value: "text-secondary-foreground",
			icon: "bg-secondary text-secondary-foreground"
		},
		neutral: {
			value: "text-foreground",
			icon: "bg-muted text-muted-foreground"
		}
	}[tone];
	return /* @__PURE__ */ jsxs("article", {
		"data-dashboard-motion": "card",
		className: "dashboard-surface-card dashboard-metric-card flex h-full flex-col justify-between gap-4 rounded-md border border-border/80 bg-card p-5",
		children: [/* @__PURE__ */ jsxs("header", {
			className: "flex items-center justify-between gap-2",
			children: [/* @__PURE__ */ jsx("h2", {
				className: "text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground",
				children: label
			}), /* @__PURE__ */ jsx("span", {
				className: `dashboard-card-icon grid size-11 shrink-0 place-items-center rounded-xl ${styles.icon}`,
				children: /* @__PURE__ */ jsx(Icon, {
					"aria-hidden": "true",
					className: "size-5"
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
function DailyChart({ data }) {
	const shown = data.slice(-26);
	const maximum = niceMaximum(Math.max(1, ...shown.map((item) => item.valor)));
	const ticks = [
		maximum,
		Math.round(maximum * .75),
		Math.round(maximum * .5),
		Math.round(maximum * .25),
		0
	];
	const labelEvery = Math.max(1, Math.ceil(shown.length / 7));
	return /* @__PURE__ */ jsxs("div", {
		className: "flex h-[248px] gap-3 pt-2",
		role: "img",
		"aria-label": "Interacciones por día",
		children: [/* @__PURE__ */ jsx("div", {
			className: "flex shrink-0 flex-col justify-between pb-6 text-right font-mono text-[10px] tabular-nums text-muted-foreground",
			children: ticks.map((tick, index) => /* @__PURE__ */ jsx("span", { children: tick }, `${tick}-${index}`))
		}), /* @__PURE__ */ jsxs("div", {
			className: "relative flex min-w-0 flex-1 flex-col",
			children: [/* @__PURE__ */ jsxs("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute inset-x-0 top-0 bottom-6 flex flex-col justify-between",
				children: [ticks.slice(0, -1).map((tick, index) => /* @__PURE__ */ jsx("div", { className: "border-t border-border/50" }, `${tick}-${index}`)), /* @__PURE__ */ jsx("div", { className: "border-t border-border/70" })]
			}), /* @__PURE__ */ jsx("div", {
				className: "relative z-10 flex min-h-0 flex-1 items-end gap-[3px] sm:gap-1",
				children: shown.map((item, index) => /* @__PURE__ */ jsxs("div", {
					className: "group relative flex h-full min-w-0 flex-1 flex-col items-center justify-end",
					children: [/* @__PURE__ */ jsx(AnimatedBar, {
						direction: "vertical",
						percent: Math.max(item.valor ? 2 : 0, item.valor / maximum * 90),
						color: seriesColors[index % 3],
						delay: Math.min(index * 25, 300),
						title: `${item.nombre}: ${item.valor}`,
						className: "w-full max-w-5 rounded-t-[2px] transition-opacity duration-200 group-hover:opacity-75"
					}), index % labelEvery === 0 || index === shown.length - 1 ? /* @__PURE__ */ jsx("span", {
						className: "absolute -bottom-6 w-12 truncate text-center font-mono text-[9px] tabular-nums text-muted-foreground",
						children: shortDate(item.nombre)
					}) : null]
				}, item.nombre))
			})]
		})]
	});
}
function ChannelChart({ data }) {
	const maximum = niceMaximum(Math.max(1, ...data.map((item) => item.valor)));
	const ticks = [
		maximum,
		Math.round(maximum * .75),
		Math.round(maximum * .5),
		Math.round(maximum * .25),
		0
	];
	return /* @__PURE__ */ jsxs("div", {
		className: "flex h-[248px] gap-3 pt-2",
		role: "img",
		"aria-label": "Interacciones por canal",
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
				className: "relative z-10 grid min-h-0 flex-1 grid-cols-3 items-end gap-3 sm:grid-cols-6 sm:gap-4",
				children: data.map((item, index) => /* @__PURE__ */ jsxs("div", {
					className: "flex h-full min-w-0 flex-col items-center justify-end gap-1.5",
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
							percent: Math.max(2, item.valor / maximum * 78),
							color: seriesColors[index % seriesColors.length],
							delay: Math.min(index * 60, 300),
							title: `${item.nombre}: ${item.valor}`,
							className: "w-full max-w-10 rounded-t-sm"
						}),
						/* @__PURE__ */ jsx("span", {
							title: item.nombre,
							className: "absolute bottom-0 max-w-full truncate text-center text-[10px] text-muted-foreground",
							children: item.nombre
						})
					]
				}, item.nombre))
			})]
		})]
	});
}
function DonutChart({ data, emptyLabel }) {
	const total = data.reduce((sum, item) => sum + item.valor, 0);
	if (!total) return /* @__PURE__ */ jsx(EmptyChart, {
		loading: false,
		label: emptyLabel
	});
	const circumference = 2 * Math.PI * 48;
	let previous = 0;
	return /* @__PURE__ */ jsxs("div", {
		className: "flex min-h-[220px] flex-col items-center justify-center gap-6 sm:flex-row sm:justify-start",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "relative size-44 shrink-0",
			children: [/* @__PURE__ */ jsxs("svg", {
				viewBox: "0 0 120 120",
				className: "size-full -rotate-90",
				role: "img",
				"aria-label": `Distribución de ${total} registros`,
				children: [/* @__PURE__ */ jsx("circle", {
					cx: "60",
					cy: "60",
					r: "48",
					fill: "none",
					stroke: "var(--muted)",
					strokeWidth: "14"
				}), data.filter((item) => item.valor > 0).map((item) => {
					const length = item.valor / total * circumference;
					const dashOffset = previous;
					previous += length;
					return /* @__PURE__ */ jsx("circle", {
						cx: "60",
						cy: "60",
						r: "48",
						fill: "none",
						stroke: seriesColors[data.indexOf(item) % seriesColors.length],
						strokeWidth: "14",
						strokeDasharray: `${length} ${circumference - length}`,
						strokeDashoffset: -dashOffset
					}, item.nombre);
				})]
			}), /* @__PURE__ */ jsxs("div", {
				className: "pointer-events-none absolute inset-0 flex flex-col items-center justify-center",
				children: [/* @__PURE__ */ jsx("span", {
					className: "font-display text-3xl tabular-nums text-foreground",
					children: /* @__PURE__ */ jsx(AnimatedNumber, { value: total })
				}), /* @__PURE__ */ jsx("span", {
					className: "text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground",
					children: "total"
				})]
			})]
		}), /* @__PURE__ */ jsx("ul", {
			className: "w-full space-y-2 text-sm",
			children: data.map((item, index) => /* @__PURE__ */ jsxs("li", {
				className: "flex items-center justify-between gap-4",
				children: [/* @__PURE__ */ jsxs("span", {
					className: "flex min-w-0 items-center gap-2.5",
					children: [/* @__PURE__ */ jsx("span", {
						className: "size-2.5 shrink-0 rounded-sm",
						style: { backgroundColor: seriesColors[index % seriesColors.length] }
					}), /* @__PURE__ */ jsx("span", {
						className: "truncate text-foreground",
						children: item.nombre
					})]
				}), /* @__PURE__ */ jsxs("span", {
					className: "shrink-0 font-mono text-xs tabular-nums text-muted-foreground",
					children: [
						item.valor,
						" ",
						/* @__PURE__ */ jsxs("span", {
							className: "ml-1",
							children: [Math.round(item.valor / total * 100), "%"]
						})
					]
				})]
			}, item.nombre))
		})]
	});
}
function EmptyChart({ loading, label = "Sin datos disponibles" }) {
	return /* @__PURE__ */ jsx("div", {
		className: "grid min-h-[220px] place-items-center rounded bg-muted/40 text-sm text-muted-foreground",
		children: loading ? "Cargando datos…" : label
	});
}
function percent(value, total) {
	return total ? Math.round(value / total * 100) : 0;
}
function niceMaximum(value) {
	const magnitude = 10 ** Math.floor(Math.log10(value));
	const normalized = value / magnitude;
	return (normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10) * magnitude;
}
function shortDate(date) {
	const parsed = /* @__PURE__ */ new Date(`${date}T12:00:00`);
	return new Intl.DateTimeFormat("es-MX", {
		day: "2-digit",
		month: "short"
	}).format(parsed);
}
//#endregion
export { InteractionsPage as component };
