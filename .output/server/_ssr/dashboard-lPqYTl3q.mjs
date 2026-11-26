import { i as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-SAOWSTXM.mjs";
import { c as require_react, s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as cn, t as Button } from "./button-DRsC1qZi.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as aplicarEvento, r as indicadoresVivos } from "./analytics-CJnV_tNL.mjs";
import { t as useQuery } from "../_libs/tanstack__react-query.mjs";
import { i as TabsTrigger$1, n as TabsContent$1, r as TabsList$1, t as Tabs$1 } from "../_libs/radix-ui__react-tabs.mjs";
import { a as XAxis, c as Bar, d as ResponsiveContainer, f as Tooltip, i as YAxis, l as Pie, n as PieChart, o as Area, r as BarChart, s as CartesianGrid, t as AreaChart, u as Cell } from "../_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/dashboard-lPqYTl3q.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Tabs = Tabs$1;
var TabsList = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsList$1, {
	ref,
	className: cn("inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground", className),
	...props
}));
TabsList.displayName = TabsList$1.displayName;
var TabsTrigger = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger$1, {
	ref,
	className: cn("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-background cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow", className),
	...props
}));
TabsTrigger.displayName = TabsTrigger$1.displayName;
var TabsContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent$1, {
	ref,
	className: cn("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", className),
	...props
}));
TabsContent.displayName = TabsContent$1.displayName;
var COLORS = [
	"var(--chart-1)",
	"var(--chart-2)",
	"var(--chart-3)",
	"var(--chart-4)",
	"var(--chart-5)",
	"var(--chart-6)"
];
var tip = {
	contentStyle: {
		background: "var(--popover)",
		border: "1px solid var(--border)",
		borderRadius: 8,
		color: "var(--foreground)"
	},
	itemStyle: { color: "var(--foreground)" },
	cursor: { fill: "var(--muted)" }
};
var axis = {
	stroke: "var(--muted-foreground)",
	fontSize: 11,
	tickLine: false,
	axisLine: false
};
function Panel({ title, hint, children, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: `rounded-lg border bg-card p-5 ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "mb-4 flex items-baseline justify-between gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-semibold",
				children: title
			}), hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-mono text-[10px] uppercase tracking-wider text-muted-foreground",
				children: hint
			})]
		}), children]
	});
}
function Kpi({ label, value, suffix = "", tone = "primary" }) {
	const c = {
		primary: "text-primary",
		accent: "text-accent",
		destructive: "text-destructive",
		positive: "text-positive"
	}[tone];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "animate-flash rounded-lg border bg-card p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs uppercase tracking-wider text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: `mt-1 font-mono text-3xl font-semibold ${c}`,
			children: [value, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-base",
				children: suffix
			})]
		})]
	}, String(value));
}
function Bars({ data, horizontal, height = 260 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
		width: "100%",
		height,
		children: horizontal ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
			data,
			layout: "vertical",
			margin: { left: 10 },
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
					type: "number",
					...axis
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
					type: "category",
					dataKey: "nombre",
					width: 120,
					...axis
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { ...tip }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
					dataKey: "valor",
					radius: [
						0,
						4,
						4,
						0
					],
					isAnimationActive: true,
					children: data.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: COLORS[i % COLORS.length] }, i))
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
			data,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
					stroke: "var(--border)",
					vertical: false
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
					dataKey: "nombre",
					...axis,
					interval: 0,
					angle: -25,
					textAnchor: "end",
					height: 60
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, { ...axis }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { ...tip }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
					dataKey: "valor",
					radius: [
						4,
						4,
						0,
						0
					],
					children: data.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: COLORS[i % COLORS.length] }, i))
				})
			]
		})
	});
}
function Donut({ data, height = 240 }) {
	const total = data.reduce((a, d) => a + d.valor, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col items-center gap-3 sm:flex-row",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full sm:w-1/2",
			style: { height },
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
				data,
				dataKey: "valor",
				nameKey: "nombre",
				innerRadius: "58%",
				outerRadius: "90%",
				paddingAngle: 2,
				stroke: "none",
				children: data.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: COLORS[i % COLORS.length] }, i))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { ...tip })] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-none absolute inset-0 flex flex-col items-center justify-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono text-2xl font-semibold",
					children: total
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[10px] uppercase text-muted-foreground",
					children: "total"
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "w-full space-y-1 text-sm sm:w-1/2",
			children: data.map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "h-2.5 w-2.5 rounded-sm",
						style: { background: COLORS[i % COLORS.length] }
					}), d.nombre]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "font-mono text-muted-foreground",
					children: [total ? Math.round(d.valor / total * 100) : 0, "%"]
				})]
			}, d.nombre))
		})]
	});
}
function AreaLine({ data }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
		width: "100%",
		height: 240,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AreaChart, {
			data,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
					id: "g1",
					x1: "0",
					y1: "0",
					x2: "0",
					y2: "1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "0%",
						stopColor: "var(--chart-2)",
						stopOpacity: .5
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
						offset: "100%",
						stopColor: "var(--chart-2)",
						stopOpacity: 0
					})]
				}) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
					stroke: "var(--border)",
					vertical: false
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
					dataKey: "mes",
					...axis
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, { ...axis }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { ...tip }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
					dataKey: "valor",
					stroke: "var(--chart-2)",
					fill: "url(#g1)",
					strokeWidth: 2
				})
			]
		})
	});
}
var DIAS = [
	"Lun",
	"Mar",
	"Mié",
	"Jue",
	"Vie",
	"Sáb",
	"Dom"
];
function Heatmap({ data }) {
	const max = Math.max(1, ...data.flat());
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "overflow-x-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid min-w-[420px] grid-cols-[40px_repeat(8,1fr)] gap-1 text-[10px]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
				Array.from({ length: 8 }, (_, h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-center font-mono text-muted-foreground",
					children: [String(h * 3).padStart(2, "0"), "h"]
				}, h)),
				data.map((row, d) => [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "self-center text-muted-foreground",
					children: DIAS[d]
				}, `l${d}`), ...row.map((v, h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					title: `${DIAS[d]} ${h * 3}-${h * 3 + 3}h: ${v}`,
					className: "flex aspect-[1.6] items-center justify-center rounded font-mono transition-colors",
					style: {
						background: `color-mix(in oklab, var(--primary) ${Math.round(v / max * 90)}%, var(--muted))`,
						color: v / max > .55 ? "var(--primary-foreground)" : "var(--muted-foreground)"
					},
					children: v
				}, `${d}-${h}`))])
			]
		})
	});
}
async function authFetch(path) {
	const { data } = await supabase.auth.getSession();
	const res = await fetch(path, { headers: { Authorization: `Bearer ${data.session?.access_token ?? ""}` } });
	if (!res.ok) throw new Error(`HTTP ${res.status}`);
	return {
		status: res.status,
		data: await res.json()
	};
}
function useLive() {
	const [set, setSet] = (0, import_react.useState)(/* @__PURE__ */ new Map());
	const [eventos, setEventos] = (0, import_react.useState)([]);
	const [estado, setEstado] = (0, import_react.useState)("conectando");
	(0, import_react.useEffect)(() => {
		let cancel = false;
		(async () => {
			const all = [];
			for (let from = 0;; from += 1e3) {
				const { data } = await supabase.from("interacciones").select("*").range(from, from + 999);
				all.push(...data ?? []);
				if (!data || data.length < 1e3) break;
			}
			if (!cancel) setSet(new Map(all.map((r) => [r.id_interaccion, r])));
		})();
		const ch = supabase.channel(`interacciones-${Math.random().toString(36).slice(2)}`).on("postgres_changes", {
			event: "*",
			schema: "public",
			table: "interacciones"
		}, (p) => {
			setSet((s) => aplicarEvento(s, p));
			const id = (p.new?.id_interaccion ?? p.old?.id_interaccion) || "?";
			setEventos((e) => [{
				id: crypto.randomUUID(),
				tipo: p.eventType,
				interaccion: id,
				hora: (/* @__PURE__ */ new Date()).toLocaleTimeString("es-MX")
			}, ...e].slice(0, 12));
		}).subscribe((s) => setEstado(s === "SUBSCRIBED" ? "en vivo" : s.toLowerCase()));
		return () => {
			cancel = true;
			supabase.removeChannel(ch);
		};
	}, []);
	return {
		rows: [...set.values()],
		eventos,
		estado
	};
}
function Dashboard() {
	const { rows, eventos, estado } = useLive();
	const k = (0, import_react.useMemo)(() => indicadoresVivos(rows), [rows]);
	const hist = useQuery({
		queryKey: ["analitica"],
		queryFn: () => authFetch("/api/public/analitica")
	});
	const h = hist.data?.data;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-grid",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "sticky top-0 z-10 border-b bg-background/85 backdrop-blur",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 md:px-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-mono text-sm font-semibold tracking-widest text-primary",
						children: "COMMUNITY_360"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "hidden items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] sm:flex",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `h-2 w-2 rounded-full ${estado === "en vivo" ? "bg-positive animate-pulse-dot" : "bg-destructive"}` }),
							"WebSocket: ",
							estado
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "ghost",
						size: "sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/docs",
							children: "API y fórmulas"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						size: "sm",
						onClick: () => supabase.auth.signOut(),
						children: "Cerrar sesión"
					})]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			className: "mx-auto max-w-7xl px-4 py-8 md:px-8",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
				defaultValue: "vivo",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "vivo",
							children: "Tiempo real"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "historico",
							children: "Histórico"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "calidad",
							children: "Calidad de datos"
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
						value: "vivo",
						className: "mt-6 space-y-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "Se actualiza solo cuando se crean, modifican o eliminan interacciones desde Postman. Sin recargar."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
										label: "Interacciones",
										value: k.total
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
										label: "Usuarios únicos",
										value: k.usuarios_unicos,
										tone: "accent"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
										label: "Sentimiento prom.",
										value: k.sentimiento_promedio,
										tone: k.sentimiento_promedio >= 0 ? "positive" : "destructive"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
										label: "Positivas",
										value: k.pct_positivas,
										suffix: "%",
										tone: "positive"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
										label: "Negativas",
										value: k.pct_negativas,
										suffix: "%",
										tone: "destructive"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
										label: "Reacciones prom.",
										value: k.reacciones_promedio,
										tone: "accent"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-6 lg:grid-cols-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
										title: "Interacciones por tema",
										hint: "barras",
										className: "lg:col-span-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bars, { data: k.por_tema })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
										title: "Eventos recibidos",
										hint: "websocket",
										children: eventos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Esperando cambios desde la API…"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "space-y-1.5 font-mono text-xs",
											children: eventos.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "animate-flash flex justify-between rounded px-2 py-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: e.tipo === "DELETE" ? "text-destructive" : e.tipo === "INSERT" ? "text-positive" : "text-accent",
														children: e.tipo
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: e.interaccion }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-muted-foreground",
														children: e.hora
													})
												]
											}, e.id))
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
										title: "Por canal",
										hint: "dona",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Donut, { data: k.por_canal })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
										title: "Por tipo",
										hint: "dona",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Donut, { data: k.por_tipo })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
										title: "Sentimiento por tema",
										hint: "-1 a 1",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "space-y-2 text-sm",
											children: k.por_tema.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
												className: "grid grid-cols-[1fr_120px_48px] items-center gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "truncate",
														children: t.nombre
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "relative h-2 rounded bg-muted",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: `absolute top-0 h-2 rounded ${t.sentimiento >= 0 ? "left-1/2 bg-positive" : "right-1/2 bg-destructive"}`,
															style: { width: `${Math.abs(t.sentimiento) * 50}%` }
														})
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-right font-mono text-xs",
														children: t.sentimiento
													})
												]
											}, t.nombre))
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
										title: "Mapa de calor de actividad",
										hint: "día × franja 3 h · CDMX",
										className: "lg:col-span-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heatmap, { data: k.mapa_calor })
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
						value: "historico",
						className: "mt-6 space-y-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-mono text-xs text-muted-foreground",
							children: ["GET /api/public/analitica → ", hist.isLoading ? "cargando…" : hist.isError ? "error" : `HTTP ${hist.data?.status}`]
						}), h && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
									label: "Miembros",
									value: h.total_miembros
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
									label: "Activos",
									value: h.tasa_activos,
									suffix: "%",
									tone: "positive"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
									label: "En riesgo",
									value: h.tasa_riesgo,
									suffix: "%",
									tone: "destructive"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
									label: "Artistas",
									value: h.pct_artistas,
									suffix: "%",
									tone: "accent"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
									label: "Con consentimiento",
									value: h.pct_consentimiento,
									suffix: "%",
									tone: "accent"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
									label: "Sentimiento prom.",
									value: h.sentimiento_promedio
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-6 lg:grid-cols-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
									title: "Estatus de participación",
									hint: "dona",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Donut, { data: h.por_estatus })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
									title: "Plataforma principal",
									hint: "barras",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bars, {
										data: h.por_plataforma,
										horizontal: true
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
									title: "Rango de edad",
									hint: "barras",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bars, { data: h.por_edad })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
									title: "Temas de mayor interés",
									hint: "barras",
									className: "lg:col-span-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bars, { data: h.por_interes })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
									title: "Última actividad por mes",
									hint: "miembros",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AreaLine, { data: h.actividad_mensual })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
									title: "Ubicación (solo con consentimiento)",
									hint: "top estados",
									className: "lg:col-span-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bars, {
										data: h.por_estado,
										horizontal: true,
										height: 320
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
									title: "Usuarios en riesgo de abandono",
									hint: "más activos",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "divide-y text-sm",
										children: h.usuarios_riesgo.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "flex justify-between py-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-medium",
												children: u.alias
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-xs text-muted-foreground",
												children: u.interes
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-right font-mono text-xs",
												children: [
													u.mensajes_30d,
													" msj",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "block text-muted-foreground",
														children: u.ultima_actividad
													})
												]
											})]
										}, u.id_usuario))
									})
								})
							]
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
						value: "calidad",
						className: "mt-6 space-y-6",
						children: h && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-6 lg:grid-cols-2",
							children: [h.bitacora.slice(0, 2).map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Panel, {
								title: b.archivo,
								hint: b.etapa,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-3 gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
											label: "Recibidos",
											value: b.recibidos,
											tone: "accent"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
											label: "Aceptados",
											value: b.aceptados,
											tone: "positive"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Kpi, {
											label: "Rechazados",
											value: b.rechazados,
											tone: "destructive"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-3 text-sm text-muted-foreground",
									children: ["Anonimizados por falta de consentimiento: ", b.detalle.anonimizados_sin_consentimiento ?? b.detalle.anonimizadas_sin_consentimiento ?? 0]
								})]
							}, b.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
								title: "Cuarentena",
								hint: "referencias inexistentes",
								className: "lg:col-span-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm",
									children: [h.cuarentena_total, " interacciones apuntan a usuarios que no existen en el padrón. Se guardaron aparte con su motivo; no se eliminaron."]
								})
							})]
						})
					})
				]
			})
		})]
	});
}
//#endregion
export { Dashboard as component };
