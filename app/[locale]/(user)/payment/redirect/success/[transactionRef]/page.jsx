import { CircleCheckBig } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import React, { JSX } from 'react';

import PaymentNavigation from '../../_components/PaymentNavigation';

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
 * @param t
 * @returns {JSX.Element} The rendered component.
 */
export default async function PaymentRedirectSuccessPage({ params }) {
	const { transactionRef } = params;
	const t = await getTranslations('Payment');
	return (
		<div className="relative mx-auto mb-10 overflow-hidden rounded-xl bg-white p-10">
			<div className="relative flex items-center justify-center pb-5 pt-10">
				<div className="text-center">
					<CircleCheckBig size={64} className="mx-auto mb-5 text-green-400" />
					<div className="mb-10">{t('response.success')}</div>
				</div>
			</div>
			<PaymentNavigation transactionRef={transactionRef} />
		</div>
	);
}
