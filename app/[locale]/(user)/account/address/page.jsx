import { getTranslations } from 'next-intl/server';
import React from 'react';

import AddressList from '@/app/[locale]/(user)/account/address/_components/AddressList';
import NewAddress from '@/app/[locale]/(user)/account/address/_components/NewAddress';

/**
 * Generate metadata for the account page.
 * @param {Object} params - The parameters object.
 * @param {string} params.locale - The locale parameter.
 * @return {Object} The metadata object.
 */
export async function generateMetadata({ params }) {
	const { locale } = params;
	const t = await getTranslations({ locale, namespace: 'AccountPage' });

	return {
		title: t('metadata.title'),
		description: t('metadata.description'),
	};
}

/**
 * AddressPage component.
 * @return {JSX.Element} The AddressPage component.
 */
export default async function AddressPage() {
	const t = await getTranslations('AccountPage');

	return (
		<div className="relative">
			<h1 className="text-3xl font-bold text-[#1A3C40] sm:text-4xl">
				{t('address.subtitle')}
			</h1>

			<div className="relative mt-10 overflow-hidden rounded-xl bg-white py-5 xl:min-h-[calc(100dvh-232px)]">
				<div className="flex items-center justify-end px-10">
					<NewAddress />
				</div>
				<hr className="my-5" />
				<div className="relative px-5 sm:px-10">
					<AddressList />
				</div>
			</div>
		</div>
	);
}
