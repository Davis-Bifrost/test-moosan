import { getTranslations } from 'next-intl/server';
import React from 'react';

import CheckoutContent from '@/app/[locale]/(user)/checkout/_components/CheckoutContent';

/**
 * Generate metadata for the checkout page.
 * @param {Object} params - The parameters object.
 * @param {string} params.locale - The locale.
 * @return {Object} - The metadata object.
 */
export async function generateMetadata({ params }) {
	const { locale } = params;
	const t = await getTranslations({ locale, namespace: 'MallPage' });

	return {
		title: t('metadata.title'),
		description: t('metadata.description'),
	};
}

/**
 * Checkout component.
 * @return {JSX.Element} - The JSX element.
 */
export default async function Checkout() {
	return (
		<div className="bg-light-green relative min-h-dashboardContent overflow-hidden rounded-xl sm:px-3 md:px-5">
			<div className="relative">
				<CheckoutContent />
			</div>
		</div>
	);
}
