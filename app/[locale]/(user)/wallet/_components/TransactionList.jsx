'use client';
import moment from 'moment';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import React from 'react';

import { useGetUserWalletTransactionQuery } from '@/app/_redux/services/walletApi';

/**
 * Renders a list of user transactions.
 * @return {JSX.Element} The rendered list of user transactions.
 */
export default function TransactionList() {
	// const locale = useLocale();
	const t = useTranslations('WalletPage');
	const router = useRouter();
	const { data, error, isLoading } = useGetUserWalletTransactionQuery({
		skip: 0,
		take: 10,
	});
	if (isLoading) return <Loading isLoading={isLoading} t={t} />;

	if (error) return <Error t={t} />;

	const directionClassMap = {
		IN: 'text-green-500',
		OUT: 'text-red-500 ',
	};

	const handleClick = (data) => {
		localStorage.setItem('txnDetails', JSON.stringify(data));
		router.push('/wallet/order-details');
	};

	return (
		<div>
			<div className="relative w-full rounded-xl bg-white">
				<div className="w-full px-12 py-7">
					<span className="text-xl font-bold text-[#1A3C40]">{t('history.title')}</span>
				</div>
				<div className="w-full">
					<div className="flex flex-1 justify-between px-7 font-medium">
						<div></div>
						<div>{t('history.date')}</div>
						<div>{t('history.amount')}</div>
					</div>
					{data?.totalCount === 0 ? (
						<NoTransactionRecord t={t} />
					) : (
						data?.transactions?.map((txn, index) => {
							const txnType =
								txn?.transactionType === 'RELOAD'
									? t('history.topup')
									: t('history.payment');
							const txnDirection = txn?.transactionDirection === 'IN' ? '+' : '-';
							// const monthlyLabel = handleMonthLabel(
							// 	(txnList = data?.transactions),
							// 	(txn = txn),
							// 	(i = index)
							// );
							// console.log(monthlyLabel);
							return (
								<div key={index} className="align-top font-medium">
									<div
										onClick={() => handleClick(txn)}
										className="flex cursor-pointer justify-between border-b-8 border-transparent px-7 py-3 hover:rounded-xl hover:bg-zinc-50">
										<div className="flex-1">{txnType}</div>
										<div className="flex flex-auto justify-between">
											<div className="flex flex-col">
												<div>
													{moment(txn?.transactionAt)
														.local()
														.format('MM/DD/YYYY')}
												</div>
												<div className="text-xs">
													{moment(txn?.transactionAt)
														.local()
														.format('hh:mm A')}
												</div>
											</div>
											<div
												className={` ${directionClassMap[txn?.transactionDirection]} `}>
												{txnDirection} {txn?.amount}
											</div>
										</div>
									</div>
									<div className="flex w-full justify-between rounded-xl bg-zinc-300 lg:justify-stretch lg:space-x-20" />
								</div>
							);
						})
					)}
				</div>
			</div>
		</div>
	);
}

// const handleMonthLabel = ({ txnList, txn, i }) => {
// 	const currentM = moment(txn?.transactionAt);
// 	const pastM = moment(txnList[i]?.transactionAt);

// 	return pastM;
// };

const Loading = ({ isLoading, t }) => {
	const items = Array.from({ length: 5 });
	return (
		!!isLoading && (
			<div>
				<div className="relative h-[50vh] w-full rounded-xl bg-white">
					<div className="w-full px-12 py-7">
						<span className="text-dark-green text-xl font-bold">
							{t('history.title')}
						</span>
					</div>
					<div className="w-full">
						<div className="flex flex-1 justify-between px-7 font-medium">
							<div></div>
							<div>{t('history.date')}</div>
							<div>{t('history.amount')}</div>
						</div>
						{items.map((_, index) => (
							<div
								key={index}
								className="flex justify-between border-b-8 border-transparent px-7 py-3">
								<div className="h-6 w-20 animate-pulse bg-zinc-200" />
								<div className="mr-14 h-8 w-28 animate-pulse bg-zinc-200" />
								<div className="h-6 w-14 animate-pulse bg-zinc-200" />
							</div>
						))}
					</div>
				</div>
			</div>
		)
	);
};

const Error = ({ t }) => {
	return (
		<div className="w-full rounded-lg bg-white px-12 py-8 text-lg font-semibold shadow-md">
			{t('response.error')}
		</div>
	);
};

const NoTransactionRecord = ({ t }) => {
	return (
		<div className="w-full px-12 py-10 text-lg font-semibold">
			{t('response.no_transaction')}
		</div>
	);
};
