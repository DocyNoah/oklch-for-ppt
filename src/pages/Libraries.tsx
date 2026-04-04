import { useState, useRef, useEffect, useCallback, Fragment } from "react";
import { toast } from "../components/Toast";
import { libraryPalettes } from "../data/libraries";
import type { LibraryPalette } from "../data/libraries";
import { hexToRgb, rgbToOklch } from "../utils/oklch";
import type { OklchColor } from "../utils/oklch";

/** Convert hex palette colors to OKLCH at runtime */
function hexToOklchSafe(hex: string): OklchColor {
	const rgb = hexToRgb(hex);
	if (!rgb) return { l: 0, c: 0, h: 0 };
	return rgbToOklch(rgb);
}

type ChartAxis = "l" | "c" | "h";

const axisConfig: Record<ChartAxis, { label: string; min: number; max: number; format: (v: number) => string }> = {
	l: { label: "Lightness", min: 0, max: 1, format: (v) => `${(v * 100).toFixed(0)}%` },
	c: { label: "Chroma", min: 0, max: 0.4, format: (v) => v.toFixed(3) },
	h: { label: "Hue", min: 0, max: 360, format: (v) => `${v.toFixed(0)}°` },
};

/** Small LCH chart for a single hue row */
function LchChart({
	colors,
	tones,
	axis,
	width,
	height,
}: {
	colors: OklchColor[];
	tones: string[];
	axis: ChartAxis;
	width: number;
	height: number;
}) {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const config = axisConfig[axis];

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;

		const dpr = window.devicePixelRatio || 1;
		canvas.width = width * dpr;
		canvas.height = height * dpr;
		ctx.scale(dpr, dpr);

		const padL = 36;
		const padR = 8;
		const padT = 8;
		const padB = 20;
		const plotW = width - padL - padR;
		const plotH = height - padT - padB;

		ctx.clearRect(0, 0, width, height);

		// Grid lines
		ctx.strokeStyle = "rgba(128,128,128,0.15)";
		ctx.lineWidth = 1;
		const gridSteps = 4;
		for (let i = 0; i <= gridSteps; i++) {
			const y = padT + (plotH / gridSteps) * i;
			ctx.beginPath();
			ctx.moveTo(padL, y);
			ctx.lineTo(padL + plotW, y);
			ctx.stroke();
		}

		// Y-axis labels
		ctx.fillStyle = "rgba(128,128,128,0.6)";
		ctx.font = "10px monospace";
		ctx.textAlign = "right";
		ctx.textBaseline = "middle";
		for (let i = 0; i <= gridSteps; i++) {
			const y = padT + (plotH / gridSteps) * i;
			const val = config.max - (config.max - config.min) * (i / gridSteps);
			ctx.fillText(config.format(val), padL - 4, y);
		}

		// X-axis labels (tones)
		ctx.textAlign = "center";
		ctx.textBaseline = "top";
		const step = plotW / (colors.length - 1 || 1);
		for (let i = 0; i < colors.length; i++) {
			const x = padL + step * i;
			if (i === 0 || i === colors.length - 1 || i === Math.floor(colors.length / 2)) {
				ctx.fillText(tones[i], x, padT + plotH + 4);
			}
		}

		if (colors.length < 2) return;

		// Line
		const values = colors.map((c) => c[axis]);
		ctx.beginPath();
		ctx.strokeStyle = axis === "l" ? "#6366f1" : axis === "c" ? "#f59e0b" : "#10b981";
		ctx.lineWidth = 2;
		for (let i = 0; i < values.length; i++) {
			const x = padL + step * i;
			const normalizedY = (values[i] - config.min) / (config.max - config.min);
			const y = padT + plotH - normalizedY * plotH;
			if (i === 0) ctx.moveTo(x, y);
			else ctx.lineTo(x, y);
		}
		ctx.stroke();

		// Dots
		for (let i = 0; i < values.length; i++) {
			const x = padL + step * i;
			const normalizedY = (values[i] - config.min) / (config.max - config.min);
			const y = padT + plotH - normalizedY * plotH;
			ctx.beginPath();
			ctx.arc(x, y, 3, 0, Math.PI * 2);
			ctx.fillStyle = axis === "l" ? "#6366f1" : axis === "c" ? "#f59e0b" : "#10b981";
			ctx.fill();
		}
	}, [colors, tones, axis, width, height, config]);

	return (
		<canvas
			ref={canvasRef}
			style={{ width, height, display: "block" }}
		/>
	);
}

/** Multi-hue overview chart: all hues overlaid on one axis */
function MultiHueChart({
	palette,
	axis,
	selectedHue,
	width,
	height,
}: {
	palette: LibraryPalette;
	axis: ChartAxis;
	selectedHue: number;
	width: number;
	height: number;
}) {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const config = axisConfig[axis];

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;

		const dpr = window.devicePixelRatio || 1;
		canvas.width = width * dpr;
		canvas.height = height * dpr;
		ctx.scale(dpr, dpr);

		const padL = 36;
		const padR = 8;
		const padT = 8;
		const padB = 20;
		const plotW = width - padL - padR;
		const plotH = height - padT - padB;

		ctx.clearRect(0, 0, width, height);

		// Grid
		ctx.strokeStyle = "rgba(128,128,128,0.15)";
		ctx.lineWidth = 1;
		const gridSteps = 4;
		for (let i = 0; i <= gridSteps; i++) {
			const y = padT + (plotH / gridSteps) * i;
			ctx.beginPath();
			ctx.moveTo(padL, y);
			ctx.lineTo(padL + plotW, y);
			ctx.stroke();
		}

		// Y-axis labels
		ctx.fillStyle = "rgba(128,128,128,0.6)";
		ctx.font = "10px monospace";
		ctx.textAlign = "right";
		ctx.textBaseline = "middle";
		for (let i = 0; i <= gridSteps; i++) {
			const y = padT + (plotH / gridSteps) * i;
			const val = config.max - (config.max - config.min) * (i / gridSteps);
			ctx.fillText(config.format(val), padL - 4, y);
		}

		const toneCount = palette.tones.length;
		const step = plotW / (toneCount - 1 || 1);

		// Draw all hues faded
		for (let hi = 0; hi < palette.hues.length; hi++) {
			const hue = palette.hues[hi];
			const colors = hue.colors.map(hexToOklchSafe);
			const isSelected = hi === selectedHue;

			ctx.beginPath();
			ctx.strokeStyle = isSelected
				? (axis === "l" ? "#6366f1" : axis === "c" ? "#f59e0b" : "#10b981")
				: "rgba(128,128,128,0.2)";
			ctx.lineWidth = isSelected ? 2.5 : 1;

			for (let i = 0; i < colors.length; i++) {
				const x = padL + step * i;
				const val = colors[i][axis];
				const ny = (val - config.min) / (config.max - config.min);
				const y = padT + plotH - ny * plotH;
				if (i === 0) ctx.moveTo(x, y);
				else ctx.lineTo(x, y);
			}
			ctx.stroke();
		}

		// X-axis labels
		ctx.fillStyle = "rgba(128,128,128,0.6)";
		ctx.textAlign = "center";
		ctx.textBaseline = "top";
		for (let i = 0; i < toneCount; i++) {
			const x = padL + step * i;
			if (i === 0 || i === toneCount - 1 || i === Math.floor(toneCount / 2)) {
				ctx.fillText(palette.tones[i], x, padT + plotH + 4);
			}
		}
	}, [palette, axis, selectedHue, width, height, config]);

	return (
		<canvas
			ref={canvasRef}
			style={{ width, height, display: "block" }}
		/>
	);
}

function LibraryView({ palette }: { palette: LibraryPalette }) {
	const [selectedHue, setSelectedHue] = useState(0);
	const containerRef = useRef<HTMLDivElement>(null);
	const [chartWidth, setChartWidth] = useState(300);

	const updateWidth = useCallback(() => {
		if (containerRef.current) {
			setChartWidth(containerRef.current.offsetWidth);
		}
	}, []);

	useEffect(() => {
		updateWidth();
		let rafId = 0;
		const handleResize = () => {
			cancelAnimationFrame(rafId);
			rafId = requestAnimationFrame(updateWidth);
		};
		window.addEventListener("resize", handleResize);
		return () => {
			window.removeEventListener("resize", handleResize);
			cancelAnimationFrame(rafId);
		};
	}, [updateWidth]);

	const hue = palette.hues[selectedHue];
	const colors = hue.colors.map(hexToOklchSafe);
	const chartH = 140;
	const overviewChartW = Math.min(chartWidth, 400);

	function copyHex(hex: string) {
		navigator.clipboard.writeText(hex).then(
			() => toast(`Copied ${hex}`),
			() => toast("Failed to copy"),
		);
	}

	return (
		<div ref={containerRef}>
			{/* Swatch grid */}
			<div className="library-grid-wrapper">
				<div
					className="library-swatch-grid"
					style={{ "--tone-count": palette.tones.length } as React.CSSProperties}
				>
					{/* Header row: tones */}
					<div className="library-grid-corner" />
					{palette.tones.map((tone) => (
						<div key={tone} className="library-grid-tone">{tone}</div>
					))}

					{/* Hue rows */}
					{palette.hues.map((h, hi) => (
						<Fragment key={h.name}>
							<button
								type="button"
								className={`library-grid-hue ${hi === selectedHue ? "selected" : ""}`}
								onClick={() => setSelectedHue(hi)}
							>
								{h.name}
							</button>
							{h.colors.map((hex, ci) => (
								<button
									type="button"
									key={`${h.name}-${ci}`}
									className={`library-grid-cell ${hi === selectedHue ? "selected-row" : ""}`}
									style={{ background: hex }}
									onClick={() => copyHex(hex)}
									title={hex}
								>
									<span className="library-cell-label" style={{
										color: hexToOklchSafe(hex).l > 0.6 ? "#000" : "#fff",
									}}>
										{hex}
									</span>
								</button>
							))}
						</Fragment>
					))}
				</div>
			</div>

			{/* OKLCH Visualization */}
			<div className="library-charts">
				{/* Left: selected hue's L/C/H */}
				<div className="library-charts-col">
					<div className="library-chart-title">
						<span className="library-chart-hue-name">{hue.name}</span> — Tone Distribution
					</div>
					{(["l", "c", "h"] as ChartAxis[]).map((axis) => (
						<div key={axis} className="library-chart-box">
							<div className="library-chart-axis-label">
								{axisConfig[axis].label}
							</div>
							<LchChart
								colors={colors}
								tones={palette.tones}
								axis={axis}
								width={Math.max(200, chartWidth - 60)}
								height={chartH}
							/>
						</div>
					))}
				</div>

				{/* Right: all hues overlaid */}
				<div className="library-charts-col">
					<div className="library-chart-title">All Hues Overview</div>
					{(["l", "c", "h"] as ChartAxis[]).map((axis) => (
						<div key={axis} className="library-chart-box">
							<div className="library-chart-axis-label">
								{axisConfig[axis].label}
							</div>
							<MultiHueChart
								palette={palette}
								axis={axis}
								selectedHue={selectedHue}
								width={overviewChartW}
								height={chartH}
							/>
						</div>
					))}
				</div>
			</div>

			{/* Detail table for selected hue */}
			<div className="library-detail">
				<h4>{hue.name} — OKLCH Values</h4>
				<div className="library-detail-table-wrapper">
					<table className="library-detail-table">
						<thead>
							<tr>
								<th>Tone</th>
								<th>HEX</th>
								<th>L</th>
								<th>C</th>
								<th>H</th>
							</tr>
						</thead>
						<tbody>
							{hue.colors.map((hex, i) => {
								const c = colors[i];
								return (
									<tr key={i}>
										<td>{palette.tones[i]}</td>
										<td>
											<span className="library-detail-swatch" style={{ background: hex }} />
											<button
												type="button"
												className="btn-copy-row"
												onClick={() => copyHex(hex)}
											>
												<code>{hex}</code>
											</button>
										</td>
										<td><code>{(c.l * 100).toFixed(1)}%</code></td>
										<td><code>{c.c.toFixed(3)}</code></td>
										<td><code>{c.h.toFixed(1)}°</code></td>
									</tr>
								);
							})}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	);
}

export default function Libraries() {
	const [selectedLib, setSelectedLib] = useState(0);
	const palette = libraryPalettes[selectedLib];

	return (
		<>
			<div className="page-header">
				<h2>Design System Libraries</h2>
				<p>Explore color palettes from popular design systems, visualized in OKLCH</p>
			</div>

			{/* Library selector */}
			<div className="library-selector">
				{libraryPalettes.map((lib, i) => (
					<button
						key={lib.name}
						type="button"
						className={`library-selector-btn ${i === selectedLib ? "active" : ""}`}
						onClick={() => setSelectedLib(i)}
					>
						{lib.name}
					</button>
				))}
			</div>

			<LibraryView key={palette.name} palette={palette} />
		</>
	);
}
