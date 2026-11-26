import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/routes/docs.tsx?tsr-split=component
var EP = [
	[
		"GET",
		"/API/PUBLIC/INTERACCIONES/",
		"?limit=1000 → { datos: Interaccion[] }. 200 / 401"
	],
	[
		"GET",
		"/API/PUBLIC/analitica",
		"Resumen histórico del padrón, cuarentena y seguimiento. 200 / 401"
	],
	[
		"POST",
		"/API/PUBLIC/ETL/cargar",
		"Carga idempotente del dataset depurado. 201 / 400 / 401"
	]
];
var Code = ({ children }) => /* @__PURE__ */ jsx("pre", {
	className: "overflow-x-auto rounded-md border bg-muted p-4 font-mono text-xs leading-relaxed",
	children
});
function Docs() {
	return /* @__PURE__ */ jsxs("main", {
		className: "mx-auto max-w-4xl space-y-10 px-4 py-10 md:px-8",
		children: [
			/* @__PURE__ */ jsxs("div", { children: [
				/* @__PURE__ */ jsx(Link, {
					to: "/dashboard",
					className: "font-mono text-xs text-primary",
					children: "← Dashboard"
				}),
				/* @__PURE__ */ jsx("h1", {
					className: "mt-2 text-4xl font-bold",
					children: "API y fórmulas"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-2 text-muted-foreground",
					children: "El inicio de sesión usa Neon Auth. Los endpoints de datos validan el token y consultan Neon mediante el backend."
				})
			] }),
			/* @__PURE__ */ jsxs("section", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ jsx("h2", {
						className: "text-2xl font-semibold",
						children: "Endpoints REST"
					}),
					/* @__PURE__ */ jsx("div", {
						className: "divide-y rounded-lg border bg-card",
						children: EP.map(([m, p, d]) => /* @__PURE__ */ jsxs("div", {
							className: "grid gap-1 p-3 md:grid-cols-[110px_300px_1fr]",
							children: [
								/* @__PURE__ */ jsx("span", {
									className: "font-mono text-xs font-semibold text-primary",
									children: m
								}),
								/* @__PURE__ */ jsx("span", {
									className: "font-mono text-xs",
									children: p
								}),
								/* @__PURE__ */ jsx("span", {
									className: "text-sm text-muted-foreground",
									children: d
								})
							]
						}, m + p))
					}),
					/* @__PURE__ */ jsx("h3", {
						className: "pt-2 font-semibold",
						children: "Contrato para Postman (crear)"
					}),
					/* @__PURE__ */ jsx(Code, { children: `POST /API/PUBLIC/INTERACCIONES/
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
					/* @__PURE__ */ jsx("p", {
						className: "text-sm text-muted-foreground",
						children: "Valores válidos — canal: Telegram, Facebook, Instagram, TikTok, Twitter/X, Discord · tipo: mensaje, comentario, reaccion, respuesta_encuesta, rsvp_evento · sentimiento entre -1 y 1. Si el usuario no dio consentimiento, la base de datos borra país, estado y ciudad automáticamente."
					})
				]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "space-y-3",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "text-2xl font-semibold",
					children: "Configuración del frontend"
				}), /* @__PURE__ */ jsxs("p", {
					className: "text-sm text-muted-foreground",
					children: [
						"Configura ",
						/* @__PURE__ */ jsx("code", {
							className: "font-mono text-primary",
							children: "DATABASE_URL"
						}),
						" y ",
						/* @__PURE__ */ jsx("code", {
							className: "font-mono text-primary",
							children: "NEON_AUTH_JWKS_URL"
						}),
						" en el servidor, y ",
						/* @__PURE__ */ jsx("code", {
							className: "font-mono text-primary",
							children: "VITE_NEON_AUTH_URL"
						}),
						" para Neon Auth en el navegador. La conexión SQL nunca sale del backend."
					]
				})]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "space-y-3",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "text-2xl font-semibold",
					children: "WebSockets"
				}), /* @__PURE__ */ jsx("p", {
					className: "text-sm text-muted-foreground",
					children: "El dashboard se suscribe a los cambios (INSERT, UPDATE, DELETE) de la tabla de interacciones por un canal WebSocket. Cada evento se aplica al conjunto vigente en memoria y los indicadores se recalculan; una eliminación resta el registro y una modificación reemplaza sus valores."
				})]
			}),
			/* @__PURE__ */ jsxs("section", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ jsx("h2", {
						className: "text-2xl font-semibold",
						children: "Definición de indicadores"
					}),
					/* @__PURE__ */ jsxs("p", {
						className: "text-sm text-muted-foreground",
						children: [
							"Sea I el conjunto vigente de interacciones, n = |I| y s",
							/* @__PURE__ */ jsx("sub", { children: "i" }),
							" el sentimiento de i (solo las que lo tienen)."
						]
					}),
					/* @__PURE__ */ jsx(Code, { children: `Total                 = n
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
