import { useMemo, useState } from 'react';
import {
	ArrowRight,
	Check,
	ChevronLeft,
	ChevronRight,
	Filter,
	Search,
	X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { NavLink } from 'react-router';
import ExploreHeader from './explore-header';
import AutoInsurance from './insurance/auto-insurance';
import HealthInsurance from './insurance/health-insurance';
import filterIcon from '../../assets/icons/filter.svg';

import {
	categories,
	filterGroups,
	products,
	sections,
	suvImage,
	type Product,
	type ProductCategory,
} from '../data/explore-data';

export default function ExplorePage() {
	/* ===================================================== */
	/* STATE */
	/* ===================================================== */

	const [activeCategory, setActiveCategory] = useState('All Categories');

	const [searchOpen, setSearchOpen] = useState(false);

	const [searchTerm, setSearchTerm] = useState('');

	const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

	const [selectedFilters, setSelectedFilters] = useState<string[]>([]);

	const [page, setPage] = useState(1);

	/* ===================================================== */
	/* FILTER TOGGLE */
	/* ===================================================== */

	const toggleFilter = (filter: string) => {
		setSelectedFilters((current) =>
			current.includes(filter)
				? current.filter((item) => item !== filter)
				: [...current, filter],
		);
	};

	/* ===================================================== */
	/* FILTER PRODUCTS */
	/* ===================================================== */

	const filteredProducts = useMemo(() => {
		let result = products;

		/* CATEGORY */

		if (activeCategory !== 'All Categories') {
			const categoryMap: Record<string, ProductCategory> = {
				'Documents Renewals': 'Documents Renewal',
				'Register your vehicle': 'Vehicle Registration',
			};

			const category = categoryMap[activeCategory] ?? activeCategory;

			result = result.filter((product) => product.category === category);
		}

		/* SEARCH */

		if (searchTerm.trim()) {
			const search = searchTerm.toLowerCase();

			result = result.filter(
				(product) =>
					product.title.toLowerCase().includes(search) ||
					product.category.toLowerCase().includes(search) ||
					product.subtitle?.toLowerCase().includes(search),
			);
		}

		return result;
	}, [activeCategory, searchTerm]);

	/* ===================================================== */
	/* PRODUCTS FOR SECTION */
	/* ===================================================== */

	const getProductsForSection = (section: ProductCategory) => {
		if (activeCategory !== 'All Categories') {
			return filteredProducts;
		}

		return filteredProducts.filter((product) => product.category === section);
	};

	/* ===================================================== */
	/* SEARCH HANDLER */
	/* ===================================================== */

	const openSearch = () => {
		setSearchOpen(true);

		setTimeout(() => {
			document.getElementById('explore-search-input')?.focus();
		}, 150);
	};

	/* ===================================================== */
	/* CATEGORY HANDLER */
	/* ===================================================== */

	const handleCategoryChange = (category: string) => {
		setActiveCategory(category);
		setPage(1);
	};

	const selectedCategoryContent = {
		'Auto Insurance': <AutoInsurance />,
		'Health Insurance': <HealthInsurance />,
	}[activeCategory];

	/* ===================================================== */
	/* RENDER */
	/* ===================================================== */

	return (
		<div className="min-h-screen bg-white font-sans text-[#111827]">
			{/* ================================================= */}
			{/* HEADER */}
			{/* ================================================= */}

			<ExploreHeader onSearch={openSearch} />

			{/* ================================================= */}
			{/* MAIN PAGE LAYOUT */}
			{/* ================================================= */}

			<div className="flex items-stretch">
				{/* ================================================= */}
				{/* DESKTOP SIDEBAR */}
				{/* ================================================= */}

				<aside className="hidden w-62.5 shrink-0 self-stretch bg-[#F9FAFB] px-6 py-6 lg:block">
					<FilterContent
						selectedFilters={selectedFilters}
						toggleFilter={toggleFilter}
					/>

					{/* ================================================= */}
					{/* REGISTER VEHICLE CTA */}
					{/* ================================================= */}

					<div className="relative mt-8 overflow-hidden rounded-xl bg-[#FED700] p-4">
						{/* Decorative shape */}

						<div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#FFE84F]" />

						<div className="absolute -bottom-16 -left-16 h-32 w-32 rounded-full bg-[#F9CE00]" />

						{/* Heading */}

						<h3 className="relative z-10 max-w-41.25 text-xl font-extrabold leading-tight text-black">
							Register your new vehicle in a smart way
						</h3>

						{/* Vehicle */}

						<img
							src={suvImage}
							alt="Register vehicle"
							className="relative z-10 mt-4 w-full object-contain"
						/>

						{/* Button */}

						<NavLink
							to="/auth/signup"
							className="relative z-10 mt-2 inline-block rounded-md bg-white px-3 py-2 text-xs font-bold text-black shadow-sm transition-transform hover:scale-105"
						>
							Register now
						</NavLink>
					</div>
				</aside>

				{/* ================================================= */}
				{/* MAIN CONTENT */}
				{/* ================================================= */}

				<main className="min-w-0 flex-1">
					<div className="">
						<div className="mx-auto flex w-full max-w-350 items-center gap-3 overflow-x-auto px-4 pt-6 sm:px-6 lg:px-8">
							<button
								type="button"
								onClick={() => setMobileFiltersOpen(true)}
								className="flex shrink-0 items-center gap-2 rounded-lg bg-[#FFF3C4] px-4 py-2.5 text-sm font-medium text-[#111827] transition-colors hover:bg-[#FFE994] lg:hidden"
							>
								<Filter size={16} />
								<span>All Filters</span>
							</button>

							{categories.map((category) => {
								const active = activeCategory === category;

								return (
									<button
										key={category}
										type="button"
										onClick={() => handleCategoryChange(category)}
										className={`shrink-0 rounded-md px-4 py-2.5 text-sm transition-all ${
											active
												? 'bg-[#FED700] text-black shadow-sm font-bold'
												: 'bg-[#FFF3C4] text-black hover:bg-[#FFE994] font-medium cursor-pointer'
										}`}
									>
										{category}
									</button>
								);
							})}

							<div className="ml-auto shrink-0">
								<AnimatePresence mode="wait">
									{searchOpen ? (
										<motion.div
											initial={{ width: 0, opacity: 0 }}
											animate={{ width: 230, opacity: 1 }}
											exit={{ width: 0, opacity: 0 }}
											transition={{ duration: 0.25 }}
											className="flex items-center overflow-hidden rounded-lg border border-gray-200 bg-white"
										>
											<Search
												size={18}
												className="ml-3 shrink-0 text-gray-400"
											/>
											<input
												id="explore-search-input"
												value={searchTerm}
												onChange={(e) => setSearchTerm(e.target.value)}
												placeholder="Search..."
												className="w-full min-w-0 px-3 py-2.5 text-sm outline-none"
											/>
											<button
												type="button"
												onClick={() => {
													setSearchTerm('');
													setSearchOpen(false);
												}}
												className="mr-2 shrink-0 text-gray-400 transition-colors hover:text-black"
												aria-label="Close search"
											>
												<X size={16} />
											</button>
										</motion.div>
									) : (
										<button
											type="button"
											onClick={openSearch}
											className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-[#FFF3C4]"
											aria-label="Search"
										>
											<Search size={23} className="text-[#FED700]" />
										</button>
									)}
								</AnimatePresence>
							</div>
						</div>
					</div>
					<div className="mx-auto w-full max-w-300 px-4 py-7 sm:px-6 lg:px-8">
						{/* ================================================= */}
						{/* ALL CATEGORIES */}
						{/* ================================================= */}

						{activeCategory === 'All Categories' ? (
							<>
								{sections.map((section) => {
									const sectionProducts = getProductsForSection(section);

									if (sectionProducts.length === 0) {
										return null;
									}

									return (
										<ProductSection
											key={section}
											title={section}
											products={sectionProducts}
											onCategorySelect={handleCategoryChange}
										/>
									);
								})}
							</>
						) : (
							(selectedCategoryContent ?? (
								<ProductSection
									title={activeCategory}
									products={filteredProducts}
									onCategorySelect={handleCategoryChange}
								/>
							))
						)}

						{/* ================================================= */}
						{/* NO RESULTS */}
						{/* ================================================= */}

						{filteredProducts.length === 0 && (
							<div className="flex min-h-100 flex-col items-center justify-center text-center">
								<div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF3C4]">
									<Search size={28} className="text-[#D7B500]" />
								</div>

								<h2 className="text-xl font-bold">No results found</h2>

								<p className="mt-2 max-w-md text-sm leading-6 text-gray-500">
									Try searching for something else or change your selected
									category.
								</p>

								<button
									type="button"
									onClick={() => {
										setSearchTerm('');
										setActiveCategory('All Categories');
									}}
									className="mt-5 rounded-lg bg-[#FED700] px-5 py-2.5 text-sm font-bold text-black"
								>
									Clear search
								</button>
							</div>
						)}

						{/* ================================================= */}
						{/* PAGINATION */}
						{/* ================================================= */}

						<Pagination page={page} setPage={setPage} />
					</div>
				</main>
			</div>

			{/* ================================================= */}
			{/* MOBILE FILTER DRAWER */}
			{/* ================================================= */}

			<AnimatePresence>
				{mobileFiltersOpen && (
					<>
						{/* BACKDROP */}

						<motion.div
							initial={{
								opacity: 0,
							}}
							animate={{
								opacity: 1,
							}}
							exit={{
								opacity: 0,
							}}
							onClick={() => setMobileFiltersOpen(false)}
							className="fixed inset-0 z-90 bg-black/50 backdrop-blur-sm"
						/>

						{/* DRAWER */}

						<motion.aside
							initial={{
								x: '-100%',
							}}
							animate={{
								x: 0,
							}}
							exit={{
								x: '-100%',
							}}
							transition={{
								type: 'spring',
								stiffness: 300,
								damping: 30,
							}}
							className="fixed left-0 top-0 z-100 flex h-dvh w-[88%] max-w-92.5 flex-col bg-white shadow-2xl"
						>
							{/* HEADER */}

							<div className="flex shrink-0 items-center justify-between border-b border-gray-100 px-5 py-5">
								<div>
									<h2 className="text-xl font-bold">Filters</h2>

									<p className="mt-1 text-sm text-gray-500">
										Refine your results
									</p>
								</div>

								<button
									type="button"
									onClick={() => setMobileFiltersOpen(false)}
									className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 transition-colors hover:bg-gray-200"
									aria-label="Close filters"
								>
									<X size={20} />
								</button>
							</div>

							{/* FILTERS */}

							<div className="flex-1 overflow-y-auto px-6 py-6">
								<FilterContent
									selectedFilters={selectedFilters}
									toggleFilter={toggleFilter}
									mobile
								/>
							</div>

							{/* APPLY */}

							<div className="shrink-0 border-t border-gray-100 bg-white p-5">
								<button
									type="button"
									onClick={() => setMobileFiltersOpen(false)}
									className="w-full rounded-lg bg-[#FED700] py-3.5 text-sm font-bold text-black transition-transform active:scale-[0.98]"
								>
									Apply filters
								</button>
							</div>
						</motion.aside>
					</>
				)}
			</AnimatePresence>
		</div>
	);
}

/* ========================================================= */
/* FILTER CONTENT */
/* ========================================================= */

function FilterContent({
	selectedFilters,
	toggleFilter,
	mobile = false,
}: {
	selectedFilters: string[];
	toggleFilter: (filter: string) => void;
	mobile?: boolean;
}) {
	return (
		<div>
			{/* DESKTOP FILTER TITLE */}

			<div className={`mb-7 ${mobile ? 'hidden' : 'hidden lg:block'}`}>
				<div className="flex h-12 w-fit items-center gap-3 rounded-xl bg-[#FFF3C4] px-4">
					<img
						src={filterIcon}
						alt=""
						aria-hidden="true"
						className="h-8 w-8 object-contain"
					/>
					<span className="text-sm font-medium text-black">All Filters</span>
				</div>
			</div>

			{/* FILTER GROUPS */}

			{filterGroups.map((group) => (
				<div key={group.title} className="mb-7">
					<h3 className="mb-3 text-[13px] font-bold text-black">
						{group.title}
					</h3>

					<div className="space-y-2.5">
						{group.options.map((option) => {
							const checked = selectedFilters.includes(option);

							return (
								<button
									key={option}
									type="button"
									onClick={() => toggleFilter(option)}
									className="group flex w-full items-center gap-2 text-left"
								>
									<span
										className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
											checked
												? 'border-[#FED700] bg-[#FED700]'
												: 'border-gray-300 bg-white group-hover:border-gray-400'
										}`}
									>
										{checked && <Check size={11} strokeWidth={3} />}
									</span>

									<span className="text-xs text-[#4B5563]">{option}</span>
								</button>
							);
						})}
					</div>
				</div>
			))}

			{/* DESKTOP APPLY */}

			{!mobile && (
				<button
					type="button"
					className="hidden w-full rounded-lg border-2 border-black bg-[#FED700] py-2.5 text-xs font-bold transition-transform hover:-translate-y-0.5 lg:block"
				>
					Apply filter
				</button>
			)}
		</div>
	);
}

/* ========================================================= */
/* PRODUCT SECTION */
/* ========================================================= */

function ProductSection({
	title,
	products,
	onCategorySelect,
}: {
	title: string;
	products: Product[];
	onCategorySelect: (category: string) => void;
}) {
	return (
		<section className="mb-12">
			{/* SECTION TITLE */}

			<div className="-mx-4 mb-7 flex items-center gap-3 sm:-mx-6 lg:-mx-8">
				<div className="h-px min-w-5 w-13 bg-[#9CA3AF]" />

				<h2 className="shrink-0 bg-white px-1 text-sm font-bold text-[#111827]">
					{title}
				</h2>

				<div className="h-px min-w-5 flex-1 bg-[#9CA3AF]" />
			</div>

			{/* PRODUCTS */}

			<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
				{products.map((product, index) => (
					<ProductCard
						key={product.id}
						product={product}
						index={index}
						onCategorySelect={onCategorySelect}
					/>
				))}
			</div>
		</section>
	);
}

/* ========================================================= */
/* PRODUCT CARD */
/* ========================================================= */

function ProductCard({
	product,
	index,
	onCategorySelect,
}: {
	product: Product;
	index: number;
	onCategorySelect: (category: string) => void;
}) {
	return (
		<motion.article
			initial={{
				opacity: 0,
				y: 25,
			}}
			whileInView={{
				opacity: 1,
				y: 0,
			}}
			viewport={{
				once: true,
				amount: 0.2,
			}}
			transition={{
				duration: 0.45,
				delay: index * 0.05,
			}}
			whileHover={{
				y: -5,
			}}
			className="group overflow-hidden rounded-xl bg-white shadow-[0_5px_15px_rgba(0,0,0,0.16)] transition-shadow hover:shadow-[0_12px_30px_rgba(0,0,0,0.18)]"
		>
			{/* IMAGE */}

			<div className="mx-2 mt-2 flex h-43.75 items-center justify-center overflow-hidden rounded-xl bg-[#E5E7EB] sm:h-46.25">
				<img
					src={product.image}
					alt={product.title}
					className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
						product.imageType === 'photo'
							? 'object-cover'
							: 'object-contain p-7'
					}`}
				/>
			</div>

			{/* CONTENT */}

			<div className="px-4 pb-4 pt-3">
				<h3 className="line-clamp-1 text-[16px] font-bold text-[#111827]">
					{product.title}
				</h3>

				<p className="mt-1 text-xs text-gray-500">{product.subtitle}</p>

				<p className="mt-1 text-xs font-medium text-[#FF3B3B]">
					{product.price}
				</p>

				<div className="mt-4 flex items-center justify-end border-t border-gray-100 pt-3">
					<button
						type="button"
						onClick={() =>
							onCategorySelect(
								product.category === 'Documents Renewal'
									? 'Documents Renewals'
									: product.category === 'Vehicle Registration'
										? 'Register your vehicle'
										: product.category,
							)
						}
						className="group/link flex items-center gap-1 text-xs font-bold text-[#111827]"
					>
						{product.cta}

						<ArrowRight
							size={15}
							className="transition-transform group-hover/link:translate-x-1"
						/>
					</button>
				</div>
			</div>
		</motion.article>
	);
}

/* ========================================================= */
/* PAGINATION */
/* ========================================================= */

function Pagination({
	page,
	setPage,
}: {
	page: number;
	setPage: (page: number) => void;
}) {
	return (
		<div className="mt-16 flex items-center justify-center pb-10">
			<div className="flex max-w-full items-center overflow-x-auto rounded-md border border-gray-300 bg-white">
				{/* PREVIOUS */}

				<button
					type="button"
					onClick={() => setPage(Math.max(1, page - 1))}
					disabled={page === 1}
					className="flex shrink-0 items-center gap-1 px-4 py-2.5 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
				>
					<ChevronLeft size={14} />
					Previous
				</button>

				{/* PAGE 1 */}

				<button
					type="button"
					onClick={() => setPage(1)}
					className={`shrink-0 px-4 py-2.5 text-xs font-bold ${
						page === 1
							? 'bg-[#FED700] text-black'
							: 'text-gray-600 hover:bg-gray-50'
					}`}
				>
					1
				</button>

				{/* PAGE 2 */}

				<button
					type="button"
					onClick={() => setPage(2)}
					className={`shrink-0 px-4 py-2.5 text-xs font-bold ${
						page === 2
							? 'bg-[#FED700] text-black'
							: 'text-gray-600 hover:bg-gray-50'
					}`}
				>
					2
				</button>

				{/* PAGE 3 */}

				<button
					type="button"
					onClick={() => setPage(3)}
					className={`shrink-0 px-4 py-2.5 text-xs font-bold ${
						page === 3
							? 'bg-[#FED700] text-black'
							: 'text-gray-600 hover:bg-gray-50'
					}`}
				>
					3
				</button>

				{/* ELLIPSIS */}

				<span className="shrink-0 px-3 text-xs text-gray-400">...</span>

				{/* 98 */}

				<button
					type="button"
					onClick={() => setPage(98)}
					className={`shrink-0 px-3 py-2.5 text-xs font-bold ${
						page === 98
							? 'bg-[#FED700] text-black'
							: 'text-gray-600 hover:bg-gray-50'
					}`}
				>
					98
				</button>

				{/* NEXT */}

				<button
					type="button"
					onClick={() => setPage(Math.min(98, page + 1))}
					disabled={page === 98}
					className="flex shrink-0 items-center gap-1 px-4 py-2.5 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
				>
					Next
					<ChevronRight size={14} />
				</button>
			</div>
		</div>
	);
}
