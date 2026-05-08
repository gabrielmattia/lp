import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AppSidebar } from "#/components/app-sidebar";
import { Button } from "#/components/ui/button";
import { SidebarInset, SidebarProvider } from "#/components/ui/sidebar";

export const Route = createFileRoute("/_private/dashboard/")({
	component: RouteComponent,
});

function RouteComponent() {
	const navigate = useNavigate();

	function handleLogout() {
		localStorage.removeItem("auth_token");
		navigate({ to: "/" });
	}

	return (
		<SidebarProvider>
			<AppSidebar />
			<SidebarInset>
				<header className="flex h-16 shrink-0 items-center justify-end gap-2 border-b px-4">
					<Button variant="outline" size="sm" onClick={handleLogout}>
						Logout
					</Button>
				</header>
				<div className="flex flex-1 flex-col gap-4 p-4">
					<div className="grid auto-rows-min gap-4 md:grid-cols-3">
						<div className="aspect-video rounded-xl bg-muted/50" />
						<div className="aspect-video rounded-xl bg-muted/50" />
						<div className="aspect-video rounded-xl bg-muted/50" />
					</div>
					<div className="min-h-screen flex-1 rounded-xl bg-muted/50 md:min-h-min" />
				</div>
			</SidebarInset>
		</SidebarProvider>
	);
}
