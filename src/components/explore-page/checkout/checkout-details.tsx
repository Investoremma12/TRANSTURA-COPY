import { useRef, useState } from 'react';
import {
	Building2,
	Calendar,
	Check,
	ChevronRight,
	Paperclip,
	Search,
	Star,
	Upload,
	User,
} from 'lucide-react';
import { NavLink, useLocation, useNavigate } from 'react-router';

import ExploreHeader from '../explore-header';
import Footer from '../../Footer';

import {
	autoInsuranceRates as rates,
	plans,
	type AutoInsurancePlan,
	type CheckoutFormData,
	emptyCheckoutFormData,
} from '../../data/explore-data';

/* ========================================================= */
/* TYPES */
/* ========================================================= */

type CheckoutLocationState = {
	plan?: AutoInsurancePlan;
	rate?: (typeof rates)[number];
	category?: 'Auto Insurance' | 'Health Insurance';
};

type AccountType = 'individual' | 'corporate';

/* ========================================================= */
/* CHECKOUT DETAILS */
/* ========================================================= */

export default function CheckoutDetails() {
	/* ======================================================= */
	/* GET PLAN + RATE FROM ROUTER STATE */
	/* ======================================================= */

	const location = useLocation();
	const navigate = useNavigate();

	const locationState = location.state as CheckoutLocationState | null;

	const plan = locationState?.plan;
	const rate = locationState?.rate ?? rates[0];
	const category = locationState?.category ?? 'Auto Insurance';

	/* ======================================================= */
	/* FORM STATE */
	/* ======================================================= */

	const [accountType, setAccountType] = useState<AccountType>('individual');
	const [fileName, setFileName] = useState<string | null>(null);
	const fileInputRef = useRef<HTMLInputElement>(null);

	const [formData, setFormData] = useState<CheckoutFormData>(
		emptyCheckoutFormData,
	);

	const updateField =
		(field: keyof CheckoutFormData) =>
		(event: React.ChangeEvent<HTMLInputElement>) => {
			setFormData((prev) => ({ ...prev, [field]: event.target.value }));
		};

	const handleUploadClick = () => fileInputRef.current?.click();

	const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];
		setFileName(file ? file.name : null);
	};

	const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		navigate('/payment-details', { state: { plan, rate, formData, category } });
	};

	/* ======================================================= */
	/* SUGGESTED PRODUCTS — other plans, excluding the current one */
	/* ======================================================= */

	const suggestedPlans = plans.filter((candidate) => candidate.id !== plan?.id);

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
						No plan selected
					</h1>

					<p className="mt-3 text-sm leading-6 text-gray-500">
						Please choose an insurance plan before filling out your checkout
						information.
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
						<span>{category}</span>

						<ChevronRight size={14} />

						<span>{plan.name}</span>

						<ChevronRight size={14} />

						<span className="font-bold text-black">Information page</span>
					</nav>

					<div className="flex items-center gap-2 border-b border-gray-300 pb-1 sm:w-72">
						<Search size={18} className="text-[#FED700]" />

						<input
							type="text"
							placeholder="Search"
							className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
						/>
					</div>
				</div>

				{/* ================================================= */}
				{/* MAIN CONTAINER */}
				{/* ================================================= */}

				<div className="mx-auto grid max-w-350 grid-cols-1 gap-12 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_420px] lg:px-8">
					{/* ================================================= */}
					{/* LEFT — FORM */}
					{/* ================================================= */}

					<div>
						<h1 className="text-2xl font-bold text-black sm:text-3xl">
							Fill out your informations
						</h1>

						<p className="mt-3 max-w-xl text-sm leading-6 text-gray-500">
							Please share your name as your Policy won't look nice without it.
							We'll require you to fill out some information before we get you
							started.
						</p>

						<form onSubmit={handleSubmit} className="mt-8">
							{/* ACCOUNT TYPE TOGGLE */}
							<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
								<button
									type="button"
									onClick={() => setAccountType('individual')}
									className={`flex items-center gap-3 rounded-xl border-2 px-4 py-4 text-left transition-colors ${
										accountType === 'individual'
											? 'border-black bg-white'
											: 'border-gray-200 bg-white hover:border-gray-300'
									}`}
								>
									<span
										className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
											accountType === 'individual'
												? 'border-black'
												: 'border-gray-300'
										}`}
									>
										{accountType === 'individual' && (
											<span className="h-2.5 w-2.5 rounded-full bg-black" />
										)}
									</span>

									<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFF3C4]">
										<User size={16} className="text-[#D7B500]" />
									</span>

									<span className="text-sm font-semibold text-black">
										I am an Individual
									</span>
								</button>

								<button
									type="button"
									onClick={() => setAccountType('corporate')}
									className={`flex items-center gap-3 rounded-xl border-2 px-4 py-4 text-left transition-colors ${
										accountType === 'corporate'
											? 'border-black bg-white'
											: 'border-gray-200 bg-white hover:border-gray-300'
									}`}
								>
									<span
										className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
											accountType === 'corporate'
												? 'border-black'
												: 'border-gray-300'
										}`}
									>
										{accountType === 'corporate' && (
											<span className="h-2.5 w-2.5 rounded-full bg-black" />
										)}
									</span>

									<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFF3C4]">
										<Building2 size={16} className="text-[#D7B500]" />
									</span>

									<span className="text-sm font-semibold text-black">
										I am a Corporate
									</span>
								</button>
							</div>

							{/* PERSONAL INFORMATION */}
							<div className="mt-10 flex items-center gap-3">
								<div className="h-px w-5 bg-gray-300" />
								<h2 className="shrink-0 text-sm font-bold text-black">
									Personal Information
								</h2>
								<div className="h-px flex-1 bg-gray-300" />
							</div>

							<div className="mt-6 space-y-4">
								<input
									type="text"
									required
									placeholder="First Name"
									value={formData.firstName}
									onChange={updateField('firstName')}
									className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-black"
								/>

								<input
									type="text"
									required
									placeholder="Last Name"
									value={formData.lastName}
									onChange={updateField('lastName')}
									className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-black"
								/>

								<input
									type="email"
									required
									placeholder="Email"
									value={formData.email}
									onChange={updateField('email')}
									className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-black"
								/>

								<input
									type="tel"
									required
									placeholder="Phone Number"
									value={formData.phone}
									onChange={updateField('phone')}
									className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-black"
								/>

								<div className="relative">
									<input
										type="text"
										required
										placeholder="Date of birth"
										value={formData.dob}
										onChange={updateField('dob')}
										onFocus={(e) => (e.currentTarget.type = 'date')}
										onBlur={(e) => {
											if (!e.currentTarget.value) e.currentTarget.type = 'text';
										}}
										className="w-full rounded-lg border border-gray-200 px-4 py-3 pr-10 text-sm outline-none placeholder:text-gray-400 focus:border-black"
									/>
									<Calendar
										size={18}
										className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
									/>
								</div>

								<input
									type="text"
									required
									placeholder="Address"
									value={formData.address}
									onChange={updateField('address')}
									className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-black"
								/>
							</div>

							{/* VEHICLE INFORMATION */}
							<div className="mt-10 flex items-center gap-3">
								<div className="h-px w-5 bg-gray-300" />
								<h2 className="shrink-0 text-sm font-bold text-black">
									Vehicle Information
								</h2>
								<div className="h-px flex-1 bg-gray-300" />
							</div>

							<div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
								<input
									type="text"
									required
									placeholder="Vehicle make"
									value={formData.vehicleMake}
									onChange={updateField('vehicleMake')}
									className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-black"
								/>
								<input
									type="text"
									required
									placeholder="Vehicle model"
									value={formData.vehicleModel}
									onChange={updateField('vehicleModel')}
									className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-black"
								/>
								<input
									type="text"
									required
									placeholder="Year"
									value={formData.year}
									onChange={updateField('year')}
									className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-black"
								/>
								<input
									type="text"
									required
									placeholder="Color"
									value={formData.color}
									onChange={updateField('color')}
									className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-black"
								/>
								<input
									type="text"
									required
									placeholder="Engine Number"
									value={formData.engineNumber}
									onChange={updateField('engineNumber')}
									className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-black"
								/>
								<input
									type="text"
									required
									placeholder="Chasis Number"
									value={formData.chasisNumber}
									onChange={updateField('chasisNumber')}
									className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-black"
								/>
								<input
									type="text"
									required
									placeholder="Plate Number"
									value={formData.plateNumber}
									onChange={updateField('plateNumber')}
									className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-black"
								/>
								<input
									type="text"
									required
									placeholder="Miles / Kilometer"
									value={formData.milesKm}
									onChange={updateField('milesKm')}
									className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-black"
								/>
							</div>

							{/* FILE UPLOAD */}
							<div className="mt-6 grid grid-cols-1 items-center gap-5 sm:grid-cols-[minmax(0,18.5rem)_1fr] sm:gap-10">
								<input
									ref={fileInputRef}
									type="file"
									accept=".jpg,.jpeg,.pdf,.png"
									onChange={handleFileChange}
									className="hidden"
								/>

								<button
									type="button"
									onClick={handleUploadClick}
									className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#FED700] px-5 py-3.5 text-sm font-bold text-black transition-transform hover:-translate-y-0.5"
								>
									<Upload size={16} />
									Upload I.D
								</button>

								<div className="flex items-start gap-2 text-sm text-[#111827]">
									<Paperclip size={14} />
									{fileName ? (
										<span className="font-medium text-black">{fileName}</span>
									) : (
										<span>
											Attach a file to upload
											<br />
											.jpg, .jpeg, .pdf, .png
										</span>
									)}
								</div>
							</div>

							{/* ACTIONS */}
							<div className="mt-20 flex items-center justify-center gap-16 sm:justify-end">
								<NavLink
									to="/explore"
									className="text-sm font-bold text-black transition-colors hover:text-gray-600"
								>
									Cancel
								</NavLink>

								<button
									type="submit"
									className="h-15 w-42 rounded-lg border-2 border-black bg-[#FED700] text-sm font-bold text-black transition-transform hover:-translate-y-0.5"
								>
									Submit
								</button>
							</div>
						</form>
					</div>

					{/* ================================================= */}
					{/* RIGHT — PLAN SUMMARY */}
					{/* ================================================= */}

					<div>
						<div className="flex items-start justify-between gap-4">
							<div>
								<img
									src={plan.logo}
									alt={plan.name}
									className="h-8 w-auto object-contain"
								/>

								<p className="mt-2 text-sm font-semibold text-black">
									{plan.name}
								</p>

								<div className="mt-1 flex items-center gap-1">
									{Array.from({ length: 5 }).map((_, i) => (
										<Star
											key={i}
											size={14}
											className="fill-[#F59E0B] text-[#F59E0B]"
										/>
									))}
								</div>
							</div>

							<p className="shrink-0 text-right text-2xl font-bold text-black">
								{rate.price}{' '}
								<span className="block text-xs font-normal text-gray-500 sm:inline">
									{rate.priceUnit}
								</span>
							</p>
						</div>

						{/* COVER FEATURES */}
						<div className="mt-6 rounded-xl bg-[#FEF3C7] p-6">
							<ul className="space-y-5">
								{rate.features.map((feature, index) => (
									<li key={index} className="flex items-start gap-3">
										<span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-500">
											<Check size={12} className="text-white" strokeWidth={3} />
										</span>

										<p className="text-sm text-black">
											{feature.primary}

											{feature.secondary && feature.inline && (
												<>
													{' '}
													-{' '}
													<span className="font-bold">{feature.secondary}</span>
												</>
											)}

											{feature.secondary && !feature.inline && (
												<>
													<br />
													<span className="font-bold">{feature.secondary}</span>
												</>
											)}
										</p>
									</li>
								))}
							</ul>
						</div>

						{/* OTHER SUGGESTED PRODUCTS */}
						{suggestedPlans.length > 0 && (
							<div className="mt-10">
								<h2 className="text-sm font-bold text-black">
									Other Sugested products
								</h2>

								<div className="mt-5 space-y-5">
									{suggestedPlans.map((suggested) => (
										<NavLink
											key={suggested.id}
											to="/explore/insurance/product-info"
											state={{ plan: suggested, category: 'Auto Insurance' }}
											className="flex items-start gap-4"
										>
											<div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-[#F9FAFB]">
												<img
													src={suggested.logo}
													alt={suggested.name}
													className="h-full w-full object-contain p-4"
												/>
											</div>

											<div className="min-w-0">
												<p className="text-sm font-bold text-black">
													{suggested.name}
												</p>

												<div className="mt-1 flex items-center gap-0.5">
													{Array.from({ length: 5 }).map((_, i) => (
														<Star
															key={i}
															size={13}
															className="fill-[#F59E0B] text-[#F59E0B]"
														/>
													))}
												</div>

												<p className="mt-1 text-sm font-bold text-[#E4572E]">
													{suggested.rate} {suggested.rateLabel}
												</p>

												<span className="mt-1 inline-block text-xs font-medium text-[#00A651] underline underline-offset-2">
													View all Prices and Benefits
												</span>
											</div>
										</NavLink>
									))}
								</div>
							</div>
						)}
					</div>
				</div>
			</main>

			<Footer />
		</>
	);
}
