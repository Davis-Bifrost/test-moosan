import { getTranslations } from 'next-intl/server';
import React, { JSX } from 'react';

import MyGame from './_components/MyGame';

/**
 * Generate metadata for the page.
 * @param params.params
 * @param {object} params - The parameters object.
 * @returns {object} - The metadata object.
 */
export async function generateMetadata({ params }) {
	const { locale } = params;
	const t = await getTranslations({ locale, namespace: 'MyGamePage' });

	return {
		title: t('metadata.title'),
		description: t('metadata.description'),
	};
}

/**
 * Render the My Game page.
 * @returns {JSX.Element} - The Mall page component.
 */
export default async function MyGamePage() {
	return (
		<div className="relative min-h-dashboardContent overflow-hidden rounded-xl">
			{/* <UnderMaintenance /> */}

			<div className="relative">
				<MyGame />
			</div>
		</div>
	);
}
