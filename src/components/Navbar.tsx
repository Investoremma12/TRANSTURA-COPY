import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { Menu, Search, X } from 'lucide-react';
import { NavLink } from 'react-router';
import { useEffect, useState } from 'react';

import Button from './ui/button';
import { useNavbarContext } from './context/use-navbar-context';

import blackLogo from '../assets/logos/transtura-black-logo.svg';
import whiteLogo from '../assets/logos/transtura-white-logo.svg';

type NavbarProps = {
	variant?: 'light' | 'dark';
	mobileOverlay?: boolean;
};

const mobileMenuVariants: Variants = {
	closed: {
		x: '-100%',
		transition: {
			duration: 0.3,
			ease: [0.4, 0, 1, 1],
		},
	},
	open: {
		x: 0,
		transition: {
			duration: 0.4,
			ease: [0, 0, 0.2, 1],
			staggerChildren: 0.08,
			delayChildren: 0.15,
		},
	},
};

const linkVariants = {
	closed: {
		opacity: 0,
		x: -20,
	},
	open: {
		opacity: 1,
		x: 0,
		transition: {
			duration: 0.3,
		},
	},
};

const navLinks = [
	{
		name: 'Explore',
		to: '/auth/signup',
	},
	{
		name: 'Partners',
		to: '#',
	},
	{
		name: 'Claims',
		to: '#',
	},
	{
		name: 'Support',
		to: '#',
	},
];

export default function Navbar({
	variant,
	mobileOverlay = true,
}: NavbarProps) {
	const { currentHero } = useNavbarContext();
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	const isLight =
		variant === 'light'
			? true
			: variant === 'dark'
				? false
				: currentHero !== 0;

	// Lock body scroll when mobile menu is open
	useEffect(() => {
		if (isMenuOpen) {
			document.body.style.overflow = 'hidden';
		} else {
			document.body.style.overflow = '';
		}

		return () => {
			document.body.style.overflow = '';
		};
	}, [isMenuOpen]);

	// Close menu with Escape key
	useEffect(() => {
		const handleEscape = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				setIsMenuOpen(false);
			}
		};

		document.addEventListener('keydown', handleEscape);

		return () => {
			document.removeEventListener('keydown', handleEscape);
		};
	}, []);

	const closeMenu = () => {
		setIsMenuOpen(false);
	};

	return (
		<>
			{/* ===================================================== */}
			{/* MOBILE / SMALL SCREEN */}
			{/* ===================================================== */}

			{mobileOverlay ? (
				<header className="lg:hidden absolute left-0 top-0 z-50 w-full">
					<div className="flex justify-between items-center p-4">
						<button
							type="button"
							onClick={() => setIsMenuOpen(true)}
							aria-label="Open navigation menu"
							className={`flex items-center justify-center ${
								isLight ? 'text-white' : 'text-black'
							}`}
						>
							<Menu size={24} strokeWidth={2} />
						</button>

						<img
							src={isLight ? whiteLogo : blackLogo}
							alt="Transtura Logo"
							className="h-6"
						/>

						<button
							type="button"
							aria-label="Search"
							className="flex items-center justify-center text-[#FED700]"
						>
							<Search size={22} strokeWidth={2} />
						</button>
					</div>
				</header>
			) : (
				<header className="lg:hidden flex justify-between items-center p-4 mb-4 bg-white">
					<button
						type="button"
						onClick={() => setIsMenuOpen(true)}
						aria-label="Open navigation menu"
					>
						<Menu size={24} />
					</button>

					<img
						src={blackLogo}
						alt="Transtura Logo"
						className="h-6"
					/>

					<button
						type="button"
						aria-label="Search"
						className="text-[#FED700]"
					>
						<Search size={22} />
					</button>
				</header>
			)}

			{/* ===================================================== */}
			{/* MOBILE MENU */}
			{/* ===================================================== */}

			<AnimatePresence>
				{isMenuOpen && (
					<>
						{/* Backdrop */}
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							transition={{ duration: 0.25 }}
							onClick={closeMenu}
							className="lg:hidden fixed inset-0 z-60 bg-black/50 backdrop-blur-[2px]"
						/>

						{/* Drawer */}
						<motion.aside
							initial="closed"
							animate="open"
							exit="closed"
							variants={mobileMenuVariants}
							className="lg:hidden fixed left-0 top-0 bottom-0 z-70 w-[82%] max-w-95 bg-white shadow-2xl"
						>
							<div className="flex h-full flex-col">
								{/* Drawer Header */}
								<div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
									<img
										src={blackLogo}
										alt="Transtura Logo"
										className="h-6"
									/>

									<button
										type="button"
										onClick={closeMenu}
										aria-label="Close navigation menu"
										className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 transition-colors hover:bg-gray-200"
									>
										<X size={22} />
									</button>
								</div>

								{/* Navigation Links */}
								<motion.nav
									variants={mobileMenuVariants}
									className="flex flex-1 flex-col px-6 pt-8"
								>
									<p className="mb-5 text-xs font-semibold uppercase tracking-[0.15em] text-gray-400">
										Menu
									</p>

									<div className="flex flex-col">
										{navLinks.map((link) => (
											<motion.div
												key={link.name}
												variants={linkVariants}
											>
												{link.to === '#' ? (
													<button
														type="button"
														onClick={closeMenu}
														className="flex w-full items-center border-b border-gray-100 py-5 text-left text-xl font-medium text-black transition-colors hover:text-[#FED700]"
													>
														{link.name}
													</button>
												) : (
													<NavLink
														to={link.to}
														onClick={closeMenu}
														className={({ isActive }) =>
															`flex items-center border-b border-gray-100 py-5 text-xl font-medium transition-colors ${
																isActive
																	? 'text-[#FED700]'
																	: 'text-black hover:text-[#FED700]'
															}`
														}
													>
														{link.name}
													</NavLink>
												)}
											</motion.div>
										))}
									</div>

									{/* Authentication */}
									<div className="mt-8 flex flex-col gap-4">
										<motion.div variants={linkVariants}>
											<NavLink
												to="/auth/signin"
												onClick={closeMenu}
												className="block w-full rounded-full border border-black py-3.5 text-center font-medium text-black transition-colors hover:bg-black hover:text-white"
											>
												Sign in
											</NavLink>
										</motion.div>

										<motion.div variants={linkVariants}>
											<NavLink
												to="/auth/signup"
												onClick={closeMenu}
												className="block"
											>
												<Button className="w-full py-3.5 text-black">
													Sign up
												</Button>
											</NavLink>
										</motion.div>
									</div>
								</motion.nav>

								{/* Drawer Footer */}
								<div className="border-t border-gray-100 px-6 py-5">
									<p className="text-sm text-gray-400">
										© {new Date().getFullYear()} Transtura
									</p>
								</div>
							</div>
						</motion.aside>
					</>
				)}
			</AnimatePresence>

			{/* ===================================================== */}
			{/* DESKTOP / LARGE SCREEN */}
			{/* ===================================================== */}

			<nav className="hidden lg:flex items-center justify-between py-4 px-6 font-arial absolute left-0 top-0 z-50 w-full">
				<div>
					<NavLink to="/">
						<img
							alt="Transtura logo"
							src={isLight ? whiteLogo : blackLogo}
							width={129}
							height={25}
							className="cursor-pointer"
						/>
					</NavLink>
				</div>

				<div
					className={`flex gap-6 items-center font-medium ${
						isLight ? 'text-white' : 'text-black'
					}`}
				>
					{/* Explore now goes to Sign Up */}
					<NavLink
						to="/auth/signup"
						className="cursor-pointer hover:text-blue-700"
					>
						Explore
					</NavLink>

					<p className="hover:text-blue-700 cursor-pointer">
						Partners
					</p>

					<p className="hover:text-blue-700 cursor-pointer">
						Claims
					</p>

					<p className="hover:text-blue-700 cursor-pointer">
						Support
					</p>

					<NavLink to="/auth/signin">
						<p className="hover:text-blue-700 cursor-pointer">
							Sign in
						</p>
					</NavLink>

					<NavLink to="/auth/signup">
						<Button className="text-black cursor-pointer">
							Sign up
						</Button>
					</NavLink>
				</div>
			</nav>
		</>
	);
}