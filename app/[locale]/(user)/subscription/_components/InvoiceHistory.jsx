'use client';
import { ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline';
import moment from 'moment';
import { useLocale, useTranslations } from 'next-intl';
import React, { JSX } from 'react';

import { DangerAlert } from '@/app/_components/Alerts';
import { cn } from '@/app/_lib/utils';
import { useGetInvoiceHistoryQuery } from '@/app/_redux/services/subscriptionApi';

/**
 * Renders the invoice history component.
 * @returns {JSX.Element} The rendered component.
 */
export default function InvoiceHistory() {
	const locale = useLocale();
	const t = useTranslations('SubscriptionPage');

	const {
		data: invoiceList,
		error,
		isLoading,
	} = useGetInvoiceHistoryQuery({
		skip: 0,
		take: 10,
	});

	if (isLoading) return <Loading />;
	if (error) return <DangerAlert message={error?.message} />;
	if (invoiceList?.length === 0) return <NoInvoiceRecord message={t('response.no_invoice')} />;

	const statusClassMap = {
		PENDING: 'bg-yellow-100 text-yellow-800',
		COMPLETED: 'bg-teal-100 text-teal-800',
		FAILED: 'bg-red-100 text-red-800',
		CANCELLED: 'bg-red-100 text-red-400',
	};

	const statusTextMap = {
		PENDING: t('invoice_history.status.pending'),
		COMPLETED: t('invoice_history.status.completed'),
		FAILED: t('invoice_history.status.failed'),
		CANCELLED: t('invoice_history.status.cancelled'),
	};

	return (
		<div className="relative w-full overflow-hidden rounded-lg bg-white px-8 py-6 shadow-lg">
			<div className="grid grid-flow-row grid-cols-1 gap-6 overflow-y-scroll pb-6">
				{invoiceList?.map((invoice, index) => {
					const status = invoice?.status;

					const displayAmount = !invoice.display.symbol
						? `${invoice?.amount} ${invoice.display.currency}`
						: `${invoice.display.symbol}${invoice?.amount}`;

					return (
						<div
							key={index}
							className="grid auto-cols-min grid-flow-col place-items-center gap-3 sm:gap-16">
							<div className="flex w-28 cursor-pointer items-center space-x-2 truncate">
								<span>
									{moment(invoice?.transactionAt).local().format('YYYY/MM/DD')}
								</span>
								<ArrowTopRightOnSquareIcon className="h-4 w-4" />
							</div>

							<div className="w-24 truncate">{`${displayAmount}`}</div>

							<div className="w-20">
								<span
									className={cn(
										'flex w-fit items-center gap-x-1.5 rounded-full px-3 py-1.5 text-xs font-medium',
										statusClassMap[status]
									)}>
									<span>{statusTextMap[status]}</span>
								</span>
							</div>

							<div className="w-60 truncate">{invoice?.name?.[locale]}</div>
						</div>
					);
				})}
			</div>
		</div>
	);
}

const Loading = () => {
	return (
		<div className="relative h-20 w-full animate-pulse overflow-hidden rounded-lg bg-white shadow-lg" />
	);
};

const NoInvoiceRecord = ({ message }) => {
	return (
		<div className="relative w-full overflow-hidden rounded-lg bg-white px-8 py-6 shadow-lg">
			{message}
		</div>
	);
};
