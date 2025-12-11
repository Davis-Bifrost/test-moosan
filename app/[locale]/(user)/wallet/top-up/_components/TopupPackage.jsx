'use client';

import { TriangleAlert } from 'lucide-react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import React, { JSX, useState, useEffect } from 'react';
import { FaSpinner } from 'react-icons/fa';
import { useDispatch } from 'react-redux';

import PaymentMethodList from '@/app/[locale]/(user)/payment/_components/PaymentMethodList';
import TransactionType from '@/app/_lib/enums/TransactionType';
import { useGetTopupWalletPackageQuery } from '@/app/_redux/services/walletApi';
import { resetPaymentState, setItemId } from '@/app/_redux/slices/PaymentSlice';
import PointIcon from '@/public/icons/user/dashboard/points.png';

/**
 * Renders a list of top up package.
 * @returns {JSX.Element} The rendered list of top up package.
 */
export default function TopupPackage() {
	const locale = useLocale();
	const t = useTranslations('WalletPage');

	const [topupPackage, setTopupPackage] = useState([]);

	// Get topup wallet package query.
	const { data, error, isLoading } = useGetTopupWalletPackageQuery();

	// Set the package Id to the payment slice.
	const dispatch = useDispatch();
	useEffect(() => {
		dispatch(setItemId(topupPackage.packageId));
		return () => {
			dispatch(resetPaymentState());
		};
	}, [dispatch, topupPackage]);

	const switchTopupPackage = (packages) => {
		setTopupPackage(packages);
	};

	if (isLoading) return <Loading isLoading={isLoading} />;
	if (error) return <Error t={t} />;

	return (
		<div className="relative space-y-6 rounded-xl bg-white p-8">
			<div className="grid grid-cols-2 justify-evenly gap-4 md:grid-cols-3 xl:grid-cols-4">
				{data?.topUpPackages.map((packages, index) => {
					return (
						<div
							key={index}
							className="cursor-pointer font-medium"
							onClick={() => switchTopupPackage(packages)}>
							<div
								className={`grid justify-center gap-2 rounded-xl px-10 py-5 text-center align-middle shadow-lg sm:px-20 ${packages?.packageId === topupPackage?.packageId ? 'bg-[#1A3C40] text-white shadow-xl' : 'bg-[#E0EAEA] text-black'}`}>
								<div>
									<div className="flex items-center space-x-2">
										<Image
											src={PointIcon}
											alt={'Points icon'}
											width={25}
											height={25}
											loading="lazy"
											priority={false}
											draggable={false}
										/>

										<span className="font-bold md:text-2xl">
											{packages.receivedAmount}
										</span>
									</div>
								</div>
								<div className="flex justify-center gap-1 text-sm md:text-base">
									<div>{packages.name[locale]}</div>
								</div>
							</div>
						</div>
					);
				})}
			</div>
			<div className="h-0.5 w-full border-t border-[#1A3C40]/10" />
			<div className="grid gap-4 font-medium">
				{topupPackage ? (
					<PaymentMethodList
						itemId={topupPackage.packageId}
						transactionType={TransactionType.RELOAD}
					/>
				) : (
					<></>
				)}
			</div>
			<div className="flex justify-between">
				<div className="text-sm">{t('topup.title')}</div>
				<div className="flex gap-1">
					<div>{data?.currency}</div>
					<div>{topupPackage?.sellingPrice ?? 0}</div>
				</div>
			</div>
			<div className="flex justify-between font-medium">
				<div className="">{t('topup.total')}</div>
				<div className="flex gap-1">
					<div>{data?.currency}</div>
					<div>{topupPackage?.sellingPrice ?? 0}</div>
				</div>
			</div>
			<div className="h-0.5 w-full border-t border-[#1A3C40]/10" />
		</div>
	);
}

const Loading = ({ isLoading }) => {
	return (
		!!isLoading && (
			<div className="text-dark-green flex justify-center py-8">
				<FaSpinner className="animate-spin" size={20} />
			</div>
		)
	);
};

const Error = ({ message }) => {
	return (
		<div className="relative w-full space-y-5 px-10 py-40">
			<TriangleAlert size={40} className="mx-auto text-red-600" />
			<div className="mx-auto max-w-80 text-center">{message}</div>
		</div>
	);
};
