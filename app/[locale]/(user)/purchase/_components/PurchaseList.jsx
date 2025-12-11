'use client';
import { useLocale, useTranslations } from 'next-intl';
import React, { useEffect, useState, JSX } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';

import PurchaseItem from '@/app/[locale]/(user)/purchase/_components/PurchaseItem';
import { useLazyGetOrderQuery } from '@/app/_redux/services/purchaseApi';

/**
 * Renders a list of purchases with infinite scrolling.
 * @param {string} currentType - The current type of purchase.
 * @returns {JSX.Element} The rendered list of purchases.
 */
export default function PurchaseList({ currentType }) {
	const t = useTranslations('PurchasePage');
	const [limit] = useState(10);
	const [offset, setOffset] = useState(0);
	const [purchases, setPurchases] = useState([]);
	const [hasMore, setHasMore] = useState(true);
	const locale = useLocale();
	const [triggerOrder, { data }] = useLazyGetOrderQuery();

	// Fetch initial data on mount
	useEffect(() => {
		triggerOrder({ limit, offset, locale, currentType });
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []); // Only run once on mount

	// Update purchases when data changes
	useEffect(() => {
		if (data?.length) {
			setPurchases((prevPurchases) => [...prevPurchases, ...data]);
			setHasMore(data.length === limit); // If fewer than `limit`, no more data
		} else {
			setHasMore(false); // No more data to fetch
		}
	}, [data, limit]);

	// Function to fetch more data
	const fetchMoreData = () => {
		const newOffset = offset + limit;
		setOffset(newOffset);
		triggerOrder({ limit, offset: newOffset, cca2, currentType });
	};

	if (purchases.length === 0) {
		return <NoRecord message={t('error.no_order_records')} />;
	}
	return (
		<div className="relative">
			<InfiniteScroll
				dataLength={purchases.length} // This is the important part
				next={fetchMoreData}
				hasMore={hasMore}
				loader={<Loading />}
				endMessage={<></>}>
				<div className="grid grid-flow-row grid-cols-1 gap-5">
					{purchases.map((item, index) => (
						<PurchaseItem key={index} item={item} currentType={currentType} />
					))}
				</div>
			</InfiniteScroll>
		</div>
	);
}

const Loading = () => (
	<div className="grid grid-flow-row grid-cols-1 gap-5">
		<div className="w-full rounded-lg bg-white shadow">
			<div className="relative animate-pulse px-6 pb-3 pt-6">
				{/* Loading skeleton content */}
			</div>
		</div>
	</div>
);

const NoRecord = ({ message }) => (
	<div className="relative flex items-center justify-center overflow-hidden rounded-lg bg-white p-20 xl:min-h-[calc(100dvh-252px)]">
		<span className="text-lg">{message}</span>
	</div>
);
