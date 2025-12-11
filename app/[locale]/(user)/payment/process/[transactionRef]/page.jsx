import { getTranslations } from 'next-intl/server';
import React, { JSX } from 'react';

import QRPayWithQRCode from './_components/QRPayWithQRCode';

import PaymentMethods from '@/app/_lib/enums/PaymentMethods';
import { getPaymentProcessing } from '@/app/_lib/services/repositories/paymentRepository';

/**
 * Generates metadata for the page.
 * @param {object} params - The parameters object.
 * @param {object} params.params - The parameters object.
 * @returns {Promise<object>} The metadata object.
 */
export async function generateMetadata({ params }) {
	const { locale } = params;
	const t = await getTranslations({ locale, namespace: 'Payment' });

	return {
		title: t('metadata.title'),
		description: t('metadata.description'),
	};
}

/**
 * Payment processing page component.
 * @param {object} params - The parameters object.
 * @param {object} params.params - The parameters object.
 * @returns {JSX.Element} The rendered component.
 */
export default async function PaymentProcessPage({ params }) {
	const { transactionRef } = params;
	const t = await getTranslations('Payment');

	// Fetch payment processing information.
	const result = await getPaymentProcessing({ transactionRef });
	// FIXME - Redirect to purchase page if transaction status is completed.

	const renderPaymentMethod = () => {
		switch (result.paymentMethod) {
			case PaymentMethods.QR_PAY:
				return <QRPayWithQRCode transactionDetails={result} />;
			default:
				return <div>{t('payment_method_not_supported')}</div>;
		}
	};

	return (
		<div className="relative mx-auto mb-10 overflow-hidden rounded-xl bg-white p-10">
			<h1 className="mb-10 text-xl font-semibold">{result?.transaction?.details}</h1>
			{renderPaymentMethod()}
		</div>
	);
}
