import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero1 from '../components/landing-page/hero-section-1';
import Hero2 from '../components/landing-page/hero-section-2';
import Hero3 from '../components/landing-page/hero-section-3';
import Hero4 from '../components/landing-page/hero-section-4';
import Hero5 from '../components/landing-page/hero-section-5';
import Hero6 from '../components/landing-page/hero-section-6';
import Hero7 from '../components/landing-page/hero-section-7';
import Hero8 from '../components/landing-page/hero-section-8';
import { NavbarProvider } from '../components/context/navbar-context';

export default function HomePage() {
	return (
		<NavbarProvider>
			<Navbar />
			<Hero1 />
			<Hero2 />
			<Hero3 />
			<Hero4 />
			<Hero5 />
			<Hero6 />
			<Hero7 />
			<Hero8 />
			<Footer />
		</NavbarProvider>
	);
}
