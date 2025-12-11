import { getTranslations } from 'next-intl/server';
import React from 'react';

import BillingInformation from '@/app/[locale]/(user)/subscription/_components/BillingInformation';
import CurrentPlan from '@/app/[locale]/(user)/subscription/_components/CurrentPlan';
import InvoiceHistory from '@/app/[locale]/(user)/subscription/_components/InvoiceHistory';
import SubscriptionPlans from '@/app/[locale]/(user)/subscription/_components/SubscriptionPlans';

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
 * Subscription page component.
 * @return {JSX.Element} The subscription page component.
 */
export default async function SubscriptionPage() {
	const t = await getTranslations('SubscriptionPage');

	return (
		<div className="relative space-y-16">
			<div className="relative space-y-5">
				<h2 className="text-3xl font-bold text-[#1A3C40] sm:text-4xl">
					{t('plans.title')}
				</h2>
				<div className="h-0.5 w-full border-t border-[#1A3C40]/10" />
				<SubscriptionPlans />
			</div>

			<div className="relative space-y-5">
				<h2 className="text-3xl font-bold text-[#1A3C40] sm:text-4xl">
					{t('current_plan.title')}
				</h2>
				<div className="h-0.5 w-full border-t border-[#1A3C40]/10" />
				<CurrentPlan />
			</div>

			<div className="relative space-y-5">
				<h2 className="text-3xl font-bold text-[#1A3C40] sm:text-4xl">
					{t('billing_information.title')}
				</h2>
				<div className="h-0.5 w-full border-t border-[#1A3C40]/10" />
				<BillingInformation />
			</div>

			<div className="relative space-y-5">
				<h2 className="text-3xl font-bold text-[#1A3C40] sm:text-4xl">
					{t('invoice_history.title')}
				</h2>
				<div className="h-0.5 w-full border-t border-[#1A3C40]/10" />
				<InvoiceHistory />
			</div>
		</div>
	);
}
