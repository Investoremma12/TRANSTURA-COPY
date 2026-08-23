import { useState } from 'react';
import {
	Building2,
	Calendar,
	ChevronRight,
	CreditCard,
	Search,
	Star,
} from 'lucide-react';
import { NavLink, useLocation, useNavigate } from 'react-router';

import ExploreHeader from '../explore-header';
import Footer from '../../Footer';

import {
	autoInsuranceRates as rates,
	type AutoInsurancePlan,
	type CheckoutFormData,
} from '../../data/explore-data';

/* ========================================================= */
/* TYPES */
/* ========================================================= */

type PaymentLocationState = {
	plan?: AutoInsurancePlan;
	rate?: (typeof rates)[number];
	formData?: CheckoutFormData;
	category?: 'Auto Insurance' | 'Health Insurance';
};

type PaymentMethod = 'debit-card' | 'bank-transfer';

/* ========================================================= */
/* PAYMENT DETAILS */
/* ========================================================= */

export default function PaymentDetails() {
	/* ======================================================= */
	/* GET PLAN + RATE + FORM DATA FROM ROUTER STATE */
	/* ======================================================= */

	const location = useLocation();
	const navigate = useNavigate();

	const locationState = location.state as PaymentLocationState | null;

	const plan = locationState?.plan;
	const rate = locationState?.rate ?? rates[0];
	const formData = locationState?.formData;
	const category = locationState?.category ?? 'Auto Insurance';

	/* ======================================================= */
	/* PAYMENT METHOD */
	/* ======================================================= */

	const [paymentMethod, setPaymentMethod] =
		useState<PaymentMethod>('debit-card');

	const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		// No payment backend wired up yet — replace with your actual
		// payment/checkout logic.
		navigate('/checkout/success', { state: { plan, rate, formData } });
	};

	/* ======================================================= */
	/* NO DATA */
	/* ======================================================= */

	if (!plan || !formData) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-white px-6">
				<div className="max-w-md text-center">
					<div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF3C4]">
						<Search size={28} className="text-[#D7B500]" />
					</div>

					<h1 className="mt-5 text-2xl font-bold text-black">
						Checkout information missing
					</h1>

					<p className="mt-3 text-sm leading-6 text-gray-500">
						Please fill out your checkout information before proceeding to
						payment.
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
	/* DERIVED DISPLAY VALUES */
	/* ======================================================= */

	const fullName = `${formData.firstName} ${formData.lastName}`.trim();
	const vehicleSummary = [formData.vehicleMake, formData.vehicleModel, formData.year]
		.filter(Boolean)
		.join(' ');

	const reviewRows: { label: string; value: string }[] = [
		{ label: 'Name', value: fullName },
		{ label: 'Email address', value: formData.email },
		{ label: 'Date of birth', value: formData.dob },
		{ label: 'Phone number', value: formData.phone },
		{ label: 'Address', value: formData.address },
		{ label: 'Vehicle', value: vehicleSummary },
		{ label: 'Colour', value: formData.color },
		{ label: 'Engine number', value: formData.engineNumber },
		{ label: 'Chasis number', value: formData.chasisNumber },
		{ label: 'Plate number', value: formData.plateNumber },
		{ label: 'Miles/Kilometer', value: formData.milesKm },
	];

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
					{/* LEFT — PAYMENT FORM */}
					{/* ================================================= */}

					<div>
						<h1 className="text-2xl font-bold text-black sm:text-3xl">
							Payment Method
						</h1>

						<p className="mt-3 max-w-xl text-sm leading-6 text-gray-500">
							We require you to provide a payment option to make your
							purchase. You'll get a confirmation as soon as your payment have
							been processed.
						</p>

						<form onSubmit={handleSubmit} className="mt-8">
							{/* PAYMENT METHOD TOGGLE */}
							<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
								<button
									type="button"
									onClick={() => setPaymentMethod('debit-card')}
									className={`flex items-center gap-3 rounded-xl border-2 px-4 py-4 text-left transition-colors ${
										paymentMethod === 'debit-card'
											? 'border-black bg-white'
											: 'border-gray-200 bg-white hover:border-gray-300'
									}`}
								>
									<span
										className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
											paymentMethod === 'debit-card'
												? 'border-black'
												: 'border-gray-300'
										}`}
									>
										{paymentMethod === 'debit-card' && (
											<span className="h-2.5 w-2.5 rounded-full bg-black" />
										)}
									</span>

									<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFF3C4]">
										<CreditCard size={16} className="text-[#D7B500]" />
									</span>

									<span className="text-sm font-semibold text-black">
										Debit Card
									</span>
								</button>

								<button
									type="button"
									onClick={() => setPaymentMethod('bank-transfer')}
									className={`flex items-center gap-3 rounded-xl border-2 px-4 py-4 text-left transition-colors ${
										paymentMethod === 'bank-transfer'
											? 'border-black bg-white'
											: 'border-gray-200 bg-white hover:border-gray-300'
									}`}
								>
									<span
										className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
											paymentMethod === 'bank-transfer'
												? 'border-black'
												: 'border-gray-300'
										}`}
									>
										{paymentMethod === 'bank-transfer' && (
											<span className="h-2.5 w-2.5 rounded-full bg-black" />
										)}
									</span>

									<span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFF3C4]">
										<Building2 size={16} className="text-[#D7B500]" />
									</span>

									<span className="text-sm font-semibold text-black">
										Bank Transfer
									</span>
								</button>
							</div>

							{/* CARD DETAILS or BANK TRANSFER INSTRUCTIONS */}
							{paymentMethod === 'debit-card' ? (
								<>
									<div className="mt-10 flex items-center gap-3">
										<div className="h-px w-5 bg-gray-300" />
										<h2 className="shrink-0 text-sm font-bold text-black">
											Card Details
										</h2>
										<div className="h-px flex-1 bg-gray-300" />
									</div>

									<div className="mt-6 space-y-4">
										<input
											type="text"
											required
											placeholder="First Name"
											className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-black"
										/>

										<input
											type="text"
											required
											placeholder="Last Name"
											className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-black"
										/>

										<input
											type="email"
											required
											placeholder="Email address"
											className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-black"
										/>

										<input
											type="text"
											inputMode="numeric"
											required
											placeholder="Card number"
											className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-black"
										/>

										<div className="grid grid-cols-2 gap-4">
											<div className="relative">
												<input
													type="text"
													required
													placeholder="Expiration Date"
													className="w-full rounded-lg border border-gray-200 px-4 py-3 pr-10 text-sm outline-none placeholder:text-gray-400 focus:border-black"
												/>
												<Calendar
													size={18}
													className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
												/>
											</div>

											<input
												type="text"
												inputMode="numeric"
												required
												placeholder="CVV"
												className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-black"
											/>
										</div>
									</div>
								</>
							) : (
								<div className="mt-10 rounded-xl border border-gray-200 bg-[#F9FAFB] p-6">
									<h2 className="text-sm font-bold text-black">
										Bank Transfer Details
									</h2>
									<p className="mt-2 text-sm leading-6 text-gray-500">
										Transfer the total cost below to the account details
										provided, then click "Buy now" — your payment will be
										confirmed once received.
									</p>

									<div className="mt-4 space-y-2 text-sm">
										<p>
											<span className="font-semibold text-black">Bank:</span>{' '}
											Transtura Merchant Bank
										</p>
										<p>
											<span className="font-semibold text-black">
												Account name:
											</span>{' '}
											Transtura Technologies Inc.
										</p>
										<p>
											<span className="font-semibold text-black">
												Account number:
											</span>{' '}
											0123456789
										</p>
									</div>
								</div>
							)}

							{/* TOTAL COST */}
							<div className="mt-8 flex items-center justify-between rounded-lg bg-[#F3F4F6] px-6 py-5">
								<h2 className="text-2xl font-bold text-black">Total cost</h2>

								<p className="text-2xl font-bold text-black">
									{rate.price}{' '}
									<span className="text-sm font-normal text-gray-500">
										{rate.priceUnit}
									</span>
								</p>
							</div>
						</form>
					</div>

					{/* ================================================= */}
					{/* RIGHT — PLAN + REVIEW */}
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

						{/* REVIEW INFORMATIONS */}
						<div className="mt-6 rounded-xl bg-[#FEF3C7] p-6">
							<div className="mb-5 flex items-center gap-3">
								<div className="h-px w-5 bg-black/30" />
								<h2 className="shrink-0 text-xs font-bold text-black">
									Review Informations
								</h2>
								<div className="h-px flex-1 bg-black/30" />
							</div>

							<dl className="space-y-4">
								{reviewRows.map((row) => (
									<div key={row.label}>
										<dt className="inline text-sm font-bold text-black">
											{row.label}:{' '}
										</dt>
										<dd className="inline text-sm text-black">
											{row.value || '—'}
										</dd>
									</div>
								))}
							</dl>
						</div>

						{/* ACTIONS */}
						<div className="mt-10 flex items-center justify-end gap-6">
							<NavLink
								to="/explore"
								className="text-sm font-bold text-black transition-colors hover:text-gray-600"
							>
								Cancel
							</NavLink>

							<button
								type="submit"
								form="__nonexistent"
								onClick={(event) => {
									// The submit button lives outside <form> (to match the
									// screenshot's layout, on the right column instead of
									// under the card fields), so we trigger the form's submit
									// handler manually instead of relying on native form
									// submission across the two columns.
									event.preventDefault();
									handleSubmit(
										event as unknown as React.FormEvent<HTMLFormElement>,
									);
								}}
								className="rounded-lg border-2 border-black bg-[#FED700] px-10 py-3 text-sm font-bold text-black transition-transform hover:-translate-y-0.5"
							>
								Buy now
							</button>
						</div>
					</div>
				</div>
			</main>

			<Footer />
		</>
	);
}
