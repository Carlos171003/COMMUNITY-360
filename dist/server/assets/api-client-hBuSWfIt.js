//#region SRC/LIB/api-client.ts
var SESSION_KEY = "community360.session";
var apiBase = "";
var apiRoutes = {
	interactions: "/API/PUBLIC/INTERACCIONES/?limit=1000",
	analytics: "/API/PUBLIC/analitica"
};
function getSession() {
	if (typeof window === "undefined") return null;
	try {
		const value = window.sessionStorage.getItem(SESSION_KEY);
		return value ? JSON.parse(value) : null;
	} catch {
		return null;
	}
}
function clearSession() {
	if (typeof window !== "undefined") window.sessionStorage.removeItem(SESSION_KEY);
}
async function request(path, init = {}) {
	const session = getSession();
	const headers = new Headers(init.headers);
	headers.set("Accept", "application/json");
	if (init.body) headers.set("Content-Type", "application/json");
	if (session?.accessToken) headers.set("Authorization", `Bearer ${session.accessToken}`);
	const response = await fetch(`${apiBase}${path}`, {
		...init,
		headers
	});
	if (!response.ok) {
		if (response.status === 401) clearSession();
		const body = await response.json().catch(() => null);
		throw new Error(body?.message ?? body?.error ?? `Error ${response.status}`);
	}
	return response.json();
}
var getInteractions = () => request(apiRoutes.interactions);
var getAnalytics = () => request(apiRoutes.analytics);
//#endregion
export { getInteractions as n, getSession as r, getAnalytics as t };
