import { useState } from 'react';
import { X } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router';
import { useForm } from 'react-hook-form';

import Navbar from '../Navbar';
import Footer from '../Footer';

import appleLogo from '../../assets/logos/apple.svg';
import facebookLogo from '../../assets/logos/facebook-logo.png';
import googleLogo from '../../assets/logos/google-logo.png';
import backgroundImage from '../../assets/images/signup-bg-image.svg';

import { saveUserAccount } from '../data/auth-data';

/* ========================================================= */
/* TYPES */
/* ========================================================= */

type SignUpOption = {
	id: string;
	label: string;
	src: string;
	width: number;
	height: number;
};

type SignUpFormData = {
	firstName: string;
	lastName: string;
	email: string;
	phone: string;
	password: string;
};

/* ========================================================= */
/* COMPONENT */
/* ========================================================= */

export default function SignUp() {
	const navigate = useNavigate();

	const [termsAccepted, setTermsAccepted] = useState(false);

	const {
		register,
		handleSubmit,
		watch,
		formState: { errors },
	} = useForm<SignUpFormData>({
		mode: 'onChange',
	});

	const firstName = watch('firstName', '');
	const lastName = watch('lastName', '');
	const email = watch('email', '');
	const phone = watch('phone', '');
	const password = watch('password', '');

	/* ========================================================= */
	/* SOCIAL OPTIONS */
	/* ========================================================= */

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

	/* ========================================================= */
	/* INPUT STYLE */
	/* ========================================================= */

	const getInputClass = (value: string, hasError: boolean, mobile = false) => {
		const base = mobile
			? 'w-full rounded-xl md:rounded-2xl px-4 py-3 md:py-3.5 text-sm md:text-base placeholder:text-black font-medium outline-none transition-all'
			: 'w-full rounded-xl px-4 py-3 text-sm placeholder:text-gray-400 font-medium outline-none transition-all';

		if (!value) {
			return `${base} border border-gray-200 focus:border-black`;
		}

		if (hasError) {
			return `${base} border border-red-500 shadow-[0_0_8px_rgba(239,68,68,0.25)] bg-red-50/30`;
		}

		return `${base} border border-green-500 shadow-[0_0_8px_rgba(34,197,94,0.25)] bg-green-50/30`;
	};

	/* ========================================================= */
	/* CREATE ACCOUNT */
	/* ========================================================= */

	const handleCreateAccount = (data: SignUpFormData) => {
		if (!termsAccepted) {
			return;
		}

		saveUserAccount({
			firstName: data.firstName.trim(),
			lastName: data.lastName.trim(),
			email: data.email.trim().toLowerCase(),
			phone: data.phone.trim(),
			password: data.password,
		});

		navigate('/auth/signin');
	};

	return (
		<>
			<Navbar variant="light" mobileOverlay={false} />

			{/* ===================================================== */}
			{/* MOBILE */}
			{/* ===================================================== */}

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
					<div className="bg-white w-fit mt-6 md:mt-8 mx-auto border border-gray-200 max-w-[90%] md:max-w-md md:w-full h-fit p-4 md:p-8 rounded-lg md:rounded-2xl md:shadow-[0_15px_50px_-15px_rgba(0,0,0,0.15)] flex flex-col justify-between z-20">
						<div className="overflow-y-auto pr-1 custom-scrollbar">
							<form onSubmit={handleSubmit(handleCreateAccount)}>
								<div className="space-y-3.5 md:space-y-4">
									{/* FIRST NAME */}

									<div>
										<input
											type="text"
											placeholder="First Name"
											{...register('firstName', {
												required: 'First name is required',
												minLength: {
													value: 2,
													message: 'First name must be at least 2 characters',
												},
											})}
											className={getInputClass(
												firstName,
												!!errors.firstName,
												true,
											)}
										/>

										{errors.firstName && (
											<p className="mt-1.5 px-1 text-xs font-medium text-red-500">
												{errors.firstName.message}
											</p>
										)}
									</div>

									{/* LAST NAME */}

									<div>
										<input
											type="text"
											placeholder="Last Name"
											{...register('lastName', {
												required: 'Last name is required',
												minLength: {
													value: 2,
													message: 'Last name must be at least 2 characters',
												},
											})}
											className={getInputClass(
												lastName,
												!!errors.lastName,
												true,
											)}
										/>

										{errors.lastName && (
											<p className="mt-1.5 px-1 text-xs font-medium text-red-500">
												{errors.lastName.message}
											</p>
										)}
									</div>

									{/* EMAIL */}

									<div>
										<input
											type="email"
											placeholder="Email"
											{...register('email', {
												required: 'Email is required',
												pattern: {
													value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
													message: 'Please enter a valid email',
												},
											})}
											className={getInputClass(email, !!errors.email, true)}
										/>

										{errors.email && (
											<p className="mt-1.5 px-1 text-xs font-medium text-red-500">
												{errors.email.message}
											</p>
										)}
									</div>

									{/* PHONE */}

									<div>
										<input
											type="tel"
											placeholder="Phone Number"
											{...register('phone', {
												required: 'Phone number is required',
												pattern: {
													value: /^[0-9+\-\s()]{7,20}$/,
													message: 'Please enter a valid phone number',
												},
											})}
											className={getInputClass(phone, !!errors.phone, true)}
										/>

										{errors.phone && (
											<p className="mt-1.5 px-1 text-xs font-medium text-red-500">
												{errors.phone.message}
											</p>
										)}
									</div>

									{/* PASSWORD */}

									<div>
										<input
											type="password"
											placeholder="Password"
											autoComplete="new-password"
											{...register('password', {
												required: 'Password is required',
												minLength: {
													value: 6,
													message: 'Password must be at least 6 characters',
												},
											})}
											className={getInputClass(
												password,
												!!errors.password,
												true,
											)}
										/>

										{errors.password && (
											<p className="mt-1.5 px-1 text-xs font-medium text-red-500">
												{errors.password.message}
											</p>
										)}
									</div>
								</div>

								{/* TERMS */}

								<div className="flex items-start gap-3 mt-4">
									<div className="relative flex items-center h-5">
										<input
											id="terms-mobile"
											type="checkbox"
											checked={termsAccepted}
											onChange={(e) => setTermsAccepted(e.target.checked)}
											className="peer h-4 w-4 shrink-0 appearance-none rounded border border-slate-400 bg-white checked:border-indigo-600 transition-all cursor-pointer"
										/>

										<span className="absolute scale-0 peer-checked:scale-100 w-2 h-2 bg-indigo-600 rounded-[1px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-150 ease-in-out" />
									</div>

									<label
										htmlFor="terms-mobile"
										className="text-xs md:text-sm font-poppins font-normal text-black leading-3.5 md:leading-4 tracking-[-0.02em] select-none"
									>
										I agree to the Transtura{' '}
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

								{/* CREATE */}

								<button
									type="submit"
									disabled={!termsAccepted}
									className="w-full bg-[#FED700]/90 text-white py-3.5 md:py-4 rounded-xl md:rounded-2xl font-bold text-sm md:text-base tracking-wide cursor-pointer hover:bg-[#fbbf24] transition-colors mt-5 shadow-md disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-none"
								>
									Create account
								</button>
							</form>

							{/* OR */}

							<div className="flex items-center gap-3 my-5 md:my-6 text-xs font-semibold uppercase tracking-wider text-gray-400">
								<div className="h-px bg-gray-200 flex-1" />
								<span>or</span>
								<div className="h-px bg-gray-200 flex-1" />
							</div>

							{/* SOCIAL */}

							<div className="flex w-full items-center justify-center gap-4 md:gap-5">
								{mobileSignUpOptions.map((option) => (
									<button
										type="button"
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

								<NavLink
									to="/auth/signin"
									className="text-[#FED700] font-medium"
								>
									Login
								</NavLink>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* ===================================================== */}
			{/* DESKTOP */}
			{/* ===================================================== */}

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

						{/* SIGNUP CARD */}

						<div className="absolute -top-25 left-35 bg-white w-142 max-w-[90%] h-fit p-8 lg:p-10 rounded-lg shadow-[0_15px_50px_-15px_rgba(0,0,0,0.15)] flex flex-col justify-between z-20">
							<div className="overflow-y-auto pr-1 custom-scrollbar">
								<button
									type="button"
									className="absolute top-6 right-6 text-gray-400 hover:text-black transition-colors"
								>
									<X size={20} strokeWidth={2.5} />
								</button>

								<h2 className="text-[26px] font-bold tracking-tight text-[#1A1A1A] mb-2">
									Sign up for Transtura
								</h2>

								<p className="text-lg font-medium font-poppins text-black leading-relaxed mb-6">
									Transtura is totally free to use. Sign up using your email
									address or phone number below to get started.
								</p>

								<form onSubmit={handleSubmit(handleCreateAccount)}>
									<div className="space-y-3.5">
										{/* FIRST NAME */}

										<div>
											<input
												type="text"
												placeholder="First Name"
												{...register('firstName', {
													required: 'First name is required',
													minLength: {
														value: 2,
														message: 'First name must be at least 2 characters',
													},
												})}
												className={getInputClass(firstName, !!errors.firstName)}
											/>

											{errors.firstName && (
												<p className="mt-1.5 px-1 text-xs font-medium text-red-500">
													{errors.firstName.message}
												</p>
											)}
										</div>

										{/* LAST NAME */}

										<div>
											<input
												type="text"
												placeholder="Last Name"
												{...register('lastName', {
													required: 'Last name is required',
													minLength: {
														value: 2,
														message: 'Last name must be at least 2 characters',
													},
												})}
												className={getInputClass(lastName, !!errors.lastName)}
											/>

											{errors.lastName && (
												<p className="mt-1.5 px-1 text-xs font-medium text-red-500">
													{errors.lastName.message}
												</p>
											)}
										</div>

										{/* EMAIL */}

										<div>
											<input
												type="email"
												placeholder="Email"
												{...register('email', {
													required: 'Email is required',
													pattern: {
														value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
														message: 'Please enter a valid email',
													},
												})}
												className={getInputClass(email, !!errors.email)}
											/>

											{errors.email && (
												<p className="mt-1.5 px-1 text-xs font-medium text-red-500">
													{errors.email.message}
												</p>
											)}
										</div>

										{/* PHONE */}

										<div>
											<input
												type="tel"
												placeholder="Phone Number"
												{...register('phone', {
													required: 'Phone number is required',
													pattern: {
														value: /^[0-9+\-\s()]{7,20}$/,
														message: 'Please enter a valid phone number',
													},
												})}
												className={getInputClass(phone, !!errors.phone)}
											/>

											{errors.phone && (
												<p className="mt-1.5 px-1 text-xs font-medium text-red-500">
													{errors.phone.message}
												</p>
											)}
										</div>

										{/* PASSWORD */}

										<div>
											<input
												type="password"
												placeholder="Password"
												autoComplete="new-password"
												{...register('password', {
													required: 'Password is required',
													minLength: {
														value: 6,
														message: 'Password must be at least 6 characters',
													},
												})}
												className={getInputClass(password, !!errors.password)}
											/>

											{errors.password && (
												<p className="mt-1.5 px-1 text-xs font-medium text-red-500">
													{errors.password.message}
												</p>
											)}
										</div>
									</div>

									{/* TERMS */}

									<div className="flex items-start gap-3 mt-4">
										<div className="relative flex items-center h-5">
											<input
												id="terms-desktop"
												type="checkbox"
												checked={termsAccepted}
												onChange={(e) => setTermsAccepted(e.target.checked)}
												className="peer h-4 w-4 shrink-0 appearance-none rounded border border-slate-400 bg-white checked:border-indigo-600 transition-all cursor-pointer"
											/>

											<span className="absolute scale-0 peer-checked:scale-100 w-2 h-2 bg-indigo-600 rounded-[1px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-transform duration-150 ease-in-out" />
										</div>

										<label
											htmlFor="terms-desktop"
											className="text-sm font-medium text-black leading-normal tracking-wide select-none"
										>
											I agree to the Transtura{' '}
											<span className="text-[#FFCC00] font-bold underline cursor-pointer">
												Terms
											</span>
											. Learn how we use and <br />
											protect your data in our{' '}
											<span className="text-[#FFCC00] font-bold underline cursor-pointer">
												Privacy Policy
											</span>
											.
										</label>
									</div>

									<button
										type="submit"
										disabled={!termsAccepted}
										className="w-full bg-[#fbbf24]/90 text-white py-3.5 rounded-xl font-bold text-sm tracking-wide cursor-pointer hover:bg-[#fbbf24] transition-colors mt-5 shadow-md disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400 disabled:shadow-none"
									>
										Create account
									</button>
								</form>

								{/* OR */}

								<div className="flex items-center gap-3 my-5 text-xs font-semibold uppercase tracking-wider text-gray-400">
									<div className="h-px bg-gray-200 flex-1" />
									<span>or</span>
									<div className="h-px bg-gray-200 flex-1" />
								</div>

								{/* SOCIAL */}

								<div className="space-y-4">
									{desktopSignUpOptions.map((option) => (
										<button
											type="button"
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

						{/* RIGHT SIDE */}

						<div className="max-w-90 text-center text-black flex flex-col items-center justify-center relative z-10 select-none">
							<h2 className="text-2xl font-bold text-nowrap tracking-tight mb-2 leading-tight">
								Already have an existing Account?
							</h2>

							<p className="text-[16px] font-medium -ml-27 opacity-75 text-nowrap max-w-65 leading-relaxed mb-22">
								Welcome back! Login to your existing account panel.
							</p>

							<NavLink to="/auth/signin">
								<button
									type="button"
									className="bg-white text-black cursor-pointer font-bold text-sm px-15 py-3 rounded-lg shadow-lg hover:bg-gray-50 transition-all active:scale-95"
								>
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
