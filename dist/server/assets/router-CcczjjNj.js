import { r as getSession } from "./api-client-hBuSWfIt.js";
import { t as analisisHistorico } from "./analytics-uImDViDW.js";
import { HeadContent, Link, Outlet, Scripts, createFileRoute, createRootRouteWithContext, createRouter, lazyRouteComponent, redirect } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import dotenv from "dotenv";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { bigserial, boolean, check, date, doublePrecision, integer, jsonb, numeric, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { and, count, desc, eq, sql, sql as sql$1 } from "drizzle-orm";
import { createRemoteJWKSet, jwtVerify } from "jose";
import { z } from "zod";
//#region \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
//#endregion
//#region SRC/COMPONENTS/UI/sonner.tsx
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ jsx(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
//#endregion
//#region src/styles.css?url
var styles_default = "/assets/styles-G_PzjrX-.css";
//#endregion
//#region src/routes/__root.tsx
function NotFoundComponent() {
	return /* @__PURE__ */ jsx("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ jsx("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ jsx("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ jsx("div", {
					className: "mt-6",
					children: /* @__PURE__ */ jsx(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	return /* @__PURE__ */ jsx("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ jsx("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ jsx("button", {
						onClick: () => {
							reset();
							window.location.reload();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ jsx("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$19 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Community 360" },
			{
				name: "description",
				content: "Dashboard analítico en tiempo real de la comunidad."
			},
			{
				property: "og:title",
				content: "Community 360"
			},
			{
				property: "og:description",
				content: "Dashboard analítico en tiempo real de la comunidad."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:site",
				content: "@Community360"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Alatsi&family=Instrument+Sans:wght@400;500;600;700&family=Red+Hat+Mono:wght@400;500;600&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ jsxs("html", {
		lang: "es",
		children: [/* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }), /* @__PURE__ */ jsxs("body", { children: [children, /* @__PURE__ */ jsx(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$19.useRouteContext();
	return /* @__PURE__ */ jsxs(QueryClientProvider, {
		client: queryClient,
		children: [/* @__PURE__ */ jsx(Outlet, {}), /* @__PURE__ */ jsx(Toaster$1, { theme: "dark" })]
	});
}
//#endregion
//#region src/routes/index.tsx
var $$splitComponentImporter$13 = () => import("./routes-BOJQEOKr.js");
var Route$18 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "Community 360 · Análisis de la comunidad en tiempo real" },
		{
			name: "description",
			content: "Integración, depuración y análisis en la nube de la participación de la comunidad."
		},
		{
			property: "og:title",
			content: "Community 360"
		},
		{
			property: "og:description",
			content: "Dashboard analítico en tiempo real de la comunidad."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
//#endregion
//#region src/routes/_AUTHENTICATED/route.tsx
var $$splitComponentImporter$12 = () => import("./route-CJXxPenv.js");
var Route$17 = createFileRoute("/_AUTHENTICATED")({
	ssr: false,
	beforeLoad: () => {
		const session = getSession();
		if (!session) throw redirect({ to: "/auth" });
		return { session };
	},
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
//#endregion
//#region src/routes/auth.tsx
var $$splitComponentImporter$11 = () => import("./auth-DR-biVGE.js");
var Route$16 = createFileRoute("/auth")({
	head: () => ({ meta: [
		{ title: "Iniciar sesión · Community 360" },
		{
			name: "description",
			content: "Acceso exclusivo para administradores autorizados de la comunidad."
		},
		{
			property: "og:title",
			content: "Iniciar sesión · Community 360"
		},
		{
			property: "og:description",
			content: "Acceso exclusivo para administradores autorizados."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
//#endregion
//#region src/routes/docs.tsx
var $$splitComponentImporter$10 = () => import("./docs-DbJS1wKo.js");
var Route$15 = createFileRoute("/docs")({
	head: () => ({ meta: [
		{ title: "API y fórmulas · Community 360" },
		{
			name: "description",
			content: "Endpoints REST, WebSockets y definición matemática de los indicadores."
		},
		{
			property: "og:title",
			content: "API y fórmulas · Community 360"
		},
		{
			property: "og:description",
			content: "Endpoints REST, WebSockets y definición matemática de los indicadores."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
//#endregion
//#region src/routes/forgot.tsx
var $$splitComponentImporter$9 = () => import("./forgot-cg-i7OtK.js");
var Route$14 = createFileRoute("/forgot")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
//#endregion
//#region src/routes/register.tsx
var $$splitComponentImporter$8 = () => import("./register-DbXhduf4.js");
var Route$13 = createFileRoute("/register")({ component: lazyRouteComponent($$splitComponentImporter$8, "component") });
//#endregion
//#region SRC/db/schema.ts
var schema_exports = /* @__PURE__ */ __exportAll({
	etlBitacora: () => etlBitacora$1,
	interacciones: () => interacciones$1,
	interaccionesCuarentena: () => interaccionesCuarentena$1,
	usuarios: () => usuarios$1
});
var usuarios$1 = pgTable("usuarios", {
	idUsuario: text("id_usuario").primaryKey(),
	alias: text("alias").notNull(),
	fechaIngreso: date("fecha_ingreso", { mode: "string" }),
	pais: text("pais"),
	estado: text("estado"),
	ciudad: text("ciudad"),
	latitud: doublePrecision("latitud"),
	longitud: doublePrecision("longitud"),
	zonaHoraria: text("zona_horaria"),
	rangoEdad: text("rango_edad"),
	especieFursona: text("especie_fursona"),
	interesPrincipal: text("interes_principal"),
	plataformaPrincipal: text("plataforma_principal"),
	esArtista: boolean("es_artista"),
	mensajes30d: integer("mensajes_30d"),
	reacciones30d: integer("reacciones_30d"),
	eventosAsistidos: integer("eventos_asistidos"),
	comisionesCompradas: integer("comisiones_compradas"),
	sentimientoPromedio: numeric("sentimiento_promedio", {
		precision: 5,
		scale: 3
	}),
	ultimaActividad: date("ultima_actividad", { mode: "string" }),
	estatus: text("estatus"),
	consentimientoDatos: boolean("consentimiento_datos").notNull().default(false)
}, (table) => [check("usuarios_id_usuario_format", sql`${table.idUsuario} ~ '^U[0-9]{6}$'`), check("usuarios_estatus_valido", sql`${table.estatus} IS NULL OR ${table.estatus} IN ('activo', 'en_riesgo', 'inactivo')`)]);
var interacciones$1 = pgTable("interacciones", {
	idInteraccion: text("id_interaccion").primaryKey().default(sql`('I' || lpad((floor(random() * 9000000) + 1000000)::text, 7, '0'))`),
	idUsuario: text("id_usuario").notNull().references(() => usuarios$1.idUsuario, { onDelete: "cascade" }),
	timestamp: timestamp("timestamp", { withTimezone: true }).notNull().defaultNow(),
	canal: text("canal").notNull(),
	tipo: text("tipo").notNull(),
	texto: text("texto"),
	tema: text("tema").notNull(),
	sentimiento: numeric("sentimiento", {
		precision: 5,
		scale: 3
	}),
	idioma: text("idioma").default("es"),
	pais: text("pais"),
	estado: text("estado"),
	ciudad: text("ciudad"),
	dispositivo: text("dispositivo"),
	longitudTexto: integer("longitud_texto"),
	reaccionesRecibidas: integer("reacciones_recibidas").default(0),
	etiquetas: text("etiquetas").array(),
	updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()
}, (table) => [check("interacciones_id_usuario_format", sql`${table.idUsuario} ~ '^U[0-9]{6}$'`), check("interacciones_sentimiento_rango", sql`${table.sentimiento} IS NULL OR ${table.sentimiento} BETWEEN -1 AND 1`)]);
var interaccionesCuarentena$1 = pgTable("interacciones_cuarentena", {
	idInteraccion: text("id_interaccion").primaryKey(),
	idUsuario: text("id_usuario"),
	timestamp: timestamp("timestamp", { withTimezone: true }),
	canal: text("canal"),
	tipo: text("tipo"),
	texto: text("texto"),
	tema: text("tema"),
	sentimiento: numeric("sentimiento", {
		precision: 5,
		scale: 3
	}),
	idioma: text("idioma"),
	pais: text("pais"),
	estado: text("estado"),
	ciudad: text("ciudad"),
	dispositivo: text("dispositivo"),
	longitudTexto: integer("longitud_texto"),
	reaccionesRecibidas: integer("reacciones_recibidas"),
	etiquetas: text("etiquetas").array(),
	motivo: text("motivo").notNull(),
	createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow()
});
var etlBitacora$1 = pgTable("etl_bitacora", {
	id: bigserial("id", { mode: "number" }).primaryKey(),
	etapa: text("etapa").notNull(),
	archivo: text("archivo"),
	recibidos: integer("recibidos"),
	aceptados: integer("aceptados"),
	transformados: integer("transformados"),
	rechazados: integer("rechazados"),
	detalle: jsonb("detalle"),
	createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow()
});
//#endregion
//#region SRC/LIB/db.ts
dotenv.config({ path: ".env.local" });
dotenv.config({
	path: ".env",
	override: false
});
var connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("Falta configurar DATABASE_URL para conectar con Neon.");
var client = postgres(connectionString, {
	ssl: "require",
	max: 10,
	idle_timeout: 20,
	connect_timeout: 10
});
var db = drizzle(client, { schema: schema_exports });
//#endregion
//#region src/routes/API/database-test.ts
var Route$12 = createFileRoute("/API/database-test")({ server: { handlers: { GET: async () => {
	try {
		const [result] = await db.select({ now: sql$1`now()` });
		return Response.json({
			conectado: true,
			mensaje: "Conexión exitosa con Neon",
			resultado: result
		});
	} catch (error) {
		console.error(error);
		return Response.json({
			conectado: false,
			mensaje: "Error al conectar con Neon"
		}, { status: 500 });
	}
} } } });
//#endregion
//#region src/routes/_AUTHENTICATED/dashboard.tsx
var $$splitComponentImporter$7 = () => import("./dashboard-Cs2TABAy.js");
var Route$11 = createFileRoute("/_AUTHENTICATED/dashboard")({ component: lazyRouteComponent($$splitComponentImporter$7, "component") });
//#endregion
//#region src/db/schema.ts
var usuarios = pgTable("usuarios", {
	idUsuario: text("id_usuario").primaryKey(),
	alias: text("alias").notNull(),
	fechaIngreso: date("fecha_ingreso", { mode: "string" }),
	pais: text("pais"),
	estado: text("estado"),
	ciudad: text("ciudad"),
	latitud: doublePrecision("latitud"),
	longitud: doublePrecision("longitud"),
	zonaHoraria: text("zona_horaria"),
	rangoEdad: text("rango_edad"),
	especieFursona: text("especie_fursona"),
	interesPrincipal: text("interes_principal"),
	plataformaPrincipal: text("plataforma_principal"),
	esArtista: boolean("es_artista"),
	mensajes30d: integer("mensajes_30d"),
	reacciones30d: integer("reacciones_30d"),
	eventosAsistidos: integer("eventos_asistidos"),
	comisionesCompradas: integer("comisiones_compradas"),
	sentimientoPromedio: numeric("sentimiento_promedio", {
		precision: 5,
		scale: 3
	}),
	ultimaActividad: date("ultima_actividad", { mode: "string" }),
	estatus: text("estatus"),
	consentimientoDatos: boolean("consentimiento_datos").notNull().default(false)
}, (table) => [check("usuarios_id_usuario_format", sql`${table.idUsuario} ~ '^U[0-9]{6}$'`), check("usuarios_estatus_valido", sql`${table.estatus} IS NULL OR ${table.estatus} IN ('activo', 'en_riesgo', 'inactivo')`)]);
var interacciones = pgTable("interacciones", {
	idInteraccion: text("id_interaccion").primaryKey().default(sql`('I' || lpad((floor(random() * 9000000) + 1000000)::text, 7, '0'))`),
	idUsuario: text("id_usuario").notNull().references(() => usuarios.idUsuario, { onDelete: "cascade" }),
	timestamp: timestamp("timestamp", { withTimezone: true }).notNull().defaultNow(),
	canal: text("canal").notNull(),
	tipo: text("tipo").notNull(),
	texto: text("texto"),
	tema: text("tema").notNull(),
	sentimiento: numeric("sentimiento", {
		precision: 5,
		scale: 3
	}),
	idioma: text("idioma").default("es"),
	pais: text("pais"),
	estado: text("estado"),
	ciudad: text("ciudad"),
	dispositivo: text("dispositivo"),
	longitudTexto: integer("longitud_texto"),
	reaccionesRecibidas: integer("reacciones_recibidas").default(0),
	etiquetas: text("etiquetas").array(),
	updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()
}, (table) => [check("interacciones_id_usuario_format", sql`${table.idUsuario} ~ '^U[0-9]{6}$'`), check("interacciones_sentimiento_rango", sql`${table.sentimiento} IS NULL OR ${table.sentimiento} BETWEEN -1 AND 1`)]);
var interaccionesCuarentena = pgTable("interacciones_cuarentena", {
	idInteraccion: text("id_interaccion").primaryKey(),
	idUsuario: text("id_usuario"),
	timestamp: timestamp("timestamp", { withTimezone: true }),
	canal: text("canal"),
	tipo: text("tipo"),
	texto: text("texto"),
	tema: text("tema"),
	sentimiento: numeric("sentimiento", {
		precision: 5,
		scale: 3
	}),
	idioma: text("idioma"),
	pais: text("pais"),
	estado: text("estado"),
	ciudad: text("ciudad"),
	dispositivo: text("dispositivo"),
	longitudTexto: integer("longitud_texto"),
	reaccionesRecibidas: integer("reacciones_recibidas"),
	etiquetas: text("etiquetas").array(),
	motivo: text("motivo").notNull(),
	createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow()
});
var etlBitacora = pgTable("etl_bitacora", {
	id: bigserial("id", { mode: "number" }).primaryKey(),
	etapa: text("etapa").notNull(),
	archivo: text("archivo"),
	recibidos: integer("recibidos"),
	aceptados: integer("aceptados"),
	transformados: integer("transformados"),
	rechazados: integer("rechazados"),
	detalle: jsonb("detalle"),
	createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow()
});
//#endregion
//#region SRC/LIB/api-auth.server.ts
var CORS = {
	"Access-Control-Allow-Origin": "*",
	"Access-Control-Allow-Headers": "authorization, content-type",
	"Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS"
};
function json(body, status = 200) {
	return Response.json(body, {
		status,
		headers: CORS
	});
}
var preflight = () => new Response(null, {
	status: 204,
	headers: CORS
});
var jwks;
function neonJwks() {
	const jwksUrl = process.env.NEON_AUTH_JWKS_URL;
	if (!jwksUrl) throw new Error("Falta NEON_AUTH_JWKS_URL para validar sesiones de Neon Auth.");
	jwks ??= createRemoteJWKSet(new URL(jwksUrl));
	return jwks;
}
async function requireUser(request) {
	const header = request.headers.get("authorization") ?? "";
	const token = header.toLowerCase().startsWith("bearer ") ? header.slice(7).trim() : "";
	if (!token) return { error: json({ error: "No autorizado: falta el token Bearer" }, 401) };
	try {
		const issuer = process.env.NEON_AUTH_ISSUER;
		const { payload } = await jwtVerify(token, neonJwks(), issuer ? { issuer } : {});
		if (typeof payload.sub !== "string" || !payload.sub) return { error: json({ error: "Token inválido: falta el usuario" }, 401) };
		return {
			user: {
				id: payload.sub,
				email: typeof payload.email === "string" ? payload.email : void 0
			},
			payload
		};
	} catch {
		return { error: json({ error: "Token de Neon Auth inválido o expirado" }, 401) };
	}
}
async function readJson(request) {
	try {
		return await request.json();
	} catch {
		return;
	}
}
//#endregion
//#region src/routes/API/PUBLIC/analitica.ts
var Route$10 = createFileRoute("/API/PUBLIC/analitica")({ server: { handlers: {
	OPTIONS: preflight,
	GET: async ({ request }) => {
		const auth = await requireUser(request);
		if ("error" in auth) return auth.error;
		try {
			const rows = await db.select({
				id_usuario: usuarios.idUsuario,
				alias: usuarios.alias,
				estado: usuarios.estado,
				pais: usuarios.pais,
				rango_edad: usuarios.rangoEdad,
				interes_principal: usuarios.interesPrincipal,
				plataforma_principal: usuarios.plataformaPrincipal,
				es_artista: usuarios.esArtista,
				mensajes_30d: usuarios.mensajes30d,
				eventos_asistidos: usuarios.eventosAsistidos,
				sentimiento_promedio: usuarios.sentimientoPromedio,
				ultima_actividad: usuarios.ultimaActividad,
				estatus: usuarios.estatus,
				consentimiento_datos: usuarios.consentimientoDatos
			}).from(usuarios).orderBy(usuarios.idUsuario);
			const [bitacora, cuarentena, quarantineCount] = await Promise.all([
				db.select().from(etlBitacora).orderBy(desc(etlBitacora.id)).limit(10),
				db.select({
					id_interaccion: interaccionesCuarentena.idInteraccion,
					motivo: interaccionesCuarentena.motivo,
					createdAt: interaccionesCuarentena.createdAt
				}).from(interaccionesCuarentena).orderBy(desc(interaccionesCuarentena.createdAt)).limit(50),
				db.select({ total: count() }).from(interaccionesCuarentena)
			]);
			const resumen = rows.map((row) => ({
				...row,
				sentimiento_promedio: row.sentimiento_promedio == null ? null : Number(row.sentimiento_promedio),
				ultima_actividad: row.ultima_actividad
			}));
			const usuariosDashboard = resumen.map(({ estado: _estado, pais: _pais, ...user }) => user);
			return json({
				...analisisHistorico(resumen),
				usuarios: usuariosDashboard,
				bitacora,
				cuarentena,
				cuarentena_total: quarantineCount[0]?.total ?? 0
			});
		} catch (error) {
			console.error("Neon analytics query failed", error);
			return json({ error: "No se pudo consultar el resumen histórico de Neon." }, 503);
		}
	}
} } });
//#endregion
//#region src/routes/_AUTHENTICATED/dashboard/index.tsx
var $$splitComponentImporter$6 = () => import("./dashboard-D3UKxhRh.js");
var Route$9 = createFileRoute("/_AUTHENTICATED/dashboard/")({ component: lazyRouteComponent($$splitComponentImporter$6, "component") });
//#endregion
//#region src/routes/_AUTHENTICATED/dashboard/calidad.tsx
var $$splitComponentImporter$5 = () => import("./calidad-fGOluCIG.js");
var Route$8 = createFileRoute("/_AUTHENTICATED/dashboard/calidad")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
//#endregion
//#region src/routes/_AUTHENTICATED/dashboard/interacciones.tsx
var $$splitComponentImporter$4 = () => import("./interacciones-BMlufViA.js");
var Route$7 = createFileRoute("/_AUTHENTICATED/dashboard/interacciones")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
//#endregion
//#region src/routes/_AUTHENTICATED/dashboard/participantes.tsx
var $$splitComponentImporter$3 = () => import("./participantes-eRzA8UKg.js");
var Route$6 = createFileRoute("/_AUTHENTICATED/dashboard/participantes")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
//#endregion
//#region src/routes/_AUTHENTICATED/dashboard/riesgo.tsx
var $$splitComponentImporter$2 = () => import("./riesgo-BKuyV6Sd.js");
var Route$5 = createFileRoute("/_AUTHENTICATED/dashboard/riesgo")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
//#endregion
//#region src/routes/_AUTHENTICATED/dashboard/sentimiento.tsx
var $$splitComponentImporter$1 = () => import("./sentimiento-CDkDVwej.js");
var Route$4 = createFileRoute("/_AUTHENTICATED/dashboard/sentimiento")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
//#endregion
//#region src/routes/_AUTHENTICATED/dashboard/temas.tsx
var $$splitComponentImporter = () => import("./temas-BNd4r1gR.js");
var Route$3 = createFileRoute("/_AUTHENTICATED/dashboard/temas")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
//#endregion
//#region src/routes/API/PUBLIC/ETL/cargar.ts
var stringOrNull = (value) => value == null || value === "" ? null : String(value);
var numberOrNull = (value) => value == null || value === "" ? null : Number(value);
var dateOrNull = (value) => value == null || value === "" ? null : new Date(String(value));
var booleanOrNull = (value) => value == null || value === "" ? null : value === true || value === "true" || value === "True";
var excluded = (column) => sql.raw(`excluded.${column}`);
function mapUser(row) {
	return {
		idUsuario: String(row.id_usuario ?? ""),
		alias: String(row.alias ?? ""),
		fechaIngreso: stringOrNull(row.fecha_ingreso),
		pais: stringOrNull(row.pais),
		estado: stringOrNull(row.estado),
		ciudad: stringOrNull(row.ciudad),
		latitud: numberOrNull(row.latitud),
		longitud: numberOrNull(row.longitud),
		zonaHoraria: stringOrNull(row.zona_horaria),
		rangoEdad: stringOrNull(row.rango_edad),
		especieFursona: stringOrNull(row.especie_fursona),
		interesPrincipal: stringOrNull(row.interes_principal),
		plataformaPrincipal: stringOrNull(row.plataforma_principal),
		esArtista: booleanOrNull(row.es_artista),
		mensajes30d: numberOrNull(row.mensajes_30d),
		reacciones30d: numberOrNull(row.reacciones_30d),
		eventosAsistidos: numberOrNull(row.eventos_asistidos),
		comisionesCompradas: numberOrNull(row.comisiones_compradas),
		sentimientoPromedio: numberOrNull(row.sentimiento_promedio)?.toString() ?? null,
		ultimaActividad: stringOrNull(row.ultima_actividad),
		estatus: stringOrNull(row.estatus),
		consentimientoDatos: booleanOrNull(row.consentimiento_datos) ?? false
	};
}
function mapInteraction(row) {
	return {
		idInteraccion: String(row.id_interaccion ?? ""),
		idUsuario: String(row.id_usuario ?? ""),
		timestamp: dateOrNull(row.timestamp) ?? /* @__PURE__ */ new Date(),
		canal: String(row.canal ?? ""),
		tipo: String(row.tipo ?? ""),
		texto: stringOrNull(row.texto),
		tema: String(row.tema ?? ""),
		sentimiento: numberOrNull(row.sentimiento)?.toString() ?? null,
		idioma: stringOrNull(row.idioma),
		pais: stringOrNull(row.pais),
		estado: stringOrNull(row.estado),
		ciudad: stringOrNull(row.ciudad),
		dispositivo: stringOrNull(row.dispositivo),
		longitudTexto: numberOrNull(row.longitud_texto),
		reaccionesRecibidas: numberOrNull(row.reacciones_recibidas),
		etiquetas: Array.isArray(row.etiquetas) ? row.etiquetas.map(String) : null
	};
}
function mapQuarantine(row) {
	return {
		...mapInteraction(row),
		idUsuario: stringOrNull(row.id_usuario),
		timestamp: dateOrNull(row.timestamp),
		motivo: String(row.motivo ?? "registro en cuarentena")
	};
}
var Route$2 = createFileRoute("/API/PUBLIC/ETL/cargar")({ server: { handlers: {
	OPTIONS: preflight,
	POST: async ({ request }) => {
		const auth = await requireUser(request);
		if ("error" in auth) return auth.error;
		const body = await readJson(request);
		if (!body || !Array.isArray(body.usuarios) || !Array.isArray(body.interacciones)) return json({ error: "Formato inválido: se esperan listas de usuarios e interacciones." }, 400);
		try {
			const userRows = body.usuarios.map(mapUser);
			const interactionRows = body.interacciones.map(mapInteraction);
			const quarantineRows = (body.cuarentena ?? []).map(mapQuarantine);
			await db.transaction(async (tx) => {
				for (let start = 0; start < userRows.length; start += 500) {
					const batch = userRows.slice(start, start + 500);
					if (!batch.length) continue;
					await tx.insert(usuarios).values(batch).onConflictDoUpdate({
						target: usuarios.idUsuario,
						set: {
							alias: excluded("alias"),
							fechaIngreso: excluded("fecha_ingreso"),
							pais: excluded("pais"),
							estado: excluded("estado"),
							ciudad: excluded("ciudad"),
							latitud: excluded("latitud"),
							longitud: excluded("longitud"),
							zonaHoraria: excluded("zona_horaria"),
							rangoEdad: excluded("rango_edad"),
							especieFursona: excluded("especie_fursona"),
							interesPrincipal: excluded("interes_principal"),
							plataformaPrincipal: excluded("plataforma_principal"),
							esArtista: excluded("es_artista"),
							mensajes30d: excluded("mensajes_30d"),
							reacciones30d: excluded("reacciones_30d"),
							eventosAsistidos: excluded("eventos_asistidos"),
							comisionesCompradas: excluded("comisiones_compradas"),
							sentimientoPromedio: excluded("sentimiento_promedio"),
							ultimaActividad: excluded("ultima_actividad"),
							estatus: excluded("estatus"),
							consentimientoDatos: excluded("consentimiento_datos")
						}
					});
				}
				for (let start = 0; start < interactionRows.length; start += 500) {
					const batch = interactionRows.slice(start, start + 500);
					if (!batch.length) continue;
					await tx.insert(interacciones).values(batch).onConflictDoUpdate({
						target: interacciones.idInteraccion,
						set: {
							idUsuario: excluded("id_usuario"),
							timestamp: excluded("timestamp"),
							canal: excluded("canal"),
							tipo: excluded("tipo"),
							texto: excluded("texto"),
							tema: excluded("tema"),
							sentimiento: excluded("sentimiento"),
							idioma: excluded("idioma"),
							pais: excluded("pais"),
							estado: excluded("estado"),
							ciudad: excluded("ciudad"),
							dispositivo: excluded("dispositivo"),
							longitudTexto: excluded("longitud_texto"),
							reaccionesRecibidas: excluded("reacciones_recibidas"),
							etiquetas: excluded("etiquetas")
						}
					});
				}
				for (let start = 0; start < quarantineRows.length; start += 500) {
					const batch = quarantineRows.slice(start, start + 500);
					if (!batch.length) continue;
					await tx.insert(interaccionesCuarentena).values(batch).onConflictDoUpdate({
						target: interaccionesCuarentena.idInteraccion,
						set: { motivo: excluded("motivo") }
					});
				}
				if (body.bitacora?.length) await tx.insert(etlBitacora).values(body.bitacora.map((row) => ({
					etapa: String(row.etapa ?? "etl"),
					archivo: stringOrNull(row.archivo),
					recibidos: numberOrNull(row.recibidos),
					aceptados: numberOrNull(row.aceptados),
					transformados: numberOrNull(row.transformados),
					rechazados: numberOrNull(row.rechazados),
					detalle: row.detalle ?? null
				})));
			});
			return json({ cargados: {
				usuarios: userRows.length,
				interacciones: interactionRows.length,
				cuarentena: quarantineRows.length
			} }, 201);
		} catch (error) {
			console.error("Neon ETL load failed", error);
			return json({ error: "No se pudo cargar el conjunto depurado en Neon." }, 500);
		}
	}
} } });
var base = {
	id_usuario: z.string().regex(/^U\d{6}$/, "id_usuario debe tener formato U000000"),
	timestamp: z.string().datetime({ offset: true }).optional(),
	canal: z.enum([
		"Telegram",
		"Facebook",
		"Instagram",
		"TikTok",
		"Twitter/X",
		"Discord"
	]),
	tipo: z.enum([
		"mensaje",
		"comentario",
		"reaccion",
		"respuesta_encuesta",
		"rsvp_evento"
	]),
	texto: z.string().max(2e3).nullable().optional(),
	tema: z.string().trim().toLowerCase().min(2).max(60),
	sentimiento: z.number().min(-1).max(1).nullable().optional(),
	idioma: z.string().min(2).max(5).optional(),
	pais: z.string().max(80).nullable().optional(),
	estado: z.string().max(80).nullable().optional(),
	ciudad: z.string().max(80).nullable().optional(),
	dispositivo: z.enum([
		"Android",
		"iOS",
		"Web",
		"Escritorio"
	]).optional(),
	reacciones_recibidas: z.number().int().min(0).optional(),
	etiquetas: z.array(z.string().trim().toLowerCase().min(1).max(40)).max(20).nullable().optional()
};
var crearInteraccionSchema = z.object({
	id_interaccion: z.string().regex(/^I\d{7}$/).optional(),
	...base
}).strict();
var actualizarInteraccionSchema = z.object(base).partial().strict().refine((o) => Object.keys(o).length > 0, "Debes enviar al menos un campo");
//#endregion
//#region src/routes/API/PUBLIC/INTERACCIONES/index.ts
function toApi$1(row) {
	return {
		id_interaccion: row.idInteraccion,
		id_usuario: row.idUsuario,
		timestamp: row.timestamp.toISOString(),
		canal: row.canal,
		tipo: row.tipo,
		texto: row.texto,
		tema: row.tema,
		sentimiento: row.sentimiento == null ? null : Number(row.sentimiento),
		idioma: row.idioma,
		pais: row.pais,
		estado: row.estado,
		ciudad: row.ciudad,
		dispositivo: row.dispositivo,
		longitud_texto: row.longitudTexto,
		reacciones_recibidas: row.reaccionesRecibidas,
		etiquetas: row.etiquetas
	};
}
var Route$1 = createFileRoute("/API/PUBLIC/INTERACCIONES/")({ server: { handlers: {
	OPTIONS: preflight,
	GET: async ({ request }) => {
		const auth = await requireUser(request);
		if ("error" in auth) return auth.error;
		const url = new URL(request.url);
		const limit = Math.min(Math.max(Number(url.searchParams.get("limit") ?? 50) || 50, 1), 1e3);
		const offset = Math.max(Number(url.searchParams.get("offset") ?? 0) || 0, 0);
		const filters = [
			url.searchParams.get("canal") ? eq(interacciones.canal, url.searchParams.get("canal")) : void 0,
			url.searchParams.get("tipo") ? eq(interacciones.tipo, url.searchParams.get("tipo")) : void 0,
			url.searchParams.get("tema") ? eq(interacciones.tema, url.searchParams.get("tema")) : void 0,
			url.searchParams.get("id_usuario") ? eq(interacciones.idUsuario, url.searchParams.get("id_usuario")) : void 0
		].filter((condition) => condition !== void 0);
		try {
			const [rows, totals, channels, types] = await Promise.all([
				db.select().from(interacciones).where(filters.length ? and(...filters) : void 0).orderBy(desc(interacciones.timestamp)).limit(limit).offset(offset),
				db.select({ total: count() }).from(interacciones).where(filters.length ? and(...filters) : void 0),
				db.selectDistinct({ value: interacciones.canal }).from(interacciones).orderBy(interacciones.canal),
				db.selectDistinct({ value: interacciones.tipo }).from(interacciones).orderBy(interacciones.tipo)
			]);
			return json({
				total: totals[0]?.total ?? 0,
				limit,
				offset,
				filtros: {
					canales: channels.map(({ value }) => value),
					tipos: types.map(({ value }) => value)
				},
				datos: rows.map(toApi$1)
			});
		} catch (error) {
			console.error("Neon interactions query failed", error);
			return json({ error: "No se pudieron consultar las interacciones de Neon." }, 503);
		}
	},
	POST: async ({ request }) => {
		const auth = await requireUser(request);
		if ("error" in auth) return auth.error;
		const parsed = crearInteraccionSchema.safeParse(await readJson(request));
		if (!parsed.success) return json({
			error: "Datos inválidos",
			detalles: parsed.error.flatten()
		}, 400);
		try {
			const [user] = await db.select({ id: usuarios.idUsuario }).from(usuarios).where(eq(usuarios.idUsuario, parsed.data.id_usuario)).limit(1);
			if (!user) return json({ error: `El usuario ${parsed.data.id_usuario} no existe` }, 422);
			const [row] = await db.insert(interacciones).values({
				idInteraccion: parsed.data.id_interaccion,
				idUsuario: parsed.data.id_usuario,
				timestamp: parsed.data.timestamp ? new Date(parsed.data.timestamp) : void 0,
				canal: parsed.data.canal,
				tipo: parsed.data.tipo,
				texto: parsed.data.texto,
				tema: parsed.data.tema,
				sentimiento: parsed.data.sentimiento?.toString(),
				idioma: parsed.data.idioma,
				pais: parsed.data.pais,
				estado: parsed.data.estado,
				ciudad: parsed.data.ciudad,
				dispositivo: parsed.data.dispositivo,
				longitudTexto: parsed.data.texto?.length,
				reaccionesRecibidas: parsed.data.reacciones_recibidas,
				etiquetas: parsed.data.etiquetas ?? void 0
			}).returning();
			return json(toApi$1(row), 201);
		} catch (error) {
			console.error("Neon interaction insert failed", error);
			return json({ error: "No se pudo guardar la interacción en Neon." }, 500);
		}
	}
} } });
//#endregion
//#region src/routes/API/PUBLIC/INTERACCIONES/$id.ts
function toApi(row) {
	return {
		id_interaccion: row.idInteraccion,
		id_usuario: row.idUsuario,
		timestamp: row.timestamp.toISOString(),
		canal: row.canal,
		tipo: row.tipo,
		texto: row.texto,
		tema: row.tema,
		sentimiento: row.sentimiento == null ? null : Number(row.sentimiento),
		idioma: row.idioma,
		pais: row.pais,
		estado: row.estado,
		ciudad: row.ciudad,
		dispositivo: row.dispositivo,
		longitud_texto: row.longitudTexto,
		reacciones_recibidas: row.reaccionesRecibidas,
		etiquetas: row.etiquetas
	};
}
async function update(request, id) {
	const auth = await requireUser(request);
	if ("error" in auth) return auth.error;
	const parsed = actualizarInteraccionSchema.safeParse(await readJson(request));
	if (!parsed.success) return json({
		error: "Datos inválidos",
		detalles: parsed.error.flatten()
	}, 400);
	try {
		if (parsed.data.id_usuario) {
			const [user] = await db.select({ id: usuarios.idUsuario }).from(usuarios).where(eq(usuarios.idUsuario, parsed.data.id_usuario)).limit(1);
			if (!user) return json({ error: `El usuario ${parsed.data.id_usuario} no existe` }, 422);
		}
		const patch = {
			idUsuario: parsed.data.id_usuario,
			timestamp: parsed.data.timestamp ? new Date(parsed.data.timestamp) : void 0,
			canal: parsed.data.canal,
			tipo: parsed.data.tipo,
			texto: parsed.data.texto,
			tema: parsed.data.tema,
			sentimiento: parsed.data.sentimiento === void 0 ? void 0 : parsed.data.sentimiento?.toString() ?? null,
			idioma: parsed.data.idioma,
			pais: parsed.data.pais,
			estado: parsed.data.estado,
			ciudad: parsed.data.ciudad,
			dispositivo: parsed.data.dispositivo,
			longitudTexto: parsed.data.texto?.length,
			reaccionesRecibidas: parsed.data.reacciones_recibidas,
			etiquetas: parsed.data.etiquetas === void 0 ? void 0 : parsed.data.etiquetas
		};
		const values = Object.fromEntries(Object.entries(patch).filter(([, value]) => value !== void 0));
		const [row] = await db.update(interacciones).set(values).where(eq(interacciones.idInteraccion, id)).returning();
		if (!row) return json({ error: "Interacción no encontrada" }, 404);
		return json(toApi(row));
	} catch (error) {
		console.error("Neon interaction update failed", error);
		return json({ error: "No se pudo actualizar la interacción en Neon." }, 500);
	}
}
var Route = createFileRoute("/API/PUBLIC/INTERACCIONES/$id")({ server: { handlers: {
	OPTIONS: preflight,
	GET: async ({ request, params }) => {
		const auth = await requireUser(request);
		if ("error" in auth) return auth.error;
		try {
			const [row] = await db.select().from(interacciones).where(eq(interacciones.idInteraccion, params.id)).limit(1);
			return row ? json(toApi(row)) : json({ error: "Interacción no encontrada" }, 404);
		} catch (error) {
			console.error("Neon interaction lookup failed", error);
			return json({ error: "No se pudo consultar la interacción en Neon." }, 503);
		}
	},
	PUT: ({ request, params }) => update(request, params.id),
	PATCH: ({ request, params }) => update(request, params.id),
	DELETE: async ({ request, params }) => {
		const auth = await requireUser(request);
		if ("error" in auth) return auth.error;
		try {
			const [row] = await db.delete(interacciones).where(eq(interacciones.idInteraccion, params.id)).returning();
			return row ? json({ eliminado: toApi(row) }) : json({ error: "Interacción no encontrada" }, 404);
		} catch (error) {
			console.error("Neon interaction delete failed", error);
			return json({ error: "No se pudo eliminar la interacción de Neon." }, 500);
		}
	}
} } });
//#endregion
//#region src/routeTree.gen.ts
var IndexRoute = Route$18.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$19
});
var AUTHENTICATEDRouteRoute = Route$17.update({
	id: "/_AUTHENTICATED",
	getParentRoute: () => Route$19
});
var AuthRoute = Route$16.update({
	id: "/auth",
	path: "/auth",
	getParentRoute: () => Route$19
});
var DocsRoute = Route$15.update({
	id: "/docs",
	path: "/docs",
	getParentRoute: () => Route$19
});
var ForgotRoute = Route$14.update({
	id: "/forgot",
	path: "/forgot",
	getParentRoute: () => Route$19
});
var RegisterRoute = Route$13.update({
	id: "/register",
	path: "/register",
	getParentRoute: () => Route$19
});
var APIDatabaseTestRoute = Route$12.update({
	id: "/API/database-test",
	path: "/API/database-test",
	getParentRoute: () => Route$19
});
var AUTHENTICATEDDashboardRoute = Route$11.update({
	id: "/dashboard",
	path: "/dashboard",
	getParentRoute: () => AUTHENTICATEDRouteRoute
});
var APIPUBLICAnaliticaRoute = Route$10.update({
	id: "/API/PUBLIC/analitica",
	path: "/API/PUBLIC/analitica",
	getParentRoute: () => Route$19
});
var AUTHENTICATEDDashboardIndexRoute = Route$9.update({
	id: "/",
	path: "/",
	getParentRoute: () => AUTHENTICATEDDashboardRoute
});
var AUTHENTICATEDDashboardCalidadRoute = Route$8.update({
	id: "/calidad",
	path: "/calidad",
	getParentRoute: () => AUTHENTICATEDDashboardRoute
});
var AUTHENTICATEDDashboardInteraccionesRoute = Route$7.update({
	id: "/interacciones",
	path: "/interacciones",
	getParentRoute: () => AUTHENTICATEDDashboardRoute
});
var AUTHENTICATEDDashboardParticipantesRoute = Route$6.update({
	id: "/participantes",
	path: "/participantes",
	getParentRoute: () => AUTHENTICATEDDashboardRoute
});
var AUTHENTICATEDDashboardRiesgoRoute = Route$5.update({
	id: "/riesgo",
	path: "/riesgo",
	getParentRoute: () => AUTHENTICATEDDashboardRoute
});
var AUTHENTICATEDDashboardSentimientoRoute = Route$4.update({
	id: "/sentimiento",
	path: "/sentimiento",
	getParentRoute: () => AUTHENTICATEDDashboardRoute
});
var AUTHENTICATEDDashboardTemasRoute = Route$3.update({
	id: "/temas",
	path: "/temas",
	getParentRoute: () => AUTHENTICATEDDashboardRoute
});
var APIPUBLICETLCargarRoute = Route$2.update({
	id: "/API/PUBLIC/ETL/cargar",
	path: "/API/PUBLIC/ETL/cargar",
	getParentRoute: () => Route$19
});
var APIPUBLICINTERACCIONESIndexRoute = Route$1.update({
	id: "/API/PUBLIC/INTERACCIONES/",
	path: "/API/PUBLIC/INTERACCIONES/",
	getParentRoute: () => Route$19
});
var APIPUBLICINTERACCIONESIdRoute = Route.update({
	id: "/API/PUBLIC/INTERACCIONES/$id",
	path: "/API/PUBLIC/INTERACCIONES/$id",
	getParentRoute: () => Route$19
});
var AUTHENTICATEDDashboardRouteChildren = {
	AUTHENTICATEDDashboardCalidadRoute,
	AUTHENTICATEDDashboardInteraccionesRoute,
	AUTHENTICATEDDashboardParticipantesRoute,
	AUTHENTICATEDDashboardRiesgoRoute,
	AUTHENTICATEDDashboardSentimientoRoute,
	AUTHENTICATEDDashboardTemasRoute,
	AUTHENTICATEDDashboardIndexRoute
};
var AUTHENTICATEDRouteRouteChildren = { AUTHENTICATEDDashboardRoute: AUTHENTICATEDDashboardRoute._addFileChildren(AUTHENTICATEDDashboardRouteChildren) };
var rootRouteChildren = {
	IndexRoute,
	AUTHENTICATEDRouteRoute: AUTHENTICATEDRouteRoute._addFileChildren(AUTHENTICATEDRouteRouteChildren),
	AuthRoute,
	DocsRoute,
	ForgotRoute,
	RegisterRoute,
	APIDatabaseTestRoute,
	APIPUBLICAnaliticaRoute,
	APIPUBLICETLCargarRoute,
	APIPUBLICINTERACCIONESIdRoute,
	APIPUBLICINTERACCIONESIndexRoute
};
var routeTree = Route$19._addFileChildren(rootRouteChildren)._addFileTypes();
//#endregion
//#region src/router.tsx
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
