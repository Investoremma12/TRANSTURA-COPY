import { ChevronRight, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router';

// NOTE: fake/invented paths — swap these for your real logo assets.
import allianzLogo from '../../assets/logos/allianz-logo.svg';
import axaLogo from '../../assets/logos/axa-logo.svg';
import insurpassLogo from '../../assets/logos/insurpass.svg';
import leadwayLogo from '../../assets/logos/leadway.svg';

type AutoInsurancePlan = {
	id: string;
	name: string;
	logo: string;
	rate: string;
	rateLabel: string;
	ctaLabel: string;
};

const plans: AutoInsurancePlan[] = [
	{
		id: 'allianz',
		name: 'Allianz Insurance',
		logo: allianzLogo,
		rate: '2.5%',
		rateLabel: 'per annum',
		ctaLabel: 'Choose a plan',
	},
	{
		id: 'axa-mansard',
		name: 'AXA Mansard Auto Insurance',
		logo: axaLogo,
		rate: '4.75%',
		rateLabel: 'Premium',
		ctaLabel: 'Choose plan',
	},
	{
		id: 'insurpass',
		name: 'Insurpass Auto Insurance',
		logo: insurpassLogo,
		rate: '4%',
		rateLabel: 'Diamond',
		ctaLabel: 'Choose plan',
	},
	{
		id: 'leadway',
		name: 'Leadway Auto Insurance',
		logo: leadwayLogo,
		rate: '3.5%',
		rateLabel: 'Comprehensive',
		ctaLabel: 'Choose plan',
	},
];

export default function AutoInsurance() {
	return (
		<section>
			{plans.map((plan, index) => (
				<motion.article
					key={plan.id}
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.2 }}
					transition={{ duration: 0.4, delay: index * 0.05 }}
					className="flex flex-col gap-5 py-8 sm:flex-row sm:items-center border-y-2 border-gray-100"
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
							{plan.rateLabel === 'per annum' && 'Starting from '}
							<span className="text-base font-bold text-[#E4572E]">
								{plan.rate}
							</span>{' '}
							{plan.rateLabel}
						</p>

						<button
							type="button"
							className="mt-1 text-sm font-medium text-[#00A651] underline underline-offset-2 hover:text-[#00834a]"
						>
							View all Prices and Benefits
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
