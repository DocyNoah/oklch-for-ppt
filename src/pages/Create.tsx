import { useState } from "react";
import { toast } from "../components/Toast";
import {
	generatePalette,
	oklchToHex,
	oklchToCss,
	contrastRatio,
	oklchToRgb,
} from "../utils/oklch";
import type { OklchColor } from "../utils/oklch";

export default function Create() {
	const [hue, setHue] = useState(250);
	const [maxChroma, setMaxChroma] = useState(0.13);
	const [steps, setSteps] = useState(10);

	const lightnessSteps = Array.from({ length: steps }, (_, i) => {
		const t = i / (steps - 1);
		return Math.round(95 - t * 80);
	});

	const palette = generatePalette(hue, lightnessSteps, maxChroma);

	function copyColor(color: OklchColor) {
		const hex = oklchToHex(color);
		navigator.clipboard.writeText(hex);
		toast(`Copied ${hex}`);
	}

	function copyAllAsCSS() {
		const css = palette
			.map(
				(c, i) =>
					`--color-${lightnessSteps[i]}: ${oklchToCss(c)}; /* ${oklchToHex(c)} */`,
			)
			.join("\n");
		navigator.clipboard.writeText(css);
		toast("Copied CSS variables");
	}

	return (
		<>
			<div className="page-header">
				<h2>Create Palette</h2>
				<p>Generate a custom OKLCH palette for your presentation</p>
			</div>

			<div className="create-controls">
				<div className="card create-control-group">
					<div className="slider-group">
						<div className="slider-label">
							<span className="name">Hue</span>
							<span className="value">{hue}&deg;</span>
						</div>
						<input
							type="range"
							className="slider-input"
							min="0"
							max="360"
							value={hue}
							onChange={(e) => setHue(Number(e.target.value))}
							style={{
								background: `linear-gradient(to right,
									oklch(65% 0.15 0), oklch(65% 0.15 60), oklch(65% 0.15 120),
									oklch(65% 0.15 180), oklch(65% 0.15 240), oklch(65% 0.15 300), oklch(65% 0.15 360))`,
								borderRadius: 4,
								height: 8,
							}}
						/>
					</div>

					<div className="slider-group">
						<div className="slider-label">
							<span className="name">Max Chroma</span>
							<span className="value">{maxChroma.toFixed(2)}</span>
						</div>
						<input
							type="range"
							className="slider-input"
							min="0.01"
							max="0.3"
							step="0.01"
							value={maxChroma}
							onChange={(e) => setMaxChroma(Number(e.target.value))}
						/>
					</div>

					<div className="slider-group">
						<div className="slider-label">
							<span className="name">Steps</span>
							<span className="value">{steps}</span>
						</div>
						<input
							type="range"
							className="slider-input"
							min="3"
							max="12"
							value={steps}
							onChange={(e) => setSteps(Number(e.target.value))}
						/>
					</div>
				</div>

				<div className="card create-control-group">
					<div
						style={{
							width: "100%",
							height: 120,
							borderRadius: "var(--radius)",
							background: oklchToCss({ l: 0.5, c: maxChroma * 0.8, h: hue }),
							marginBottom: 16,
						}}
					/>
					<div style={{ fontSize: 13, color: "var(--text-muted)" }}>
						<p>
							<strong>Hue {hue}&deg;</strong> &middot; Chroma {maxChroma.toFixed(2)}{" "}
							&middot; {steps} steps
						</p>
						<p style={{ marginTop: 4 }}>
							Click any shade below to copy its HEX code
						</p>
					</div>
				</div>
			</div>

			<div style={{ marginBottom: 24 }}>
				<button type="button" className="btn btn-primary" onClick={copyAllAsCSS}>
					Copy All as CSS Variables
				</button>
			</div>

			<div className="palette-detail-swatches">
				{palette.map((color, i) => {
					const hex = oklchToHex(color);
					const rgb = oklchToRgb(color);
					const white = { r: 255, g: 255, b: 255 };
					const cr = contrastRatio(rgb, white);
					const level = cr >= 7 ? "aaa" : cr >= 4.5 ? "aa" : "fail";
					return (
						<div
							key={lightnessSteps[i]}
							className="palette-detail-swatch"
							onClick={() => copyColor(color)}
							title={`Click to copy ${hex}`}
						>
							<div
								className="color-block"
								style={{ background: oklchToCss(color) }}
							/>
							<div className="info">
								<div className="shade-name">{lightnessSteps[i]}</div>
								<div className="color-value">{hex}</div>
								<div className="color-value">{oklchToCss(color)}</div>
								<span className={`contrast-badge ${level}`}>
									{cr.toFixed(1)}:1
								</span>
							</div>
						</div>
					);
				})}
			</div>
		</>
	);
}
