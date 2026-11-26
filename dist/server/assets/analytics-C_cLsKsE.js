//#region src/LIB/analytics.ts
var round = (n, d = 3) => Math.round(n * 10 ** d) / 10 ** d;
function contar(rows, key) {
	const m = /* @__PURE__ */ new Map();
	for (const r of rows) {
		const k = key(r);
		if (k) m.set(k, (m.get(k) ?? 0) + 1);
	}
	return [...m.entries()].map(([nombre, valor]) => ({
		nombre,
		valor
	})).sort((a, b) => b.valor - a.valor);
}
/** Indicadores en tiempo real calculados sobre el conjunto vigente de interacciones. */
function indicadoresVivos(rows) {
	const n = rows.length;
	const conSent = rows.filter((r) => r.sentimiento != null);
	const s = conSent.map((r) => Number(r.sentimiento));
	const neg = s.filter((v) => v < -.2).length;
	const pos = s.filter((v) => v > .2).length;
	const reac = rows.reduce((a, r) => a + (r.reacciones_recibidas ?? 0), 0);
	const usuarios = new Set(rows.map((r) => r.id_usuario)).size;
	const heat = Array.from({ length: 7 }, () => Array(8).fill(0));
	for (const r of rows) {
		const d = /* @__PURE__ */ new Date(new Date(r.timestamp).getTime() - 216e5);
		const row = heat[(d.getUTCDay() + 6) % 7];
		const h = Math.floor(d.getUTCHours() / 3);
		row[h] = (row[h] ?? 0) + 1;
	}
	const temas = contar(rows, (r) => r.tema).map((t) => {
		const g = conSent.filter((r) => r.tema === t.nombre);
		return {
			...t,
			sentimiento: g.length ? round(g.reduce((a, r) => a + Number(r.sentimiento), 0) / g.length) : 0
		};
	});
	const porDia = /* @__PURE__ */ new Map();
	for (const row of rows) {
		const day = row.timestamp.slice(0, 10);
		porDia.set(day, (porDia.get(day) ?? 0) + 1);
	}
	return {
		total: n,
		usuarios_unicos: usuarios,
		sentimiento_promedio: s.length ? round(s.reduce((a, b) => a + b, 0) / s.length) : 0,
		pct_negativas: s.length ? round(neg / s.length * 100, 1) : 0,
		pct_positivas: s.length ? round(pos / s.length * 100, 1) : 0,
		reacciones_promedio: n ? round(reac / n, 2) : 0,
		por_canal: contar(rows, (r) => r.canal),
		por_plataforma: contar(rows, (r) => r.canal),
		por_dia: [...porDia.entries()].sort(([a], [b]) => a.localeCompare(b)).slice(-30).map(([nombre, valor]) => ({
			nombre,
			valor
		})),
		por_tipo: contar(rows, (r) => r.tipo),
		por_sentimiento: [
			{
				nombre: "Positivo",
				valor: s.filter((v) => v > 0).length
			},
			{
				nombre: "Neutral",
				valor: s.filter((v) => v === 0).length
			},
			{
				nombre: "Negativo",
				valor: s.filter((v) => v < 0).length
			}
		],
		por_tema: temas,
		mapa_calor: heat
	};
}
/** Indicadores históricos sobre el padrón de miembros (consumidos por REST). */
function analisisHistorico(us) {
	const n = us.length;
	const riesgo = us.filter((u) => u.estatus === "en_riesgo");
	const conConsent = us.filter((u) => u.consentimiento_datos);
	const sent = us.filter((u) => u.sentimiento_promedio != null).map((u) => Number(u.sentimiento_promedio));
	const porMes = /* @__PURE__ */ new Map();
	for (const u of us) if (u.ultima_actividad) {
		const k = u.ultima_actividad.slice(0, 7);
		porMes.set(k, (porMes.get(k) ?? 0) + 1);
	}
	return {
		total_miembros: n,
		riesgo_total: riesgo.length,
		tasa_riesgo: n ? round(riesgo.length / n * 100, 1) : 0,
		tasa_activos: n ? round(us.filter((u) => u.estatus === "activo").length / n * 100, 1) : 0,
		pct_artistas: n ? round(us.filter((u) => u.es_artista).length / n * 100, 1) : 0,
		pct_consentimiento: n ? round(conConsent.length / n * 100, 1) : 0,
		sentimiento_promedio: sent.length ? round(sent.reduce((a, b) => a + b, 0) / sent.length) : 0,
		por_estatus: contar(us, (u) => u.estatus),
		por_plataforma: contar(us, (u) => u.plataforma_principal),
		por_interes: contar(us, (u) => u.interes_principal),
		por_edad: contar(us, (u) => u.rango_edad).sort((a, b) => a.nombre.localeCompare(b.nombre)),
		por_estado: contar(conConsent, (u) => u.estado).slice(0, 12),
		actividad_mensual: [...porMes.entries()].sort().slice(-12).map(([mes, valor]) => ({
			mes,
			valor
		})),
		usuarios_riesgo: riesgo.sort((a, b) => (b.mensajes_30d ?? 0) - (a.mensajes_30d ?? 0)).slice(0, 8).map((u) => ({
			id_usuario: u.id_usuario,
			alias: u.alias,
			interes: u.interes_principal,
			mensajes_30d: u.mensajes_30d,
			ultima_actividad: u.ultima_actividad
		}))
	};
}
//#endregion
export { indicadoresVivos as n, analisisHistorico as t };
