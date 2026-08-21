import { BrowserRouter, Routes, Route } from 'react-router';
import HomePage from './pages/HomePage';
import SignInPage from './pages/SignInPage';
import SignUpPage from './pages/SignUpPage';
import ExplorePage from './pages/ExplorePage';
import { NavbarProvider } from './components/context/navbar-context';

function App() {
	return (
		<NavbarProvider>
			<BrowserRouter>
				<Routes>
					<Route path="/" element={<HomePage />} />
					<Route path="/explore" element={<ExplorePage />} />
					<Route path="/signin" element={<SignInPage />} />
					<Route path="/auth/signin" element={<SignInPage />} />
					<Route path="/signup" element={<SignUpPage />} />
					<Route path="/auth/signup" element={<SignUpPage />} />
				</Routes>
			</BrowserRouter>
		</NavbarProvider>
	);
}

export default App;
