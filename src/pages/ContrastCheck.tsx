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

			<div className="grid-2" style={{ marginBottom: 32 }}>
				<div className="card converter-panel">
					<div className="converter-label">Foreground (Text)</div>
					<div style={{ display: "flex", gap: 8, alignItems: "center" }}>
						<input
							type="color"
							value={fgHex}
							onChange={(e) => {
								setFgHex(e.target.value);
								setFgText(e.target.value);
							}}
							style={{
								width: 40,
								height: 40,
								border: "none",
								borderRadius: "var(--radius-sm)",
								cursor: "pointer",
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
						<div
							className="converter-values"
							style={{ marginTop: 12 }}
						>
							<div className="converter-value-row">
								<span className="label">OKLCH</span>
								<span
									className="value"
									style={{ cursor: "pointer" }}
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

				<div className="card converter-panel">
					<div className="converter-label">Background</div>
					<div style={{ display: "flex", gap: 8, alignItems: "center" }}>
						<input
							type="color"
							value={bgHex}
							onChange={(e) => {
								setBgHex(e.target.value);
								setBgText(e.target.value);
							}}
							style={{
								width: 40,
								height: 40,
								border: "none",
								borderRadius: "var(--radius-sm)",
								cursor: "pointer",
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
						<div
							className="converter-values"
							style={{ marginTop: 12 }}
						>
							<div className="converter-value-row">
								<span className="label">OKLCH</span>
								<span
									className="value"
									style={{ cursor: "pointer" }}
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
				<div className="card" style={{ padding: 32, marginBottom: 32 }}>
					<div
						style={{
							background: bgHex,
							borderRadius: "var(--radius)",
							padding: 32,
							marginBottom: 24,
							border: "1px solid var(--border)",
						}}
					>
						<p
							style={{
								color: fgHex,
								fontSize: 28,
								fontWeight: 700,
								marginBottom: 8,
							}}
						>
							Presentation Title
						</p>
						<p style={{ color: fgHex, fontSize: 16 }}>
							This is how your text will look on this background in
							PowerPoint. Check the contrast ratio below.
						</p>
					</div>

					<div
						style={{
							display: "flex",
							gap: 32,
							alignItems: "center",
							flexWrap: "wrap",
						}}
					>
						<div>
							<div
								style={{
									fontSize: 48,
									fontWeight: 700,
									fontFamily: "var(--font-mono)",
								}}
							>
								{ratio.toFixed(2)}:1
							</div>
							<div
								style={{
									fontSize: 13,
									color: "var(--text-muted)",
									marginTop: 4,
								}}
							>
								Contrast Ratio
							</div>
						</div>

						<div
							style={{
								display: "flex",
								flexDirection: "column",
								gap: 8,
							}}
						>
							<div style={{ display: "flex", gap: 8, alignItems: "center" }}>
								<span
									className={`contrast-badge ${levelAAA ? "aaa" : levelAA ? "aa" : "fail"}`}
									style={{ fontSize: 12, padding: "4px 10px" }}
								>
									{levelAAA ? "AAA" : levelAA ? "AA" : "FAIL"}
								</span>
								<span style={{ fontSize: 13 }}>
									Normal text (4.5:1 required)
								</span>
							</div>
							<div style={{ display: "flex", gap: 8, alignItems: "center" }}>
								<span
									className={`contrast-badge ${levelAAA ? "aaa" : levelAALarge ? "aa" : "fail"}`}
									style={{ fontSize: 12, padding: "4px 10px" }}
								>
									{levelAAA ? "AAA" : levelAALarge ? "AA" : "FAIL"}
								</span>
								<span style={{ fontSize: 13 }}>
									Large text / UI (3:1 required)
								</span>
							</div>
						</div>
					</div>
				</div>
			)}

			{/* Swap button */}
			<div style={{ textAlign: "center" }}>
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
					Swap Colors
				</button>
			</div>
		</>
	);
}
