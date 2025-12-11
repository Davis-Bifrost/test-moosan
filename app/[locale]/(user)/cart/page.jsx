import { getTranslations } from 'next-intl/server';
import React from 'react';

import ShoppingCart from '@/app/[locale]/(user)/cart/_components/ShoppingCart';
// import UnderMaintenance from '@/app/_components/UnderMaintenance';

/**
 * Generate metadata for the page.
 * @param params.params
 * @param {object} params - The parameters object.
 * @returns {object} - The metadata object.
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
 * @returns {JSX.Element} - The rendered component.
 */
export default async function Cart() {
	return (
		<div className="bg-light-green relative min-h-dashboardContent rounded-xl sm:px-3 md:px-5">
			<div className="relative">
				<ShoppingCart />
				{/* <UnderMaintenance /> */}
			</div>
		</div>
	);
}
