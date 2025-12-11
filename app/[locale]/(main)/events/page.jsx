import { getTranslations } from 'next-intl/server';
import React from 'react';

import EventBanner from '@/app/[locale]/(main)/events/_components/Banner';
import EventsAndActivities from '@/app/[locale]/(main)/events/_components/EventsAndActivities';
import EventsExperienceHub from '@/app/[locale]/(main)/events/_components/ExperienceHub';

/**
 * Generate metadata for the events page.
 * @param {object} params - The parameters object.
 * @param {string} params.locale - The locale.
 * @return {object} The metadata object.
 */
export async function generateMetadata({ params }) {
	const { locale } = params;
	const t = await getTranslations({ locale, namespace: 'MainEventsPage' });

	return {
		title: t('metadata.title'),
		description: t('metadata.description'),
	};
}

/**
 * Renders the EventsPage component.
 * @return {JSX.Element} The rendered component.
 */
export default async function EventsPage() {
	return (
		<>
			<EventBanner />
			<EventsAndActivities />
			<EventsExperienceHub />
		</>
	);
}
