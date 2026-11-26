import { createAuthClient } from "@neon/auth";
import { BetterAuthReactAdapter } from "@neon/auth/react/adapters";
//#region SRC/LIB/neon-auth.ts
var SESSION_KEY = "community360.session";
var authClient = createAuthClient("https://ep-lively-thunder-bc73lwvk.neonauth.c-16.us-east-1.aws.neon.tech/neondb/auth", { adapter: BetterAuthReactAdapter() });
function authErrorMessage(error, fallback) {
	if (error && typeof error === "object" && "message" in error && typeof error.message === "string") return error.message;
	return fallback;
}
async function saveAccessToken(email) {
	const { data, error } = await authClient.token();
	if (error || !data?.token) throw new Error(authErrorMessage(error, "No fue posible crear la sesión."));
	window.sessionStorage.setItem(SESSION_KEY, JSON.stringify({
		accessToken: data.token,
		email
	}));
}
async function signUp(email, password, name) {
	const { data, error } = await authClient.signUp.email({
		email,
		password,
		name
	});
	if (error) throw new Error(authErrorMessage(error, "No fue posible crear la cuenta."));
	try {
		await saveAccessToken(data?.user.email ?? email);
		return {
			data,
			sessionCreated: true
		};
	} catch {
		return {
			data,
			sessionCreated: false
		};
	}
}
async function signIn(email, password) {
	const { data, error } = await authClient.signIn.email({
		email,
		password
	});
	if (error) throw new Error(authErrorMessage(error, "Correo o contraseña incorrectos."));
	await saveAccessToken(data?.user.email ?? email);
	return data;
}
async function signOut() {
	const { error } = await authClient.signOut();
	if (error) throw new Error(authErrorMessage(error, "No fue posible cerrar sesión."));
	window.sessionStorage.removeItem(SESSION_KEY);
}
//#endregion
export { signUp as i, signIn as n, signOut as r, authClient as t };
