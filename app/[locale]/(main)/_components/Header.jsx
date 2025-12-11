'use client';
import { House, CircleUserRound, Globe } from 'lucide-react';
import Image from 'next/image';
import { useSelectedLayoutSegment } from 'next/navigation';
import { signIn, signOut } from 'next-auth/react';
import { useLocale, useTranslations } from 'next-intl';
import React, { JSX } from 'react';
import { useDispatch } from 'react-redux';

import menuList from '@/app/_data/navbar';
import { Link, useRouter } from '@/app/_i18n/routing';
import { REDIRECT_AUTHENTICATED_PATH } from '@/app/_lib/constants/auth';
import { navigateToSwitchRegion } from '@/app/_lib/utils/navigation';
import MoosanLogo from '@/public/images/main/home/moosan-logo.webp';

/**
 * Header component.
 * @param {object} session - The session object.
 * @param {object} session.session - The session details.
 * @returns {JSX.Element} The header component.
 */
export default function Header({ session }) {
	const locale = useLocale();
	const t = useTranslations('MainLayout');
	const selectedLayoutSegment = useSelectedLayoutSegment();
	const pathname = selectedLayoutSegment ? `/${selectedLayoutSegment}` : '/';
	const dispatch = useDispatch();
	const router = useRouter();

	const handleNavigation = () => {
		const currentUrl = window.location.href;
		navigateToSwitchRegion(currentUrl, dispatch, router);
	};

	return (
		<header className="sticky top-0 z-20 flex h-20 w-full flex-wrap bg-[#005C5B] py-4 shadow transition duration-300 ease-in-out sm:flex-nowrap sm:justify-start">
			<nav
				className="container mx-auto w-full px-4 sm:flex sm:items-center sm:justify-between"
				aria-label="Global">
				<div className="flex items-center justify-between">
					<div className="relative h-10 w-20">
						<Link href={`/`}>
							<Image
								src={MoosanLogo}
								alt={'Moosan Logo'}
								width={160}
								height={106}
								// fill={true}
								// loading="lazy"
								priority={true}
								// placeholder="blur"
								draggable={false}
								className="-m-1.5"
							/>
						</Link>
					</div>

					<div className="sm:hidden">
						<button
							type="button"
							className="hs-collapse-toggle inline-flex items-center justify-center gap-2 rounded-md border border-[#00F3A0] bg-[#005C5B] p-2 align-middle text-sm font-medium text-[#00F3A0] shadow-sm transition-all hover:bg-[#005C5B]/50 focus:outline-none"
							data-hs-collapse="#navbar-collapse-with-animation"
							aria-controls="navbar-collapse-with-animation"
							aria-label="Toggle navigation">
							<svg
								className="h-4 w-4 hs-collapse-open:hidden"
								width="16"
								height="16"
								fill="currentColor"
								viewBox="0 0 16 16">
								<path
									fillRule="evenodd"
									d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5z"
								/>
							</svg>
							<svg
								className="hidden h-4 w-4 hs-collapse-open:block"
								width="16"
								height="16"
								fill="currentColor"
								viewBox="0 0 16 16">
								<path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z" />
							</svg>
						</button>
					</div>
				</div>
				<div
					id="navbar-collapse-with-animation"
					className="hs-collapse hidden grow basis-full overflow-hidden transition-all duration-300 sm:block">
					<div className="mt-5 flex flex-col gap-8 sm:mt-0 sm:flex-row sm:items-center sm:justify-end sm:pl-5">
						{menuList?.map((item, index) => {
							const isCurrentPage = pathname === item?.link;

							return (
								<Link key={index} href={`/${item?.link}`} aria-current="page">
									<span
										className={`font-medium hover:text-[#00F3A0]/75 ${
											isCurrentPage ? 'text-[#00F3A0]/50' : 'text-[#00F3A0]'
										}`}>
										{item?.label[locale]}
									</span>
								</Link>
							);
						})}
						<div
							onClick={handleNavigation}
							className="block cursor-pointer text-[#00F3A0]">
							<Globe />
						</div>
						<div className="flex items-center gap-6 text-[#00F3A0]">
							{!!session && (
								<Link href={`/${REDIRECT_AUTHENTICATED_PATH}`} className="block">
									<House />
								</Link>
							)}

							{session ? (
								<div className="hs-dropdown relative inline-flex">
									<button
										id="hs-dropdown-custom-icon-trigger"
										type="button"
										className="hs-dropdown-toggle hover:text-[#00F3A0]/4`0 flex size-9 items-center justify-center rounded-lg text-sm font-semibold text-[#00F3A0] shadow-sm focus:outline-none disabled:pointer-events-none disabled:opacity-50"
										aria-haspopup="menu"
										aria-expanded="false"
										aria-label="Dropdown">
										<CircleUserRound />
									</button>
									<div
										className="hs-dropdown-menu duration mt-2 hidden min-w-60 rounded-lg bg-[#00F3A0] opacity-0 shadow-md transition-[opacity,margin] hs-dropdown-open:opacity-100"
										role="menu"
										aria-orientation="vertical"
										aria-labelledby="hs-dropdown-custom-icon-trigger">
										<div className="space-y-0.5 p-1">
											<Link
												className="flex items-center gap-x-3.5 rounded-lg px-3 py-2 text-sm text-black hover:bg-[#005C5B] hover:text-white focus:bg-[#00F3A0] focus:outline-none"
												href={`/account/personal-info`}>
												{t('my_account')}
											</Link>

											<a
												onClick={() => signOut()}
												className="flex items-center gap-x-3.5 rounded-lg px-3 py-2 text-sm text-black hover:bg-[#005C5B] hover:text-white focus:bg-[#00F3A0] focus:outline-none"
												href="#">
												{t('logout_link')}
											</a>
										</div>
									</div>
								</div>
							) : null}
						</div>
					</div>
				</div>
			</nav>
		</header>
	);
}
