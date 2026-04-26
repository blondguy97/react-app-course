import { BrowserRouter, Route, Routes } from "react-router-dom";
import { MainLayout } from "./components/MainLayout";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";

function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route element={<MainLayout></MainLayout>}>
					<Route path="/" element={<HomePage></HomePage>}></Route>
					<Route path="/main" element={<div>main component ✅</div>}></Route>
					<Route path="/forbidden" element={<div>forbidden!</div>}></Route>
					<Route path="/addquestion" element={<div>add question</div>}></Route>
					<Route path="/question/:id" element={<div>Question PAGE</div>}></Route>

					<Route path="*" element={<NotFoundPage></NotFoundPage>}></Route>
				</Route>
			</Routes>
		</BrowserRouter>
	);
}

export default App;
