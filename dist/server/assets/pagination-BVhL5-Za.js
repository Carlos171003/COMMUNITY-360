import { t as Button } from "./button-DuZ4eu1i.js";
import { i as CHART_ANIMATION, n as AnimatedNumber } from "./dashboard-animations-CbnkX0mC.js";
import { useEffect, useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
//#region SRC/COMPONENTS/DASH/charts.tsx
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
	return /* @__PURE__ */ jsxs("section", {
		"data-dashboard-motion": "card",
		className: `dashboard-surface-card rounded-lg border bg-card p-5 ${className}`,
		children: [/* @__PURE__ */ jsxs("header", {
			className: "mb-4 flex items-baseline justify-between gap-2",
			children: [/* @__PURE__ */ jsx("h3", {
				className: "font-semibold tracking-tight",
				children: title
			}), hint && /* @__PURE__ */ jsx("span", {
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
	return /* @__PURE__ */ jsxs("div", {
		"data-dashboard-motion": "card",
		className: "dashboard-surface-card dashboard-metric-card rounded-lg border bg-card p-4",
		children: [/* @__PURE__ */ jsx("p", {
			className: "text-xs uppercase tracking-wider text-muted-foreground",
			children: label
		}), /* @__PURE__ */ jsx("p", {
			className: `mt-1 font-display text-3xl font-semibold tabular-nums ${c}`,
			children: /* @__PURE__ */ jsx(AnimatedNumber, {
				value,
				suffix
			})
		})]
	});
}
function Bars({ data, horizontal, height = 260, colorForName }) {
	return /* @__PURE__ */ jsx(ResponsiveContainer, {
		width: "100%",
		height,
		children: horizontal ? /* @__PURE__ */ jsxs(BarChart, {
			data,
			layout: "vertical",
			margin: { left: 10 },
			children: [
				/* @__PURE__ */ jsx(XAxis, {
					type: "number",
					...axis
				}),
				/* @__PURE__ */ jsx(YAxis, {
					type: "category",
					dataKey: "nombre",
					width: 120,
					...axis
				}),
				/* @__PURE__ */ jsx(Tooltip, { ...tip }),
				/* @__PURE__ */ jsx(Bar, {
					dataKey: "valor",
					radius: [
						0,
						4,
						4,
						0
					],
					...CHART_ANIMATION,
					children: data.map((item, i) => /* @__PURE__ */ jsx(Cell, { fill: colorForName?.(item.nombre, i) ?? COLORS[i % COLORS.length] }, item.nombre))
				})
			]
		}) : /* @__PURE__ */ jsxs(BarChart, {
			data,
			children: [
				/* @__PURE__ */ jsx(CartesianGrid, {
					stroke: "var(--border)",
					vertical: false
				}),
				/* @__PURE__ */ jsx(XAxis, {
					dataKey: "nombre",
					...axis,
					interval: 0,
					angle: -25,
					textAnchor: "end",
					height: 60
				}),
				/* @__PURE__ */ jsx(YAxis, { ...axis }),
				/* @__PURE__ */ jsx(Tooltip, { ...tip }),
				/* @__PURE__ */ jsx(Bar, {
					dataKey: "valor",
					radius: [
						4,
						4,
						0,
						0
					],
					...CHART_ANIMATION,
					children: data.map((item, i) => /* @__PURE__ */ jsx(Cell, { fill: colorForName?.(item.nombre, i) ?? COLORS[i % COLORS.length] }, item.nombre))
				})
			]
		})
	});
}
function Donut({ data, height = 240, colors = COLORS }) {
	const total = data.reduce((a, d) => a + d.valor, 0);
	return /* @__PURE__ */ jsxs("div", {
		className: "flex flex-col items-center gap-3 sm:flex-row",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "relative w-full sm:w-1/2",
			style: { height },
			children: [/* @__PURE__ */ jsx(ResponsiveContainer, { children: /* @__PURE__ */ jsxs(PieChart, { children: [/* @__PURE__ */ jsx(Pie, {
				data,
				dataKey: "valor",
				nameKey: "nombre",
				innerRadius: "58%",
				outerRadius: "90%",
				paddingAngle: 2,
				stroke: "none",
				...CHART_ANIMATION,
				children: data.map((_, i) => /* @__PURE__ */ jsx(Cell, { fill: colors[i % colors.length] }, i))
			}), /* @__PURE__ */ jsx(Tooltip, { ...tip })] }) }), /* @__PURE__ */ jsxs("div", {
				className: "pointer-events-none absolute inset-0 flex flex-col items-center justify-center",
				children: [/* @__PURE__ */ jsx("span", {
					className: "font-mono text-2xl font-semibold tabular-nums",
					children: /* @__PURE__ */ jsx(AnimatedNumber, { value: total })
				}), /* @__PURE__ */ jsx("span", {
					className: "text-[10px] uppercase text-muted-foreground",
					children: "total"
				})]
			})]
		}), /* @__PURE__ */ jsx("ul", {
			className: "w-full space-y-1 text-sm sm:w-1/2",
			children: data.map((d, i) => /* @__PURE__ */ jsxs("li", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ jsxs("span", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ jsx("span", {
						className: "h-2.5 w-2.5 rounded-sm",
						style: { background: colors[i % colors.length] }
					}), d.nombre]
				}), /* @__PURE__ */ jsxs("span", {
					className: "font-mono text-muted-foreground",
					children: [total ? Math.round(d.valor / total * 100) : 0, "%"]
				})]
			}, d.nombre))
		})]
	});
}
function AreaLine({ data }) {
	return /* @__PURE__ */ jsx(ResponsiveContainer, {
		width: "100%",
		height: 240,
		children: /* @__PURE__ */ jsxs(AreaChart, {
			data,
			children: [
				/* @__PURE__ */ jsx("defs", { children: /* @__PURE__ */ jsxs("linearGradient", {
					id: "g1",
					x1: "0",
					y1: "0",
					x2: "0",
					y2: "1",
					children: [/* @__PURE__ */ jsx("stop", {
						offset: "0%",
						stopColor: "var(--chart-2)",
						stopOpacity: .5
					}), /* @__PURE__ */ jsx("stop", {
						offset: "100%",
						stopColor: "var(--chart-2)",
						stopOpacity: 0
					})]
				}) }),
				/* @__PURE__ */ jsx(CartesianGrid, {
					stroke: "var(--border)",
					vertical: false
				}),
				/* @__PURE__ */ jsx(XAxis, {
					dataKey: "mes",
					...axis
				}),
				/* @__PURE__ */ jsx(YAxis, { ...axis }),
				/* @__PURE__ */ jsx(Tooltip, { ...tip }),
				/* @__PURE__ */ jsx(Area, {
					dataKey: "valor",
					stroke: "var(--chart-2)",
					fill: "url(#g1)",
					strokeWidth: 2,
					...CHART_ANIMATION
				})
			]
		})
	});
}
//#endregion
//#region SRC/COMPONENTS/DASH/pagination.tsx
function usePagination(rows, pageSize = 5, resetKey) {
	const [page, setPage] = useState(0);
	const pageCount = Math.max(1, Math.ceil(rows.length / pageSize));
	const currentPage = Math.min(page, pageCount - 1);
	useEffect(() => {
		if (page !== currentPage) setPage(currentPage);
	}, [page, currentPage]);
	useEffect(() => {
		setPage(0);
	}, [resetKey]);
	return {
		rows: rows.slice(currentPage * pageSize, (currentPage + 1) * pageSize),
		page: currentPage,
		pageCount,
		setPage,
		total: rows.length,
		pageSize
	};
}
function PaginationControls({ page, pageCount, total, pageSize = 5, onPageChange }) {
	const start = total ? page * pageSize + 1 : 0;
	const end = Math.min((page + 1) * pageSize, total);
	return /* @__PURE__ */ jsxs("nav", {
		"aria-label": "Paginación de tabla",
		className: "mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-3",
		children: [/* @__PURE__ */ jsxs("span", {
			className: "text-xs text-muted-foreground",
			children: [
				"Mostrando ",
				start,
				"–",
				end,
				" de ",
				total
			]
		}), /* @__PURE__ */ jsxs("div", {
			className: "flex gap-2",
			children: [
				/* @__PURE__ */ jsx(Button, {
					type: "button",
					disabled: page === 0,
					onClick: () => onPageChange(page - 1),
					className: "h-8 border border-border bg-background px-3 text-xs text-foreground hover:bg-muted",
					children: "Anteriores"
				}),
				/* @__PURE__ */ jsxs("span", {
					className: "self-center text-xs text-muted-foreground",
					children: [
						"Página ",
						page + 1,
						" de ",
						pageCount
					]
				}),
				/* @__PURE__ */ jsx(Button, {
					type: "button",
					disabled: page + 1 >= pageCount,
					onClick: () => onPageChange(page + 1),
					className: "h-8 border border-border bg-background px-3 text-xs text-foreground hover:bg-muted",
					children: "Siguientes"
				})
			]
		})]
	});
}
//#endregion
export { Donut as a, Bars as i, usePagination as n, Kpi as o, AreaLine as r, Panel as s, PaginationControls as t };
