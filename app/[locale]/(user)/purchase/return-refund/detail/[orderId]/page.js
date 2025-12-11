// import { OrderRefundDetailContainer } from '@/app/components/User/Purchase/ReplaceRefund/OrderRefundDetailContainer';

// export async function generateMetadata({ params }) {
// 	const { lng } = params;
// 	return await getMetadataTranslation(lng, 'purchase', 'purchase');
// }

// export default async function ReturnRefundDetailPage({ params }) {
// 	const { lng } = params;
// 	return (
// 		<>
// 			<h1 className="text-dark-green mb-8 text-xl font-bold">Return / Refund Details</h1>
// 			<OrderRefundDetailContainer lng={lng} />
// 		</>
// 	);
// }

'use client';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import React, { useState, useEffect } from 'react';
import { HiChevronDown, HiChevronUp } from 'react-icons/hi';
import { TiAttachment } from 'react-icons/ti';

import RefundReturnStatusStepper from '@/app/[locale]/(user)/purchase/_components/RefundReturnStatusStepper';
import RefundStatusStepper from '@/app/[locale]/(user)/purchase/_components/RefundStatusStepper';
import { useGetReturnRefundDetailsQuery } from '@/app/_redux/services/purchaseApi';

/**
 *
 * @param root0
 * @param root0.params
 */
export default function ReturnRefundDetailPage({ params }) {
	const locale = useLocale();
	const t = useTranslations('PurchasePage');
	const router = useRouter();
	const searchParams = useSearchParams();

	const { orderId } = params;
	const issue = searchParams.get('issue');

	const [isExpanded, setIsExpanded] = useState(false);
	const [returnRefundItem, setReturnRefundItem] = useState(null);
	const [selectedItems, setSelectedItems] = useState([]);
	const [selectedQuantities, setSelectedQuantities] = useState([]);

	const toggleDetails = () => {
		setIsExpanded(!isExpanded);
	};

	const {
		data: returnRefundData,
		error,
		isLoading,
	} = useGetReturnRefundDetailsQuery({
		data: { orderId },
		issue: issue,
	});

	useEffect(() => {
		if (Array.isArray(returnRefundData) && returnRefundData.length > 0) {
			let filteredItem;
			if (issue === 'not received') {
				filteredItem = returnRefundData.find(
					(item) => item.returnCategoryId === 'NOT_RECEIVED'
				);
			} else if (issue === 'received') {
				filteredItem = returnRefundData.find(
					(item) => item.returnCategoryId === 'RECEIVED_WITH_ISSUES'
				);
			}

			if (filteredItem) {
				setReturnRefundItem(filteredItem);
			}
		}
	}, [returnRefundData, issue]);

	// Access the selected items with selected quantities
	useEffect(() => {
		const storedSelectedItems = localStorage.getItem('selectedItems');
		const storedSelectedQuantities = localStorage.getItem('selectedQuantities');

		if (storedSelectedItems) {
			const parsedSelectedItems = JSON.parse(storedSelectedItems);
			setSelectedItems(parsedSelectedItems);
		}

		if (storedSelectedQuantities) {
			const parsedSelectedQuantities = JSON.parse(storedSelectedQuantities);
			setSelectedQuantities(parsedSelectedQuantities);
		}

		sessionStorage.removeItem('selectedItems');
		sessionStorage.removeItem('selectedQuantities');
	}, []);

	// redirect
	const handleRedirect = (orderId) => {
		router.push(`/purchase/order/${orderId}`);
	};

	if (isLoading) {
		return <p>Loading...</p>;
	}

	if (error) {
		return <p>Error loading return refund details.</p>;
	}

	// Ensure returnRefundItem is not null before trying to access its properties
	if (!returnRefundItem) {
		return <p>No return refund details available.</p>;
	}

	const ReceivedIssueReasonMap = {
		MISSING_PARTS: 'missing_parts',
		WRONG_ITEM: 'wrong_item',
		DAMAGED_ITEM: 'damaged_item',
		DEFECTIVE_PRODUCT: 'defective_product',
		RETURN_SEALED: 'return_sealed',
	};

	const NotReceivedReasonMap = {
		PARCEL_NOT_DELIVERED: 'parcel_not_delivered',
		MISSING_PARTS: 'missing_parts',
		EMPTY_PARCEL: 'empty_parcel',
	};

	const notReceivedReasonId = NotReceivedReasonMap[returnRefundItem.notReceivedReasonId];
	const receivedIssueReasonId = ReceivedIssueReasonMap[returnRefundItem.receivedIssueReasonId];
	const returnRefundStatus = returnRefundItem.returnRefundStatus;
	const refundStatus = returnRefundItem.refundStatus;

	const reasonText =
		(receivedIssueReasonId &&
			t(`return_refund_details.received_issue_reasons.${receivedIssueReasonId}`)) ||
		(notReceivedReasonId &&
			t(`return_refund_details.not_received_reasons.${notReceivedReasonId}`)) ||
		'Default reason text'; // Fallback in case no valid reason is found

	return (
		<>
			<div className="mb-6 rounded-md bg-white shadow-md">
				{notReceivedReasonId ? (
					<RefundStatusStepper
						refundStatus={refundStatus}
						returnRefundRequest={returnRefundItem}
					/>
				) : (
					<></>
				)}

				{receivedIssueReasonId ? (
					<RefundReturnStatusStepper
						returnStatus={returnRefundStatus}
						returnRefundRequest={returnRefundItem}
					/>
				) : (
					<></>
				)}
			</div>
			<div className="mb-6 rounded-md bg-white shadow-md">
				{selectedItems && selectedItems.length > 0 ? (
					selectedItems.map((item, index) => (
						<div key={item.orderItemId} className="flex items-start space-x-4 p-4">
							<div className="flex w-full items-start space-x-4">
								{item.productImages &&
									item.productImages.map((image, imgIndex) => (
										<Image
											key={imgIndex}
											src={`/images/mall/${image}`}
											alt={item.productName[`${locale}`]}
											width={90}
											height={90}
											className="rounded-md"
										/>
									))}
								<div className="flex flex-col space-y-2">
									<p className="text-lg font-semibold text-gray-900">
										{item.productName[`${locale}`]}
									</p>
									<p className="text-sm text-gray-500">
										{item.productAttributes &&
											item.productAttributes[1]?.value[`${locale}`]}
									</p>
									<p className="text-base">x {selectedQuantities[index]}</p>
								</div>
								<div className="flex flex-grow justify-end">
									<p className="text-lg font-semibold">${item.productPrice}</p>
								</div>
							</div>
						</div>
					))
				) : (
					<p>No selected items for return/refund.</p>
				)}

				<div className="h-full w-full">
					<table className="w-full table-auto border-collapse border-b border-t border-dotted border-gray-300">
						<tbody>
							{isExpanded && (
								<>
									<tr>
										<td className="border-r border-dotted border-gray-300 p-2 text-right text-sm text-gray-600">
											{t('return_refund_details.item_subtotal')}
										</td>
										<td
											className="border-dotted border-gray-300 p-2 pr-4 text-right"
											style={{ width: '28rem' }}>
											${returnRefundItem.itemAmount}
										</td>
									</tr>
									<tr>
										<td className="border-r border-dotted border-gray-300 p-2 text-right text-sm text-gray-600">
											{t('return_refund_details.shipping_total')}
										</td>
										<td
											className="border-dotted border-gray-300 p-2 pr-4 text-right"
											style={{ width: '28rem' }}>
											${returnRefundItem.shippingFee}
										</td>
									</tr>
									{returnRefundItem.coinAmount !== 0 && (
										<tr>
											<td className="border-r border-dotted border-gray-300 p-2 text-right text-sm text-gray-600">
												{t('return_refund_details.redeemed')}
												{returnRefundItem.coinAmount}{' '}
												{t('return_refund_details.coins')}
											</td>
											<td
												className="border-dotted border-gray-300 p-2 pr-4 text-right"
												style={{ width: '28rem' }}>
												- ${returnRefundItem.coinAmount}
											</td>
										</tr>
									)}
									<tr>
										<td className="border-r border-dotted border-gray-300 p-2 text-right text-sm">
											{t('return_refund_details.order_total')}
										</td>
										<td
											className="border-b border-dotted border-gray-300 p-2 pr-4 text-right"
											style={{ width: '28rem' }}>
											${returnRefundItem.actualAmount}
										</td>
									</tr>
								</>
							)}
						</tbody>

						<tbody>
							<tr>
								<td className="border-b border-r border-t border-dotted border-gray-300 p-2 text-right text-sm text-gray-600">
									{t('return_refund_details.actual_refund_amount')}
								</td>
								<td
									className="border-b border-dotted border-gray-300 p-2 pr-4 text-right text-2xl text-red-500"
									style={{ width: '28rem' }}>
									${returnRefundItem.actualAmount}
								</td>
							</tr>
							<tr>
								<td className="border-b border-r border-t border-dotted border-gray-300 p-2 text-right text-sm text-gray-600">
									{t('return_refund_details.refund_method')}
								</td>
								<td
									className="border-b border-dotted border-gray-300 p-2 pr-4 text-right font-semibold"
									style={{ width: '28rem' }}>
									{returnRefundItem.refundMethod}
								</td>
							</tr>
							{returnRefundItem.coinAmount !== 0 && (
								<tr>
									<td className="border-b border-r border-t border-dotted border-gray-300 p-2 text-right text-sm text-gray-600">
										{t('return_refund_details.coins_refundable')}
									</td>
									<td
										className="border-b border-dotted border-gray-300 p-2 pr-4 text-right"
										style={{ width: '28rem' }}>
										{returnRefundItem.coinAmount}{' '}
										{t('return_refund_details.coins')}
									</td>
								</tr>
							)}

							<tr>
								<td className="border-b border-r border-t border-dotted border-gray-300 p-2 text-right text-sm text-gray-600">
									{t('return_refund_details.order_id')}
								</td>
								<td
									className="border-dotted border-gray-300 p-2 pr-4 text-right text-red-500"
									style={{ width: '28rem', cursor: 'pointer' }}
									role="button"
									onClick={() => handleRedirect(returnRefundItem.orderId)}>
									<div className="flex items-center justify-end">
										<span>{returnRefundItem.orderId}</span>
										<TiAttachment size={20} className="text-red-500" />
									</div>
								</td>
							</tr>
						</tbody>
					</table>

					{/* Toggle View more / View less */}
					<div>
						<span
							className="flex cursor-pointer justify-center py-2"
							onClick={toggleDetails}>
							{isExpanded ? (
								<div className="flex items-center justify-between text-base text-gray-500">
									{t('return_refund_details.view_less_details')}
									<HiChevronUp size={20} className="text-gray-500" />
								</div>
							) : (
								<div className="flex items-center justify-between text-base text-gray-500">
									{t('return_refund_details.view_more_details')}
									<HiChevronDown size={20} className="text-gray-500" />
								</div>
							)}
						</span>
					</div>
				</div>
			</div>
			<div className="mb-6 rounded-md bg-white shadow-md">
				<p className="p-4 text-xl font-semibold">
					{t('return_refund_details.reason')}: {reasonText}
				</p>
				{/*TODO: can put uploaded proof here once uploaded to cloud*/}
			</div>
		</>
	);
}
