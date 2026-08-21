import { useContext } from 'react';
import { NavbarContext } from './navbar-context-value.ts';

export function useNavbarContext() {
	const context = useContext(NavbarContext);

	if (!context) {
		throw new Error('useNavbarContext must be used inside NavbarProvider');
	}

	return context;
}
