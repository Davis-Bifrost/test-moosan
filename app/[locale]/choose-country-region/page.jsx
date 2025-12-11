import { getTranslations } from 'next-intl/server';
import React, { JSX } from 'react';

import Footer from '@/app/[locale]/(main)/_components/Footer';
import Header from '@/app/[locale]/(main)/_components/Header';
import SwitchCountry from '@/app/[locale]/choose-country-region/_components/SwitchCountry';
import { getAuthSession } from '@/app/_helpers/nextAuthHelper';

/**
 * Generate metadata for the ChooseCountryRegionPage.
 * @param {object} params - The parameters object.
 * @param {object} params.params - The nested params object.
 * @returns {object} The metadata object.
 */
export async function generateMetadata({ params }) {
	const { locale } = params;
	const t = await getTranslations({ locale, namespace: 'ChooseCountryRegionPage' });

	return {
		title: t('metadata.title'),
		description: t('metadata.description'),
	};
}

/**
 * Choose Country Region Page.
 * @returns {JSX.Element} The rendered page.
 */
export default async function ChooseCountryRegionPage() {
	const session = await getAuthSession();
	const t = await getTranslations('ChooseCountryRegionPage');

	return (
		<main>
			<Header session={session} />
			<section className="relative mx-auto max-w-screen-4xl">
				<div className="container relative mx-auto px-10 pb-80 pt-28">
					<h1 className="text-xl font-semibold">{t('title')}</h1>
					<hr className="my-5" />

					<div className="relative py-16">
						<h2 className="text-3xl font-semibold">{t('asia_pacific')}</h2>
						<SwitchCountry />
						<hr className="mt-16" />
					</div>
				</div>
			</section>
			<Footer />
		</main>
	);
}
