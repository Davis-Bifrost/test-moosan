'use client';
import { Menu } from 'lucide-react';
import React, { JSX, useState } from 'react';

import Logout from '@/app/[locale]/(authentication)/_components/Logout';
import DashboardLogo from '@/app/[locale]/(user)/_components/DashboardLogo';
import HelpCenter from '@/app/[locale]/(user)/_components/HelpCenter';
import NavigationList from '@/app/[locale]/(user)/_components/NavigationList';
import { Link } from '@/app/_i18n/routing';

/**
 * Renders the navigation bar component.
 * @returns {JSX.Element} The rendered navigation bar component.
 */
export default function NavigationBar() {
	const { isMenuOpen, toggleMenu, closeMenu } = useNavbar();

	return (
		<div className="bg-white shadow-xl xl:fixed xl:top-0 xl:z-20 xl:h-full xl:max-h-screen xl:w-2/12">
			<div className="relative xl:h-full xl:max-h-screen xl:overflow-y-scroll">
				<div className="relative">
					<div className="fixed inset-x-0 top-0 z-20 flex h-28 items-center justify-between bg-[#1A3C40] xl:w-2/12 xl:justify-center">
						<div className="ml-12 xl:hidden"></div>
						<Link href={`/dashboard`}>
							<DashboardLogo />
						</Link>
						<div
							onClick={toggleMenu}
							className="relative mr-2 cursor-pointer text-[#00F3A0] xl:hidden">
							<Menu size={36} />
						</div>
					</div>
					{/* Mobile View */}

					<div
						className={`relative xl:hidden ${isMenuOpen ? 'mt-72 md:mt-64' : 'mt-28'}`}>
						{isMenuOpen && (
							<div className="fixed inset-0 z-10 h-fit overflow-y-auto bg-white py-5">
								<div className="relative pt-28">
									<NavigationList closeMenu={closeMenu} />

									<div className="relative space-y-5 px-5 pt-5">
										<hr />

										<div className="flex w-fit cursor-pointer flex-wrap justify-end rounded-lg bg-gradient-to-r from-[#417D7A] to-[#1A3C40] px-6 py-2.5 text-center text-sm text-white">
											<Logout />
										</div>
									</div>
								</div>
							</div>
						)}
					</div>
				</div>

				<div className="relative mt-28 hidden py-5 xl:block">
					<NavigationList />

					<div className="relative space-y-5 px-5 pt-5">
						<hr />

						<div className="w-full cursor-pointer rounded-lg bg-gradient-to-r from-[#417D7A] to-[#1A3C40] px-6 py-2.5 text-center text-base text-white">
							<Logout />
						</div>

						<div className="block">
							<HelpCenter />
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

const useNavbar = () => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	// Toggle the mobile menu
	const toggleMenu = () => {
		setIsMenuOpen((prev) => !prev);
	};

	// Close the menu (for example, when navigating)
	const closeMenu = () => {
		setIsMenuOpen(false);
	};

	return {
		isMenuOpen,
		toggleMenu,
		closeMenu,
	};
};
