import { getTranslations } from 'next-intl/server';
import React from 'react';

import TransactionDetails from './_components/TransactionDetails';

/**
 * Generate metadata for the wallet page.
 * @param {Object} options - The options object.
 * @param {Object} options.params - The parameters object.
 * @param {string} options.params.locale - The locale.
 * @return {Object} The metadata object.
 */
export async function generateMetadata({ params }) {
	const { locale } = params;
	const t = await getTranslations({ locale, namespace: 'WalletPage' });

	return {
		title: t('metadata.title'),
		description: t('metadata.description'),
	};
}

/**
 * Renders the WalletPage component.
 */
export default async function WalletPage() {
	const t = await getTranslations('WalletPage');
	return (
		<div className="relative space-y-10 overflow-hidden">
			<div className="relative space-y-5">
				<div className="text-3xl font-bold text-[#1A3C40] sm:text-4xl">{t('title')}</div>
				<div className="h-0.5 w-full border-t border-[#1A3C40]/10" />
				<TransactionDetails />
			</div>
		</div>
	);
}
