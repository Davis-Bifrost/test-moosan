import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import React, { useState } from 'react';

import { OrderStatus } from '@/app/_lib/enums/OrderStatus';

/**
 * Renders a button for requesting return and refund.
 * @param {string} orderId - The ID of the order.
 * @param {string} orderStatus - The status of the order.
 * @returns {JSX.Element|null} The button component or null if the order status is not valid.
 */
export default function RequestReturnRefundButton({ orderId, orderStatus }) {
	const t = useTranslations('PurchasePage');
	const [isLoading, setIsLoading] = useState(false);
	const [showModal, setShowModal] = useState(false);
	const [selectedIssue, setSelectedIssue] = useState(null);

	const isValidOrderStatus = [
		OrderStatus.ORDER_OUT_FOR_DELIVERY,
		OrderStatus.ORDER_DELIVERED,
		OrderStatus.ORDER_TO_SHIP,
	];

	if (!isValidOrderStatus.includes(orderStatus)) return null;

	const handleSelectIssue = (issue) => {
		setSelectedIssue(issue);
		setShowModal(false);
	};

	return (
		<>
			<button
				className="flex min-h-10 min-w-40 items-center justify-center rounded-lg bg-gradient-to-r from-[#417D7A] to-[#1A3C40] px-6 py-2.5 text-sm text-white opacity-95 hover:opacity-100 disabled:pointer-events-none"
				onClick={() => setShowModal(true)}
				disabled={isLoading}>
				{isLoading ? t('loading') : t('request_return_refund_button')}
			</button>

			<ReturnRefundModal
				orderId={orderId}
				showModal={showModal}
				onCancel={() => setShowModal(false)}
				t={t}
				onselectedIssue={handleSelectIssue}
			/>

			{/* 
			<Link
				href={`/purchase/return-refund/request/${orderId}`}
				className="flex min-h-10 w-60 items-center justify-center rounded-lg bg-gradient-to-r from-[#417D7A] to-[#1A3C40] px-6 py-2.5 text-center text-sm text-white opacity-95 hover:opacity-100 disabled:pointer-events-none">
				{t('request_return_refund_button')}
			</Link> 
			*/}
		</>
	);
}

export const ReturnRefundModal = ({ orderId, showModal, onCancel, t, onSelectIssue }) => {
	const router = useRouter();

	const handleRedirect = (orderId, issueType) => {
		router.push(`/purchase/return-refund/request/${orderId}?issue=${issueType}`);
	};

	if (!showModal) return null;

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
			<div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg">
				{/*Title*/}
				<div className="mb-6 flex items-center justify-between">
					<h2 className="text-lg font-semibold">
						{t('order_return_refund_modal.title')}
					</h2>
					<div onClick={onCancel}>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
							className="lucide lucide-x cursor-pointer">
							<path d="M18 6 6 18" />
							<path d="m6 6 12 12" />
						</svg>
					</div>
				</div>
				<div className="flex flex-col space-y-6">
					{/*Received with issue*/}
					<div
						className="flex flex-grow cursor-pointer flex-col space-y-2 rounded-sm p-2 outline outline-1 outline-gray-200"
						onClick={() => {
							if (onSelectIssue) {
								onSelectIssue('received');
							}
							handleRedirect(orderId, 'received');
						}}>
						<p className="text-md font-bold">
							{t('order_return_refund_modal.issue_received_items.title')}
						</p>
						<p className="text-sm">
							{t('order_return_refund_modal.issue_received_items.description')}
						</p>
					</div>
					{/*Not received reason*/}
					<div
						className="flex flex-grow cursor-pointer flex-col space-y-2 rounded-sm p-2 outline outline-1 outline-gray-200"
						onClick={() => {
							if (onSelectIssue) {
								onSelectIssue('not received');
							}
							handleRedirect(orderId, 'not received');
						}}>
						<p className="text-md font-bold">
							{t('order_return_refund_modal.issue_missing_items.title')}
						</p>
						<p className="text-sm">
							{t('order_return_refund_modal.issue_missing_items.description')}
						</p>
					</div>
				</div>
				{/* <p className="mb-6 text-sm">{t('order_return_refund_modal.content')}</p> */}
				<div className="flex justify-end space-x-4"></div>
			</div>
		</div>
	);
};
