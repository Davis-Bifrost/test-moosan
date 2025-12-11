import { getTranslations } from 'next-intl/server';
import React, { JSX } from 'react';

/**
 * Generate metadata.
 * @param {object} params - The parameters.
 * @param {object} params.params - The parameters object.
 * @returns {object} The metadata.
 */
export async function generateMetadata({ params }) {
	const { locale } = params;
	const t = await getTranslations({ locale, namespace: 'TermsOfServicePage' });

	return {
		title: t('metadata.title'),
		description: t('metadata.description'),
	};
}

/**
 * Terms of Service Page component.
 * @returns {JSX.Element} The Terms of Service Page component.
 */
export default async function TermsOfServicePage() {
	const t = await getTranslations('TermsOfServicePage.content');

	return (
		<div className="container relative mx-auto mb-40 mt-20 w-full overflow-hidden px-5">
			<div className="space-y-12 whitespace-pre-line">
				<div className="space-y-3">
					<h1 className="pb-3 text-4xl font-bold">{t('section1.title')}</h1>
					<p>{t('section1.p1')}</p>
				</div>

				<div className="space-y-3">
					<h2 className="font-bold">{t('section2.title')}</h2>
					<p>{t('section2.p1')}</p>
				</div>

				<div className="space-y-3">
					<h1 className="font-bold">{t('section3.title')}</h1>
					<p>{t('section3.p1')}</p>
				</div>

				<div className="space-y-3">
					<h1 className="font-bold">{t('section4.title')}</h1>
					<p>{t('section4.p1')}</p>
				</div>

				<div className="space-y-3">
					<h1 className="font-bold">{t('section5.title')}</h1>
					<p>{t('section5.p1')}</p>
				</div>

				<div className="space-y-3">
					<h1 className="font-bold">{t('section6.title')}</h1>
					<p>{t('section6.p1')}</p>
				</div>

				<div className="space-y-3">
					<h1 className="font-bold">{t('section7.title')}</h1>
					<p>{t('section7.p1')}</p>
				</div>
			</div>
		</div>
	);
}
