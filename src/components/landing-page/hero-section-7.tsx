import aiicoLogo from '../../assets/logos/aiico.svg';
import allianzLogo from '../../assets/logos/allianz-logo.svg';
import axaLogo from '../../assets/logos/axa-logo.svg';
import insurpassLogo from '../../assets/logos/insurpass.svg';
import jiffixLogo from '../../assets/logos/jiffix.svg';
import leadwayLogo from '../../assets/logos/leadway.svg';
import mechoLogo from '../../assets/logos/mecho.svg';
import mycoverLogo from '../../assets/logos/mycover.svg';
import payuLogo from '../../assets/logos/payu.svg';

export default function Hero7() {
	const partners = [
		{
			name: 'Leadway',
			logo: leadwayLogo,
			pos: 'top-[-100px] left-[45%]',
		},
		{
			name: 'AIICO',
			logo: aiicoLogo,
			pos: 'top-[-20px] left-[28%]',
		},
		{
			name: 'PayU',
			logo: payuLogo,
			pos: 'top-[0px] right-[25%]',
		},
		{
			name: 'MyCoverGenius',
			logo: mycoverLogo,
			pos: 'left-[15%] top-[80px]',
		},
		{
			name: 'Allianz',
			logo: allianzLogo,
			pos: 'left-[43%] top-[90px]',
			featured: true,
		},
		{
			name: 'Mecho',
			logo: mechoLogo,
			pos: 'right-[12%] top-[100px]',
		},
		{
			name: 'AXA',
			logo: axaLogo,
			pos: 'left-[28%] top-[180px]',
		},
		{
			name: 'Insurpass',
			logo: insurpassLogo,
			pos: 'right-[28%] top-[200px]',
		},
		{
			name: 'Jiffix',
			logo: jiffixLogo,
			pos: 'left-[45%] top-[280px]',
		},
	];

	return (
		<section className="relative overflow-hidden py-16 sm:py-20 lg:py-20 bg-[#f9fafb] font-sans">
			{/* Header */}
			<div className="text-center relative z-20 mb-12 lg:mb-16 px-6">
				<h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter text-[#1A1A1A]">
					Trusted by our partners
				</h2>
				<p className="mt-4 text-lg sm:text-xl lg:text-2xl font-medium text-black">
					We have been working with some top companies in the industry
				</p>
			</div>

			{/* Logo Cloud Area */}
			<div className="relative mx-auto max-w-6xl mt-8 md:h-90 md:mt-30">
				{/* Background Decorative Rings (Organic/SVG) */}
				<div className="absolute inset-0 hidden md:flex items-center justify-center z-0 pointer-events-none">
					<svg
						viewBox="0 0 1000 500"
						className="w-300 opacity-[0.08] stroke-[#F2994A]"
					>
						<ellipse
							cx="500"
							cy="250"
							rx="150"
							ry="80"
							fill="none"
							strokeWidth="1.5"
						/>
						<ellipse
							cx="500"
							cy="250"
							rx="280"
							ry="140"
							fill="none"
							strokeWidth="1.5"
						/>
						<ellipse
							cx="500"
							cy="250"
							rx="420"
							ry="210"
							fill="none"
							strokeWidth="1.5"
						/>
						<ellipse
							cx="500"
							cy="250"
							rx="580"
							ry="290"
							fill="none"
							strokeWidth="1.5"
						/>
					</svg>
				</div>

				{/* Logo Cards */}
				<div className="relative z-10 w-full h-full hidden md:block">
					{partners.map((partner) => (
						<div
							key={partner.name}
							className={`absolute bg-white shadow-[0_8px_30px_rgb(0,0,0,0.06)] rounded-2xl px-6 py-4 transition-transform hover:scale-105 duration-300 ${partner.pos}`}
						>
							<div className="relative h-10 w-32">
								<img
									src={partner.logo}
									alt={partner.name}
									className="absolute inset-0 h-full w-full object-contain"
								/>
							</div>
						</div>
					))}
				</div>

				{/* Mobile Grid (Fallback) */}
				<div className="grid grid-cols-2 sm:grid-cols-3 gap-4 px-6 md:hidden relative z-10">
					{partners.map((partner) => (
						<div
							key={partner.name}
							className="bg-white shadow-sm rounded-xl p-4 flex justify-center"
						>
							<img
								src={partner.logo}
								alt={partner.name}
								width={100}
								height={40}
								className="max-w-full h-auto object-contain"
							/>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
