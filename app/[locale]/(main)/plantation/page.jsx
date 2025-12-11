import { getTranslations } from 'next-intl/server';
import React, { JSX } from 'react';

import PlantationDurianDetails from '@/app/[locale]/(main)/plantation/_components/DurianDetails';
import PlantationDurianSales from '@/app/[locale]/(main)/plantation/_components/DurianSales';
import PlantationFoodCertification from '@/app/[locale]/(main)/plantation/_components/FoodCertification';
import PlantationGallery from '@/app/[locale]/(main)/plantation/_components/Gallery';
import PlantationIntro from '@/app/[locale]/(main)/plantation/_components/Intro';

/**
 * Generate metadata.
 * @param {object} params - The parameters.
 * @param {object} params.params - The parameters object.
 * @returns {object} The metadata.
 */
export async function generateMetadata({ params }) {
	const { locale } = params;
	const t = await getTranslations({ locale, namespace: 'MainPlantationPage' });

	return {
		title: t('metadata.title'),
		description: t('metadata.description'),
	};
}

/**
 * PlantationPage component.
 * @returns {JSX.Element} The rendered component.
 */
export default async function PlantationPage() {
	return (
		<div className="relative overflow-hidden whitespace-pre-line">
			<PlantationIntro />
			<PlantationGallery />
			<PlantationDurianDetails />
			<PlantationDurianSales />
			<PlantationFoodCertification />
		</div>
	);
}
