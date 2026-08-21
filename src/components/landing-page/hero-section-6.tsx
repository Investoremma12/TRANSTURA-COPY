import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { NavLink } from 'react-router';
import busImage from '../../assets/images/bus.svg';
import saloonMaxiImage from '../../assets/images/saloon-maxi.svg';
import saloonMidiImage from '../../assets/images/saloon-midi.svg';
import suvImage from '../../assets/images/suv.svg';

const cars = [
	{
		title: 'Saloon Car Midi',
		range: '1.4 - 1.9',
		price: '₦49,999 – ₦58,999',
		img: saloonMidiImage,
	},
	{
		title: 'Saloon Car Maxi',
		range: '2.0 - 2.6',
		price: '₦51,900 – ₦59,000',
		img: saloonMaxiImage,
	},
	{
		title: 'SUV/Jeep/Crossover',
		range: '',
		price: '₦53,499 – ₦64,499',
		img: suvImage,
	},
	{
		title: 'Toyota Hiace/Bus',
		range: '',
		price: '₦53,499 – ₦64,499',
		img: busImage,
	},
	{
		title: 'Toyota Hiace/Bus',
		range: '',
		price: '₦53,499 – ₦64,499',
		img: busImage,
	},
];

export default function Hero6() {
	const [index, setIndex] = useState(0);
	const [visibleCount, setVisibleCount] = useState(1);

	useEffect(() => {
		const update = () => {
			if (window.innerWidth >= 1024) setVisibleCount(4);
			else if (window.innerWidth >= 768) setVisibleCount(2);
			else setVisibleCount(1);
		};

		update();
		window.addEventListener('resize', update);
		return () => window.removeEventListener('resize', update);
	}, []);

	const maxIndex = Math.max(0, cars.length - visibleCount);

	const next = () => {
		setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
	};

	const prev = () => {
		setIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
	};

	return (
		<section className="w-full bg-[#FFF8EC] py-20 sm:py-28 lg:py-40 px-6 md:px-16">
			<h2 className="text-center text-2xl sm:text-3xl md:text-5xl font-semibold text-black mb-10 sm:mb-12">
				Register your new vehicle in a smart way
			</h2>

			<div className="relative max-w-6xl mx-auto overflow-hidden">
				{/* Buttons */}
				<button
					onClick={prev}
					className="absolute cursor-pointer left-0 top-1/2 -translate-y-1/2 bg-yellow-400 hover:bg-yellow-500 p-2 sm:p-3 rounded-full shadow-md z-10"
				>
					<ChevronLeft size={20} className="sm:h-6 sm:w-6" />
				</button>

				<button
					onClick={next}
					className="absolute cursor-pointer right-0 top-1/2 -translate-y-1/2 bg-yellow-400 hover:bg-yellow-500 p-2 sm:p-3 rounded-full shadow-md z-10"
				>
					<ChevronRight size={20} className="sm:h-6 sm:w-6" />
				</button>

				{/* Track */}
				<div
					className="flex transition-transform duration-500 ease-in-out"
					style={{
						transform: `translateX(-${index * (100 / visibleCount)}%)`,
					}}
				>
					{cars.map((car, i) => (
						<div key={i} className="w-full md:w-1/2 lg:w-1/4 shrink-0 px-4">
							<div className="bg-[#e5e7eb] rounded-xl shadow-md p-5 h-full flex flex-col">
								<div className="relative w-full h-52 bg-white rounded-3xl flex items-center justify-center overflow-hidden">
									<img
										src={car.img}
										alt={car.title}
										className="absolute inset-0 h-full w-full object-contain p-4"
									/>

									{car.range && (
										<div className="absolute right-3 top-3">
											<span className="bg-green-500 text-white text-xs px-3 py-1 rounded-full">
												{car.range}
											</span>
										</div>
									)}
								</div>

								<div className="mt-4 flex-1">
									<h3 className="text-lg font-semibold">{car.title}</h3>

									<p className="text-sm text-gray-500">Registration</p>

									<div className="flex items-center gap-1 my-2">
										{[...Array(5)].map((_, i) => (
											<Star
												key={i}
												size={14}
												className="text-yellow-400 fill-yellow-400"
											/>
										))}
									</div>
								</div>

								<div className="flex items-center justify-between mt-4">
									<p className="font-semibold text-sm">{car.price}</p>

									<NavLink to="/auth/signup">
										<button className="bg-[#fbbf24] cursor-pointer hover:bg-[#fbbf24]/90 text-black text-xs px-3 py-2 rounded-lg">
											View Details
										</button>
									</NavLink>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
