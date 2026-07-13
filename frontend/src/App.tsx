import Router from "./routes/Router";
import { ToastContainer } from "react-toastify";

export default function App() {
	return (
		<>
			<ToastContainer theme="dark" autoClose={1000} />
			<Router />
		</>
	);
}
