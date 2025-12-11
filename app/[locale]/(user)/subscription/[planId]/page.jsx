import { getTranslations } from 'next-intl/server';
import React from 'react';

import PlanDetails from './_components/PlanDetails';

/**
 * Generate metadata for the subscription page.
 * @param {Object} params - The parameters object.
 * @param {string} params.locale - The locale.
 * @return {Object} - The metadata object.
 */
export async function generateMetadata({ params }) {
	const { locale } = params;
	const t = await getTranslations({ locale, namespace: 'SubscriptionPage' });

	return {
		title: t('metadata.title'),
		description: t('metadata.description'),
	};
}

/**
 * Subscription Plan Page.
 * @return {JSX.Element} - The JSX element.
 */
export default async function SubscriptionPlanPage({ params }) {
	const { planId } = params;

	return (
		<div className="relative">
			<PlanDetails planId={planId} />
		</div>
	);
}
