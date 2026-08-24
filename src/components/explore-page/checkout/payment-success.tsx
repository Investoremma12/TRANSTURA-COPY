import {
	Check,
	CreditCard,
	Building2,
	Car,
	Home,
} from 'lucide-react';
import { useLocation, useNavigate } from 'react-router';

import ExploreHeader from '../explore-header';
import Footer from '../../Footer';

import {
	autoInsuranceRates as rates,
	type AutoInsurancePlan,
	type CheckoutFormData,
} from '../../data/explore-data';

type PaymentMethod = 'debit-card' | 'bank-transfer';

type PaymentSuccessState = {
	plan?: AutoInsurancePlan;
	rate?: (typeof rates)[number];
	formData?: CheckoutFormData;
	category?: 'Auto Insurance' | 'Health Insurance';
	paymentMethod?: PaymentMethod;
	paymentDate?: string;
	transactionId?: string;
};

export default function PaymentSuccess() {
	const location = useLocation();
	const navigate = useNavigate();

	const state = location.state as PaymentSuccessState | null;

	const plan = state?.plan;
	const rate = state?.rate;
	const formData = state?.formData;

	const paymentMethod = state?.paymentMethod ?? 'debit-card';

	const paymentDate = state?.paymentDate ?? 'Payment date unavailable';

	const transactionId = state?.transactionId ?? 'Transaction ID unavailable';

	const category = state?.category ?? 'Auto Insurance';

	if (!plan || !rate || !formData) {
		return (
			<div className="flex min-h-screen items-center justify-center bg-white px-6">
				<div className="max-w-md text-center">
					<div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#DCFCE7]">
						<Check size={32} className="text-green-600" />
					</div>

					<h1 className="mt-5 text-2xl font-bold text-black">
						Payment information unavailable
					</h1>

					<p className="mt-3 text-sm leading-6 text-gray-500">
						We couldn't find the details for this transaction.
					</p>

					<button
						onClick={() => navigate('/explore')}
						className="mt-6 rounded-lg border-2 border-black bg-[#FED700] px-6 py-3 text-sm font-bold text-black"
					>
						Back to Explore
					</button>
				</div>
			</div>
		);
	}

	const fullName = `${formData.firstName} ${formData.lastName}`.trim();

	const vehicleSummary = [
		formData.vehicleMake,
		formData.vehicleModel,
		formData.year,
	]
		.filter(Boolean)
		.join(' ');

	const formattedPaymentMethod =
		paymentMethod === 'debit-card' ? 'Debit Card' : 'Bank Transfer';

	return (
		<>
			<ExploreHeader background="white" />

			<main className="min-h-screen bg-white px-4 py-12 sm:px-6 lg:px-8">
				<div className="mx-auto max-w-4xl">
					{/* SUCCESS HEADER */}
					<div className="text-center">
						<div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-500 shadow-lg">
							<Check size={52} strokeWidth={3} className="text-white" />
						</div>

						<h1 className="mt-7 text-4xl font-bold tracking-tight text-[#111827] sm:text-5xl">
							Payment Successful!
						</h1>

						<p className="mx-auto mt-4 max-w-xl text-base leading-7 text-gray-500 sm:text-lg">
							Thank you for your purchase. Your payment has been successfully
							processed.
						</p>
					</div>

					{/* PAYMENT DETAILS */}
					<section className="mt-10 rounded-2xl border border-green-200 bg-green-50/60 p-6 sm:p-8">
						<div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
							<div className="flex items-center gap-4">
								<div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
									{paymentMethod === 'debit-card' ? (
										<CreditCard size={23} className="text-green-600" />
									) : (
										<Building2 size={23} className="text-green-600" />
									)}
								</div>

								<h2 className="text-xl font-bold text-[#111827]">
									Payment Details
								</h2>
							</div>

							<div className="inline-flex w-fit items-center gap-2 rounded-full border border-green-200 bg-white px-4 py-2 text-sm font-bold text-green-600">
								<Check size={16} />
								Completed
							</div>
						</div>

						<div className="my-6 h-px bg-green-200" />

						<div className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-[180px_1fr]">
							<span className="font-medium text-gray-500">Transaction ID:</span>

							<span className="font-semibold text-gray-900">
								{transactionId}
							</span>

							<span className="font-medium text-gray-500">Payment Method:</span>

							<span className="font-semibold text-gray-900">
								{formattedPaymentMethod}
							</span>

							<span className="font-medium text-gray-500">Amount Paid:</span>

							<span className="text-lg font-bold text-gray-900">
								{rate.price}{' '}
								<span className="text-sm font-medium text-gray-500">
									{rate.priceUnit}
								</span>
							</span>

							<span className="font-medium text-gray-500">Payment Date:</span>

							<span className="font-semibold text-gray-900">{paymentDate}</span>

							<span className="font-medium text-gray-500">Status:</span>

							<span className="flex items-center gap-2 font-bold text-green-600">
								<span className="flex h-5 w-5 items-center justify-center rounded-full bg-green-500">
									<Check size={13} strokeWidth={3} className="text-white" />
								</span>
								Successful
							</span>
						</div>
					</section>

					{/* PRODUCT DETAILS */}
					<section className="mt-6 rounded-2xl border border-blue-200 bg-blue-50/50 p-6 sm:p-8">
						<div className="flex items-center gap-4">
							<div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
								<Car size={24} className="text-blue-600" />
							</div>

							<h2 className="text-xl font-bold text-[#111827]">
								Product Details
							</h2>
						</div>

						<div className="my-6 h-px bg-blue-200" />

						<div className="grid grid-cols-1 gap-6 sm:grid-cols-[200px_1fr]">
							{/* PRODUCT IMAGE */}
							<div className="flex h-40 items-center justify-center overflow-hidden rounded-xl bg-white">
								<img
									src={plan.logo}
									alt={plan.name}
									className="max-h-20 max-w-[160px] object-contain"
								/>
							</div>

							<div>
								<h3 className="text-2xl font-bold text-[#111827]">
									{plan.name}
								</h3>

								<p className="mt-2 text-sm leading-6 text-gray-600">
									{category} coverage for your vehicle.
								</p>

								<div className="mt-5 space-y-2 text-sm">
									<p>
										<span className="font-bold text-gray-900">Customer:</span>{' '}
										{fullName}
									</p>

									<p>
										<span className="font-bold text-gray-900">Vehicle:</span>{' '}
										{vehicleSummary || '—'}
									</p>

									<p>
										<span className="font-bold text-gray-900">Plan:</span>{' '}
										{plan.name}
									</p>

									<p>
										<span className="font-bold text-gray-900">Price:</span>{' '}
										{rate.price} {rate.priceUnit}
									</p>
								</div>
							</div>
						</div>
					</section>

					{/* RETURN HOME */}
					<button
						onClick={() => navigate('/')}
						className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl border-2 border-black bg-[#FED700] px-6 py-4 text-base font-bold text-black transition-transform hover:-translate-y-0.5"
					>
						<Home size={20} />
						Return to Home
					</button>

					<p className="mt-5 text-center text-sm text-gray-500">
						If you have any questions, please contact our support team.
					</p>
				</div>
			</main>

			<Footer />
		</>
	);
}
