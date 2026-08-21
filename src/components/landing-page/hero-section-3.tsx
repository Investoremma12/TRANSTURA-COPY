import { motion } from 'framer-motion';
import connectAccountLogo from '../../assets/icons/connect-account-logo.svg';
import createAccountLogo from '../../assets/icons/create-account-logo.svg';
import uploadAccountLogo from '../../assets/icons/upload-account-logo.svg';
import verifyAccountLogo from '../../assets/icons/verify-account-logo.svg';

const steps = [
	{
		title: 'Create an account in a minute',
		icon: createAccountLogo,
		accent: 'bg-[#B7D8FF]',
		width: 118,
		height: 117,
	},
	{
		title: 'Verify your account with your I.D',
		icon: verifyAccountLogo,
		accent: 'bg-[#BDF0D1]',
		width: 117,
		height: 118,
	},
	{
		title: 'Upload your vehicle documents',
		icon: uploadAccountLogo,
		accent: 'bg-[#FFD3A8]',
		width: 117,
		height: 117,
	},
	{
		title: 'Connect with vetted vendors',
		icon: connectAccountLogo,
		accent: 'bg-[#FFE58F]',
		width: 117,
		height: 118,
	},
];

export default function Hero3() {
	return (
		<section className="relative overflow-hidden bg-[#f9fafb] px-6 py-16 sm:py-20 lg:py-24">
			{/* Background Shape */}
			<div
				className="absolute -left-64 top-0 hidden h-107.5 w-170 rounded-full border border-[#F2994A]/20 lg:block"
				style={{
					transform: 'rotate(15deg)',
				}}
			/>

			<div className="relative z-10 mx-auto max-w-7xl">
				{/* Heading */}
				<motion.div
					initial={{ opacity: 0, y: 40 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.7 }}
					className="mb-12 sm:mb-16 lg:mb-20 text-center"
				>
					<h2 className="text-3xl font-extrabold tracking-tighter text-[#1A1A1A] sm:text-4xl md:text-5xl">
						How it works
					</h2>
				</motion.div>

				<div className="relative">
					{/* Connector Line */}
					<div className="absolute left-0 top-18 hidden w-full px-24 lg:block">
						<div className="border-t-2 border-dashed border-[#00A651]/30" />
					</div>

					{/* Cards */}
					<div className="grid grid-cols-1 gap-10 sm:gap-14 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
						{steps.map((step, index) => (
							<motion.div
								key={index}
								initial={{ opacity: 0, y: 60 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{
									duration: 0.7,
									delay: index * 0.2,
								}}
								whileHover={{
									y: -10,
								}}
								className="relative flex flex-col items-center text-center"
							>
								<div className="relative mb-8">
									{/* Floating Dots */}
									<motion.span
										animate={{
											scale: [1, 1.4, 1],
										}}
										transition={{
											duration: 2,
											repeat: Infinity,
										}}
										className={`absolute -left-2 top-4 h-3 w-3 rounded-full ${step.accent}`}
									/>

									<motion.span
										animate={{
											scale: [1, 1.3, 1],
										}}
										transition={{
											duration: 2.5,
											repeat: Infinity,
										}}
										className={`absolute -right-3 top-10 h-2.5 w-2.5 rounded-full ${step.accent}`}
									/>

									<motion.span
										animate={{
											scale: [1, 1.5, 1],
										}}
										transition={{
											duration: 2.2,
											repeat: Infinity,
										}}
										className={`absolute bottom-2 -right-1 h-4 w-4 rounded-full ${step.accent}`}
									/>

									{/* Floating Image */}
									<motion.div
										animate={{
											y: [0, -8, 0],
										}}
										transition={{
											duration: 4,
											repeat: Infinity,
											ease: 'easeInOut',
											delay: index * 0.3,
										}}
									>
										<img
											src={step.icon}
											alt={step.title}
											width={step.width}
											height={step.height}
											className="h-auto w-20 sm:w-24 lg:w-29.25 drop-shadow-xl"
										/>
									</motion.div>
								</div>

								<h3 className="max-w-55 text-[16px] sm:text-[18px] font-bold leading-tight text-[#1A1A1A]">
									{step.title}
								</h3>
							</motion.div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
