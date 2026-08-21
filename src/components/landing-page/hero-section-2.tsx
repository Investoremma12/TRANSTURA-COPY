import {
	Car,
	ShieldPlus,
	FileText,
	BadgeCheck,
	ArrowUpRight,
} from 'lucide-react';
import { NavLink } from 'react-router';

export default function Hero2() {
	const cards = [
		{
			title: 'Car Insurance',
			description:
				'Find the best insurance rates by car make and model. Get multiple quotes online and see how much you can save in 3 minutes.',
			icon: Car,
		},
		{
			title: 'Health Insurance',
			description:
				'Find individual and retail health insurance plan that suits your needs. Get a quote and learn about the different plans with robust benefits.',
			icon: ShieldPlus,
		},
		{
			title: 'Documents Renewal',
			description:
				'The fastest, most convenient, and secure way to renew your vehicle papers and driver’s license and get your documents delivered to your doorstep.',
			icon: FileText,
		},
		{
			title: 'Register a Vehicle',
			description:
				'Checkout the step-by-step process on how to title and register your new vehicle. It’s fast, smart and secure process.',
			icon: BadgeCheck,
		},
	];

	return (
		<section className="relative overflow-hidden bg-[#ffffff] py-16 sm:py-20 lg:py-28">
			{/* Background Pattern */}
			<div className="absolute -left-12 top-0 h-52 w-52 rounded-full border border-[#F5E7D3]/50 z-0 bg-transparent sm:-left-24 sm:h-105 sm:w-105" />
			<div className="container mx-auto px-4">
				{/* Heading */}
				<div className="mx-auto mb-12 md:mb-16 lg:mb-20 max-w-5xl text-center">
					<h2 className="font-extrabold text-[#170427] text-3xl sm:text-4xl lg:text-5xl">
						Find the right products designed for you
					</h2>

					<p className="mt-6 text-lg sm:text-xl lg:text-[26px] leading-relaxed text-black">
						We listened to thousands of automobile owners and service providers
						to create products that uniquely meet your needs.
					</p>
				</div>

				{/* Cards */}
				<div className="grid gap-6 sm:gap-8 sm:grid-cols-2 xl:grid-cols-4">
					{cards.map((card, index) => {
						const Icon = card.icon;

						return (
							<div
								key={index}
								className="relative flex w-full max-w-75.25 mx-auto flex-col items-center rounded-2xl bg-white px-6 sm:px-8 py-10 sm:py-12 text-center shadow-[0_12px_40px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-2"
							>
								{/* Icon */}
								<div className="mb-3 flex p-4 w-fit items-center justify-center rounded-full bg-[#FFF5E8]">
									<Icon
										size={42}
										className="text-[#F4A100]"
										strokeWidth={2.2}
									/>
								</div>

								{/* Title */}
								<h3 className="text-lg font-bold text-[#170427]">
									{card.title}
								</h3>

								{/* Description */}
								<p className="mt-6 max-w-full sm:max-w-60 text-[16px] font-medium leading-relaxed text-[#52525B]">
									{card.description}
								</p>

								<NavLink
									to="/auth/signup"
									className="mt-8 flex cursor-pointer items-center gap-2 text-lg font-semibold text-[#00A651]"
								>
									Learn more
									<ArrowUpRight size={20} />
								</NavLink>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
}
