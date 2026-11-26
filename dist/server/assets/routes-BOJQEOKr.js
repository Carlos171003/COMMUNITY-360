import { t as Button } from "./button-DuZ4eu1i.js";
import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/routes/index.tsx?tsr-split=component
function Index() {
	return /* @__PURE__ */ jsxs("main", {
		className: "relative flex min-h-screen flex-col justify-between px-6 py-8 md:px-16",
		children: [
			/* @__PURE__ */ jsxs("header", {
				className: "text-sm font-semibold tracking-tight text-foreground",
				children: ["COMMUNITY ", /* @__PURE__ */ jsx("span", {
					className: "text-primary",
					children: "360"
				})]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "max-w-4xl",
				children: [
					/* @__PURE__ */ jsx("p", {
						className: "mb-4 text-xs font-medium uppercase tracking-[0.2em] text-primary",
						children: "Bases de datos en la nube · Unidad III"
					}),
					/* @__PURE__ */ jsxs("h1", {
						className: "text-5xl font-semibold leading-[0.98] tracking-tight md:text-7xl",
						children: ["Una lectura clara de la ", /* @__PURE__ */ jsx("span", {
							className: "text-primary",
							children: "comunidad."
						})]
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-6 max-w-xl text-lg text-muted-foreground",
						children: "Datos depurados, consultas históricas y señales de actividad para decidir dónde poner atención."
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-10 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ jsx(Button, {
							asChild: true,
							size: "lg",
							children: /* @__PURE__ */ jsx(Link, {
								to: "/dashboard",
								children: "Entrar al dashboard"
							})
						}), /* @__PURE__ */ jsx(Button, {
							asChild: true,
							size: "lg",
							variant: "outline",
							children: /* @__PURE__ */ jsx(Link, {
								to: "/docs",
								children: "Ver documentación de la API"
							})
						})]
					})
				]
			}),
			/* @__PURE__ */ jsxs("footer", {
				className: "flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-foreground",
				children: [
					/* @__PURE__ */ jsx("span", { children: "Actividad multicanal" }),
					/* @__PURE__ */ jsx("span", { children: "Privacidad por consentimiento" }),
					/* @__PURE__ */ jsx("span", { children: "Datos desde Neon" })
				]
			})
		]
	});
}
//#endregion
export { Index as component };
