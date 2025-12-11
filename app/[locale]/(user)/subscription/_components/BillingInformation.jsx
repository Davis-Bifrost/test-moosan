'use client';
import { PencilSquareIcon } from '@heroicons/react/24/outline';
import { useTranslations } from 'next-intl';
import React, { JSX } from 'react';

import BillingAddressModal from './BillingAddressModal';

import { DangerAlert } from '@/app/_components/Alerts';
import useModal from '@/app/_lib/hooks/useModal';
import { useGetBillingAddressQuery } from '@/app/_redux/services/subscriptionApi';

/**
 * Renders the billing information component.
 * @returns {JSX.Element} The rendered billing information component.
 */
export default function BillingInformation() {
	const t = useTranslations('SubscriptionPage');

	const { isOpen, openModal, closeModal } = useModal();
	const { data: address, error, isLoading } = useGetBillingAddressQuery();

	if (isLoading) return <Loading />;
	if (error) return <DangerAlert message={error?.message} />;

	return (
		<div className="relative w-full overflow-hidden rounded-lg bg-white px-8 py-6 shadow-lg">
			{address ? (
				<div className="space-y-5">
					<div className="grid grid-flow-row grid-cols-1 gap-1 sm:auto-cols-min sm:grid-flow-col sm:grid-cols-none sm:grid-rows-1">
						<div className="w-20">{t('billing_information.name')}</div>
						<div className="w-60 truncate">
							<span className="text-lg text-[#1A3C40]">
								{address?.fullName || '-'}
							</span>
						</div>
					</div>

					<div className="grid grid-flow-row grid-cols-1 gap-1 sm:auto-cols-min sm:grid-flow-col sm:grid-cols-none sm:grid-rows-1">
						<div className="w-20">{t('billing_information.address')}</div>
						<div className="w-60 text-lg text-[#1A3C40]">
							<div>{address?.addressLine1 || '-'},</div>
							<div>{address?.addressLine2 || '-'},</div>
							<div>
								{address?.postalCode || '-'}, {address?.city || '-'}
							</div>
							<div>{address?.state || '-'}</div>
						</div>
					</div>
				</div>
			) : (
				<span>{t('response.no_billing_information_record')}</span>
			)}

			<div className="mt-10">
				<button className="flex cursor-pointer items-center space-x-2" onClick={openModal}>
					<PencilSquareIcon className="h-4 w-4" />
					<span>{t('billing_information.update_information_button')}</span>
				</button>

				<BillingAddressModal isOpen={isOpen} closeModal={closeModal} address={address} />
			</div>
		</div>
	);
}

const Loading = () => {
	return (
		<div className="relative h-20 w-full animate-pulse overflow-hidden rounded-lg bg-white shadow-lg" />
	);
};
