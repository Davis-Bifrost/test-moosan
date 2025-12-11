'use client';
import { useTranslations } from 'next-intl';
import React from 'react';

import { Link } from '@/app/_i18n/routing';
import { useValidateTransactionQuery } from '@/app/_redux/services/paymentApi';

/**
 * Renders a component for user wallet balance.
 * @param root0
 * @param root0.transactionRef
 * @returns {JSX.Element} The rendered user wallet balance.
 */
export default function PaymentNavigation({ transactionRef }) {
	const t = useTranslations('Payment');

	// Get payment methods query.
	const { data: txnData } = useValidateTransactionQuery({ transactionRef });

	const navigationList = [
		{
			type: 'SUBSCRIPTION',
			link: `/subscription`,
		},
		{
			type: 'RELOAD',
			link: '/wallet',
		},
		{
			type: 'PAYMENT',
			link: '/wallet',
		},
		{
			type: 'ORDER_PAYMENT',
			link: '/purchase',
		},
	];
	const currentNavigation = navigationList.find(
		(item) => item.type === txnData?.data.transactionType
	);

	const linkHref = currentNavigation ? currentNavigation.link : `/wallet`;

	return (
		<div className="flex justify-center">
			<div className="rounded-xl bg-gradient-to-r from-[#417D7A] to-[#1A3C40]">
				<Link href={linkHref}>
					<div className="flex flex-col items-center space-y-3 px-8 py-3 text-sm font-semibold">
						<span className="text-white">{t('response.done')}</span>
					</div>
				</Link>
			</div>
		</div>
	);
}
