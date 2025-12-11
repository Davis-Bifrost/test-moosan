// import { OrderRefundRequestContainer } from '@/app/components/User/Purchase/ReplaceRefund/OrderRefundRequestContainer';

// export async function generateMetadata({ params }) {
// 	const { lng } = params;
// 	return await getMetadataTranslation(lng, 'purchase', 'purchase');
// }

// export default async function ReturnRefundRequestPage({ params }) {
// 	const { lng } = params;
// 	return (
// 		<>
// 			<h1 className="text-dark-green mb-8 text-xl font-bold">Request Return / Refund</h1>
// 			<OrderRefundRequestContainer lng={lng} />
// 		</>
// 	);
// }
'use client';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import React, { useState } from 'react';

import { ReturnRefundModal } from '../../../_components/RequestReturnRefundButton';
import { ProductSelection } from '../../../replace-refund/_components/ProductSelection';

/**
 *
 * @param root0
 * @param root0.params
 */
export default function ReturnRefundRequestPage({ params }) {
	const t = useTranslations('PurchasePage');
	const [showModal, setShowModal] = useState(false);
	const { orderId } = params;

	const searchParams = useSearchParams();
	const issueType = searchParams.get('issue');

	const [selectedIssue, setSelectedIssue] = useState(issueType);

	const handleChangeClick = () => {
		setShowModal(true);
	};

	const handleCancel = () => {
		setShowModal(false);
	};

	const handleSelectIssue = (issue) => {
		setSelectedIssue(issue);
		setShowModal(false);
	};

	return (
		<>
			<div className="mb-6 space-y-1 rounded-md bg-white px-4 py-6 shadow-md">
				<h1 className="text-dark-green mb-3 text-2xl font-bold">
					{t('request_return_refund.title')}
				</h1>
				<div className="flex items-center justify-between">
					<p className="text-base text-[rgba(0,0,0,0.5)]">
						{selectedIssue
							? `${
									selectedIssue === 'received'
										? t(
												'order_return_refund_modal.issue_received_items.description'
											)
										: t(
												'order_return_refund_modal.issue_missing_items.description'
											)
								}`
							: 'Please select an issue type to proceed.'}
					</p>
					<p
						className="cursor-pointer text-base text-blue-500"
						onClick={handleChangeClick}>
						{t('request_return_refund.change_button')}
					</p>
				</div>
			</div>
			<ProductSelection orderId={orderId} />
			<ReturnRefundModal
				orderId={orderId}
				showModal={showModal}
				onCancel={handleCancel}
				t={t}
				onSelectIssue={handleSelectIssue}
			/>
		</>
	);
}
