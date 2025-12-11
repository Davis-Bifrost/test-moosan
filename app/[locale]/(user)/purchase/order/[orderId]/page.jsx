import { getTranslations } from 'next-intl/server';
import React from 'react';

import OrderDetails from '@/app/[locale]/(user)/purchase/order/[orderId]/_components/OrderDetails';
// import UnderMaintenance from '@/app/_components/UnderMaintenance';

/**
 * Generate metadata for the PurchasePage.
 * @param {Object} params - The parameters object.
 * @param {string} params.locale - The locale.
 * @return {Object} - The metadata object.
 */
export async function generateMetadata({ params }) {
	const { locale } = params;
	const t = await getTranslations({ locale, namespace: 'PurchasePage' });

	return {
		title: t('metadata.title'),
		description: t('metadata.description'),
	};
}

/**
 * Render the Order Details page.
 * @param {Object} props - The component props.
 * @param {Object} props.params - The parameters object.
 * @param {string} props.params.orderId - The order ID.
 * @return {JSX.Element} - The rendered component.
 */
export default async function OrderDetailsPage({ params }) {
	const { orderId } = params;

	return (
		<div className="relative">
			{/* <UnderMaintenance /> */}
			<OrderDetails orderId={orderId} />
		</div>
	);
}
