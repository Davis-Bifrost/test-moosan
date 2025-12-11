import { getTranslations } from 'next-intl/server';
import React, { JSX } from 'react';

/**
 * Renders the UnderMaintenance component.
 * @returns {JSX.Element} The rendered component.
 */
export default async function UnderMaintenance() {
	const t = await getTranslations('UnderMaintenancePage');

	return (
		<div className="relative text-center">
			<h1 className="text-4xl font-semibold md:text-5xl">{t('title')}</h1>

			<h2 className="mt-5">{t('description')}</h2>
		</div>
	);
}
