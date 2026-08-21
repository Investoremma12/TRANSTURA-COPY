import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, MapPin, Upload, CheckCircle } from 'lucide-react';
import Button from '../ui/button';
import { useNavbarContext } from '../context/use-navbar-context';
import heroImage1 from '../../assets/images/hero-image1.svg';
import heroImage2 from '../../assets/images/hero-image2.svg';
import womanPhone from '../../assets/images/woman-phone.svg';

const slides = [
	{
		id: 0,
		name: 'Hero1',
		background: 'bg-white',
		textColor: 'text-black',
		// marginTop is a desktop-only nudge for this slide's hero art —
		// scoped to lg so it doesn't stack with the mobile pt-24 below
		marginTop: 'lg:mt-16',

		title: (
			<>
				Renew and manage <br />
				your vehicle papers online
			</>
		),
	},

	{
		id: 1,
		name: 'Hero2',
		background: 'bg-cover bg-center',
		backgroundImage: heroImage1,
		textColor: 'text-white',
		marginTop: 'lg:mt-39',

		title: (
			<>
				Compare and buy car
				<br />
				insurance in minutes
			</>
		),
	},

	{
		id: 2,
		name: 'Hero3',
		background: 'bg-cover bg-center',
		backgroundImage: heroImage2,
		textColor: 'text-white',
		marginTop: 'lg:mt-39',

		title: (
			<>
				Connect with vetted
				<br />
				service providers for your
				<br />
				auto needs
			</>
		),
	},
];

export default function Hero1() {
	const [current, setCurrent] = useState<number>(0);

	const { setCurrentHero } = useNavbarContext();

	useEffect(() => {
		const interval = setInterval(() => {
			setCurrent((prev) => {
				const next = prev === slides.length - 1 ? 0 : prev + 1;

				setCurrentHero(next);

				return next;
			});
		}, 5000);

		return () => clearInterval(interval);
	}, [setCurrentHero]);

	const currentSlide = slides[current];

	return (
		<div className="relative min-h-screen lg:h-screen overflow-hidden">
			<AnimatePresence mode="sync">
				<motion.section
					key={currentSlide.id}
					initial={{ x: '100%' }}
					animate={{ x: 0 }}
					exit={{ x: '-100%' }}
					transition={{
						duration: 0.65,
						ease: [0.65, 0, 0.35, 1],
					}}
					className={`absolute inset-0 min-h-screen lg:h-screen w-full overflow-hidden font-arial ${currentSlide.background}`}
					style={
						currentSlide.backgroundImage
							? { backgroundImage: `url(${currentSlide.backgroundImage})` }
							: undefined
					}
				>
					<div
						className={`flex w-full flex-col lg:flex-row items-center justify-between gap-10 lg:gap-20 px-6 sm:px-10 lg:px-6 pt-24 pb-16 lg:py-0 ${currentSlide.marginTop}`}
					>
						{/* LEFT SIDE */}
						<motion.div
							initial={{
								opacity: 0,
								y: 40,
							}}
							animate={{
								opacity: 1,
								y: 0,
							}}
							transition={{
								delay: 0.2,
								duration: 0.6,
							}}
							className="flex w-full flex-col items-center justify-center text-center lg:w-auto lg:items-start lg:text-left"
						>
							<h1
								className={`text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-bold leading-tight tracking-tight ${currentSlide.textColor}`}
							>
								{currentSlide.title}
							</h1>

							<p
								className={`mt-6 max-w-full sm:max-w-150 text-base sm:text-lg lg:text-xl font-medium leading-relaxed ${
									currentSlide.name === 'Hero1' ? 'text-black' : 'text-white/80'
								}`}
							>
								From auto repair to car insurance to vehicle papers renewal,
								<br className="hidden lg:block" />
								we make it easy to connect with vendors that you can trust.{' '}
							</p>

							{/* SEARCH BAR */}
							<motion.div
								initial={{
									opacity: 0,
									y: 25,
								}}
								animate={{
									opacity: 1,
									y: 0,
								}}
								transition={{
									delay: 0.35,
									duration: 0.6,
								}}
								className="z-40 mt-8 lg:mt-10 flex w-full max-w-180 flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 rounded-xl bg-white p-4 sm:py-3 sm:pr-4 shadow-[0_10px_40px_rgba(0,0,0,0.08)]"
							>
								{/* SEARCH INPUT */}
								<div className="flex flex-1 items-center gap-3 px-2 sm:px-4">
									<div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#fff9e6]">
										<Search className="h-6 w-6 text-[#fbbf24]" />
									</div>

									<input
										className="h-8 w-full sm:w-60 text-sm font-medium outline-none placeholder:text-base sm:placeholder:text-lg placeholder:font-medium placeholder:text-black"
										placeholder="Search for anything"
									/>
								</div>

								{/* DIVIDER */}
								<div className="hidden h-9 w-px bg-gray-200 md:block" />

								{/* LOCATION */}
								<div className="flex items-center gap-3 px-2 sm:px-4">
									<div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#fff9e6]">
										<MapPin className="h-6 w-6 text-[#fbbf24]" />
									</div>

									<p className="text-nowrap text-sm font-medium text-[#1a1c1e]">
										Near me
									</p>
								</div>

								<Button className="w-full sm:w-auto font-semibold text-white transition-all hover:scale-[1.02]">
									Search
								</Button>
							</motion.div>
						</motion.div>

						{/* RIGHT SIDE */}
						{currentSlide.name === 'Hero1' && (
							<motion.div
								initial={{
									opacity: 0,
									x: 80,
								}}
								animate={{
									opacity: 1,
									x: 0,
								}}
								transition={{
									delay: 0.2,
									duration: 0.8,
								}}
								className="relative mt-4 hidden w-full items-center justify-center md:flex lg:mt-16 lg:w-auto lg:justify-end"
							>
								{/* YELLOW CIRCLE */}
								<div className="absolute mt-16 h-56 w-56 rounded-full bg-[#fef3c4] sm:mt-24 sm:h-80 sm:w-80 lg:mt-70 lg:h-160 lg:w-175" />

								{/* IMAGE */}
								<motion.div
									animate={{
										y: [0, -10, 0],
									}}
									transition={{
										duration: 4,
										repeat: Infinity,
										ease: 'easeInOut',
									}}
									className="relative z-10"
								>
									<img
										alt="Woman holding phone"
										src={womanPhone}
										width={400}
										height={400}
										className="h-auto w-52 sm:w-72 lg:w-100"
									/>
								</motion.div>

								{/* CARD 1 — desktop only, absolute offsets are tuned for large screens */}
								<motion.div
									animate={{
										y: [0, -8, 0],
									}}
									transition={{
										duration: 3,
										repeat: Infinity,
										ease: 'easeInOut',
									}}
									className="absolute -left-95 top-19 z-20 hidden w-100 rounded-2xl bg-white px-5 py-5 shadow-[0_10px_40px_rgba(0,0,0,0.08)] lg:block"
								>
									<div className="flex items-center gap-3">
										<div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#fff4db]">
											<Upload className="h-8 w-12 text-[#ff9a62]" />
										</div>

										<p className="text-xl font-bold text-[#1a1c1e]">
											Upload your documents
										</p>
									</div>
								</motion.div>

								{/* CARD 2 — desktop only */}
								<motion.div
									animate={{
										y: [0, 8, 0],
									}}
									transition={{
										duration: 4,
										repeat: Infinity,
										ease: 'easeInOut',
									}}
									className="absolute -left-70 top-45 z-20 hidden w-100 rounded-2xl bg-white px-5 py-3 shadow-[0_10px_40px_rgba(0,0,0,0.08)] lg:block"
								>
									<div className="flex items-start gap-3">
										<div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-700">
											<CheckCircle className="h-5 w-5 text-white" />
										</div>

										<div>
											<h4 className="text-xl font-bold text-[#1a1c1e]">
												Documents approved
											</h4>

											<p className="mt-1 text-lg leading-relaxed text-gray-400">
												Congrats your documents have
												<br />
												been approved
											</p>
										</div>
									</div>
								</motion.div>
							</motion.div>
						)}
					</div>

					{/* DOTS */}
					<div className="absolute bottom-6 sm:bottom-10 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3">
						{slides.map((slide, index) => (
							<motion.div
								key={slide.id}
								animate={{
									width: current === index ? 42 : 12,
								}}
								transition={{
									duration: 0.35,
								}}
								className="h-3 rounded-full bg-[#fbbf24]"
							/>
						))}
					</div>
				</motion.section>
			</AnimatePresence>
		</div>
	);
}
