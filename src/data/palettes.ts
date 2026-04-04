import type { OklchColor } from "../utils/oklch";

export interface PaletteShade {
	name: string;
	color: OklchColor;
}

export interface Palette {
	id: string;
	name: string;
	nameKo: string;
	description: string;
	shades: PaletteShade[];
}

export interface PaletteCategory {
	name: string;
	nameKo: string;
	description: string;
	palettes: Palette[];
}

/** PPT-ready curated palettes — designed for immediate use in presentations */
export const paletteCategories: PaletteCategory[] = [
	{
		name: "Corporate",
		nameKo: "기업/비즈니스",
		description: "Professional tones for business presentations",
		palettes: [
			{
				id: "navy-blue",
				name: "Navy Blue",
				nameKo: "네이비 블루",
				description: "Classic corporate authority",
				shades: [
					{ name: "50", color: { l: 0.95, c: 0.02, h: 250 } },
					{ name: "100", color: { l: 0.9, c: 0.04, h: 250 } },
					{ name: "200", color: { l: 0.8, c: 0.07, h: 250 } },
					{ name: "300", color: { l: 0.7, c: 0.1, h: 250 } },
					{ name: "400", color: { l: 0.6, c: 0.13, h: 250 } },
					{ name: "500", color: { l: 0.5, c: 0.15, h: 250 } },
					{ name: "600", color: { l: 0.42, c: 0.16, h: 250 } },
					{ name: "700", color: { l: 0.35, c: 0.15, h: 250 } },
					{ name: "800", color: { l: 0.28, c: 0.12, h: 250 } },
					{ name: "900", color: { l: 0.2, c: 0.09, h: 250 } },
				],
			},
			{
				id: "slate-gray",
				name: "Slate Gray",
				nameKo: "슬레이트 그레이",
				description: "Neutral professional backbone",
				shades: [
					{ name: "50", color: { l: 0.96, c: 0.005, h: 250 } },
					{ name: "100", color: { l: 0.91, c: 0.01, h: 250 } },
					{ name: "200", color: { l: 0.82, c: 0.015, h: 250 } },
					{ name: "300", color: { l: 0.71, c: 0.02, h: 250 } },
					{ name: "400", color: { l: 0.6, c: 0.02, h: 250 } },
					{ name: "500", color: { l: 0.5, c: 0.02, h: 250 } },
					{ name: "600", color: { l: 0.42, c: 0.02, h: 250 } },
					{ name: "700", color: { l: 0.35, c: 0.015, h: 250 } },
					{ name: "800", color: { l: 0.27, c: 0.01, h: 250 } },
					{ name: "900", color: { l: 0.2, c: 0.008, h: 250 } },
				],
			},
			{
				id: "teal",
				name: "Teal",
				nameKo: "틸",
				description: "Modern corporate accent",
				shades: [
					{ name: "50", color: { l: 0.95, c: 0.03, h: 185 } },
					{ name: "100", color: { l: 0.9, c: 0.05, h: 185 } },
					{ name: "200", color: { l: 0.8, c: 0.08, h: 185 } },
					{ name: "300", color: { l: 0.7, c: 0.1, h: 185 } },
					{ name: "400", color: { l: 0.6, c: 0.11, h: 185 } },
					{ name: "500", color: { l: 0.52, c: 0.1, h: 185 } },
					{ name: "600", color: { l: 0.45, c: 0.09, h: 185 } },
					{ name: "700", color: { l: 0.37, c: 0.08, h: 185 } },
					{ name: "800", color: { l: 0.3, c: 0.06, h: 185 } },
					{ name: "900", color: { l: 0.22, c: 0.04, h: 185 } },
				],
			},
		],
	},
	{
		name: "Warm",
		nameKo: "따뜻한 톤",
		description: "Warm, approachable tones for friendly presentations",
		palettes: [
			{
				id: "coral",
				name: "Coral",
				nameKo: "코랄",
				description: "Energetic warmth",
				shades: [
					{ name: "50", color: { l: 0.95, c: 0.02, h: 25 } },
					{ name: "100", color: { l: 0.9, c: 0.04, h: 25 } },
					{ name: "200", color: { l: 0.82, c: 0.08, h: 25 } },
					{ name: "300", color: { l: 0.74, c: 0.12, h: 25 } },
					{ name: "400", color: { l: 0.66, c: 0.15, h: 25 } },
					{ name: "500", color: { l: 0.6, c: 0.16, h: 25 } },
					{ name: "600", color: { l: 0.52, c: 0.14, h: 25 } },
					{ name: "700", color: { l: 0.44, c: 0.12, h: 25 } },
					{ name: "800", color: { l: 0.35, c: 0.09, h: 25 } },
					{ name: "900", color: { l: 0.27, c: 0.06, h: 25 } },
				],
			},
			{
				id: "amber",
				name: "Amber",
				nameKo: "앰버",
				description: "Attention-grabbing gold accent",
				shades: [
					{ name: "50", color: { l: 0.96, c: 0.03, h: 85 } },
					{ name: "100", color: { l: 0.92, c: 0.06, h: 85 } },
					{ name: "200", color: { l: 0.85, c: 0.11, h: 85 } },
					{ name: "300", color: { l: 0.78, c: 0.15, h: 85 } },
					{ name: "400", color: { l: 0.72, c: 0.17, h: 85 } },
					{ name: "500", color: { l: 0.65, c: 0.16, h: 85 } },
					{ name: "600", color: { l: 0.56, c: 0.14, h: 85 } },
					{ name: "700", color: { l: 0.47, c: 0.11, h: 85 } },
					{ name: "800", color: { l: 0.38, c: 0.08, h: 85 } },
					{ name: "900", color: { l: 0.3, c: 0.06, h: 85 } },
				],
			},
			{
				id: "rose",
				name: "Rose",
				nameKo: "로즈",
				description: "Soft, elegant accent",
				shades: [
					{ name: "50", color: { l: 0.96, c: 0.015, h: 350 } },
					{ name: "100", color: { l: 0.91, c: 0.035, h: 350 } },
					{ name: "200", color: { l: 0.83, c: 0.07, h: 350 } },
					{ name: "300", color: { l: 0.75, c: 0.11, h: 350 } },
					{ name: "400", color: { l: 0.66, c: 0.14, h: 350 } },
					{ name: "500", color: { l: 0.58, c: 0.16, h: 350 } },
					{ name: "600", color: { l: 0.5, c: 0.15, h: 350 } },
					{ name: "700", color: { l: 0.42, c: 0.13, h: 350 } },
					{ name: "800", color: { l: 0.34, c: 0.1, h: 350 } },
					{ name: "900", color: { l: 0.26, c: 0.07, h: 350 } },
				],
			},
		],
	},
	{
		name: "Cool",
		nameKo: "차가운 톤",
		description: "Cool, modern tones for tech and data presentations",
		palettes: [
			{
				id: "indigo",
				name: "Indigo",
				nameKo: "인디고",
				description: "Deep tech vibes",
				shades: [
					{ name: "50", color: { l: 0.95, c: 0.02, h: 280 } },
					{ name: "100", color: { l: 0.9, c: 0.04, h: 280 } },
					{ name: "200", color: { l: 0.8, c: 0.08, h: 280 } },
					{ name: "300", color: { l: 0.7, c: 0.12, h: 280 } },
					{ name: "400", color: { l: 0.6, c: 0.15, h: 280 } },
					{ name: "500", color: { l: 0.5, c: 0.16, h: 280 } },
					{ name: "600", color: { l: 0.42, c: 0.15, h: 280 } },
					{ name: "700", color: { l: 0.35, c: 0.13, h: 280 } },
					{ name: "800", color: { l: 0.28, c: 0.1, h: 280 } },
					{ name: "900", color: { l: 0.2, c: 0.07, h: 280 } },
				],
			},
			{
				id: "sky-blue",
				name: "Sky Blue",
				nameKo: "스카이 블루",
				description: "Light, airy charts",
				shades: [
					{ name: "50", color: { l: 0.96, c: 0.02, h: 220 } },
					{ name: "100", color: { l: 0.92, c: 0.04, h: 220 } },
					{ name: "200", color: { l: 0.84, c: 0.07, h: 220 } },
					{ name: "300", color: { l: 0.75, c: 0.1, h: 220 } },
					{ name: "400", color: { l: 0.66, c: 0.12, h: 220 } },
					{ name: "500", color: { l: 0.58, c: 0.13, h: 220 } },
					{ name: "600", color: { l: 0.5, c: 0.12, h: 220 } },
					{ name: "700", color: { l: 0.42, c: 0.1, h: 220 } },
					{ name: "800", color: { l: 0.34, c: 0.08, h: 220 } },
					{ name: "900", color: { l: 0.25, c: 0.05, h: 220 } },
				],
			},
			{
				id: "mint",
				name: "Mint",
				nameKo: "민트",
				description: "Fresh, clean data accent",
				shades: [
					{ name: "50", color: { l: 0.96, c: 0.03, h: 165 } },
					{ name: "100", color: { l: 0.92, c: 0.05, h: 165 } },
					{ name: "200", color: { l: 0.84, c: 0.08, h: 165 } },
					{ name: "300", color: { l: 0.76, c: 0.1, h: 165 } },
					{ name: "400", color: { l: 0.67, c: 0.11, h: 165 } },
					{ name: "500", color: { l: 0.58, c: 0.1, h: 165 } },
					{ name: "600", color: { l: 0.5, c: 0.09, h: 165 } },
					{ name: "700", color: { l: 0.42, c: 0.07, h: 165 } },
					{ name: "800", color: { l: 0.34, c: 0.05, h: 165 } },
					{ name: "900", color: { l: 0.25, c: 0.04, h: 165 } },
				],
			},
		],
	},
	{
		name: "Earth",
		nameKo: "어스 톤",
		description: "Natural, grounded tones for warm storytelling",
		palettes: [
			{
				id: "olive",
				name: "Olive",
				nameKo: "올리브",
				description: "Natural, organic feel",
				shades: [
					{ name: "50", color: { l: 0.95, c: 0.02, h: 120 } },
					{ name: "100", color: { l: 0.9, c: 0.04, h: 120 } },
					{ name: "200", color: { l: 0.82, c: 0.07, h: 120 } },
					{ name: "300", color: { l: 0.73, c: 0.1, h: 120 } },
					{ name: "400", color: { l: 0.64, c: 0.12, h: 120 } },
					{ name: "500", color: { l: 0.55, c: 0.11, h: 120 } },
					{ name: "600", color: { l: 0.47, c: 0.1, h: 120 } },
					{ name: "700", color: { l: 0.39, c: 0.08, h: 120 } },
					{ name: "800", color: { l: 0.32, c: 0.06, h: 120 } },
					{ name: "900", color: { l: 0.24, c: 0.04, h: 120 } },
				],
			},
			{
				id: "terracotta",
				name: "Terracotta",
				nameKo: "테라코타",
				description: "Warm earth tone",
				shades: [
					{ name: "50", color: { l: 0.95, c: 0.02, h: 45 } },
					{ name: "100", color: { l: 0.9, c: 0.04, h: 45 } },
					{ name: "200", color: { l: 0.82, c: 0.07, h: 45 } },
					{ name: "300", color: { l: 0.73, c: 0.1, h: 45 } },
					{ name: "400", color: { l: 0.64, c: 0.12, h: 45 } },
					{ name: "500", color: { l: 0.56, c: 0.12, h: 45 } },
					{ name: "600", color: { l: 0.48, c: 0.1, h: 45 } },
					{ name: "700", color: { l: 0.4, c: 0.08, h: 45 } },
					{ name: "800", color: { l: 0.32, c: 0.06, h: 45 } },
					{ name: "900", color: { l: 0.25, c: 0.04, h: 45 } },
				],
			},
			{
				id: "forest",
				name: "Forest",
				nameKo: "포레스트",
				description: "Deep nature green",
				shades: [
					{ name: "50", color: { l: 0.95, c: 0.03, h: 145 } },
					{ name: "100", color: { l: 0.9, c: 0.05, h: 145 } },
					{ name: "200", color: { l: 0.82, c: 0.08, h: 145 } },
					{ name: "300", color: { l: 0.73, c: 0.11, h: 145 } },
					{ name: "400", color: { l: 0.63, c: 0.12, h: 145 } },
					{ name: "500", color: { l: 0.54, c: 0.11, h: 145 } },
					{ name: "600", color: { l: 0.46, c: 0.1, h: 145 } },
					{ name: "700", color: { l: 0.38, c: 0.08, h: 145 } },
					{ name: "800", color: { l: 0.3, c: 0.06, h: 145 } },
					{ name: "900", color: { l: 0.23, c: 0.04, h: 145 } },
				],
			},
		],
	},
];

/** Pre-built PPT theme combos — grab and use immediately */
export interface ThemeCombo {
	id: string;
	name: string;
	nameKo: string;
	description: string;
	colors: { role: string; color: OklchColor }[];
}

export const themePresets: ThemeCombo[] = [
	{
		id: "corporate-classic",
		name: "Corporate Classic",
		nameKo: "기업 클래식",
		description: "Navy + Slate + Teal accent",
		colors: [
			{ role: "Primary", color: { l: 0.35, c: 0.15, h: 250 } },
			{ role: "Secondary", color: { l: 0.5, c: 0.02, h: 250 } },
			{ role: "Accent", color: { l: 0.52, c: 0.1, h: 185 } },
			{ role: "Background", color: { l: 0.97, c: 0.003, h: 250 } },
			{ role: "Text", color: { l: 0.2, c: 0.01, h: 250 } },
			{ role: "Muted", color: { l: 0.7, c: 0.01, h: 250 } },
		],
	},
	{
		id: "warm-modern",
		name: "Warm Modern",
		nameKo: "웜 모던",
		description: "Coral + Amber + Rose",
		colors: [
			{ role: "Primary", color: { l: 0.6, c: 0.16, h: 25 } },
			{ role: "Secondary", color: { l: 0.65, c: 0.16, h: 85 } },
			{ role: "Accent", color: { l: 0.58, c: 0.16, h: 350 } },
			{ role: "Background", color: { l: 0.97, c: 0.005, h: 60 } },
			{ role: "Text", color: { l: 0.2, c: 0.02, h: 45 } },
			{ role: "Muted", color: { l: 0.7, c: 0.02, h: 45 } },
		],
	},
	{
		id: "tech-cool",
		name: "Tech Cool",
		nameKo: "테크 쿨",
		description: "Indigo + Sky Blue + Mint",
		colors: [
			{ role: "Primary", color: { l: 0.5, c: 0.16, h: 280 } },
			{ role: "Secondary", color: { l: 0.58, c: 0.13, h: 220 } },
			{ role: "Accent", color: { l: 0.58, c: 0.1, h: 165 } },
			{ role: "Background", color: { l: 0.97, c: 0.005, h: 260 } },
			{ role: "Text", color: { l: 0.18, c: 0.02, h: 280 } },
			{ role: "Muted", color: { l: 0.65, c: 0.02, h: 260 } },
		],
	},
	{
		id: "earth-natural",
		name: "Earth Natural",
		nameKo: "어스 내추럴",
		description: "Olive + Terracotta + Forest",
		colors: [
			{ role: "Primary", color: { l: 0.55, c: 0.11, h: 120 } },
			{ role: "Secondary", color: { l: 0.56, c: 0.12, h: 45 } },
			{ role: "Accent", color: { l: 0.54, c: 0.11, h: 145 } },
			{ role: "Background", color: { l: 0.97, c: 0.008, h: 100 } },
			{ role: "Text", color: { l: 0.2, c: 0.02, h: 120 } },
			{ role: "Muted", color: { l: 0.68, c: 0.02, h: 100 } },
		],
	},
	{
		id: "minimal-mono",
		name: "Minimal Mono",
		nameKo: "미니멀 모노",
		description: "Clean grayscale + single blue accent",
		colors: [
			{ role: "Primary", color: { l: 0.22, c: 0.0, h: 0 } },
			{ role: "Secondary", color: { l: 0.45, c: 0.0, h: 0 } },
			{ role: "Accent", color: { l: 0.55, c: 0.14, h: 250 } },
			{ role: "Background", color: { l: 0.99, c: 0.0, h: 0 } },
			{ role: "Text", color: { l: 0.15, c: 0.0, h: 0 } },
			{ role: "Muted", color: { l: 0.72, c: 0.0, h: 0 } },
		],
	},
	{
		id: "vibrant-pitch",
		name: "Vibrant Pitch",
		nameKo: "바이브런트 피치",
		description: "Bold colors for startup pitch decks",
		colors: [
			{ role: "Primary", color: { l: 0.55, c: 0.2, h: 265 } },
			{ role: "Secondary", color: { l: 0.65, c: 0.2, h: 330 } },
			{ role: "Accent", color: { l: 0.7, c: 0.18, h: 150 } },
			{ role: "Background", color: { l: 0.98, c: 0.003, h: 280 } },
			{ role: "Text", color: { l: 0.15, c: 0.02, h: 280 } },
			{ role: "Muted", color: { l: 0.65, c: 0.02, h: 280 } },
		],
	},
];
