import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/docs-BhdwAAs5.js
var import_jsx_runtime = require_jsx_runtime();
var EP = [
	[
		"POST",
		"/api/public/auth/login",
		"Body {email, password} → {access_token}. 200 / 400 / 401"
	],
	[
		"GET",
		"/api/public/interacciones",
		"?limit=50&offset=0&canal=&tipo=&tema=&id_usuario= → 200"
	],
	[
		"POST",
		"/api/public/interacciones",
		"Crea interacción. 201 / 400 / 409 / 422 (usuario inexistente)"
	],
	[
		"GET",
		"/api/public/interacciones/:id",
		"200 / 404"
	],
	[
		"PUT / PATCH",
		"/api/public/interacciones/:id",
		"Modifica campos. 200 / 400 / 404 / 422"
	],
	[
		"DELETE",
		"/api/public/interacciones/:id",
		"200 / 404"
	],
	[
		"GET",
		"/api/public/analitica",
		"Indicadores históricos del padrón + bitácora ETL. 200"
	],
	[
		"POST",
		"/api/public/etl/cargar",
		"Carga del ETL (etl/load.py). 201"
	]
];
var Code = ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
	className: "overflow-x-auto rounded-md border bg-muted p-4 font-mono text-xs leading-relaxed",
	children
});
function Docs() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-4xl space-y-10 px-4 py-10 md:px-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/dashboard",
					className: "font-mono text-xs text-primary",
					children: "← Dashboard"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 text-4xl font-bold",
					children: "API y fórmulas"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-muted-foreground",
					children: [
						"Todos los endpoints (excepto login) exigen ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
							className: "font-mono text-primary",
							children: "Authorization: Bearer <access_token>"
						}),
						"; sin token responden 401."
					]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl font-semibold",
						children: "Endpoints REST"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y rounded-lg border bg-card",
						children: EP.map(([m, p, d]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-1 p-3 md:grid-cols-[110px_300px_1fr]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-xs font-semibold text-primary",
									children: m
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-xs",
									children: p
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm text-muted-foreground",
									children: d
								})
							]
						}, m + p))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "pt-2 font-semibold",
						children: "Ejemplo para Postman (crear)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Code, { children: `POST /api/public/interacciones
Authorization: Bearer <token>
Content-Type: application/json

{
  "id_usuario": "U000001",
  "canal": "Discord",
  "tipo": "comentario",
  "texto": "¡Qué buena convención!",
  "tema": "eventos_convenciones",
  "sentimiento": 0.8,
  "dispositivo": "Android",
  "etiquetas": ["evento", "arte"]
}` }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "Valores válidos — canal: Telegram, Facebook, Instagram, TikTok, Twitter/X, Discord · tipo: mensaje, comentario, reaccion, respuesta_encuesta, rsvp_evento · sentimiento entre -1 y 1. Si el usuario no dio consentimiento, la base de datos borra país, estado y ciudad automáticamente."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl font-semibold",
					children: "WebSockets"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "El dashboard se suscribe a los cambios (INSERT, UPDATE, DELETE) de la tabla de interacciones por un canal WebSocket. Cada evento se aplica al conjunto vigente en memoria y los indicadores se recalculan; una eliminación resta el registro y una modificación reemplaza sus valores."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl font-semibold",
						children: "Definición de indicadores"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted-foreground",
						children: [
							"Sea I el conjunto vigente de interacciones, n = |I| y s",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sub", { children: "i" }),
							" el sentimiento de i (solo las que lo tienen)."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Code, { children: `Total                 = n
Usuarios únicos       = |{ id_usuario(i) : i ∈ I }|
Sentimiento promedio  = Σ s_i / |S|
% negativas           = |{ s_i < -0.2 }| / |S| × 100
% positivas           = |{ s_i >  0.2 }| / |S| × 100
Reacciones promedio   = Σ reacciones_i / n
Mapa de calor[d][h]   = |{ i : díaSemana(t_i − 6h) = d, ⌊hora(t_i − 6h)/3⌋ = h }|

Histórico (padrón U, N = |U|):
Tasa de riesgo        = |{ u : estatus = en_riesgo }| / N × 100
Tasa de activos       = |{ u : estatus = activo }| / N × 100
% consentimiento      = |{ u : consentimiento = sí }| / N × 100
Ubicación por estado  = solo usuarios con consentimiento` })
				]
			})
		]
	});
}
//#endregion
export { Docs as component };
