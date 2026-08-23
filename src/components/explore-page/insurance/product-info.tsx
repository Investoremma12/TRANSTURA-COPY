import { useMemo, useRef, useState } from 'react';
import { useEffect } from 'react';

import { Check, ChevronRight, Search, Star } from 'lucide-react';

import { AnimatePresence, motion } from 'framer-motion';

import { NavLink, useLocation, useNavigate } from 'react-router';

import ExploreHeader from '../explore-header';
import Footer from '../../Footer';

import {
	autoInsuranceRates as rates,
	healthInsurancePlans,
	healthInsuranceRates,
	plans,
	type InsurancePlan,
} from '../../data/explore-data';

/* ========================================================= */
type ProductLocationState = {
	plan?: InsurancePlan;
	category?: 'Auto Insurance' | 'Health Insurance';
};

/* PRODUCT INFO */
/* ========================================================= */

export default function ProductInfo() {
	/* ======================================================= */
	/* GET PLAN FROM ROUTER STATE */
	/* ======================================================= */

	const location = useLocation();
	const navigate = useNavigate();

	const locationState = location.state as ProductLocationState | null;

	const plan = locationState?.plan;
	const category = locationState?.category ?? 'Auto Insurance';
	const availablePlans =
		category === 'Health Insurance' ? healthInsurancePlans : plans;
	const availableRates =
		category === 'Health Insurance' ? healthInsuranceRates : rates;

	/* ======================================================= */
	/* SELECTED RATE */
	/* ======================================================= */

	const [selectedRateId, setSelectedRateId] = useState(availableRates[0].id);

	const selectedRate =
		availableRates.find((rate) => rate.id === selectedRateId) ??
		availableRates[0];

	/* ======================================================= */
	/* SEARCH — pick a different plan from this page */
	/* ======================================================= */

	const [searchTerm, setSearchTerm] = useState('');
	const [searchFocused, setSearchFocused] = useState(false);
	const searchWrapperRef = useRef<HTMLDivElement>(null);

	const searchResults = useMemo(() => {
		const term = searchTerm.trim().toLowerCase();
		if (!term) return [];
		return availablePlans.filter((candidate) =>
			candidate.name.toLowerCase().includes(term),
		);
	}, [availablePlans, searchTerm]);

	const showDropdown = searchFocused && searchTerm.trim().length > 0;

	// Close the dropdown when clicking outside the search bar
	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				searchWrapperRef.current &&
				!searchWrapperRef.current.contains(event.target as Node)
			) {
				setSearchFocused(false);
			}
		};

		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, []);

	const handleSelectPlan = (nextPlan: InsurancePlan) => {
		setSearchTerm('');
		setSearchFocused(false);
		setSelectedRateId(availableRates[0].id);

		// Re-navigate to the same route with the newly picked plan in state,
		// so the page re-renders as if you'd clicked "Choose plan" on it.
		navigate('/explore/insurance/product-info', {
			state: { plan: nextPlan, category },
			replace: true,
		});
	};

	/* ======================================================= */
	/* NO PLAN */
	/* ======================================================= */

	if (!plan) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-white px-6">
				<div className="max-w-md text-center">
					<div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF3C4]">
						<Search size={28} className="text-[#D7B500]" />
					</div>

					<h1 className="mt-5 text-2xl font-bold text-black">
						Insurance plan not found
					</h1>

					<p className="mt-3 text-sm leading-6 text-gray-500">
						Please go back to the insurance section and select an insurance plan
						before viewing its details.
					</p>

					<NavLink
						to="/explore"
						className="mt-6 inline-flex rounded-lg border-2 border-black bg-[#FED700] px-6 py-3 text-sm font-bold text-black transition-transform hover:-translate-y-0.5"
					>
						Back to Explore
					</NavLink>
				</div>
			</div>
		);
	}

	/* ======================================================= */
	/* PAGE */
	/* ======================================================= */

	return (
		<>
			<ExploreHeader background="white" />

			<main className="bg-white">
				{/* ================================================= */}
				{/* BREADCRUMB + SEARCH */}
				{/* ================================================= */}

				<div className="flex flex-col gap-4 border-b border-gray-100 bg-[#F9FAFB] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
					<nav className="flex flex-wrap items-center gap-2 text-sm font-medium text-gray-600">
						<span>All Categories</span>

						<ChevronRight size={14} />

						<span>{category}</span>

						<ChevronRight size={14} />

						<span className="font-bold text-black">{plan.name}</span>
					</nav>

					<div ref={searchWrapperRef} className="relative sm:w-72">
						<div className="flex items-center gap-2 border-b border-gray-300 pb-1">
							<Search size={18} className="text-[#FED700]" />

							<input
								type="text"
								value={searchTerm}
								onChange={(event) => setSearchTerm(event.target.value)}
								onFocus={() => setSearchFocused(true)}
								placeholder="Search for another plan..."
								className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
							/>
						</div>

						{/* SEARCH RESULTS DROPDOWN */}
						<AnimatePresence>
							{showDropdown && (
								<motion.div
									initial={{ opacity: 0, y: -8 }}
									animate={{ opacity: 1, y: 0 }}
									exit={{ opacity: 0, y: -8 }}
									transition={{ duration: 0.15 }}
									className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-[0_12px_30px_rgba(0,0,0,0.12)]"
								>
									{searchResults.length > 0 ? (
										<ul className="max-h-72 overflow-y-auto">
											{searchResults.map((result) => (
												<li key={result.id}>
													<button
														type="button"
														onClick={() => handleSelectPlan(result)}
														className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-[#FFF3C4]"
													>
														<div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#F9FAFB]">
															<img
																src={result.logo}
																alt={result.name}
																className="h-6 w-6 object-contain"
															/>
														</div>

														<div className="min-w-0">
															<p className="truncate text-sm font-semibold text-black">
																{result.name}
															</p>
									<p className="text-xs text-gray-500">
										{'rate' in result
											? `${result.rate} ${result.rateLabel}`
											: `${result.price} ${result.priceUnit}`}
									</p>
														</div>
													</button>
												</li>
											))}
										</ul>
									) : (
										<p className="px-4 py-4 text-sm text-gray-500">
											No plans match "{searchTerm}"
										</p>
									)}
								</motion.div>
							)}
						</AnimatePresence>
					</div>
				</div>

				{/* ================================================= */}
				{/* MAIN CONTAINER */}
				{/* ================================================= */}

				<div className="mx-auto max-w-350 px-4 py-8 sm:px-6 lg:px-8">
					{/* ================================================= */}
					{/* PRODUCT HEADER CARD */}
					{/* ================================================= */}

					<div className="flex flex-col gap-6 rounded-xl border border-gray-200 p-6 sm:flex-row sm:items-center sm:justify-between">
						{/* PRODUCT INFO */}
						<div className="flex items-center gap-4">
							<div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-[#F9FAFB]">
								<img
									src={plan.logo}
									alt={plan.name}
									className="h-12 w-12 object-contain"
								/>
							</div>

							<div>
								<h1 className="text-lg font-bold text-black">{plan.name}</h1>

								{/* STARS */}
								<div className="mt-1 flex items-center gap-1">
									{Array.from({
										length: 5,
									}).map((_, i) => (
										<Star
											key={i}
											size={16}
											className="fill-[#F59E0B] text-[#F59E0B]"
										/>
									))}
								</div>

								{category === 'Health Insurance' && (
									<button
										type="button"
										className="mt-2 text-sm font-medium text-[#00A651] underline underline-offset-2 hover:text-[#00834a]"
									>
										View list of hospitals
									</button>
								)}
							</div>
						</div>

						{/* REVIEW BUTTON */}
						<button
							type="button"
							className="rounded-lg bg-[#00A651] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#00834a]"
						>
							Write a review
						</button>
					</div>

					{/* ================================================= */}
					{/* RATES + FEATURES */}
					{/* ================================================= */}

					<div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2">
						{/* ================================================= */}
						{/* PREMIUM RATES */}
						{/* ================================================= */}

						<div>
							<h2 className="mb-6 text-center text-2xl font-bold text-black lg:text-left">
								Premium rates
							</h2>

							<div className="space-y-4">
								{availableRates.map((rate) => {
									const active = rate.id === selectedRateId;

									return (
										<button
											key={rate.id}
											type="button"
											onClick={() => setSelectedRateId(rate.id)}
											className={`flex w-full items-center justify-between gap-4 rounded-xl border-2 p-5 text-left transition-all ${
												active
													? 'border-black bg-[#FED700]'
													: 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
											}`}
										>
											{/* LEFT */}
											<div className="flex min-w-0 items-center gap-4">
												{/* RADIO */}
												<span
													className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
														active ? 'border-black' : 'border-gray-300'
													}`}
												>
													{active && (
														<span className="h-2.5 w-2.5 rounded-full bg-black" />
													)}
												</span>

												{/* NAME */}
												<div className="min-w-0">
													<p className="font-bold text-black">{rate.label}</p>

													{rate.badge && (
														<span
															className={`mt-1 inline-block rounded px-2 py-0.5 text-xs font-medium ${
																rate.badgeClassName ?? 'bg-gray-700 text-white'
															}`}
														>
															{rate.badge}
														</span>
													)}
												</div>
											</div>

											{/* PRICE */}
											<p className="shrink-0 text-right text-xl font-bold text-black sm:text-2xl">
												{rate.price}{' '}
												<span className="text-xs font-normal text-gray-500 sm:text-sm">
													{rate.priceUnit}
												</span>
											</p>
										</button>
									);
								})}
							</div>
						</div>

						{/* ================================================= */}
						{/* COVER FEATURES */}
						{/* ================================================= */}

						<div>
							<h2 className="mb-6 text-center text-2xl font-bold text-black lg:text-left">
								{category === 'Health Insurance'
									? 'What is covered?'
									: 'Cover features'}
							</h2>

							<div className="rounded-xl bg-[#FEF3C7] p-6 sm:p-8">
								<AnimatePresence mode="wait">
									<motion.ul
										key={selectedRate.id}
										initial={{
											opacity: 0,
											y: 10,
										}}
										animate={{
											opacity: 1,
											y: 0,
										}}
										exit={{
											opacity: 0,
											y: -10,
										}}
										transition={{
											duration: 0.25,
										}}
										className="space-y-5"
									>
										{selectedRate.features.map((feature, index) => (
											<li
												key={`${selectedRate.id}-${index}`}
												className="flex items-start gap-3"
											>
												{/* CHECK ICON */}
												<span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-500">
													<Check
														size={12}
														className="text-white"
														strokeWidth={3}
													/>
												</span>

												{/* FEATURE TEXT */}
												<div className="text-sm text-black sm:text-base">
													{feature.primary}

													{/* INLINE SECONDARY */}
													{feature.secondary && feature.inline && (
														<>
															{' '}
															-{' '}
															<span className="font-bold">
																{feature.secondary}
															</span>
														</>
													)}

													{/* SECONDARY ON NEW LINE */}
													{feature.secondary && !feature.inline && (
														<>
															<br />

															<span className="font-bold">
																{feature.secondary}
															</span>
														</>
													)}

													{feature.items && (
														<ul className="mt-1 list-disc space-y-1 pl-5">
															{feature.items.map((item) => (
																<li key={item}>{item}</li>
															))}
														</ul>
													)}
												</div>
											</li>
										))}
									</motion.ul>
								</AnimatePresence>
							</div>
						</div>
					</div>

					{/* ================================================= */}
					{/* ACTIONS */}
					{/* ================================================= */}

					<div className="mt-10 flex items-center justify-center gap-6">
						<NavLink
							to="/explore"
							className="text-sm font-bold text-black transition-colors hover:text-gray-600"
						>
							Cancel
						</NavLink>

						<NavLink
							to="/checkout"
							state={{
								plan,
								rate: selectedRate,
								category,
							}}
							className="rounded-lg border-2 border-black bg-[#FED700] px-10 py-3 text-sm font-bold text-black transition-transform hover:-translate-y-0.5"
						>
							Buy now
						</NavLink>
					</div>

					{/* ================================================= */}
					{/* CUSTOMER REVIEWS */}
					{/* ================================================= */}

					<div className="mt-16 flex items-center gap-4">
						<div className="h-px flex-1 bg-gray-200" />

						<h2 className="shrink-0 text-sm font-bold text-gray-500">
							Customer reviews
						</h2>

						<div className="h-px flex-1 bg-gray-200" />
					</div>
				</div>
			</main>

			<Footer />
		</>
	);
}
