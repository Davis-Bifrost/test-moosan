import { getTranslations } from 'next-intl/server';
import React, { JSX } from 'react';

// import CategoryList from '@/app/[locale]/(user)/mall/_components/CategoryList';
// import UnderMaintenance from '@/app/_components/UnderMaintenance';
import CategoryList from './_components/CategoryList';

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
 * Render the Mall page.
 * @returns {JSX.Element} - The Mall page component.
 */
export default async function MallPage() {
	// const t = await getTranslations('MallPage');

	return (
		<div className="relative min-h-dashboardContent overflow-hidden rounded-xl bg-white px-5 py-20">
			{/* <UnderMaintenance /> */}

			{/* <h1 className="text-center text-4xl font-bold text-[#1A3C40]">{t('title')}</h1> */}

			<div className="relative">
				<CategoryList />
			</div>
		</div>
	);
}
