import dayjs from 'dayjs';
import whiteLogo from '../assets/logos/transtura-white-logo.svg';
import facebookIcon from '../assets/icons/facebook.svg';
import instagramIcon from '../assets/icons/instagram.svg';
import linkedinIcon from '../assets/icons/linkedin.svg';
import twitterIcon from '../assets/icons/twitter.svg';
import whatsappIcon from '../assets/icons/whatsapp.png';

const socialIcons = [
	{ src: instagramIcon, alt: 'Instagram', href: 'https://www.instagram.com' },
	{ src: linkedinIcon, alt: 'LinkedIn', href: 'https://www.linkedin.com' },
	{ src: twitterIcon, alt: 'Twitter', href: 'https://x.com' },
	{ src: facebookIcon, alt: 'Facebook', href: 'https://www.facebook.com' },
];

const productLinks = [
	'Auto Insurance',
	'Health Insurance',
	'Documents Renewal',
	'Vehicle Registration',
];

const resourceLinks = ['Help and Support', 'File a claim', 'Reviews'];
const companyLinks = ['About', 'Partners', 'Career', 'Blog'];
const privacyLinks = ['Privacy Policy', 'Terms and Condition'];
const currentYear = dayjs().year();

type FooterProps = {
	// Set to false on pages (e.g. Sign up / Sign in) that should only ever
	// show the mobile footer and have no footer at all on large screens.
	showDesktopFooter?: boolean;
};

export default function Footer({ showDesktopFooter = true }: FooterProps) {
	return (
		<>
			{/* ===== MOBILE / SMALL SCREEN (md: variants tune the tablet range only) ===== */}
			<section className="lg:hidden mt-4 bg-black pt-7 pl-4 pb-6 md:pl-10 h-auto min-h-full text-white">
				<img src={whiteLogo} alt="Transtura Logo" className="h-5 md:h-7" />

				<div className="mt-5 md:mt-7 leading-6 md:leading-7 font-semibold text-sm md:text-base font-poppins">
					<p>
						294 Borno, way, <br /> Yaba, Lagos Nigeria.
					</p>

					<p className="mt-2 md:mt-3">
						79 Alexander Street, <br /> YonKers, New York USA
					</p>
				</div>

				<div className="mt-3 md:mt-5 mb-6 md:mb-8 flex gap-2 md:gap-3">
					{socialIcons.map((icon) => (
						<a
							key={icon.alt}
							href={icon.href}
							target="_blank"
							rel="noreferrer"
							className="flex h-6 w-6 md:h-9 md:w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/15 cursor-pointer"
						>
							<img
								src={icon.src}
								alt={icon.alt}
								className="h-3 w-3 md:h-4 md:w-4"
							/>
						</a>
					))}
				</div>

				<div>
					<ul className="space-y-5 md:space-y-6 pb-6 md:pb-8 font-semibold text-white font-poppins text-[15px] md:text-lg">
						<li>Products</li>
						<li>Resources</li>
						<li>Company</li>
						<li>Privacy</li>
					</ul>
					<p className="mt-2 block font-poppins text-[#D1D5DB] text-[14px] md:text-base font-semibold leading-5 md:leading-6 tracking-[-0.02em]">
						Copyright © {currentYear}{' '}
						<span className="text-[#F4C430]">Transtura</span> Technologies{' '}
						<br /> inc.
					</p>
				</div>
			</section>

			{/* ===== DESKTOP / LARGE SCREEN ===== */}
			{showDesktopFooter && (
				<footer className="hidden lg:block relative bg-[#020617] text-white px-6 md:px-12 lg:px-20">
					<div className="mx-auto max-w-7xl">
						{/* TOP GRID */}
						<div className="grid gap-16 lg:grid-cols-5">
							{/* LEFT */}
							<div className="lg:col-span-2">
								<h2 className="mt-8 text-4xl font-extrabold tracking-tight">
									<span className="text-[#F4C430]">T</span>ranstura
								</h2>

								<div className="mt-10 space-y-8">
									<p className="text-[16px] leading-7 text-[#D1D5DB]">
										294, Borno way,
										<br />
										Yaba, Lagos, Nigeria.
									</p>

									<p className="text-[16px] leading-7 text-[#D1D5DB]">
										79 Alexander Street,
										<br />
										Yonkers, New York, USA
									</p>
								</div>

								{/* SOCIALS */}
								<div className="mt-2 flex gap-4">
									{socialIcons.map((icon) => (
										<a
											key={icon.alt}
											href={icon.href}
											target="_blank"
											rel="noreferrer"
											className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/15 cursor-pointer"
										>
											<img
												src={icon.src}
												alt={icon.alt}
												width={22}
												height={22}
											/>
										</a>
									))}
								</div>
							</div>

							{/* PRODUCTS */}
							<div>
								<h3 className="mt-8 text-xl font-semibold">Products</h3>
								<ul className="mt-8 space-y-4 text-[#D1D5DB]">
									{productLinks.map((item) => (
										<li
											key={item}
											className="hover:text-[#F4C430] cursor-pointer"
										>
											{item}
										</li>
									))}
								</ul>
							</div>

							{/* RESOURCE */}
							<div>
								<h3 className="mt-8 text-xl font-semibold">Resource</h3>
								<ul className="mt-8 space-y-4 text-[#D1D5DB]">
									{resourceLinks.map((item) => (
										<li
											key={item}
											className="hover:text-[#F4C430] cursor-pointer"
										>
											{item}
										</li>
									))}
								</ul>
							</div>

							{/* COMPANY + PRIVACY (FIXED LAYOUT) */}
							<div className="grid grid-cols-2 gap-10">
								<div>
									<h3 className="mt-8 text-xl font-semibold">Company</h3>
									<ul className="mt-8 space-y-4 text-[#D1D5DB]">
										{companyLinks.map((item) => (
											<li
												key={item}
												className="hover:text-[#F4C430] cursor-pointer"
											>
												{item}
											</li>
										))}
									</ul>
								</div>

								<div>
									<h3 className="mt-8 text-xl font-semibold">Privacy</h3>
									<ul className="mt-8 space-y-4 text-[#D1D5DB]">
										{privacyLinks.map((item) => (
											<li
												key={item}
												className="hover:text-[#F4C430] cursor-pointer"
											>
												{item}
											</li>
										))}
									</ul>
								</div>
							</div>
						</div>

						{/* BOTTOM BAR */}
						<div className="ml-130">
							<p className="text-[#D1D5DB] text-sm text-center md:text-left">
								Copyright © {currentYear}{' '}
								<span className="text-[#F4C430]">Transtura</span> Technologies
								inc.
							</p>
						</div>
					</div>

					{/* WhatsApp button stays within the desktop footer while scrolling. */}
					<a
						href="https://wa.me/2349067276340"
						target="_blank"
						rel="noreferrer"
						aria-label="Contact Transtura on WhatsApp"
						className="hidden lg:flex absolute bottom-6 right-6 z-50 h-12 w-12 items-center justify-center rounded-full bg-[#02cc46] shadow-lg cursor-pointer"
					>
						<img src={whatsappIcon} alt="WhatsApp" width={35} height={35} />
					</a>
				</footer>
			)}
		</>
	);
}
