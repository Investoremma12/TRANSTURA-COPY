import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

import { AnimatePresence, motion, type Variants } from 'framer-motion';

export default function Hero5() {
	const reviews = [
		{
			name: 'Daniel Adeolu',
			rating: 5,
			text: `Transtura is a place I would recommend for every auto owners. If you need to fix something in your car, buy spare parts or renew your vehicle papers, go to Transtura`,
		},
		{
			name: 'Joshua Igba',
			rating: 4,
			text: `Fleet registration, especially for dispatch bikes has been a hassle. Running into agents who process fake documents is very rampant. Transtura was instrumental in helping us automate our fleet registration and insurance cover purchase in a few days.`,
		},
		{
			name: 'Kelvin Chibuzor',
			rating: 5,
			text: `Transtura team are very knowledgeable, polite and professional. They won our business with their understanding of our needs. We were able to get better rates for fleet insurance.`,
		},
	];

	// Drives the single-card carousel shown below md, where all 3 reviews
	// don't fit side by side. At md+ every review is already visible in the
	// grid, so Previous/Next simply aren't rendered there — see the button
	// row below.
	const [index, setIndex] = useState(0);

	const goPrev = () => {
		setIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
	};

	const goNext = () => {
		setIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
	};

	// ✅ Proper TypeScript variants
	const container: Variants = {
		hidden: { opacity: 0 },
		show: {
			opacity: 1,
			transition: {
				staggerChildren: 0.18,
			},
		},
	};

	const card: Variants = {
		hidden: { opacity: 0, y: 40, scale: 0.96 },
		show: {
			opacity: 1,
			y: 0,
			scale: 1,
			transition: {
				duration: 0.6,
				ease: 'easeOut',
			},
		},
	};

	return (
		<section className="relative bg-white py-16 sm:py-20 lg:py-24 px-6 overflow-hidden">
			<div className="mx-auto max-w-7xl">
				{/* Heading */}
				<div className="text-center mb-12 lg:mb-16">
					<motion.h2
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6 }}
						className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1A1A1A]"
					>
						Our customers reviews
					</motion.h2>

					<motion.p
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ delay: 0.1, duration: 0.6 }}
						className="mt-4 text-lg sm:text-xl lg:text-[26px] text-black"
					>
						What our loyal and dedicated users are saying
					</motion.p>
				</div>

				{/* Background */}
				<div className="absolute inset-0 pointer-events-none">
					<motion.svg
						animate={{ x: [0, 10, 0] }}
						transition={{ repeat: Infinity, duration: 8 }}
						className="absolute -left-40 top-10 w-175 opacity-30"
						viewBox="0 0 700 200"
						fill="none"
					>
						<path
							d="M0 120 C150 20, 350 220, 700 80"
							stroke="#FACC15"
							strokeWidth="2"
							fill="none"
						/>
					</motion.svg>

					<motion.svg
						animate={{ x: [0, -10, 0] }}
						transition={{ repeat: Infinity, duration: 10 }}
						className="absolute -right-40 top-40 w-175 opacity-20"
						viewBox="0 0 700 200"
						fill="none"
					>
						<path
							d="M0 100 C200 200, 400 0, 700 140"
							stroke="#FACC15"
							strokeWidth="2"
							fill="none"
						/>
					</motion.svg>

					<motion.svg
						animate={{ y: [0, 10, 0] }}
						transition={{ repeat: Infinity, duration: 9 }}
						className="absolute left-1/4 -bottom-20 w-200 opacity-20"
						viewBox="0 0 800 200"
						fill="none"
					>
						<path
							d="M0 120 C200 0, 500 200, 800 60"
							stroke="#FACC15"
							strokeWidth="2"
							fill="none"
						/>
					</motion.svg>

					{/* dots */}
					<motion.div
						animate={{ opacity: [0.2, 0.4, 0.2] }}
						transition={{ repeat: Infinity, duration: 4 }}
						className="absolute left-4 -bottom-7 grid grid-cols-5 gap-2"
					>
						{Array.from({ length: 25 }).map((_, i) => (
							<div key={i} className="w-4 h-4 rounded-full bg-[#f0f2f3]" />
						))}
					</motion.div>
				</div>

				{/* Cards */}
				<div className="relative z-10">
					{/* MOBILE / TABLET — single-card carousel, driven by index */}
					<div className="md:hidden">
						<AnimatePresence mode="wait">
							<motion.div
								key={reviews[index].name}
								initial={{ opacity: 0, x: 30 }}
								animate={{ opacity: 1, x: 0 }}
								exit={{ opacity: 0, x: -30 }}
								transition={{ duration: 0.35 }}
								className="bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] p-6 flex flex-col"
							>
								<h3 className="text-xl font-semibold text-[#1A1A1A]">
									{reviews[index].name}
								</h3>

								<div className="flex gap-1 mt-3 mb-5">
									{Array.from({ length: 5 }).map((_, i) => (
										<Star
											key={i}
											size={18}
											className={
												i < reviews[index].rating
													? 'fill-[#f59e0b] text-[#f59e0b]'
													: 'text-[#f59e0b]'
											}
										/>
									))}
								</div>

								<p className="text-black text-[16px] leading-relaxed">
									{reviews[index].text}
								</p>
							</motion.div>
						</AnimatePresence>

						{/* Slide position indicator */}
						<div className="flex items-center justify-center gap-2 mt-6">
							{reviews.map((review, i) => (
								<button
									key={review.name}
									onClick={() => setIndex(i)}
									aria-label={`Show review from ${review.name}`}
									className={`h-2 rounded-full transition-all ${
										i === index ? 'w-6 bg-[#0F172A]' : 'w-2 bg-gray-300'
									}`}
								/>
							))}
						</div>
					</div>

					{/* DESKTOP / LARGE TABLET — all reviews visible, no pagination needed */}
					<motion.div
						variants={container}
						initial="hidden"
						whileInView="show"
						viewport={{ once: true }}
						className="hidden md:grid md:grid-cols-3 gap-6 sm:gap-8"
					>
						{reviews.map((review, i) => (
							<motion.div
								key={i}
								variants={card}
								whileHover={{ y: -10, scale: 1.02 }}
								transition={{ type: 'spring', stiffness: 200 }}
								className="bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] p-6 sm:p-8 flex flex-col"
							>
								<h3 className="text-xl font-semibold text-[#1A1A1A]">
									{review.name}
								</h3>

								<div className="flex gap-1 mt-3 mb-5">
									{Array.from({ length: 5 }).map((_, i) => (
										<Star
											key={i}
											size={18}
											className={
												i < review.rating
													? 'fill-[#f59e0b] text-[#f59e0b]'
													: 'text-[#f59e0b]'
											}
										/>
									))}
								</div>

								<p className="text-black text-[17px] leading-relaxed">
									{review.text}
								</p>
							</motion.div>
						))}
					</motion.div>
				</div>

				{/* Buttons — only shown where they actually do something: the
				    mobile/tablet single-card carousel above. At md+ every
				    review is already on screen, so there's nothing to page. */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					className="flex md:hidden justify-center mt-10 gap-4"
				>
					<button
						onClick={goPrev}
						className="flex items-center justify-center gap-2 cursor-pointer px-5 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-100 transition"
					>
						<ChevronLeft size={20} className="text-[#9bd609]" />
						Previous
					</button>

					<button
						onClick={goNext}
						className="flex items-center justify-center cursor-pointer gap-2 px-5 py-2 bg-[#0F172A] text-white rounded-lg hover:bg-black transition"
					>
						Next
						<ChevronRight size={20} className="text-[#9bd609]" />
					</button>
				</motion.div>
			</div>
		</section>
	);
}
