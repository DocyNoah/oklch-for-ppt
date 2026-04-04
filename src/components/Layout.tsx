import { NavLink, Outlet } from "react-router";

const navItems = [
	{
		to: "/oklch-for-ppt/",
		label: "PPT Palettes",
		icon: (
			<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
				<rect x="3" y="3" width="7" height="7" rx="1" />
				<rect x="14" y="3" width="7" height="7" rx="1" />
				<rect x="3" y="14" width="7" height="7" rx="1" />
				<rect x="14" y="14" width="7" height="7" rx="1" />
			</svg>
		),
	},
	{
		to: "/oklch-for-ppt/create",
		label: "Create",
		icon: (
			<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
				<circle cx="12" cy="12" r="10" />
				<path d="M12 8v8M8 12h8" />
			</svg>
		),
	},
	{
		to: "/oklch-for-ppt/converter",
		label: "Converter",
		icon: (
			<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
				<path d="M7 16l-4-4 4-4M17 8l4 4-4 4M14 4l-4 16" />
			</svg>
		),
	},
	{
		to: "/oklch-for-ppt/libraries",
		label: "Libraries",
		icon: (
			<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
				<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
			</svg>
		),
	},
	{
		to: "/oklch-for-ppt/contrast",
		label: "Contrast Check",
		icon: (
			<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
				<circle cx="12" cy="12" r="10" />
				<path d="M12 2a10 10 0 0 1 0 20z" fill="currentColor" />
			</svg>
		),
	},
];

export default function Layout() {
	return (
		<div className="app">
			<aside className="sidebar">
				<div className="sidebar-logo">
					<h1>
						OKLCH <span>for PPT</span>
					</h1>
					<p>PPT-ready color palettes</p>
				</div>
				<nav>
					{navItems.map((item) => (
						<NavLink key={item.to} to={item.to} end={item.to.endsWith("/")}>
							{item.icon}
							{item.label}
						</NavLink>
					))}
				</nav>
			</aside>
			<main className="main">
				<Outlet />
			</main>
		</div>
	);
}
