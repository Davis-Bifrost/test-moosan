import React from 'react';

/**
 * Renders the small banner for the home page.
 * @return {JSX.Element} The rendered small banner component.
 */
export default function HomeSmallBanner() {
	return (
		<section className="mx-auto max-w-screen-4xl bg-[#005C5B] py-3">
			<div className="flex items-center justify-around text-center text-3xl font-bold text-[#00F3A0]">
				<span>MOOSAN DURIAN CLUB</span>
				<span className="hidden md:block">MOOSAN DURIAN CLUB</span>
				<span className="hidden lg:block">MOOSAN DURIAN CLUB</span>
			</div>
		</section>
	);
}
