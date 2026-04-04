import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "./components/Layout";
import Toast from "./components/Toast";
import "./index.css";
import ContrastCheck from "./pages/ContrastCheck";
import Converter from "./pages/Converter";
import Create from "./pages/Create";
import Home from "./pages/Home";
import Libraries from "./pages/Libraries";
import PaletteDetail from "./pages/PaletteDetail";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<BrowserRouter>
			<Routes>
				<Route element={<Layout />}>
					<Route path="/oklch-for-ppt/" element={<Home />} />
					<Route path="/oklch-for-ppt/create" element={<Create />} />
					<Route path="/oklch-for-ppt/converter" element={<Converter />} />
					<Route path="/oklch-for-ppt/contrast" element={<ContrastCheck />} />
					<Route path="/oklch-for-ppt/libraries" element={<Libraries />} />
					<Route
						path="/oklch-for-ppt/palette/:id"
						element={<PaletteDetail />}
					/>
				</Route>
			</Routes>
			<Toast />
		</BrowserRouter>
	</StrictMode>,
);
