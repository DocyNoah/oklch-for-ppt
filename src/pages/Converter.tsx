import { useState } from "react";
import { toast } from "../components/Toast";
import {
	hexToOklch,
	hexToRgb,
	oklchToHex,
	oklchToCss,
	oklchToRgb,
} from "../utils/oklch";
import type { OklchColor } from "../utils/oklch";

export default function Converter() {
	const [hexInput, setHexInput] = useState("#4a6fa5");
	const [oklchInput, setOklchInput] = useState({ l: 0.52, c: 0.1, h: 250 });

	const hexColor = hexToOklch(hexInput);
	const hexValid = hexToRgb(hexInput) !== null;
	const oklchHex = oklchToHex(oklchInput);
	const oklchRgb = oklchToRgb(oklchInput);

	function handleHexChange(value: string) {
		setHexInput(value);
	}

	function handleOklchChange(field: keyof OklchColor, value: number) {
		const next = { ...oklchInput, [field]: value };
		setOklchInput(next);
	}

	function copyValue(value: string) {
		navigator.clipboard.writeText(value);
		toast(`Copied ${value}`);
	}

	return (
		<>
			<div className="page-header">
				<h2>Color Converter</h2>
				<p>Convert between HEX and OKLCH color formats</p>
			</div>

			<div className="converter-grid">
				{/* HEX Panel */}
				<div className="card converter-panel">
					<div className="converter-label">HEX</div>
					<input
						type="text"
						className="converter-input"
						value={hexInput}
						onChange={(e) => handleHexChange(e.target.value)}
						placeholder="#000000"
					/>
					{!hexValid && hexInput.length > 0 && (
						<div style={{ color: "var(--text-muted)", fontSize: 12, marginTop: 4 }}>
							유효하지 않은 HEX 코드
						</div>
					)}
					{hexColor && (
						<>
							<div
								className="converter-preview"
								style={{ background: hexInput }}
							/>
							<div className="converter-values">
								<div className="converter-value-row">
									<span className="label">OKLCH</span>
									<span
										className="value"
										style={{ cursor: "pointer" }}
										onClick={() => copyValue(oklchToCss(hexColor))}
									>
										{oklchToCss(hexColor)}
									</span>
								</div>
								<div className="converter-value-row">
									<span className="label">L</span>
									<span className="value">
										{(hexColor.l * 100).toFixed(1)}%
									</span>
								</div>
								<div className="converter-value-row">
									<span className="label">C</span>
									<span className="value">{hexColor.c.toFixed(3)}</span>
								</div>
								<div className="converter-value-row">
									<span className="label">H</span>
									<span className="value">{hexColor.h.toFixed(1)}&deg;</span>
								</div>
							</div>
						</>
					)}
				</div>

				{/* Arrow */}
				<div className="converter-arrow">
					<svg
						width="32"
						height="32"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
					>
						<path d="M7 17l-4-4h18M17 7l4 4H3" />
					</svg>
				</div>

				{/* OKLCH Panel */}
				<div className="card converter-panel">
					<div className="converter-label">OKLCH</div>
					<div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
						<div>
							<div className="slider-label">
								<span className="name">Lightness</span>
								<span className="value">
									{(oklchInput.l * 100).toFixed(0)}%
								</span>
							</div>
							<input
								type="range"
								className="slider-input"
								min="0"
								max="1"
								step="0.01"
								value={oklchInput.l}
								onChange={(e) =>
									handleOklchChange("l", Number(e.target.value))
								}
							/>
						</div>
						<div>
							<div className="slider-label">
								<span className="name">Chroma</span>
								<span className="value">{oklchInput.c.toFixed(3)}</span>
							</div>
							<input
								type="range"
								className="slider-input"
								min="0"
								max="0.4"
								step="0.001"
								value={oklchInput.c}
								onChange={(e) =>
									handleOklchChange("c", Number(e.target.value))
								}
							/>
						</div>
						<div>
							<div className="slider-label">
								<span className="name">Hue</span>
								<span className="value">{oklchInput.h.toFixed(0)}&deg;</span>
							</div>
							<input
								type="range"
								className="slider-input"
								min="0"
								max="360"
								step="1"
								value={oklchInput.h}
								onChange={(e) =>
									handleOklchChange("h", Number(e.target.value))
								}
								style={{
									background: `linear-gradient(to right,
										oklch(65% 0.15 0), oklch(65% 0.15 60), oklch(65% 0.15 120),
										oklch(65% 0.15 180), oklch(65% 0.15 240), oklch(65% 0.15 300), oklch(65% 0.15 360))`,
									borderRadius: 4,
									height: 8,
								}}
							/>
						</div>
					</div>

					<div
						className="converter-preview"
						style={{ background: oklchToCss(oklchInput) }}
					/>
					<div className="converter-values">
						<div className="converter-value-row">
							<span className="label">HEX</span>
							<span
								className="value"
								style={{ cursor: "pointer" }}
								onClick={() => copyValue(oklchHex)}
							>
								{oklchHex}
							</span>
						</div>
						<div className="converter-value-row">
							<span className="label">RGB</span>
							<span
								className="value"
								style={{ cursor: "pointer" }}
								onClick={() =>
									copyValue(
										`rgb(${oklchRgb.r}, ${oklchRgb.g}, ${oklchRgb.b})`,
									)
								}
							>
								{oklchRgb.r}, {oklchRgb.g}, {oklchRgb.b}
							</span>
						</div>
						<div className="converter-value-row">
							<span className="label">CSS</span>
							<span
								className="value"
								style={{ cursor: "pointer" }}
								onClick={() => copyValue(oklchToCss(oklchInput))}
							>
								{oklchToCss(oklchInput)}
							</span>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
