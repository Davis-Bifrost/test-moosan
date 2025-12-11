import { getTranslations } from 'next-intl/server';
import React from 'react';

import ProductList from '@/app/[locale]/(user)/mall/category/[slug]/_components/ProductList';

/**
 * Generates metadata for the category page.
 * @param {object} params - The parameters for the page.
 * @param {string} params.locale - The locale of the page.
 * @return {object} - The metadata object.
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
 * Renders the category page.
 * @param {object} props - The component props.
 * @param {object} props.params - The parameters for the page.
 * @param {string} props.params.slug - The category slug.
 * @param {string} props.params.categoryId - The category slug.
 * @return {JSX.Element} - The rendered category page.
 */
export default async function CategoryPage({ searchParams }) {
	// const { slug } = params;

	const categoryId = searchParams?.i;

	// let parsedCategoryData = null;
	// if (i) {
	// 	try {
	// 		parsedCategoryData = JSON.parse(i);
	// 	} catch (error) {
	// 		console.error('Failed to parse category data:', error);
	// 	}
	// }

	// const categoryId = parsedCategoryData?.i; // Extract categoryId from the parsed data
	// const sp_da = parsedCategoryData?.sp_da; // Extract timestamp if needed
	return (
		<div className="relative min-h-dashboardContent overflow-hidden rounded-xl bg-white px-5 py-10">
			<div className="relative py-0">
				<ProductList categoryId={categoryId} />{' '}
				{/* Pass the slug to ProductList or other components */}
			</div>
		</div>
	);
}
