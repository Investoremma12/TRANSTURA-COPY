import { ArrowRight } from 'lucide-react';
import { NavLink } from 'react-router';
import Button from '../ui/button';
import allianzLogo from '../../assets/logos/allianz-logo.svg';
import axaLogo from '../../assets/logos/axa-logo.svg';
import documentsLogo from '../../assets/icons/documents-logo.svg';
import roadAssistanceLogo from '../../assets/images/road-assistance-logo.svg';
import toyotaLogo from '../../assets/logos/toyota-logo.svg';

export default function Hero4() {
	const services = [
		{
			category: 'Auto Insurance',
			title: 'Allianz Comprehensive Insurance',
			rate: '2.5% premium per annum',
			image: allianzLogo,
			width: 174,
			height: 45,
		},
		{
			category: 'Health Insurance',
			title: (
				<>
					AXA Mansard <br />
					Easy Care
				</>
			),
			rate: 'N20,000 per annum',
			image: axaLogo,
			width: 116,
			height: 116,
		},
		{
			category: 'Documents Renewal',
			title: (
				<>
					Toyota Corolla, <br />
					Camry
				</>
			),
			rate: 'N11,600 - N20,400',
			image: documentsLogo,
			badge: toyotaLogo,
			width: 302,
			height: 179,
		},
		{
			category: 'Auto Insurance',
			title: (
				<>
					Royal Exchange <br />
					Third party Insurance
				</>
			),
			rate: 'N5,000 premium per annum',
			image: roadAssistanceLogo,
			width: 250,
			height: 169,
		},
	];

	return (
		<section className="bg-[#FDFBF0] px-6 py-16 sm:py-20 lg:py-24">
			<div className="mx-auto max-w-7xl">
				{/* Heading */}
				<div className="mb-12 lg:mb-16 text-center">
					<h2 className="font-[Inter] text-3xl sm:text-4xl font-extrabold tracking-tighter text-[#1A1A1A]">
						Our popular services
					</h2>
				</div>

				{/* Cards Grid */}
				<div className="grid grid-cols-1 justify-items-center gap-8 sm:grid-cols-2 lg:grid-cols-4">
					{services.map((service, index) => (
						<div
							key={index}
							className="flex w-full max-w-64.25 flex-col overflow-visible rounded-xl bg-white shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_16px_40px_rgba(0,0,0,0.10)]"
						>
							{/* Category */}
							<div className="flex h-16 items-center justify-center rounded-t-xl bg-[#C6EAD0] px-4">
								<p className="text-center text-lg font-bold leading-tight text-[#1A1A1A]">
									{service.category}
								</p>
							</div>

							{/* Image Area */}
							<div className="relative flex h-44.75 items-center justify-center overflow-visible">
								<img
									src={service.image}
									alt="service images"
									width={service.width}
									height={service.height}
									className={
										service.badge
											? 'max-w-full h-auto object-cover'
											: 'max-w-full h-auto object-contain'
									}
								/>

								{/* Toyota Badge */}
								{service.badge && (
									<div className="absolute bottom-0 right-5 z-50 translate-y-1/2">
										<div className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-white shadow-lg">
											<img
												src={service.badge}
												alt="Toyota badge"
												width={32}
												height={28}
												className="object-contain"
											/>
										</div>
									</div>
								)}
							</div>

							{/* Divider */}
							<div className="border-t border-[#EAEAEA]" />

							{/* Content */}
							<div className="flex flex-1 flex-col items-center px-4 pt-6 pb-8 text-center">
								{/* Title */}
								<h3 className="min-h-16 text-[18px] sm:text-[20px] font-semibold leading-snug text-[#1A1A1A]">
									{service.title}
								</h3>

								{/* Rate */}
								<p className="min-h-8 text-[16px] sm:text-[18px] font-medium text-[#E75D4E]">
									{service.rate}
								</p>

								{/* Button */}
								<NavLink to="/auth/signup">
									<Button className="mt-4 inline-flex items-center gap-2 rounded-xl hover:-translate-y-0.5">
										See more
										<ArrowRight size={16} strokeWidth={2.5} />
									</Button>
								</NavLink>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
