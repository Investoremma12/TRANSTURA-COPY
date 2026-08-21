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
	type: 'text' | 'password';
	inputMode?: 'email';
	placeholder: string;
};

type SignInOption = {
	id: string;
	label: string;
	src: string;
	width: number;
	height: number;
};

export function SignIn() {
	const mobileInputVariables: InputVariable[] = [
		{ id: 1, type: 'text', placeholder: 'Email or phone number' },
		{ id: 2, type: 'password', placeholder: 'Password' },
	];

	const desktopInputVariables: InputVariable[] = [
		{
			id: 1,
			type: 'text',
			inputMode: 'email',
			placeholder: 'Email or Phone number',
		},
		{ id: 2, type: 'password', placeholder: 'Password' },
	];

	const mobileSignInOptions: SignInOption[] = [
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

	const desktopSignInOptions: SignInOption[] = [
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
					<h3 className="font-semibold text-lg md:text-2xl leading-6 md:leading-8 tracking-[-0.02em] font-poppins">
						Login to your existing account
					</h3>
					<p className="text-gray-500 max-w-92.5 md:max-w-none mt-2 md:text-base">
						Welcome back!
					</p>
				</div>

				<div>
					<div className="bg-white w-fit mt-6 md:mt-8 mx-auto border border-gray-200 max-w-[90%] md:max-w-md md:w-full h-fit p-4 md:p-8 lg:p-10 rounded-lg md:rounded-2xl md:shadow-[0_15px_50px_-15px_rgba(0,0,0,0.15)] lg:shadow-[0_15px_50px_-15px_rgba(0,0,0,0.15)] flex flex-col justify-between z-20">
						<div className="overflow-y-auto pr-1 custom-scrollbar">
							<div className="space-y-3.5 md:space-y-4">
								{mobileInputVariables.map((input) => (
									<input
										key={input.id}
										type={input.type}
										placeholder={input.placeholder}
										className="w-full border border-gray-200 rounded-xl md:rounded-2xl px-4 py-3 md:py-3.5 text-sm md:text-base placeholder:text-black font-medium outline-none focus:border-black transition-colors"
									/>
								))}
							</div>
							<div className="flex item-center gap-3 mt-4">
								<div className="relative flex items-center h-5">
									<input
										id="remember-mobile"
										type="checkbox"
										className="peer h-4 w-4 shrink-0 appearance-none rounded border border-slate-400 bg-white checked:border-indigo-600 transition-all cursor-pointer"
									/>
									<span className="absolute scale-0 peer-checked:scale-100 w-2 h-2 bg-indigo-600 rounded-[1px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-150 ease-in-out" />
								</div>
								<label
									htmlFor="remember-mobile"
									className="text-xs md:text-sm font-poppins font-normal text-gray-500 leading-3.5 md:leading-4 tracking-[-0.02em] select-none"
								>
									Remember me
								</label>
							</div>
							<button className="w-full bg-[#FED700]/90 text-black py-3.5 md:py-4 rounded-xl md:rounded-2xl text-sm md:text-base font-medium tracking-wide cursor-pointer hover:bg-[#fbbf24] transition-colors mt-5 shadow-md">
								Log in
							</button>
							<div className="flex items-center gap-3 my-5 md:my-6 text-xs font-semibold uppercase tracking-wider text-gray-400">
								<div className="h-px bg-gray-200 flex-1" />
								<span>or</span>
								<div className="h-px bg-gray-200 flex-1" />
							</div>
							<div className="flex w-full items-center justify-center gap-4 md:gap-5">
								{mobileSignInOptions.map((option) => (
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

							<div className="flex w-full items-center justify-center gap-2 text-sm md:text-base font-poppins mt-6 md:mt-8">
								<h2 className="text-black/80">Don't have an account?</h2>
								<NavLink to="/auth/signup">
									<button className="text-[#FED700] font-medium">
										Sign up
									</button>
								</NavLink>
							</div>
						</div>
					</div>
				</div>
			</div>
			{/* ===== DESKTOP / LARGE SCREEN ===== */}
			<div className="hidden lg:block">
				<div className="relative min-h-screen w-full overflow-hidden py-16 px-6 flex items-center justify-center bg-cover bg-center">
					<img
						src={backgroundImage}
						alt=""
						aria-hidden="true"
						fetchPriority="high"
						decoding="async"
						className="absolute inset-0 h-full w-full object-cover"
					/>
					<div className="absolute inset-0 bg-black/5" />
					<div className="relative w-full max-w-307.25 h-155.25 bg-[#fed700] rounded-lg pl-20 flex items-center justify-start pr-12 lg:pr-24 shadow-2xl my-30">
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
						<div className="w-112.5 text-black flex flex-col items-start text-center relative z-10 select-none">
							<div>
								<h2 className="text-2xl text-center font-bold tracking-tight mb-2 leading-tight">
									Sign up
								</h2>
								<p className="text-xl text-center font-medium font-poppins opacity-75 max-w-105 leading-relaxed mb-22">
									Transtrura is totally free to use. Sign up using your email
									address or phone number below to get started.
								</p>
								<NavLink to="/auth/signup">
									<button className="bg-white mx-auto text-black cursor-pointer font-bold text-sm px-15 py-3 rounded-lg shadow-lg hover:bg-gray-50 transition-all active:scale-95">
										Create Account
									</button>
								</NavLink>
							</div>
						</div>
						<div className="absolute -top-12 right-25 bg-white w-142 max-w-[90%] h-175.5 p-8 lg:p-10 rounded-lg shadow-[0_15px_50px_-15px_rgba(0,0,0,0.15)] flex flex-col justify-between z-20">
							<div className="overflow-y-auto pr-1 custom-scrollbar">
								<button className="absolute top-6 right-6 text-gray-400 hover:text-black transition-colors">
									<X size={20} strokeWidth={2.5} />
								</button>
								<h2 className="text-[26px] font-bold tracking-tight text-[#1A1A1A] mb-2">
									Login to your existing Transtura
								</h2>
								<p className="text-xl font-medium font-poppins text-black/80 leading-relaxed mb-11">
									Welcome back!
								</p>
								<div className="space-y-3.5">
									{desktopInputVariables.map((input) => (
										<input
											key={input.id}
											type={input.type}
											inputMode={input.inputMode}
											placeholder={input.placeholder}
											className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm placeholder:text-gray-400 font-medium outline-none focus:border-black transition-colors"
										/>
									))}
								</div>
								<div className="flex items-start gap-3 mt-7">
									<div className="relative flex items-center h-5">
										<input
											id="remember-desktop"
											type="checkbox"
											className="peer h-4 w-4 shrink-0 appearance-none rounded border border-slate-400 bg-white checked:border-indigo-600 transition-all cursor-pointer"
										/>
										<span className="absolute scale-0 peer-checked:scale-100 w-2 h-2 bg-indigo-600 rounded-[1px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-150 ease-in-out" />
									</div>
									<label
										htmlFor="remember-desktop"
										className="text-sm font-medium text-black leading-normal tracking-wide select-none"
									>
										Remember me
									</label>
								</div>
								<button className="w-full bg-[#fbbf24]/90 text-white py-3.5 rounded-xl font-bold text-sm tracking-wide cursor-pointer hover:bg-[#fbbf24] transition-colors mt-10 shadow-md">
									Log in
								</button>
								<div className="flex items-center gap-3 my-7 text-xs font-semibold uppercase tracking-wider text-gray-400">
									<div className="h-px bg-gray-200 flex-1" />
									<span>or</span>
									<div className="h-px bg-gray-200 flex-1" />
								</div>
								<div className="space-y-4">
									{desktopSignInOptions.map((option) => (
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
					</div>
				</div>
			</div>
			<Footer showDesktopFooter={false} />
		</>
	);
}
