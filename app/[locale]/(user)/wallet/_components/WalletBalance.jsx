'use client';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import React from 'react';

import { useGetUserWalletBalanceQuery } from '@/app/_redux/services/walletApi';
import PointIcon from '@/public/icons/user/dashboard/points.png';

/**
 * Renders a component for user wallet balance.
 * @return {JSX.Element} The rendered user wallet balance.
 */
export default function WalletBalance() {
	const t = useTranslations('WalletPage');
	const { data, isLoading } = useGetUserWalletBalanceQuery();

	return (
		<div className="px-10 py-6 font-bold">
			<div className="inline-flex w-full justify-start space-x-2 text-xl">
				<div className="flex items-center space-x-2">
					<Image
						src={PointIcon}
						alt={'Points icon'}
						width={30}
						height={30}
						loading="lazy"
						priority={false}
						draggable={false}
					/>

					<span className="text-[#1A3C40]">{t('points')}</span>
				</div>
			</div>
			{isLoading ? (
				<div className="animate-pulse text-5xl opacity-60">0000</div>
			) : (
				<div className="text-5xl">{data?.walletBalance ?? 0}</div>
			)}
		</div>
	);
}
