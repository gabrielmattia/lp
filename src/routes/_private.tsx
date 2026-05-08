import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_private")({
	beforeLoad: () => {
		if (typeof window !== "undefined" && !localStorage.getItem("auth_token")) {
			throw redirect({ to: "/login" });
		}
	},
	component: Outlet,
});
