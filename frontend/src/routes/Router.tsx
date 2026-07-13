import { Routes, Route } from "react-router-dom";
import { Error404 } from "../errors/Error404";
import Layout from "../layout/Layout";
import { Home } from "../pages/Home";

export default function Router() {
	return (
		<Routes>
			<Route element={<Layout/>}>
				<Route path="/" element={<Home/>} />
				<Route path="/*" element={<Error404/>} />
			</Route>
		</Routes>
	);
}