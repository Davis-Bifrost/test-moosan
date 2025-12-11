'use client';
import { useSelectedLayoutSegment } from 'next/navigation';
import { useLocale } from 'next-intl';
import React, { JSX } from 'react';

import navigationBarList from '@/app/_data/dashboard-navbar';
import { Link } from '@/app/_i18n/routing';
import { cn } from '@/app/_lib/utils';

/**
 * Renders the navigation list component.
 * @param root0
 * @param root0.closeMenu
 * @returns {JSX.Element} The rendered navigation list component.
 */
export default function NavigationList({ closeMenu }) {
	const locale = useLocale();
	const selectedLayoutSegment = useSelectedLayoutSegment();
	const pathname = selectedLayoutSegment ? `/${selectedLayoutSegment}` : '/';

	return (
		<div className="flex flex-wrap gap-3 px-5 xl:block xl:flex-nowrap xl:gap-0 xl:px-0">
			{navigationBarList?.map((item, index) => {
				const path = `${item?.path}`;
				const isCurrentPage = pathname === path;

				return (
					item?.isShow && (
						<Link key={index} href={path} onClick={closeMenu}>
							<div
								className={cn(
									'flex w-fit items-center rounded-lg border border-[#1A3C40] px-5 py-1.5 text-sm font-medium text-[#1A3C40] transition duration-300 hover:bg-[#1A3C40] hover:text-white xl:h-12 xl:w-full xl:rounded-none xl:border-transparent xl:px-10 xl:text-base xl:hover:bg-[#E0EAEA] xl:hover:text-[#1A3C40]',
									{
										'bg-[#1A3C40] !font-semibold text-white xl:border-r-4 xl:border-r-[#474747] xl:bg-[#E0EAEA] xl:text-[#1A3C40]':
											isCurrentPage,
									}
								)}>
								<span>{item?.label[locale]}</span>
							</div>
						</Link>
					)
				);
			})}
		</div>
	);
}
