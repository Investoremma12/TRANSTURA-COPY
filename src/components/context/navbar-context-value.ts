import { createContext } from 'react';

export type NavbarContextType = {
	currentHero: number;
	setCurrentHero: React.Dispatch<React.SetStateAction<number>>;
};

export const NavbarContext = createContext<NavbarContextType | null>(null);
