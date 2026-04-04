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

const base = import.meta.env.BASE_URL;

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<BrowserRouter>
			<Routes>
				<Route element={<Layout />}>
					<Route path={base} element={<Home />} />
					<Route path={`${base}create`} element={<Create />} />
					<Route path={`${base}converter`} element={<Converter />} />
					<Route path={`${base}contrast`} element={<ContrastCheck />} />
					<Route path={`${base}libraries`} element={<Libraries />} />
					<Route
						path={`${base}palette/:id`}
						element={<PaletteDetail />}
					/>
				</Route>
			</Routes>
			<Toast />
		</BrowserRouter>
	</StrictMode>,
);
