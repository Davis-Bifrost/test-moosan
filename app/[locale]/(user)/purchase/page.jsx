import {
	//getLocale,
	getTranslations,
} from 'next-intl/server';
import React from 'react';

import PurchaseList from '@/app/[locale]/(user)/purchase/_components/PurchaseList';
import PurchaseTab from '@/app/[locale]/(user)/purchase/_components/PurchaseTab';
// import UnderMaintenance from '@/app/_components/UnderMaintenance';
import PurchaseTypesList from '@/app/_data/purchase-types-list';
// import UnderMaintenance from "@/app/_components/UnderMaintenance";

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
 * Render the PurchasePage component.
 * @param {Object} props - The component props.
 * @param {Object} props.searchParams - The search parameters.
 * @return {JSX.Element} - The rendered component.
 */
export default async function PurchasePage({ searchParams }) {
	// const locale = await getLocale();

	const currentType = searchParams.listType || 'ALL';

	return (
		<div className="relative">
			{/* <UnderMaintenance /> */}
			<PurchaseTab currentType={currentType} PurchaseTypesList={PurchaseTypesList} />

			<div className="relative my-5">
				<PurchaseList key={currentType} currentType={currentType} />
			</div>
		</div>
	);
}
