type ButtonProps = {
	children: React.ReactNode;
	className?: string;
};

export default function Button({ children, className = '' }: ButtonProps) {
	return (
		<button
			className={`
				bg-[#fbbf24]
				px-6
				py-2.5
				rounded-md
				transition-all
				duration-300
				hover:opacity-90
				cursor-pointer
				${className}
			`}
		>
			{children}
		</button>
	);
}
