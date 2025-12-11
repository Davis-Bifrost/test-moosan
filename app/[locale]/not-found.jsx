import { ChevronRightIcon } from '@heroicons/react/24/solid';
import { getTranslations } from 'next-intl/server';
import React, { JSX } from 'react';

import Footer from '@/app/[locale]/(main)/_components/Footer';
import Header from '@/app/[locale]/(main)/_components/Header';
import { getAuthSession } from '@/app/_helpers/nextAuthHelper';
import { Link } from '@/app/_i18n/routing';

/**
 * Generate metadata for the NotFound page.
 * @param {object} params - The parameters object.
 * @param {object} params.params - The nested params object.
 * @returns {object} - The metadata object.
 */
export async function generateMetadata({ params }) {
	const { locale } = params;
	const t = await getTranslations({ locale, namespace: 'NotFoundPage' });

	return {
		title: t('metadata.title'),
		description: t('metadata.description'),
	};
}

/**
 * Render the NotFoundPage component.
 * @returns {JSX.Element} - The rendered component.
 */
export default async function NotFoundPage() {
	const t = await getTranslations('NotFoundPage');
	const session = await getAuthSession();

	return (
		<main>
			<Header session={session} />
			<section className="relative mx-auto min-h-[50vh] max-w-screen-4xl">
				<div className="container relative mx-auto px-10 py-40">
					<h1 className="mx-auto w-full text-center text-4xl font-semibold md:w-1/2 md:text-5xl">
						{t('title')}
					</h1>

					<div className="mt-10 text-center">
						<Link href={`/`} className="space-x-1">
							<span className="underline">{t('return_home_link')}</span>

							<ChevronRightIcon className="h-5 w-5" />
						</Link>
					</div>
				</div>
			</section>
			<Footer />
		</main>
	);
}
