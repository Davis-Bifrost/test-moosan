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
	const t = await getTranslations({ locale, namespace: 'PrivacyPolicyPage' });

	return {
		title: t('metadata.title'),
		description: t('metadata.description'),
	};
}

/**
 * Privacy Policy Page component.
 * @returns {JSX.Element} The Privacy Policy Page component.
 */
export default async function PrivacyPolicyPage() {
	const t = await getTranslations('PrivacyPolicyPage.content');

	return (
		<div className="container relative mx-auto mb-40 mt-20 w-full overflow-hidden px-5">
			<div className="space-y-12 whitespace-pre-line">
				<div className="space-y-3">
					<h1 className="pb-3 text-4xl font-bold">{t('section1.title')}</h1>
					<p>{t('section1.p1')}</p>
					<p>{t('section1.p2')}</p>
				</div>

				<div className="space-y-3">
					<h2 className="font-bold">{t('section2.title')}</h2>
					<p>{t('section2.p1')}</p>

					<ul className="list-disc ps-8">
						<li>{t('section2.li1.li1_1')}</li>
						<li>{t('section2.li1.li1_2')}</li>
						<li>{t('section2.li1.li1_3')}</li>
						<li>{t('section2.li1.li1_4')}</li>
						<li>{t('section2.li1.li1_5')}</li>
					</ul>
				</div>

				<div className="space-y-3">
					<h1 className="font-bold">{t('section3.title')}</h1>
					<p>{t('section3.p1')}</p>
				</div>

				<div className="space-y-3">
					<h1 className="font-bold">{t('section4.title')}</h1>
					<p>{t('section4.p1')}</p>
					<p>{t('section4.p2')}</p>
					<p>{t('section4.p3')}</p>
					<p>{t('section4.p4')}</p>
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
					<p>{t('section7.p2')}</p>
					<p>{t('section7.p3')}</p>
				</div>

				<div className="space-y-3">
					<h1 className="font-bold">{t('section8.title')}</h1>
					<p>{t('section8.p1')}</p>
					<p>{t('section8.p2')}</p>
				</div>

				<div className="space-y-3">
					<h1 className="font-bold">{t('section9.title')}</h1>
					<p>{t('section9.p1')}</p>
					<p className="pb-3">{t('section9.p2')}</p>
					<p>{t('section9.p3')}</p>
					<p>{t('section9.p4')}</p>
				</div>

				<div className="space-y-3">
					<h1 className="font-bold">{t('section10.title')}</h1>
					<p>{t('section10.p1')}</p>
					<p>{t('section10.p2')}</p>
				</div>
			</div>
		</div>
	);
}
