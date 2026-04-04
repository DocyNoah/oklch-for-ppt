import { useState } from "react";
import { toast } from "../components/Toast";
import {
	hexToOklch,
	hexToRgb,
	oklchToCss,
	contrastRatio,
} from "../utils/oklch";

export default function ContrastCheck() {
	const [fgText, setFgText] = useState("#2b4570");
	const [bgText, setBgText] = useState("#ffffff");
	const [fgHex, setFgHex] = useState("#2b4570");
	const [bgHex, setBgHex] = useState("#ffffff");

	const fgRgb = hexToRgb(fgHex);
	const bgRgb = hexToRgb(bgHex);
	const fgOklch = hexToOklch(fgHex);
	const bgOklch = hexToOklch(bgHex);

	function handleFgTextChange(value: string) {
		setFgText(value);
		if (hexToRgb(value)) setFgHex(value);
	}

	function handleBgTextChange(value: string) {
		setBgText(value);
		if (hexToRgb(value)) setBgHex(value);
	}

	const ratio = fgRgb && bgRgb ? contrastRatio(fgRgb, bgRgb) : null;
	const levelAA = ratio !== null && ratio >= 4.5;
	const levelAAA = ratio !== null && ratio >= 7;
	const levelAALarge = ratio !== null && ratio >= 3;

	return (
		<>
			<div className="page-header">
				<h2>Contrast Checker</h2>
				<p>Check WCAG 2.x contrast ratios between two colors</p>
			</div>

			<div className="contrast-input-grid">
				<div className="card converter-panel">
					<div className="converter-label">Foreground (Text)</div>
					<div className="contrast-color-row">
						<input
							type="color"
							className="contrast-color-picker"
							value={fgHex}
							onChange={(e) => {
								setFgHex(e.target.value);
								setFgText(e.target.value);
							}}
						/>
						<input
							type="text"
							className="converter-input"
							value={fgText}
							onChange={(e) => handleFgTextChange(e.target.value)}
						/>
					</div>
					{fgOklch && (
						<div className="converter-values">
							<div className="converter-value-row">
								<span className="label">OKLCH</span>
								<span
									className="value clickable"
									onClick={() => {
										navigator.clipboard.writeText(oklchToCss(fgOklch)).catch(() => toast("Failed to copy"));
									}}
								>
									{oklchToCss(fgOklch)}
								</span>
							</div>
						</div>
					)}
				</div>

				{/* Swap button between panels */}
				<div className="contrast-swap">
					<button
						type="button"
						className="btn"
						onClick={() => {
							setFgHex(bgHex);
							setBgHex(fgHex);
							setFgText(bgHex);
							setBgText(fgHex);
						}}
					>
						&#8646;
					</button>
				</div>

				<div className="card converter-panel">
					<div className="converter-label">Background</div>
					<div className="contrast-color-row">
						<input
							type="color"
							className="contrast-color-picker"
							value={bgHex}
							onChange={(e) => {
								setBgHex(e.target.value);
								setBgText(e.target.value);
							}}
						/>
						<input
							type="text"
							className="converter-input"
							value={bgText}
							onChange={(e) => handleBgTextChange(e.target.value)}
						/>
					</div>
					{bgOklch && (
						<div className="converter-values">
							<div className="converter-value-row">
								<span className="label">OKLCH</span>
								<span
									className="value clickable"
									onClick={() => {
										navigator.clipboard.writeText(oklchToCss(bgOklch)).catch(() => toast("Failed to copy"));
									}}
								>
									{oklchToCss(bgOklch)}
								</span>
							</div>
						</div>
					)}
				</div>
			</div>

			{/* Preview */}
			{ratio !== null && (
				<div className="card contrast-preview">
					<div
						className="contrast-preview-box"
						style={{ background: bgHex }}
					>
						<p className="contrast-preview-title" style={{ color: fgHex }}>
							Presentation Title
						</p>
						<p className="contrast-preview-body" style={{ color: fgHex }}>
							This is how your text will look on this background in
							PowerPoint. Check the contrast ratio below.
						</p>
					</div>

					<div className="contrast-results">
						<div>
							<div className="contrast-ratio-display">
								{ratio.toFixed(2)}:1
							</div>
							<div className="contrast-ratio-label">
								Contrast Ratio
							</div>
						</div>

						<div className="contrast-levels">
							<div className="contrast-level-row">
								<span
									className={`contrast-badge contrast-badge-lg ${levelAAA ? "aaa" : levelAA ? "aa" : "fail"}`}
								>
									{levelAAA ? "AAA" : levelAA ? "AA" : "FAIL"}
								</span>
								<span className="contrast-level-text">
									Normal text (4.5:1 required)
								</span>
							</div>
							<div className="contrast-level-row">
								<span
									className={`contrast-badge contrast-badge-lg ${levelAAA ? "aaa" : levelAALarge ? "aa" : "fail"}`}
								>
									{levelAAA ? "AAA" : levelAALarge ? "AA" : "FAIL"}
								</span>
								<span className="contrast-level-text">
									Large text / UI (3:1 required)
								</span>
							</div>
						</div>
					</div>
				</div>
			)}
		</>
	);
}
