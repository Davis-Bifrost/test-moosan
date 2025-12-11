'use client';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import React, { useRef } from 'react';

import { OrderStatus } from '@/app/_lib/enums/OrderStatus';
import {
	useGetStripeSessionQuery,
	useLazyGetStripeSessionQuery,
} from '@/app/_redux/services/purchaseApi';

/**
 * Renders a button to pay for an order.
 * @param {string} orderId - The ID of the order.
 * @param {string} orderStatus - The status of the order.
 * @returns {JSX.Element} The pay order button component.
 */
export default function PayOrderButton({ orderId, orderStatus, data }) {
	const t = useTranslations('PurchasePage');
	const router = useRouter();
	const cancelOrderModalRef = useRef();
	const isValidOrderStatus = [OrderStatus.ORDER_TO_PAY];
	const [triggerGetStripeSession, { isLoading: isSessionLoading }] =
		useLazyGetStripeSessionQuery();

	if (!isValidOrderStatus.includes(orderStatus)) return null;

	const { paymentServiceProvider, transactionRef, referenceId } = data;
	// router.push(`/payment/process/${response}`);

	const handlePayOrder = async () => {
		// Example: Navigate to a payment processing page with the orderId
		// router.push(`/payment/process/${transactionRef}`);

		if (paymentServiceProvider === 'HMPAY') {
			router.push(`/payment/process/${transactionRef}`);
		} else {
			try {
				const { data: sessionData, error } = await triggerGetStripeSession(referenceId);
				if (error) {
					console.error('Error fetching Stripe session', error);
					// handle error UI
					return;
				}
				if (sessionData) {
					// For example, if sessionData.url is the Stripe checkout link:
					router.push(sessionData.url);
				}
			} catch (err) {
				console.error('Exception calling get-stripe-session', err);
			}
		}
	};
	return (
		<>
			<button
				className="flex min-h-10 min-w-28 items-center justify-center rounded-lg bg-gradient-to-r from-[#417D7A] to-[#1A3C40] px-6 py-2.5 text-white opacity-95 hover:opacity-100 disabled:pointer-events-none"
				// onClick={() => cancelOrderModalRef?.current?.open()}
				onClick={handlePayOrder}>
				{t('pay_order_button')}
			</button>
		</>
	);
}
