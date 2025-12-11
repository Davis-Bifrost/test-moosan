'use client';
import { useTranslations } from 'next-intl';
import React, { useRef, useState } from 'react';

import { OrderStatus } from '@/app/_lib/enums/OrderStatus';
import { useUpdateOrderMutation } from '@/app/_redux/services/purchaseApi';

/**
 * Renders a cancel order button.
 * @param {string} orderId - The ID of the order.
 * @param {string} orderStatus - The status of the order.
 * @returns {JSX.Element} The cancel order button component.
 */
export default function CancelOrderButton({ orderId, orderStatus }) {
	const t = useTranslations('PurchasePage');

	const cancelOrderModalRef = useRef();
	const isValidOrderStatus = [OrderStatus.ORDER_TO_SHIP, OrderStatus.ORDER_TO_PAY];
	const [updateOrder, { isLoading }] = useUpdateOrderMutation();
	const [showModal, setShowModal] = useState(false);
	if (!isValidOrderStatus.includes(orderStatus)) return null;

	const handleCancelOrder = async () => {
		// Example: Open a modal to confirm the cancelation of the order
		// cancelOrderModalRef?.current?.open();

		try {
			await updateOrder({ orderId, orderStatus: OrderStatus.ORDER_CANCELLED }).unwrap();
		} catch (err) {
			alert(t('cancel_order_error'));
		}
	};
	return (
		<>
			<button
				className="flex min-h-10 min-w-40 items-center justify-center rounded-lg bg-gradient-to-r from-[#417D7A] to-[#1A3C40] px-6 py-2.5 text-sm text-white opacity-95 hover:opacity-100 disabled:pointer-events-none"
				onClick={() => setShowModal(true)}
				disabled={isLoading}>
				{t('cancel_order_button')}
			</button>

			<CancelOrderMessageModal
				showModal={showModal}
				onConfirm={handleCancelOrder}
				onCancel={() => setShowModal(false)}
				isLoading={isLoading}
				t={t}
			/>
		</>
	);
}

const CancelOrderMessageModal = ({ showModal, onConfirm, onCancel, isLoading, t }) => {
	if (!showModal) return null;

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
			<div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg">
				<h2 className="mb-4 text-lg font-semibold">{t('order_cancel_modal.title')}</h2>
				<p className="mb-6 text-sm">{t('order_cancel_modal.content')}</p>
				<div className="flex justify-end space-x-4">
					<button
						className="rounded-lg px-4 py-2 text-sm text-black opacity-95 hover:bg-gradient-to-r hover:from-[#417D7A] hover:to-[#1A3C40] hover:text-white hover:opacity-100"
						onClick={onCancel}
						disabled={isLoading}>
						{t('order_cancel_modal.cancel_button')}
					</button>
					<button
						className="rounded-lg bg-gradient-to-r from-[#417D7A] to-[#1A3C40] px-4 py-2 text-sm text-white hover:bg-red-700"
						onClick={onConfirm}
						disabled={isLoading}>
						{isLoading ? t('loading') : t('order_cancel_modal.confirm_button')}
					</button>
				</div>
			</div>
		</div>
	);
};
