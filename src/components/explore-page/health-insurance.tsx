import { ChevronRight, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router';

import axaLogo from '../../assets/logos/axa-logo.svg';
import hygiaHealthLogo from '../../assets/logos/hygia-health.svg';
import myCoverLogo from '../../assets/logos/mycover.svg';

type HealthPlan = {
	id: string;
	name: string;
	logo: string;
	price: string;
	priceUnit: string;
	ctaLabel: string;
};

const plans: HealthPlan[] = [
	{
		id: 'hygeia',
		name: 'HYGEIA Micro Health',
		logo: hygiaHealthLogo,
		price: '₦1,500',
		priceUnit: 'per month',
		ctaLabel: 'View Coverage',
	},
	{
		id: 'axa-mansard-health',
		name: 'AXA Mansard Micro Health',
		logo: axaLogo,
		price: '₦1,000',
		priceUnit: 'per month',
		ctaLabel: 'View Coverage',
	},
	{
		id: 'my-cover-genius',
		name: 'My Cover Genius Flexi Care',
		logo: myCoverLogo,
		price: '₦1,600',
		priceUnit: 'per month',
		ctaLabel: 'View Coverage',
	},
];

export default function HealthInsurance() {
	return (
		<section>
			{plans.map((plan, index) => (
				<motion.article
					key={plan.id}
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.2 }}
					transition={{ duration: 0.4, delay: index * 0.05 }}
					className="-mx-4 flex flex-col gap-5 border-y-2 border-gray-100 px-4 py-8 sm:-mx-6 sm:flex-row sm:items-center sm:px-6 lg:-mx-8 lg:px-8"
				>
					{/* LOGO */}
					<div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-xl bg-[#F9FAFB] shadow-[0_8px_24px_rgba(0,0,0,0.16)] sm:h-36 sm:w-36">
						<img
							src={plan.logo}
							alt={plan.name}
							className="h-full w-full object-contain p-6"
						/>
					</div>

					{/* DETAILS */}
					<div className="min-w-0 flex-1">
						<h3 className="text-lg font-bold text-[#111827] sm:text-xl">
							{plan.name}
						</h3>

						<div className="mt-2 flex items-center gap-1">
							{Array.from({ length: 5 }).map((_, i) => (
								<Star
									key={i}
									size={16}
									className="fill-[#F59E0B] text-[#F59E0B]"
								/>
							))}
						</div>

						<p className="mt-3 text-sm text-gray-500">
							<span className="text-base font-bold text-[#E4572E]">
								{plan.price}
							</span>{' '}
							{plan.priceUnit}
						</p>

						<button
							type="button"
							className="mt-1 text-sm font-medium text-[#00A651] underline underline-offset-2 hover:text-[#00834a]"
						>
							View list of hospitals
						</button>
					</div>

					{/* CTA */}
					<div className="shrink-0 sm:self-center">
						<NavLink
							to="/auth/signup"
							className="flex w-full items-center justify-center gap-1 rounded-lg bg-[#FED700] px-5 py-2.5 text-sm font-semibold text-black transition-transform hover:-translate-y-0.5 sm:w-auto"
						>
							{plan.ctaLabel}
							<ChevronRight size={16} strokeWidth={2.5} />
						</NavLink>
					</div>
				</motion.article>
			))}
		</section>
	);
}
