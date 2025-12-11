'use client';
import { useTranslations } from 'next-intl';
import React, { useRef } from 'react';

import OrderReceivedModal from './OrderReceivedModal';

import { OrderStatus } from '@/app/_lib/enums/OrderStatus';

/**
 * Renders the OrderReceivedButton component.
 * @param {string} orderId - The ID of the order.
 * @param {string} orderStatus - The status of the order.
 * @returns {JSX.Element|null} The rendered OrderReceivedButton component.
 */
export default function OrderReceivedButton({ orderId, orderStatus }) {
	const t = useTranslations('PurchasePage');
	const orderReceivedModalRef = useRef();
	const isValidOrderStatus = [OrderStatus.ORDER_OUT_FOR_DELIVERY, OrderStatus.ORDER_DELIVERED];

	if (!isValidOrderStatus.includes(orderStatus)) return null;

	return (
		<>
			<button
				className="flex min-h-10 w-60 items-center justify-center rounded-lg bg-gradient-to-r from-[#417D7A] to-[#1A3C40] px-6 py-2.5 text-center text-sm text-white opacity-95 hover:opacity-100 disabled:pointer-events-none"
				onClick={() => orderReceivedModalRef?.current?.open()}>
				{t('order_received_button')}
			</button>

			<OrderReceivedModal ref={orderReceivedModalRef} orderId={orderId} />
		</>
	);
}
