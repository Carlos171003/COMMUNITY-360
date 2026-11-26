import { i as signUp } from "./neon-auth-B6jMEeK7.js";
import { t as Button } from "./button-DuZ4eu1i.js";
import { t as Input } from "./input-42cEfIYS.js";
import { t as Label } from "./label-D0eUparv.js";
import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { toast } from "sonner";
//#region src/routes/register.tsx?tsr-split=component
function RegisterPage() {
	const navigate = useNavigate();
	const [fullName, setFullName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [loading, setLoading] = useState(false);
	async function onSubmit(e) {
		e.preventDefault();
		if (!fullName || !email || !password || !confirmPassword) {
			toast.error("Todos los campos son obligatorios");
			return;
		}
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			toast.error("Correo electrónico no es válido");
			return;
		}
		if (password.length < 8) {
			toast.error("La contraseña debe tener al menos 8 caracteres");
			return;
		}
		if (password !== confirmPassword) {
			toast.error("Las contraseñas no coinciden");
			return;
		}
		setLoading(true);
		try {
			if ((await signUp(email, password, fullName)).sessionCreated) {
				toast.success("Cuenta creada. Ya puedes consultar el panel.");
				navigate({ to: "/dashboard" });
			} else {
				toast.success("Cuenta creada. Revisa tu correo y después inicia sesión.");
				navigate({ to: "/auth" });
			}
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Error al crear la cuenta");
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
						children: "Crear cuenta"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-2 text-sm leading-6 text-muted-foreground",
						children: "Regístrate para acceder al panel de la comunidad."
					})
				] }),
				/* @__PURE__ */ jsxs("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ jsx(Label, {
						htmlFor: "fullName",
						children: "Nombre completo"
					}), /* @__PURE__ */ jsx(Input, {
						id: "fullName",
						type: "text",
						required: true,
						value: fullName,
						onChange: (e) => setFullName(e.target.value)
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ jsx(Label, {
						htmlFor: "email",
						children: "Correo"
					}), /* @__PURE__ */ jsx(Input, {
						id: "email",
						type: "email",
						autoComplete: "email",
						required: true,
						value: email,
						onChange: (e) => setEmail(e.target.value)
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ jsx(Label, {
						htmlFor: "password",
						children: "Contraseña"
					}), /* @__PURE__ */ jsx(Input, {
						id: "password",
						type: "password",
						autoComplete: "new-password",
						minLength: 8,
						required: true,
						value: password,
						onChange: (e) => setPassword(e.target.value)
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ jsx(Label, {
						htmlFor: "confirmPassword",
						children: "Confirmar contraseña"
					}), /* @__PURE__ */ jsx(Input, {
						id: "confirmPassword",
						type: "password",
						autoComplete: "new-password",
						required: true,
						value: confirmPassword,
						onChange: (e) => setConfirmPassword(e.target.value)
					})]
				}),
				/* @__PURE__ */ jsx(Button, {
					type: "submit",
					className: "w-full",
					disabled: loading,
					children: loading ? "Creando…" : "Crear cuenta"
				}),
				/* @__PURE__ */ jsx("div", {
					className: "text-center text-sm",
					children: /* @__PURE__ */ jsx(Link, {
						to: "/auth",
						className: "underline hover:text-primary",
						children: "¿Ya tienes una cuenta? Inicia sesión"
					})
				})
			]
		})
	});
}
//#endregion
export { RegisterPage as component };
