import { X } from 'lucide-react';
import { NavLink } from 'react-router';
import Navbar from '../Navbar';
import Footer from '../Footer';
import appleLogo from '../../assets/logos/apple.svg';
import facebookLogo from '../../assets/logos/facebook-logo.png';
import googleLogo from '../../assets/logos/google-logo.png';
import backgroundImage from '../../assets/images/signup-bg-image.svg';

type InputVariable = {
	id: number;
	type: 'text' | 'email' | 'tel';
	placeholder: string;
};

type SignUpOption = {
	id: string;
	label: string;
	src: string;
	width: number;
	height: number;
};

export function SignUp() {
	const inputVariables: InputVariable[] = [
		{ id: 1, type: 'text', placeholder: 'First Name' },
		{ id: 2, type: 'text', placeholder: 'Last Name' },
		{ id: 3, type: 'email', placeholder: 'Email' },
		{ id: 4, type: 'tel', placeholder: 'Phone Number' },
	];

	const mobileSignUpOptions: SignUpOption[] = [
		{
			id: 'google',
			label: 'Continue with Google',
			src: googleLogo,
			width: 22,
			height: 22,
		},
		{
			id: 'apple',
			label: 'Continue with Apple',
			src: appleLogo,
			width: 24,
			height: 24,
		},
		{
			id: 'facebook',
			label: 'Continue with Facebook',
			src: facebookLogo,
			width: 30,
			height: 30,
		},
	];

	const desktopSignUpOptions: SignUpOption[] = [
		{
			id: 'google',
			label: 'Continue with Google',
			src: googleLogo,
			width: 20,
			height: 20,
		},
		{
			id: 'apple',
			label: 'Continue with Apple',
			src: appleLogo,
			width: 24,
			height: 24,
		},
		{
			id: 'facebook',
			label: 'Continue with Facebook',
			src: facebookLogo,
			width: 24,
			height: 24,
		},
	];

	return (
		<>
			<Navbar variant="light" mobileOverlay={false} />{' '}
			{/* ===== MOBILE / SMALL SCREEN (md: variants tune the tablet range only) ===== */}
			<div className="lg:hidden">
				<div className="px-4 md:px-0 md:max-w-md md:mx-auto md:mt-6 md:text-center">
					<h3 className="font-semibold text-xl md:text-2xl leading-6 md:leading-8 tracking-[-0.02em] font-poppins">
						Sign up for Transtura
					</h3>
					<p className="text-gray-500 max-w-92.5 md:max-w-none mt-2 md:text-base">
						Transtura is totally free to use sign up using your email address or
						phone number below to get started.
					</p>
				</div>

				<div>
					<div className="bg-white w-fit mt-6 md:mt-8 mx-auto border border-gray-200 max-w-[90%] md:max-w-md md:w-full h-fit p-4 md:p-8 lg:p-10 rounded-lg md:rounded-2xl md:shadow-[0_15px_50px_-15px_rgba(0,0,0,0.15)] lg:shadow-[0_15px_50px_-15px_rgba(0,0,0,0.15)] flex flex-col justify-between z-20">
						<div className="overflow-y-auto pr-1 custom-scrollbar">
							<div className="space-y-3.5 md:space-y-4">
								{inputVariables.map((input) => (
									<input
										key={input.id}
										type={input.type}
										placeholder={input.placeholder}
										className="w-full border border-gray-200 rounded-xl md:rounded-2xl px-4 py-3 md:py-3.5 text-sm md:text-base placeholder:text-black font-medium outline-none focus:border-black transition-colors"
									/>
								))}
							</div>
							<div className="flex items-start gap-3 mt-4">
								<div className="relative flex items-center h-5">
									<input
										id="terms-mobile"
										type="checkbox"
										className="peer h-4 w-4 shrink-0 appearance-none rounded border border-slate-400 bg-white checked:border-indigo-600 transition-all cursor-pointer"
									/>
									<span className="absolute scale-0 peer-checked:scale-100 w-2 h-2 bg-indigo-600 rounded-[1px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-150 ease-in-out" />
								</div>
								<label
									htmlFor="terms-mobile"
									className="text-xs md:text-sm font-poppins font-normal text-black leading-3.5 md:leading-4 tracking-[-0.02em] select-none"
								>
									I agree to the Transtrura{' '}
									<span className="text-[#FFCC00] font-bold underline cursor-pointer">
										Terms
									</span>
									. Learn about how we use and protect your data in our{' '}
									<span className="text-[#FFCC00] font-bold underline cursor-pointer">
										Privacy Policy
									</span>
									.
								</label>
							</div>
							<button className="w-full bg-[#FED700]/90 text-white py-3.5 md:py-4 rounded-xl md:rounded-2xl font-bold text-sm md:text-base tracking-wide cursor-pointer hover:bg-[#fbbf24] transition-colors mt-5 shadow-md">
								Create account
							</button>
							<div className="flex items-center gap-3 my-5 md:my-6 text-xs font-semibold uppercase tracking-wider text-gray-400">
								<div className="h-px bg-gray-200 flex-1" />
								<span>or</span>
								<div className="h-px bg-gray-200 flex-1" />
							</div>
							<div className="flex w-full items-center justify-center gap-4 md:gap-5">
								{mobileSignUpOptions.map((option) => (
									<button
										key={option.id}
										className="bg-[#FFF7CC] rounded-full p-1 md:p-2"
									>
										<img
											src={option.src}
											alt={option.label}
											width={option.width}
											height={option.height}
											className="md:w-7 md:h-7"
										/>
									</button>
								))}
							</div>

							<div className="flex items-center gap-2 text-sm md:text-base font-poppins mt-6 md:mt-8">
								<h2 className="text-black/80">
									Already have an existing Account?
								</h2>
								<NavLink to="/auth/signin">
									<button className="text-[#FED700] font-medium">Login</button>
								</NavLink>
							</div>
						</div>
					</div>
				</div>
			</div>
			{/* ===== DESKTOP / LARGE SCREEN ===== */}
			<div className="hidden lg:block">
				<div className="relative min-h-screen w-full flex items-center justify-center bg-cover bg-center py-16 px-6 overflow-hidden">
					<img
						src={backgroundImage}
						alt=""
						aria-hidden="true"
						fetchPriority="high"
						decoding="async"
						className="absolute inset-0 h-full w-full object-cover"
					/>
					<div className="relative w-full max-w-307.25 h-155.25 bg-[#FFCC00] rounded-lg flex items-center justify-end pr-12 lg:pr-24 shadow-2xl my-30">
						<div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none opacity-10">
							<svg
								viewBox="0 0 1000 500"
								className="absolute -left-20 -bottom-20 w-200 stroke-black fill-none"
							>
								<ellipse cx="300" cy="400" rx="200" ry="100" strokeWidth="2" />
								<ellipse cx="300" cy="400" rx="350" ry="175" strokeWidth="2" />
								<ellipse cx="300" cy="400" rx="500" ry="250" strokeWidth="2" />
							</svg>
						</div>
						<div className="absolute -top-25 left-35 bg-white w-142 max-w-[90%] h-fit p-8 lg:p-10 rounded-lg shadow-[0_15px_50px_-15px_rgba(0,0,0,0.15)] flex flex-col justify-between z-20">
							<div className="overflow-y-auto pr-1 custom-scrollbar">
								<button className="absolute top-6 right-6 text-gray-400 hover:text-black transition-colors">
									<X size={20} strokeWidth={2.5} />
								</button>
								<h2 className="text-[26px] font-bold tracking-tight text-[#1A1A1A] mb-2">
									Sign up for Transtrura
								</h2>
								<p className="text-lg font-medium font-poppins text-black leading-relaxed mb-6">
									Transtrura is totally free to use. Sign up using your email
									address or phone number below to get started.
								</p>
								<div className="space-y-3.5">
									<input
										type="text"
										placeholder="First Name"
										className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm placeholder:text-gray-400 font-medium outline-none focus:border-black transition-colors"
									/>
									<input
										type="text"
										placeholder="Last Name"
										className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm placeholder:text-gray-400 font-medium outline-none focus:border-black transition-colors"
									/>
									<input
										type="email"
										placeholder="Email"
										className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm placeholder:text-gray-400 font-medium outline-none focus:border-black transition-colors"
									/>
									<input
										type="tel"
										placeholder="Phone Number"
										className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm placeholder:text-gray-400 font-medium outline-none focus:border-black transition-colors"
									/>
								</div>
								<div className="flex items-start gap-3 mt-4">
									<div className="relative flex items-center h-5">
										<input
											id="terms-desktop"
											type="checkbox"
											className="peer h-4 w-4 shrink-0 appearance-none rounded border border-slate-400 bg-white checked:border-indigo-600 transition-all cursor-pointer"
										/>
										<span className="absolute scale-0 peer-checked:scale-100 w-2 h-2 bg-indigo-600 rounded-[1px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-150 ease-in-out" />
									</div>
									<label
										htmlFor="terms-desktop"
										className="text-sm font-medium text-black leading-normal tracking-wide select-none"
									>
										I agree to the Transtrura{' '}
										<span className="text-[#FFCC00] font-bold underline cursor-pointer">
											Terms
										</span>
										. Learn how we use and <br /> protect your data in our{' '}
										<span className="text-[#FFCC00] font-bold underline cursor-pointer">
											Privacy Policy
										</span>
										.
									</label>
								</div>
								<button className="w-full bg-[#fbbf24]/90 text-white py-3.5 rounded-xl font-bold text-sm tracking-wide cursor-pointer hover:bg-[#fbbf24] transition-colors mt-5 shadow-md">
									Create account
								</button>
								<div className="flex items-center gap-3 my-5 text-xs font-semibold uppercase tracking-wider text-gray-400">
									<div className="h-px bg-gray-200 flex-1" />
									<span>or</span>
									<div className="h-px bg-gray-200 flex-1" />
								</div>
								<div className="space-y-4">
									{desktopSignUpOptions.map((option) => (
										<button
											key={option.id}
											className="w-full border border-[#4b4efc] py-2 flex items-center text-[#4b4efc] rounded-md text-lg"
										>
											<img
												src={option.src}
												alt={option.label}
												width={option.width}
												height={option.height}
												className="ml-5"
											/>
											<span className="mx-auto">{option.label}</span>
										</button>
									))}
								</div>
							</div>
						</div>
						<div className="max-w-90 text-center text-black flex flex-col items-center justify-center relative z-10 select-none">
							<h2 className="text-2xl font-bold text-nowrap tracking-tight mb-2 leading-tight">
								Already have an existing Account?
							</h2>
							<p className="text-[16px] font-medium -ml-27 opacity-75 text-nowrap max-w-65 leading-relaxed mb-22">
								Welcome back! Login to your existing account panel.
							</p>
							<NavLink to="/signin">
								<button className="bg-white text-black cursor-pointer font-bold text-sm px-15 py-3 rounded-lg shadow-lg hover:bg-gray-50 transition-all active:scale-95">
									Log in
								</button>
							</NavLink>
						</div>
					</div>
				</div>
			</div>
			<Footer showDesktopFooter={false} />
		</>
	);
}
