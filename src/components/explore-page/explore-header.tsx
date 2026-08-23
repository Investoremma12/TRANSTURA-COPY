import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, Search, ShoppingCart, X } from 'lucide-react';
import { NavLink } from 'react-router';

import blackLogo from '../../assets/logos/transtura-black-logo.svg';

type ExploreHeaderProps = {
	onSearch?: () => void;
	background?: 'white' | 'gray';
};

const navItems = [
	{
		label: 'Explore',
		to: '/explore',
	},
	{
		label: 'Partners',
		to: '/explore',
	},
	{
		label: 'Claims',
		to: '/explore',
	},
	{
		label: 'Support',
		to: '/explore',
	},
];

export default function ExploreHeader({
	onSearch,
	background = 'gray',
}: ExploreHeaderProps) {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

	/* ========================================= */
	/* LOCK BODY SCROLL WHEN MENU IS OPEN */
	/* ========================================= */

	useEffect(() => {
		if (mobileMenuOpen) {
			document.body.style.overflow = 'hidden';
		} else {
			document.body.style.overflow = '';
		}

		return () => {
			document.body.style.overflow = '';
		};
	}, [mobileMenuOpen]);

	/* ========================================= */
	/* ESCAPE KEY */
	/* ========================================= */

	useEffect(() => {
		const handleEscape = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				setMobileMenuOpen(false);
			}
		};

		window.addEventListener('keydown', handleEscape);

		return () => {
			window.removeEventListener('keydown', handleEscape);
		};
	}, []);

	return (
		<>
			<header
				className={`sticky top-0 z-80 w-full ${
					background === 'white' ? 'bg-white' : 'bg-[#F9FAFB]'
				}`}
			>
				{/* ================================================= */}
				{/* DESKTOP HEADER */}
				{/* ================================================= */}

				<div className="hidden h-18.25 items-center justify-between px-8 lg:flex xl:px-10">
					{/* LOGO */}

					<NavLink to="/" className="flex shrink-0 items-center">
						<img src={blackLogo} alt="Transtura" className="h-6.25 w-auto" />
					</NavLink>

					{/* NAVIGATION */}

					<nav className="flex h-full items-center">
						{navItems.map((item) => (
							<NavLink
								key={item.label}
								to={item.to}
								className={({ isActive }) =>
									`relative mx-4 flex h-full items-center text-[13px] font-semibold transition-colors ${
										isActive && item.label === 'Explore'
											? 'text-[#E4C200]'
											: 'text-[#111827] hover:text-[#E4C200]'
									}`
								}
							>
								{item.label}

								{item.label === 'Explore' && (
									<span className="absolute bottom-0 left-0 h-0.5 w-full bg-[#FED700]" />
								)}
							</NavLink>
						))}

						{/* DROPDOWN */}

						<button
							type="button"
							aria-label="More options"
							className="mx-3 flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-[#FFF8D8]"
						>
							<ChevronDown size={16} strokeWidth={2.5} />
						</button>

						{/* PROFILE */}

						<button
							type="button"
							aria-label="Profile"
							className="ml-2 flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-[#D8D5C4]"
						>
							<div className="flex h-full w-full items-center justify-center text-[11px] font-bold text-[#55523D]">
								T
							</div>
						</button>

						{/* CART */}

						<button
							type="button"
							aria-label="Shopping cart"
							className="ml-4 flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-[#FFF8D8]"
						>
							<ShoppingCart size={19} strokeWidth={2} />
						</button>
					</nav>
				</div>

				{/* ================================================= */}
				{/* MOBILE HEADER */}
				{/* ================================================= */}

				<div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:hidden">
					{/* MENU */}

					<button
						type="button"
						onClick={() => setMobileMenuOpen(true)}
						aria-label="Open navigation menu"
						className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-gray-100 active:scale-95"
					>
						<Menu size={23} strokeWidth={2} />
					</button>

					{/* LOGO */}

					<NavLink to="/" className="absolute left-1/2 -translate-x-1/2">
						<img src={blackLogo} alt="Transtura" className="h-5.75 w-auto" />
					</NavLink>

					{/* SEARCH */}

					<button
						type="button"
						onClick={onSearch}
						aria-label="Search"
						className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-[#FFF8D8] active:scale-95"
					>
						<Search size={21} strokeWidth={2} className="text-[#E4C200]" />
					</button>
				</div>
			</header>

			{/* ================================================= */}
			{/* MOBILE DRAWER */}
			{/* ================================================= */}

			<AnimatePresence>
				{mobileMenuOpen && (
					<>
						{/* BACKDROP */}

						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							transition={{
								duration: 0.2,
							}}
							onClick={() => setMobileMenuOpen(false)}
							className="fixed inset-0 z-90 bg-black/40 backdrop-blur-[2px]"
						/>

						{/* DRAWER */}

						<motion.aside
							initial={{ x: '-100%' }}
							animate={{ x: 0 }}
							exit={{ x: '-100%' }}
							transition={{
								type: 'spring',
								stiffness: 300,
								damping: 30,
							}}
							className="fixed left-0 top-0 z-100 flex h-dvh w-[86%] max-w-92.5 flex-col bg-white shadow-2xl"
						>
							{/* DRAWER TOP */}

							<div className="flex h-17.5 shrink-0 items-center justify-between border-b border-gray-100 px-5">
								<NavLink to="/" onClick={() => setMobileMenuOpen(false)}>
									<img src={blackLogo} alt="Transtura" className="h-6 w-auto" />
								</NavLink>

								<button
									type="button"
									onClick={() => setMobileMenuOpen(false)}
									aria-label="Close menu"
									className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 transition-colors hover:bg-gray-200 active:scale-95"
								>
									<X size={20} />
								</button>
							</div>

							{/* NAVIGATION */}

							<nav className="flex-1 overflow-y-auto px-5 py-5">
								<div className="space-y-1">
									{navItems.map((item, index) => (
										<motion.div
											key={item.label}
											initial={{
												opacity: 0,
												x: -20,
											}}
											animate={{
												opacity: 1,
												x: 0,
											}}
											transition={{
												delay: 0.08 * index,
											}}
										>
											<NavLink
												to={item.to}
												onClick={() => setMobileMenuOpen(false)}
												className={({ isActive }) =>
													`flex items-center justify-between border-b border-gray-100 py-5 text-[16px] font-semibold ${
														isActive && item.label === 'Explore'
															? 'text-[#D2B400]'
															: 'text-[#111827]'
													}`
												}
											>
												<span>{item.label}</span>

												<span className="text-lg text-gray-400">→</span>
											</NavLink>
										</motion.div>
									))}

									{/* ACCOUNT */}

									<motion.button
										type="button"
										initial={{
											opacity: 0,
											x: -20,
										}}
										animate={{
											opacity: 1,
											x: 0,
										}}
										transition={{
											delay: 0.35,
										}}
										className="flex w-full items-center justify-between border-b border-gray-100 py-5 text-left text-[16px] font-semibold"
									>
										<span>Account</span>

										<ChevronDown size={18} />
									</motion.button>
								</div>
							</nav>

							{/* DRAWER FOOTER */}

							<motion.div
								initial={{
									opacity: 0,
									y: 20,
								}}
								animate={{
									opacity: 1,
									y: 0,
								}}
								transition={{
									delay: 0.4,
								}}
								className="shrink-0 border-t border-gray-100 p-5"
							>
								<NavLink
									to="/auth/signup"
									onClick={() => setMobileMenuOpen(false)}
									className="block w-full rounded-lg bg-[#FED700] py-3.5 text-center text-sm font-bold text-black transition-transform active:scale-[0.98]"
								>
									Create account
								</NavLink>

								<NavLink
									to="/auth/signin"
									onClick={() => setMobileMenuOpen(false)}
									className="mt-3 block w-full rounded-lg border border-gray-200 py-3.5 text-center text-sm font-semibold text-[#111827] transition-colors hover:bg-gray-50"
								>
									Sign in
								</NavLink>
							</motion.div>
						</motion.aside>
					</>
				)}
			</AnimatePresence>
		</>
	);
}
