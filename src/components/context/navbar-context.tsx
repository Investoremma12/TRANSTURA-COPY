import { useState } from 'react';
import { NavbarContext } from './navbar-context-value.ts';

export function NavbarProvider({ children }: { children: React.ReactNode }) {
	const [currentHero, setCurrentHero] = useState<number>(0);

	return (
		<NavbarContext.Provider
			value={{
				currentHero,
				setCurrentHero,
			}}
		>
			{children}
		</NavbarContext.Provider>
	);
}
