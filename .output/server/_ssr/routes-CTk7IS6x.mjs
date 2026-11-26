import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as Button } from "./button-DRsC1qZi.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CTk7IS6x.js
var import_jsx_runtime = require_jsx_runtime();
function Index() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "bg-grid relative flex min-h-screen flex-col justify-between px-6 py-8 md:px-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-center gap-2 font-mono text-sm text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 rounded-full bg-primary animate-pulse-dot" }), " COMMUNITY_360"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "max-w-4xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-4 font-mono text-xs uppercase tracking-[0.3em] text-accent",
						children: "Bases de datos en la nube · Unidad III"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "text-5xl font-bold leading-[0.95] tracking-tight md:text-7xl",
						children: ["Cada mensaje de la comunidad, ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-primary",
							children: "medido al instante."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 max-w-xl text-lg text-muted-foreground",
						children: "Datos depurados y anonimizados en la nube, consultas históricas por API REST e indicadores que cambian en vivo por WebSockets."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-10 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/dashboard",
								children: "Entrar al dashboard"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "lg",
							variant: "outline",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/docs",
								children: "Ver documentación de la API"
							})
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "grid grid-cols-2 gap-4 font-mono text-xs text-muted-foreground md:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1,068 miembros" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1,000 interacciones recibidas" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Telegram · Discord · TikTok · IG · FB" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Privacidad por consentimiento" })
				]
			})
		]
	});
}
//#endregion
export { Index as component };
