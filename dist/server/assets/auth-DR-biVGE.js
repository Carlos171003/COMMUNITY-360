import { n as signIn } from "./neon-auth-B6jMEeK7.js";
import { t as Button } from "./button-DuZ4eu1i.js";
import { t as Label } from "./label-D0eUparv.js";
import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { toast } from "sonner";
//#region src/routes/auth.tsx?tsr-split=component
function AuthPage() {
	const navigate = useNavigate();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [loading, setLoading] = useState(false);
	async function onSubmit(e) {
		e.preventDefault();
		setLoading(true);
		try {
			await signIn(email, password);
			navigate({ to: "/dashboard" });
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "No fue posible iniciar sesión");
		} finally {
			setLoading(false);
		}
	}
	return /* @__PURE__ */ jsx("main", {
		className: "flex min-h-screen items-center justify-center px-4 py-10",
		children: /* @__PURE__ */ jsxs("form", {
			onSubmit,
			className: "w-full max-w-sm space-y-6 rounded-xl border bg-card p-7 sm:p-8",
			children: [
				/* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx("p", {
						className: "text-xs font-medium uppercase tracking-[0.2em] text-primary",
						children: "Community 360"
					}),
					/* @__PURE__ */ jsx("h1", {
						className: "mt-3 text-2xl font-semibold tracking-tight",
						children: "Acceso al panel"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-2 text-sm leading-6 text-muted-foreground",
						children: "Ingresa con las credenciales autorizadas para consultar la comunidad."
					})
				] }),
				/* @__PURE__ */ jsxs("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ jsx(Label, {
						htmlFor: "email",
						children: "Correo"
					}), /* @__PURE__ */ jsx("input", {
						id: "email",
						type: "email",
						autoComplete: "email",
						required: true,
						value: email,
						onChange: (e) => setEmail(e.target.value),
						className: "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm"
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ jsx(Label, {
						htmlFor: "password",
						children: "Contraseña"
					}), /* @__PURE__ */ jsx("input", {
						id: "password",
						type: "password",
						autoComplete: "current-password",
						required: true,
						value: password,
						onChange: (e) => setPassword(e.target.value),
						className: "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm"
					})]
				}),
				/* @__PURE__ */ jsx(Button, {
					type: "submit",
					className: "w-full",
					disabled: loading,
					children: loading ? "Verificando…" : "Iniciar sesión"
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex justify-between text-sm mt-4",
					children: [/* @__PURE__ */ jsx(Link, {
						to: "/register",
						className: "underline hover:text-primary",
						children: "¿No tienes una cuenta? Crear cuenta"
					}), /* @__PURE__ */ jsx(Link, {
						to: "/forgot",
						className: "underline hover:text-primary",
						children: "¿Olvidaste tu contraseña?"
					})]
				})
			]
		})
	});
}
//#endregion
export { AuthPage as component };
