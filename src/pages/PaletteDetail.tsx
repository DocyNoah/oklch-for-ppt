import { Link, useParams } from "react-router";
import { toast } from "../components/Toast";
import { paletteCategories } from "../data/palettes";
import {
	contrastRatio,
	oklchToHex,
	oklchToRgb,
	oklchToCss,
	copyColorToClipboard,
} from "../utils/oklch";
import type { OklchColor } from "../utils/oklch";

function getContrastLevel(color: OklchColor) {
	const rgb = oklchToRgb(color);
	const white = { r: 255, g: 255, b: 255 };
	const black = { r: 0, g: 0, b: 0 };
	const onWhite = contrastRatio(rgb, white);
	const onBlack = contrastRatio(rgb, black);

	return {
		onWhite,
		onBlack,
		whiteLevel: onWhite >= 7 ? "AAA" : onWhite >= 4.5 ? "AA" : "Fail",
		blackLevel: onBlack >= 7 ? "AAA" : onBlack >= 4.5 ? "AA" : "Fail",
	};
}

export default function PaletteDetail() {
	const { id } = useParams<{ id: string }>();

	const palette = paletteCategories
		.flatMap((c) => c.palettes)
		.find((p) => p.id === id);

	if (!palette) {
		return (
			<div>
				<Link to={import.meta.env.BASE_URL} className="back-link">
					&larr; Back to palettes
				</Link>
				<h2>Palette not found</h2>
			</div>
		);
	}

	const copyColor = (color: OklchColor) => {
		copyColorToClipboard(oklchToHex(color), toast);
	};

	const copyAllAsCSS = () => {
		const css = palette.shades
			.map(
				(s) =>
					`--${palette.id}-${s.name}: ${oklchToCss(s.color)}; /* ${oklchToHex(s.color)} */`,
			)
			.join("\n");
		navigator.clipboard.writeText(css);
		toast("Copied CSS variables");
	};

	return (
		<>
			<Link to={import.meta.env.BASE_URL} className="back-link">
				&larr; Back to palettes
			</Link>

			<div className="page-header">
				<h2>
					{palette.nameKo}{" "}
					<span
						style={{
							fontWeight: 400,
							fontSize: 20,
							color: "var(--text-muted)",
						}}
					>
						{palette.name}
					</span>
				</h2>
				<p>{palette.description}</p>
			</div>

			<div style={{ marginBottom: 24, display: "flex", gap: 8 }}>
				<button type="button" className="btn btn-primary" onClick={copyAllAsCSS}>
					Copy CSS Variables
				</button>
			</div>

			<div className="palette-detail-swatches">
				{palette.shades.map((shade) => {
					const hex = oklchToHex(shade.color);
					const contrast = getContrastLevel(shade.color);
					return (
						<button
							type="button"
							key={shade.name}
							className="palette-detail-swatch"
							onClick={() => copyColor(shade.color)}
							title={`Click to copy ${hex}`}
						>
							<div
								className="color-block"
								style={{ background: oklchToCss(shade.color) }}
							/>
							<div className="info">
								<div className="shade-name">{shade.name}</div>
								<div className="color-value">{hex}</div>
								<div className="color-value">{oklchToCss(shade.color)}</div>
								<div style={{ marginTop: 4, display: "flex", gap: 4 }}>
									<span
										className={`contrast-badge ${contrast.whiteLevel.toLowerCase()}`}
									>
										W: {contrast.onWhite.toFixed(1)}
									</span>
									<span
										className={`contrast-badge ${contrast.blackLevel.toLowerCase()}`}
									>
										B: {contrast.onBlack.toFixed(1)}
									</span>
								</div>
							</div>
						</button>
					);
				})}
			</div>
		</>
	);
}
