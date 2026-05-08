import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, Menu, Shield, Star, Zap } from "lucide-react";
import { Button } from "#/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "#/components/ui/card";

export const Route = createFileRoute("/(public)/")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<body
			className="min-h-screen"
			style={{ backgroundColor: "var(--bg-base)", color: "var(--sea-ink)" }}
		>
			<nav
				className="sticky top-0 z-50 border-b"
				style={{
					backgroundColor: "var(--bg-base)",
					borderColor: "var(--line)",
				}}
			>
				<div className="page-wrap flex items-center justify-between h-16 px-6">
					<span
						className="display-title text-xl"
						style={{ color: "var(--lagoon-deep)" }}
					>
						Islândia
					</span>
					<div className="hidden md:flex items-center gap-8">
						<Link
							to="/"
							className="nav-link text-sm"
							style={{ color: "var(--sea-ink-soft)" }}
						>
							Produto
						</Link>
						<Link
							to="/"
							className="nav-link text-sm"
							style={{ color: "var(--sea-ink-soft)" }}
						>
							Preços
						</Link>
						<Link
							to="/"
							className="nav-link text-sm"
							style={{ color: "var(--sea-ink-soft)" }}
						>
							Sobre
						</Link>
					</div>
					<div className="flex items-center gap-3">
						<Link
							to="/login"
							className="hidden md:inline-flex text-sm font-medium px-4 py-2 rounded-lg transition-colors"
							style={{ color: "var(--sea-ink-soft)" }}
						>
							Entrar
						</Link>
						<Button
							className="text-sm font-semibold px-5 py-2 rounded-lg transition-opacity hover:opacity-90"
							style={{ backgroundColor: "var(--lagoon)", color: "var(--foam)" }}
						>
							Começar grátis
						</Button>
						<Button
							className="md:hidden p-2"
							style={{ color: "var(--sea-ink-soft)" }}
						>
							<Menu size={20} />
						</Button>
					</div>
				</div>
			</nav>

			<section className="rise-in page-wrap px-6 pt-24 pb-32 text-center">
				<div className="inline-flex items-center gap-2 mb-8">
					<span className="island-kicker">Novo</span>
					<span className="text-sm" style={{ color: "var(--sea-ink-soft)" }}>
						Lorem ipsum dolor sit amet consectetur
					</span>
				</div>
				<h1 className="display-title text-5xl md:text-7xl leading-tight tracking-tight mb-6 max-w-3xl mx-auto">
					Lorem ipsum dolor
					<br />
					<span style={{ color: "var(--lagoon)" }}>sit amet</span> consectetur
				</h1>
				<p
					className="text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed"
					style={{ color: "var(--sea-ink-soft)" }}
				>
					Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
					eiusmod tempor incididunt ut labore et dolore magna aliqua.
				</p>
				<div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
					<Button
						className="flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-xl transition-opacity hover:opacity-90"
						style={{ backgroundColor: "var(--lagoon)", color: "var(--foam)" }}
					>
						Começar grátis
						<ArrowRight size={16} />
					</Button>
				</div>
			</section>

			<section className="page-wrap px-6 pb-28">
				<div className="text-center mb-16">
					<span className="island-kicker block mb-4">Funcionalidades</span>
					<h2 className="display-title text-3xl md:text-4xl mb-4">
						Lorem ipsum dolor sit amet
					</h2>
					<p
						className="text-base max-w-lg mx-auto"
						style={{ color: "var(--sea-ink-soft)" }}
					>
						Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
						labore et dolore magna aliqua.
					</p>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
					{[
						{
							icon: <Zap size={22} />,
							title: "Lorem Ipsum Dolor",
							body: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium totam rem aperiam.",
						},
						{
							icon: <Shield size={22} />,
							title: "Consectetur Adipiscing",
							body: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit sed quia consequuntur magni dolores.",
						},
						{
							icon: <BarChart3 size={22} />,
							title: "Sed Do Eiusmod",
							body: "Ut enim ad minima veniam quis nostrum exercitationem ullam corporis suscipit laboriosam nisi ut aliquid ex ea commodi.",
						},
					].map((feat) => (
						<Card key={feat.title} className="feature-card">
							<CardHeader>
								<div
									className="w-10 h-10 rounded-lg flex items-center justify-center mb-2"
									style={{
										backgroundColor: "var(--surface)",
										color: "var(--lagoon)",
									}}
								>
									{feat.icon}
								</div>
								<CardTitle className="text-lg">{feat.title}</CardTitle>
							</CardHeader>
							<CardContent>
								<p
									className="text-sm leading-relaxed"
									style={{ color: "var(--sea-ink-soft)" }}
								>
									{feat.body}
								</p>
							</CardContent>
						</Card>
					))}
				</div>
			</section>

			<section className="py-24" style={{ backgroundColor: "var(--sand)" }}>
				<div className="page-wrap px-6">
					<div className="text-center mb-16">
						<span className="island-kicker block mb-4">Depoimentos</span>
						<h2 className="display-title text-3xl md:text-4xl">
							Lorem ipsum dolor sit amet
						</h2>
					</div>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
						{[
							{
								name: "Ana Souza",
								role: "CEO, Lorem Corp",
								body: '"Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium totam rem aperiam eaque ipsa quae ab illo inventore veritatis."',
							},
							{
								name: "Carlos Lima",
								role: "CTO, Ipsum Inc",
								body: '"Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt."',
							},
						].map((t) => (
							<Card key={t.name}>
								<CardContent className="pt-6">
									<div className="flex items-center gap-1 mb-5">
										{[0, 1, 2, 3, 4].map((j) => (
											<Star
												key={j}
												size={14}
												fill="currentColor"
												style={{ color: "var(--kicker)" }}
											/>
										))}
									</div>
									<p
										className="text-sm leading-relaxed mb-6 italic"
										style={{ color: "var(--sea-ink-soft)" }}
									>
										{t.body}
									</p>
									<div className="flex items-center gap-3">
										<div
											className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
											style={{
												backgroundColor: "var(--lagoon)",
												color: "var(--foam)",
											}}
										>
											{t.name.charAt(0)}
										</div>
										<div>
											<p
												className="text-sm font-semibold"
												style={{ color: "var(--sea-ink)" }}
											>
												{t.name}
											</p>
											<p
												className="text-xs"
												style={{ color: "var(--sea-ink-soft)" }}
											>
												{t.role}
											</p>
										</div>
									</div>
								</CardContent>
							</Card>
						))}
					</div>
				</div>
			</section>

			<section
				className="py-28 text-center"
				style={{
					background: `linear-gradient(135deg, var(--lagoon-deep), var(--palm))`,
				}}
			>
				<div className="page-wrap px-6">
					<h2
						className="display-title text-4xl md:text-5xl mb-6"
						style={{ color: "var(--foam)" }}
					>
						Lorem ipsum dolor sit amet
					</h2>
					<p
						className="text-base mb-10 max-w-md mx-auto"
						style={{ color: "rgba(255,255,255,0.72)" }}
					>
						Consectetur adipiscing elit sed do eiusmod tempor incididunt ut
						labore et dolore magna aliqua.
					</p>
					<Button
						className="inline-flex items-center gap-2 text-sm font-semibold px-8 py-4 rounded-xl transition-opacity hover:opacity-90"
						style={{
							backgroundColor: "var(--foam)",
							color: "var(--lagoon-deep)",
						}}
					>
						Começar grátis
						<ArrowRight size={16} />
					</Button>
				</div>
			</section>

			<footer
				className="py-8 border-t"
				style={{
					borderColor: "var(--line)",
					backgroundColor: "var(--bg-base)",
				}}
			>
				<div className="page-wrap px-6 flex flex-col md:flex-row items-center justify-between gap-4">
					<span
						className="display-title text-lg"
						style={{ color: "var(--lagoon-deep)" }}
					>
						Islândia
					</span>
					<p className="text-xs" style={{ color: "var(--sea-ink-soft)" }}>
						&copy; {new Date().getFullYear()} Islândia. Lorem ipsum dolor sit
						amet.
					</p>
				</div>
			</footer>
		</body>
	);
}
