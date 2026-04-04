/** OKLCH ↔ sRGB conversion utilities */

export interface OklchColor {
	l: number; // 0–1
	c: number; // 0–0.4
	h: number; // 0–360
}

export interface RgbColor {
	r: number; // 0–255
	g: number; // 0–255
	b: number; // 0–255
}

// OKLCH → OKLab
function oklchToOklab(l: number, c: number, h: number) {
	const hRad = (h * Math.PI) / 180;
	return { L: l, a: c * Math.cos(hRad), b: c * Math.sin(hRad) };
}

// OKLab → linear sRGB
function oklabToLinearRgb(L: number, a: number, b: number) {
	const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
	const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
	const s_ = L - 0.0894841775 * a - 1.291485548 * b;

	const l = l_ * l_ * l_;
	const m = m_ * m_ * m_;
	const s = s_ * s_ * s_;

	return {
		r: +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
		g: -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
		b: -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
	};
}

// linear sRGB → OKLab
function linearRgbToOklab(r: number, g: number, b: number) {
	const l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
	const m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
	const s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b;

	const l_ = Math.cbrt(l);
	const m_ = Math.cbrt(m);
	const s_ = Math.cbrt(s);

	return {
		L: 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_,
		a: 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_,
		b: 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_,
	};
}

function gammaEncode(c: number): number {
	return c >= 0.0031308 ? 1.055 * c ** (1 / 2.4) - 0.055 : 12.92 * c;
}

function gammaDecode(c: number): number {
	return c >= 0.04045 ? ((c + 0.055) / 1.055) ** 2.4 : c / 12.92;
}

export function oklchToRgb(color: OklchColor): RgbColor {
	const lab = oklchToOklab(color.l, color.c, color.h);
	const linear = oklabToLinearRgb(lab.L, lab.a, lab.b);
	return {
		r: Math.round(Math.min(255, Math.max(0, gammaEncode(linear.r) * 255))),
		g: Math.round(Math.min(255, Math.max(0, gammaEncode(linear.g) * 255))),
		b: Math.round(Math.min(255, Math.max(0, gammaEncode(linear.b) * 255))),
	};
}

export function rgbToOklch(color: RgbColor): OklchColor {
	const lr = gammaDecode(color.r / 255);
	const lg = gammaDecode(color.g / 255);
	const lb = gammaDecode(color.b / 255);
	const lab = linearRgbToOklab(lr, lg, lb);
	const c = Math.sqrt(lab.a * lab.a + lab.b * lab.b);
	let h = (Math.atan2(lab.b, lab.a) * 180) / Math.PI;
	if (h < 0) h += 360;
	return { l: lab.L, c, h };
}

export function rgbToHex(color: RgbColor): string {
	const toHex = (n: number) => n.toString(16).padStart(2, "0");
	return `#${toHex(color.r)}${toHex(color.g)}${toHex(color.b)}`;
}

export function hexToRgb(hex: string): RgbColor | null {
	const match = hex.replace("#", "").match(/^([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
	if (!match) return null;
	return {
		r: Number.parseInt(match[1], 16),
		g: Number.parseInt(match[2], 16),
		b: Number.parseInt(match[3], 16),
	};
}

export function oklchToHex(color: OklchColor): string {
	return rgbToHex(oklchToRgb(color));
}

export function hexToOklch(hex: string): OklchColor | null {
	const rgb = hexToRgb(hex);
	if (!rgb) return null;
	return rgbToOklch(rgb);
}

export function oklchToCss(color: OklchColor): string {
	return `oklch(${(color.l * 100).toFixed(1)}% ${color.c.toFixed(3)} ${color.h.toFixed(1)})`;
}

export function isInGamut(color: OklchColor): boolean {
	const lab = oklchToOklab(color.l, color.c, color.h);
	const linear = oklabToLinearRgb(lab.L, lab.a, lab.b);
	const encoded = [gammaEncode(linear.r), gammaEncode(linear.g), gammaEncode(linear.b)];
	return encoded.every((v) => v >= -0.001 && v <= 1.001);
}

/** WCAG 2.x relative luminance */
export function relativeLuminance(color: RgbColor): number {
	const [rs, gs, bs] = [color.r / 255, color.g / 255, color.b / 255].map(gammaDecode);
	return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

/** WCAG 2.x contrast ratio */
export function contrastRatio(c1: RgbColor, c2: RgbColor): number {
	const l1 = relativeLuminance(c1);
	const l2 = relativeLuminance(c2);
	const lighter = Math.max(l1, l2);
	const darker = Math.min(l1, l2);
	return (lighter + 0.05) / (darker + 0.05);
}

/** Generate a palette of shades from a base hue */
export function generatePalette(
	hue: number,
	steps: number[] = [95, 90, 80, 70, 60, 50, 40, 30, 20, 15],
	maxChroma = 0.13,
): OklchColor[] {
	return steps.map((lightness) => {
		const l = lightness / 100;
		// Chroma peaks at mid-lightness, tapers at extremes
		const chromaScale = 1 - Math.abs(l - 0.55) * 2;
		const c = Math.max(0, maxChroma * Math.max(0, chromaScale));
		return { l, c: Math.min(c, maxChroma), h: hue };
	});
}
