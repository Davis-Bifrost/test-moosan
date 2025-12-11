'use client';
import { useLocale } from 'next-intl';
import React, { useEffect, useRef } from 'react';
import { debounce } from 'throttle-debounce';

import { Link } from '@/app/_i18n/routing';
import { cn } from '@/app/_lib/utils';
import { useGetOrderTypeCountsQuery } from '@/app/_redux/services/purchaseApi';

/**
 * Renders the PurchaseTab component.
 * @param {object} props - The component props.
 * @param {string} props.currentType - The current type.
 * @param props.PurchaseTypesList
 * @returns {JSX.Element} The rendered component.
 */
export default function PurchaseTab({ currentType, PurchaseTypesList }) {
	const tabRef = useRef(null);
	const locale = useLocale();

	// useState

	// API
	const { data: orderTypeCount } = useGetOrderTypeCountsQuery(locale);

	// useEffect
	useEffect(() => {
		const handleMiddleTab = () => {
			const tab = tabRef.current;
			const activeTab = tab?.querySelector('.active-tab');

			if (tab && activeTab) {
				const tabWidth = tab.offsetWidth;
				const activeTabWidth = activeTab.offsetWidth;
				const activeTabOffset = activeTab.offsetLeft;
				const scrollLeft = activeTabOffset - tabWidth / 2 + activeTabWidth / 2;
				tab.scrollTo({ left: scrollLeft, behavior: 'smooth' });
			}
		};

		const debouncedMiddleActiveTab = debounce(100, handleMiddleTab);

		debouncedMiddleActiveTab();

		window.addEventListener('resize', debouncedMiddleActiveTab);

		return () => {
			window.removeEventListener('resize', debouncedMiddleActiveTab);
			debouncedMiddleActiveTab.cancel();
		};
	}, [currentType]);

	// Function

	return (
		<section
			ref={tabRef}
			className="hide-scrollbar sticky top-28 z-10 flex w-full overflow-hidden overflow-x-auto rounded-xl bg-white"
			aria-label="Tabs"
			role="tablist">
			{PurchaseTypesList.map((item, index) => {
				const count = orderTypeCount?.[item?.countType] || 0;
				return (
					<Link
						key={`${item.type}-${index}`}
						href={`/purchase?listType=${item?.type}`}
						className={cn(
							'transiiton min-w-[130px] flex-1 items-center justify-center space-x-1 border-b-2 border-gray-300 py-4 text-center text-black duration-300 hover:text-[#1A3C40] xl:transition-none xl:duration-0',
							{
								'active-tab border-b-2 border-[#1A3C40]':
									item?.type === currentType,
							}
						)}
						role="tab">
						<span
							className={cn('truncate', {
								'text-[#1A3C40]': item?.type === currentType,
							})}>
							{item?.title[locale]}
						</span>
						{count > 0 && <span>({count})</span>}
					</Link>
				);
			})}
		</section>
	);
}
