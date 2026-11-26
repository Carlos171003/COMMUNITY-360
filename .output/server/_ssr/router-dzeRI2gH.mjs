import { i as __toESM } from "../_runtime.mjs";
import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import { t as supabase } from "./client-SAOWSTXM.mjs";
import { c as require_react, s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { Vt as redirect, _ as createFileRoute, d as Scripts, f as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, v as createRootRouteWithContext, x as useRouter, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { t as analisisHistorico } from "./analytics-CJnV_tNL.mjs";
import { n as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { a as stringType, i as objectType, n as enumType, r as numberType, t as arrayType } from "../_libs/zod.mjs";
import processModule from "node:process";
//#region node_modules/.nitro/vite/services/ssr/assets/router-dzeRI2gH.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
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
var styles_default = "/assets/styles-BgGlCSH9.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message: describeThrown(error),
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
	if (error instanceof Response) return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
	if (error instanceof Error) return error.message;
	if (typeof error === "string") return error;
	const { message } = error ?? {};
	if (typeof message === "string" && message.length > 0) return message;
	try {
		return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
	} catch {
		return String(error);
	}
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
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
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$10 = createRootRouteWithContext()({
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
				content: "@Lovable"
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
				href: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Space+Grotesk:wght@400;500;600;700&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "es",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$10.useRouteContext();
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		const { data } = supabase.auth.onAuthStateChange((event) => {
			if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
			router.invalidate();
			if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
		});
		return () => data.subscription.unsubscribe();
	}, [router, queryClient]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, { theme: "dark" })]
	});
}
var $$splitComponentImporter$4 = () => import("./routes-CTk7IS6x.mjs");
var Route$9 = createFileRoute("/")({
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
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./route-CJXxPenv.mjs");
var Route$8 = createFileRoute("/_AUTHENTICATED")({
	ssr: false,
	beforeLoad: async () => {
		const { data } = await supabase.auth.getUser();
		if (!data.user) throw redirect({ to: "/auth" });
		return { user: data.user };
	},
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./auth-DvYlXhSP.mjs");
var Route$7 = createFileRoute("/auth")({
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
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./docs-BhdwAAs5.mjs");
var Route$6 = createFileRoute("/docs")({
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
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./dashboard-lPqYTl3q.mjs");
var Route$5 = createFileRoute("/_AUTHENTICATED/dashboard")({
	head: () => ({ meta: [
		{ title: "Dashboard · Community 360" },
		{
			name: "description",
			content: "Indicadores en tiempo real e históricos de la comunidad."
		},
		{
			property: "og:title",
			content: "Dashboard · Community 360"
		},
		{
			property: "og:description",
			content: "Indicadores en tiempo real e históricos de la comunidad."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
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
function shimFetch(key) {
	return (input, init) => {
		const headers = new Headers(init?.headers);
		if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
		headers.set("apikey", key);
		return fetch(input, {
			...init,
			headers
		});
	};
}
/** Cliente con la llave pública (sin sesión). Se usa para iniciar sesión y validar tokens. */
function publicClient(token) {
	const url = processModule.env["SUPABASE_URL"];
	const key = processModule.env["SUPABASE_PUBLISHABLE_KEY"];
	return createClient(url, key, {
		auth: {
			storage: void 0,
			persistSession: false,
			autoRefreshToken: false
		},
		global: {
			fetch: shimFetch(key),
			headers: token ? { Authorization: `Bearer ${token}` } : {}
		}
	});
}
/** Valida el encabezado Authorization: Bearer <token>. Devuelve el cliente del usuario o una respuesta 401. */
async function requireUser(request) {
	const header = request.headers.get("authorization") ?? "";
	const token = header.toLowerCase().startsWith("bearer ") ? header.slice(7).trim() : "";
	if (!token) return { error: json({ error: "No autorizado: falta el token Bearer" }, 401) };
	const client = publicClient(token);
	const { data, error } = await client.auth.getUser(token);
	if (error || !data.user) return { error: json({ error: "Token inválido o expirado" }, 401) };
	return {
		user: data.user,
		client
	};
}
async function readJson(request) {
	try {
		return await request.json();
	} catch {
		return;
	}
}
var Route$4 = createFileRoute("/API/PUBLIC/analitica")({ server: { handlers: {
	OPTIONS: preflight,
	GET: async ({ request }) => {
		const auth = await requireUser(request);
		if ("error" in auth) return auth.error;
		const usuarios = [];
		for (let from = 0;; from += 1e3) {
			const { data, error } = await auth.client.from("usuarios").select("id_usuario,alias,estado,pais,rango_edad,interes_principal,plataforma_principal,es_artista,mensajes_30d,eventos_asistidos,sentimiento_promedio,ultima_actividad,estatus,consentimiento_datos").order("id_usuario").range(from, from + 999);
			if (error) return json({ error: error.message }, 500);
			usuarios.push(...data);
			if (data.length < 1e3) break;
		}
		const [bitacora, cuarentena] = await Promise.all([auth.client.from("etl_bitacora").select("*").order("id", { ascending: false }).limit(10), auth.client.from("interacciones_cuarentena").select("motivo", {
			count: "exact",
			head: true
		})]);
		return json({
			...analisisHistorico(usuarios),
			bitacora: bitacora.data ?? [],
			cuarentena_total: cuarentena.count ?? 0
		});
	}
} } });
var schema = objectType({
	email: stringType().email(),
	password: stringType().min(6)
});
var Route$3 = createFileRoute("/API/PUBLIC/AUTH/login")({ server: { handlers: {
	OPTIONS: preflight,
	POST: async ({ request }) => {
		const parsed = schema.safeParse(await readJson(request));
		if (!parsed.success) return json({
			error: "Datos inválidos",
			detalles: parsed.error.flatten()
		}, 400);
		const { data, error } = await publicClient().auth.signInWithPassword(parsed.data);
		if (error || !data.session) return json({ error: "Credenciales incorrectas" }, 401);
		return json({
			access_token: data.session.access_token,
			token_type: "Bearer",
			expires_at: data.session.expires_at,
			usuario: {
				id: data.user.id,
				email: data.user.email
			}
		});
	}
} } });
var Route$2 = createFileRoute("/API/PUBLIC/ETL/cargar")({ server: { handlers: {
	OPTIONS: preflight,
	POST: async ({ request }) => {
		const auth = await requireUser(request);
		if ("error" in auth) return auth.error;
		const body = await readJson(request);
		if (!body || !Array.isArray(body.usuarios) || !Array.isArray(body.interacciones)) return json({ error: "Formato inválido" }, 400);
		const { supabaseAdmin: db } = await import("./client.server-KzwUIAkW.mjs");
		const chunk = async (table, rows, key) => {
			for (let i = 0; i < rows.length; i += 500) {
				const { error } = await db.from(table).upsert(rows.slice(i, i + 500), { onConflict: key });
				if (error) throw new Error(`${table}: ${error.message}`);
			}
		};
		try {
			await chunk("usuarios", body.usuarios, "id_usuario");
			await chunk("interacciones", body.interacciones, "id_interaccion");
			await chunk("interacciones_cuarentena", body.cuarentena ?? [], "id_interaccion");
			if (body.bitacora?.length) {
				const { error } = await db.from("etl_bitacora").insert(body.bitacora);
				if (error) throw new Error(error.message);
			}
		} catch (e) {
			return json({ error: e.message }, 500);
		}
		return json({ cargados: {
			usuarios: body.usuarios.length,
			interacciones: body.interacciones.length,
			cuarentena: body.cuarentena?.length ?? 0
		} }, 201);
	}
} } });
var base = {
	id_usuario: stringType().regex(/^U\d{6}$/, "id_usuario debe tener formato U000000"),
	timestamp: stringType().datetime({ offset: true }).optional(),
	canal: enumType([
		"Telegram",
		"Facebook",
		"Instagram",
		"TikTok",
		"Twitter/X",
		"Discord"
	]),
	tipo: enumType([
		"mensaje",
		"comentario",
		"reaccion",
		"respuesta_encuesta",
		"rsvp_evento"
	]),
	texto: stringType().max(2e3).nullable().optional(),
	tema: stringType().trim().toLowerCase().min(2).max(60),
	sentimiento: numberType().min(-1).max(1).nullable().optional(),
	idioma: stringType().min(2).max(5).optional(),
	pais: stringType().max(80).nullable().optional(),
	estado: stringType().max(80).nullable().optional(),
	ciudad: stringType().max(80).nullable().optional(),
	dispositivo: enumType([
		"Android",
		"iOS",
		"Web",
		"Escritorio"
	]).optional(),
	reacciones_recibidas: numberType().int().min(0).optional(),
	etiquetas: arrayType(stringType().trim().toLowerCase().min(1).max(40)).max(20).nullable().optional()
};
var crearInteraccionSchema = objectType({
	id_interaccion: stringType().regex(/^I\d{7}$/).optional(),
	...base
}).strict();
var actualizarInteraccionSchema = objectType(base).partial().strict().refine((o) => Object.keys(o).length > 0, "Debes enviar al menos un campo");
var Route$1 = createFileRoute("/API/PUBLIC/INTERACCIONES/")({ server: { handlers: {
	OPTIONS: preflight,
	GET: async ({ request }) => {
		const auth = await requireUser(request);
		if ("error" in auth) return auth.error;
		const url = new URL(request.url);
		const limit = Math.min(Math.max(Number(url.searchParams.get("limit") ?? 50) || 50, 1), 500);
		const offset = Math.max(Number(url.searchParams.get("offset") ?? 0) || 0, 0);
		let q = auth.client.from("interacciones").select("*", { count: "exact" }).order("timestamp", { ascending: false }).range(offset, offset + limit - 1);
		for (const f of [
			"canal",
			"tipo",
			"tema",
			"id_usuario"
		]) {
			const v = url.searchParams.get(f);
			if (v) q = q.eq(f, v);
		}
		const { data, error, count } = await q;
		if (error) return json({ error: error.message }, 500);
		return json({
			total: count,
			limit,
			offset,
			datos: data
		});
	},
	POST: async ({ request }) => {
		const auth = await requireUser(request);
		if ("error" in auth) return auth.error;
		const parsed = crearInteraccionSchema.safeParse(await readJson(request));
		if (!parsed.success) return json({
			error: "Datos inválidos",
			detalles: parsed.error.flatten()
		}, 400);
		const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
		const { data: u } = await supabaseAdmin.from("usuarios").select("id_usuario").eq("id_usuario", parsed.data.id_usuario).maybeSingle();
		if (!u) return json({ error: `El usuario ${parsed.data.id_usuario} no existe` }, 422);
		const { data, error } = await supabaseAdmin.from("interacciones").insert(parsed.data).select().single();
		if (error) return json({ error: error.message }, error.code === "23505" ? 409 : 500);
		return json(data, 201);
	}
} } });
async function update(request, id) {
	const auth = await requireUser(request);
	if ("error" in auth) return auth.error;
	const parsed = actualizarInteraccionSchema.safeParse(await readJson(request));
	if (!parsed.success) return json({
		error: "Datos inválidos",
		detalles: parsed.error.flatten()
	}, 400);
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	if (parsed.data.id_usuario) {
		const { data: u } = await supabaseAdmin.from("usuarios").select("id_usuario").eq("id_usuario", parsed.data.id_usuario).maybeSingle();
		if (!u) return json({ error: `El usuario ${parsed.data.id_usuario} no existe` }, 422);
	}
	const { data, error } = await supabaseAdmin.from("interacciones").update(parsed.data).eq("id_interaccion", id).select().maybeSingle();
	if (error) return json({ error: error.message }, 500);
	if (!data) return json({ error: "Interacción no encontrada" }, 404);
	return json(data);
}
var Route = createFileRoute("/API/PUBLIC/INTERACCIONES/$id")({ server: { handlers: {
	OPTIONS: preflight,
	GET: async ({ request, params }) => {
		const auth = await requireUser(request);
		if ("error" in auth) return auth.error;
		const { data, error } = await auth.client.from("interacciones").select("*").eq("id_interaccion", params.id).maybeSingle();
		if (error) return json({ error: error.message }, 500);
		return data ? json(data) : json({ error: "Interacción no encontrada" }, 404);
	},
	PUT: ({ request, params }) => update(request, params.id),
	PATCH: ({ request, params }) => update(request, params.id),
	DELETE: async ({ request, params }) => {
		const auth = await requireUser(request);
		if ("error" in auth) return auth.error;
		const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
		const { data, error } = await supabaseAdmin.from("interacciones").delete().eq("id_interaccion", params.id).select().maybeSingle();
		if (error) return json({ error: error.message }, 500);
		return data ? json({ eliminado: data }) : json({ error: "Interacción no encontrada" }, 404);
	}
} } });
var IndexRoute = Route$9.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$10
});
var AUTHENTICATEDRouteRoute = Route$8.update({
	id: "/_AUTHENTICATED",
	getParentRoute: () => Route$10
});
var AuthRoute = Route$7.update({
	id: "/auth",
	path: "/auth",
	getParentRoute: () => Route$10
});
var DocsRoute = Route$6.update({
	id: "/docs",
	path: "/docs",
	getParentRoute: () => Route$10
});
var AUTHENTICATEDDashboardRoute = Route$5.update({
	id: "/dashboard",
	path: "/dashboard",
	getParentRoute: () => AUTHENTICATEDRouteRoute
});
var APIPUBLICAnaliticaRoute = Route$4.update({
	id: "/API/PUBLIC/analitica",
	path: "/API/PUBLIC/analitica",
	getParentRoute: () => Route$10
});
var APIPUBLICAUTHLoginRoute = Route$3.update({
	id: "/API/PUBLIC/AUTH/login",
	path: "/API/PUBLIC/AUTH/login",
	getParentRoute: () => Route$10
});
var APIPUBLICETLCargarRoute = Route$2.update({
	id: "/API/PUBLIC/ETL/cargar",
	path: "/API/PUBLIC/ETL/cargar",
	getParentRoute: () => Route$10
});
var APIPUBLICINTERACCIONESIndexRoute = Route$1.update({
	id: "/API/PUBLIC/INTERACCIONES/",
	path: "/API/PUBLIC/INTERACCIONES/",
	getParentRoute: () => Route$10
});
var APIPUBLICINTERACCIONESIdRoute = Route.update({
	id: "/API/PUBLIC/INTERACCIONES/$id",
	path: "/API/PUBLIC/INTERACCIONES/$id",
	getParentRoute: () => Route$10
});
var AUTHENTICATEDRouteRouteChildren = { AUTHENTICATEDDashboardRoute };
var rootRouteChildren = {
	IndexRoute,
	AUTHENTICATEDRouteRoute: AUTHENTICATEDRouteRoute._addFileChildren(AUTHENTICATEDRouteRouteChildren),
	AuthRoute,
	DocsRoute,
	APIPUBLICAnaliticaRoute,
	APIPUBLICAUTHLoginRoute,
	APIPUBLICETLCargarRoute,
	APIPUBLICINTERACCIONESIdRoute,
	APIPUBLICINTERACCIONESIndexRoute
};
var routeTree = Route$10._addFileChildren(rootRouteChildren)._addFileTypes();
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
