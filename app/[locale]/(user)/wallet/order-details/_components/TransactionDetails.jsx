'use client';
import { Check, TimerReset, X } from 'lucide-react';
import moment from 'moment';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import React, { useEffect, useState } from 'react';
import { FaSpinner } from 'react-icons/fa';

import PointIcon from '@/public/icons/user/dashboard/points.png';

/**
 * Renders transaction details.
 * @returns {JSX.Element}
 */
export default function TransactionDetails() {
	const t = useTranslations('WalletPage');

	const [txnDetail, setTxnDetail] = useState([]);
	const [isLoading, setIsLoading] = useState(false);
	useEffect(() => {
		setIsLoading(true);
		const data = localStorage.getItem('txnDetails');
		if (data) {
			setTxnDetail(JSON.parse(data));
			setIsLoading(false);
		}
	}, []);

	if (isLoading) return <Loading isLoading={isLoading} />;
	if (!txnDetail) return <NoTransactionRecord message={t('response.no_details')} />;

	return (
		<div className="relative space-y-5">
			<PointBar t={t} txn={txnDetail} />

			<div className="relative w-full rounded-xl bg-white">
				<div className="w-full px-12 py-7">
					<div className="text-xl font-bold text-[#1A3C40]">
						{txnDetail?.transactionType === 'RELOAD'
							? t('txn_details.title.topup')
							: t('txn_details.title.payment')}
					</div>
					<TransactionObject t={t} txn={txnDetail} />
				</div>
			</div>
		</div>
	);
}

const PointBar = ({ t, txn }) => {
	const txnDirection = txn?.transactionDirection === 'IN' ? '+' : '-';
	let txnStatus;
	let txnIcon;
	let txnTextColor;

	switch (txn?.transactionStatus) {
		case 'COMPLETED':
			txnStatus = t('txn_details.status.completed');
			txnTextColor = 'text-[#4AAF4f]';
			txnIcon = <Check size={18} className="rounded-full bg-green-500 p-1 text-white" />;
			break;
		case 'PENDING':
			txnStatus = t('txn_details.status.pending');
			txnTextColor = 'text-yellow-400';
			txnIcon = (
				<TimerReset size={18} className="rounded-full bg-yellow-400 p-[2px] text-white" />
			);
			break;
		case 'FAILED':
			txnStatus = t('txn_details.status.failed');
			txnTextColor = 'text-red-500';
			txnIcon = <X size={18} className="rounded-full bg-red-500 p-[2px] text-white" />;
			break;
		default:
			txnStatus = t('txn_details.status.pending');
			txnTextColor = 'text-yellow-400';
			txnIcon = (
				<TimerReset size={18} className="rounded-full bg-yellow-400 p-[2px] text-white" />
			);
			break;
	}

	return (
		<div className="flex w-full justify-stretch space-x-4 rounded-xl bg-white sm:space-x-8 lg:space-x-20">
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

						<span className="text-[#1A3C40]">{t('points')} </span>
						{/* <span className="text-[#1A3C40]">{txn.receivedCurrency.toLowerCase()}</span> */}
					</div>
				</div>
				<div className="flex gap-1 text-5xl">
					<div>{txnDirection}</div>
					<div>{txn?.amount}</div>
				</div>
			</div>
			<div className="my-4 border-l border-[#1A3C40]/20" />
			<div className="grid content-center">
				<div
					className={`flex items-center gap-2 align-middle text-lg font-medium ${txnTextColor}`}>
					<span>{txnIcon}</span>
					{txnStatus}
				</div>
				<div className="text-[#1A3C40]">
					{t('txn_details.status.title')}{' '}
					{moment(txn?.transactionAt).local().format('MM-DD-YYYY hh:mm A')}
				</div>{' '}
			</div>
		</div>
	);
};

const TransactionObject = ({ t, txn }) => {
	return (
		<div className="flex flex-col space-y-7 py-6">
			<div className="flex flex-col">
				<div className="text-sm font-semibold text-[#BBBBBB]">
					{t('txn_details.invoice')}
				</div>
				<div className="font-semibold text-[#1A3C40]">{txn?.invoiceNumber}</div>
			</div>
			<div className="flex flex-col">
				<div className="text-sm font-semibold text-[#BBBBBB]">
					{t('txn_details.receipt')}
				</div>
				<div className="font-semibold text-[#1A3C40]">{txn?.receiptNumber}</div>
			</div>
			{txn?.referenceId ? (
				<div className="flex flex-col">
					<div className="text-sm font-semibold text-[#BBBBBB]">
						{t('txn_details.reference')}
					</div>
					<div className="font-semibold text-[#1A3C40]">{txn?.referenceId}</div>
				</div>
			) : null}
			<div className="flex flex-col">
				<div className="text-sm font-semibold text-[#BBBBBB]">
					{t('txn_details.payment')}
				</div>
				<div className="font-semibold text-[#1A3C40]">{txn?.paymentDetails?.name}</div>
			</div>
			<div className="flex flex-col">
				<div className="text-sm font-semibold text-[#BBBBBB]">
					{t('txn_details.transaction')}
				</div>
				<div className="font-semibold text-[#1A3C40]">{txn?.transactionType}</div>
			</div>
		</div>
	);
};

const Loading = ({ isLoading }) => {
	return (
		!!isLoading && (
			<div className="flex justify-center py-8">
				<FaSpinner className="animate-spin" size={20} />
			</div>
		)
	);
};

const NoTransactionRecord = ({ message }) => {
	return (
		<div className="relative w-full overflow-hidden rounded-lg bg-white px-8 py-6 shadow-lg">
			{message}
		</div>
	);
};
