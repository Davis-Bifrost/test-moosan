'use client';
import { JSX, useState } from 'react';

/**
 * Renders the navigation bar for mobile view.
 * @returns {JSX.Element} The rendered navigation bar for mobile view.
 */
export function MobileNavbar() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	// Toggle the mobile menu
	const toggleMenu = () => {
		setIsMenuOpen((prev) => !prev);
	};

	// Close the menu
	const closeMenu = () => {
		setIsMenuOpen(false);
	};

	return {
		isMenuOpen,
		toggleMenu,
		closeMenu,
	};
}
