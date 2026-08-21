import { Zap, Bell, ShieldCheck, Check } from 'lucide-react';
import appleStoreLogo from '../../assets/logos/apple.png';
import backPhone from '../../assets/images/2-iphone13-black-background.svg';
import backPhoneLabel from '../../assets/images/2-iphone-13-label.svg';
import frontPhone from '../../assets/images/iphone13-black-background.svg';
import frontPhoneLabel from '../../assets/images/iphone-13-label.svg';
import playStoreLogo from '../../assets/logos/playstore.svg';

export default function Hero8() {
	const features = [
		'Read reviews and book',
		'File and track insurance claims',
		'Manage and download documents',
		'Compare prices with trusted vendors',
	];

	return (
		<section className="relative overflow-hidden bg-white px-6 py-16 sm:py-20 lg:py-24 lg:px-13">
			<div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 lg:items-start lg:gap-80 lg:grid-cols-2">
				{/* LEFT SIDE */}
				<div className="relative flex items-center justify-center">
					{/* Dot background (bottom right like design) — desktop flourish only */}
					<div className="absolute bottom-0 right-0 hidden lg:grid grid-cols-4 gap-3 opacity-40">
						{Array.from({ length: 16 }).map((_, i) => (
							<div key={i} className="h-2 w-2 rounded-full bg-gray-300" />
						))}
					</div>

					{/* PHONE STACK WRAPPER */}
					<div className="relative flex items-center justify-center">
						{/* BACK PHONE — desktop only, hidden below lg to avoid stacking two phones on small screens */}
						<div className="relative z-10 hidden lg:block translate-x-6">
							<img src={backPhone} alt="phone frame" width={220} height={430} />
							<img
								src={backPhoneLabel}
								alt="screen"
								width={200}
								height={400}
								className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
							/>
						</div>

						{/* FRONT PHONE */}
						<div className="relative z-20 lg:-ml-10">
							<img
								src={frontPhone}
								alt="phone frame"
								width={260}
								height={510}
								className="h-auto w-40 sm:w-52 lg:w-65"
							/>
							<img
								src={frontPhoneLabel}
								alt="screen"
								width={235}
								height={495}
								className="absolute left-1/2 top-1/2 h-[92%] w-[90%] -translate-x-1/2 -translate-y-1/2 object-contain"
							/>

							{/* FLOAT CARD 1 — desktop only, offsets tuned for large screens */}
							<div className="absolute left-55 top-0 hidden lg:block w-37.5 rounded-2xl backdrop-blur bg-white/50 p-4 shadow-lg">
								<div className="flex flex-col items-center">
									<div>
										<p className="text-lg">
											Download in <br />
											few seconds
										</p>
									</div>
									<Zap className="h-14 w-7 fill-[#f2994a] text-[#f2994a]" />
								</div>
							</div>

							{/* FLOAT CARD 2 — desktop only */}
							<div className="absolute -right-80 top-37.5 hidden lg:block w-77.5 rounded-2xl backdrop-blur bg-white/50 p-4 shadow-lg">
								<div className="flex items-center gap-3">
									<div>
										<p className="text-xl text-black/70 text-nowrap font-bold">
											Recieve real-time updates
										</p>
										<p className="text-lg text-gray-500">
											You have one new notification{' '}
										</p>
									</div>
									<Bell className="h-5 w-5 text-[#00A651] fill-[#00A651]" />
								</div>
							</div>

							{/* FLOAT CARD 3 — desktop only */}
							<div className="absolute z-100 -right-58 top-65 hidden lg:block rounded-2xl backdrop-blur bg-[#fee6aa]/70 p-5 shadow-lg">
								<div className="flex items-center text-center">
									<div>
										<p className="text-center font-medium text-[16.82px] leading-[26.29px] tracking-[0.5%] text-sm font-[Poppins]">
											Secure and Secure <br /> Payments Process
										</p>
									</div>
								</div>
							</div>
							<div className="absolute -right-70 bottom-35 hidden lg:flex h-15 w-22 items-center justify-center rounded-3xl bg-[#22c55e]">
								<ShieldCheck className="h-12 w-12 fill-white text-[#22c55e]" />
							</div>
						</div>
					</div>
				</div>

				{/* RIGHT SIDE */}
				<div className="max-w-xl text-center lg:text-left">
					<p className="text-base sm:text-lg font-bold uppercase text-[#22c55e]">
						Download Our App
					</p>

					<h2 className="text-3xl mt-4 font-bold tracking-tighter text-black sm:text-4xl lg:text-[56px]">
						Get many things
						<br /> done in one app!
					</h2>

					<div className="h-0.5 w-full max-w-100 mx-auto lg:mx-0 bg-[#e6e6e6] my-8 sm:my-10" />

					{/* FEATURES */}
					<div className="space-y-5 text-left max-w-sm mx-auto lg:mx-0 lg:max-w-none">
						{features.map((f, i) => (
							<div key={i} className="flex items-center gap-4">
								<div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FFCC00]">
									<Check className="h-4 w-4 text-black" />
								</div>
								<p className="text-base sm:text-lg font-bold text-gray-600">
									{f}
								</p>
							</div>
						))}
					</div>

					{/* BUTTONS */}
					<div className="mt-10 flex flex-col items-center gap-6 sm:flex-row sm:justify-center sm:gap-12 lg:justify-start">
						<a
							href="https://apps.apple.com/"
							target="_blank"
							rel="noreferrer"
							className="flex w-full max-w-40 cursor-pointer items-center gap-3 rounded-lg bg-black py-2 px-2 text-white transition hover:scale-105"
						>
							<img
								src={appleStoreLogo}
								alt="appleIcon"
								width={27}
								height={27}
							/>
							<div>
								<p className="text-xs text-white/70">Download on the</p>
								<p className="text-lg font-semibold">App Store</p>
							</div>
						</a>

						<a
							href="https://play.google.com/store"
							target="_blank"
							rel="noreferrer"
							className="flex w-full max-w-40 cursor-pointer items-center gap-1 rounded-lg bg-black py-2 px-2 text-white transition hover:scale-105"
						>
							<img
								src={playStoreLogo}
								alt="playstoreIcon"
								width={24}
								height={24}
							/>
							<div>
								<p className="text-xs text-white/70">Get it on</p>
								<p className="text-lg font-semibold">Google Play</p>
							</div>
						</a>
					</div>
				</div>
			</div>
		</section>
	);
}
