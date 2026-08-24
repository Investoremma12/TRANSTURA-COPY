import { BrowserRouter, Routes, Route } from 'react-router';
import HomePage from './pages/HomePage';
import SignInPage from './pages/SignInPage';
import SignUpPage from './pages/SignUpPage';
import ExplorePage from './pages/ExplorePage';
import { NavbarProvider } from './components/context/navbar-context';
import ProductInfo from './components/explore-page/insurance/product-info';
import CheckoutDetails from './components/explore-page/checkout/checkout-details';
import PaymentDetails from './components/explore-page/checkout/payment-details';
import PaymentSuccess from './components/explore-page/checkout/payment-success';

function App() {
	return (
		<NavbarProvider>
			<BrowserRouter>
				<Routes>
					<Route path="/" element={<HomePage />} />
					<Route path="/explore" element={<ExplorePage />} />
					<Route
						path="/explore/insurance/product-info"
						element={<ProductInfo />}
					/>
					<Route path="/checkout" element={<CheckoutDetails />} />
					<Route path="/payment-details" element={<PaymentDetails />} />{' '}
					<Route path="/checkout/success" element={<PaymentSuccess />} />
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
