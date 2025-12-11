import { getTranslations } from 'next-intl/server';
import React from 'react';

import ProductDetail from '@/app/[locale]/(user)/mall/product/[slug]/_components/ProductDetail';

/**
 * Generate metadata for the page.
 * @param {Object} params - The parameters object.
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
 * Renders the product component.
 * @param {Object} params - The parameters object.
 * @return {JSX.Element} - The rendered product component.
 */
export default async function Product({ searchParams }) {
	// const { slug } = params;
	const productId = searchParams?.productId;
	return (
		// <div className="relative min-h-dashboardContent overflow-hidden rounded-xl bg-white px-5">
		// 	<div className="relative">
		// 		<ProductDetail slug={slug} productId={productId} />
		// 	</div>
		// </div>
		<ProductDetail productId={productId} />
	);
}
