import { Link } from "react-router";
import { toast } from "../components/Toast";
import { paletteCategories, themePresets } from "../data/palettes";
import { oklchToHex, oklchToCss, copyColorToClipboard } from "../utils/oklch";

export default function Home() {
	return (
		<>
			<div className="page-header">
				<h2>PPT-Ready Palettes</h2>
				<p>
					Curated color palettes designed for presentations. Click any color to
					copy its HEX value.
				</p>
			</div>

			{/* Theme Presets */}
			<div className="section">
				<h3 className="section-title">Theme Presets</h3>
				<p className="section-subtitle">
					Complete color sets — copy and paste directly into PowerPoint
				</p>
				<div className="grid-2">
					{themePresets.map((theme) => (
						<div key={theme.id} className="card theme-card">
							<h3>
								{theme.nameKo}{" "}
								<span style={{ fontWeight: 400, color: "var(--text-muted)" }}>
									{theme.name}
								</span>
							</h3>
							<p className="theme-desc">{theme.description}</p>
							<div className="theme-colors">
								{theme.colors.map((c) => {
									const hex = oklchToHex(c.color);
									return (
										<button
											type="button"
											key={c.role}
											className="theme-color"
											onClick={() => copyColorToClipboard(oklchToHex(c.color), toast)}
											title={`Click to copy ${hex}`}
										>
											<div
												className="theme-color-dot"
												style={{ background: oklchToCss(c.color) }}
											/>
											<div className="theme-color-info">
												<div className="role">{c.role}</div>
												<div className="hex">{hex}</div>
											</div>
										</button>
									);
								})}
							</div>
						</div>
					))}
				</div>
			</div>

			{/* Palette Categories */}
			{paletteCategories.map((cat) => (
				<div key={cat.name} className="section">
					<h3 className="section-title">
						{cat.nameKo}{" "}
						<span
							style={{
								fontWeight: 400,
								fontSize: 14,
								color: "var(--text-muted)",
							}}
						>
							{cat.name}
						</span>
					</h3>
					<p className="section-subtitle">{cat.description}</p>
					<div className="grid-3">
						{cat.palettes.map((palette) => (
							<Link
								key={palette.id}
								to={`${import.meta.env.BASE_URL}palette/${palette.id}`}
								style={{ textDecoration: "none", color: "inherit" }}
							>
								<div className="card palette-card">
									<div className="palette-card-header">
										<h3>{palette.nameKo}</h3>
										<span>{palette.name}</span>
									</div>
									<div className="palette-swatches">
										{palette.shades.map((shade) => (
											<button
												type="button"
												key={shade.name}
												className="swatch"
												style={{ background: oklchToCss(shade.color) }}
												onClick={(e) => {
													e.preventDefault();
													e.stopPropagation();
													copyColorToClipboard(oklchToHex(shade.color), toast);
												}}
											>
												<span
													className="swatch-label"
													style={{
														color:
															shade.color.l > 0.6 ? "oklch(20% 0 0)" : "oklch(95% 0 0)",
														background:
															shade.color.l > 0.6
																? "oklch(100% 0 0 / 0.7)"
																: "oklch(0% 0 0 / 0.5)",
													}}
												>
													{oklchToHex(shade.color)}
												</span>
											</button>
										))}
									</div>
								</div>
							</Link>
						))}
					</div>
				</div>
			))}
		</>
	);
}
