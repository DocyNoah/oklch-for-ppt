import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
	base: "/oklch-for-ppt/",
	plugins: [react()],
});
