import { getTranslations } from 'next-intl/server';
import React from 'react';

import ManageProfilePicture from '@/app/[locale]/(user)/account/personal-info/_components/ManageProfilePicture';
import ProfileDetails from '@/app/[locale]/(user)/account/personal-info/_components/ProfileDetails';
import { getAuthSession } from '@/app/_helpers/nextAuthHelper';

/**
 * Generates metadata for the personal info page.
 * @param {Object} params - The parameters.
 * @param {string} params.locale - The locale.
 * @return {Object} - The metadata.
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
 * Renders the PersonalInfoPage component.
 * @return {JSX.Element} The rendered PersonalInfoPage component.
 */
export default async function PersonalInfoPage() {
	const t = await getTranslations('AccountPage');
	const session = await getAuthSession();

	return (
		<div className="relative">
			<h1 className="text-3xl font-bold text-[#1A3C40] sm:text-4xl">
				{t('personal_info.subtitle')}
			</h1>

			<div className="mt-10 grid grid-flow-row grid-cols-1 gap-10 xl:grid-cols-12">
				<div className="relative col-span-1 overflow-hidden rounded-xl bg-white px-10 py-5 xl:col-span-8 xl:min-h-[calc(100dvh-232px)]">
					<ProfileDetails />
				</div>

				<div className="relative col-span-1 overflow-hidden rounded-xl bg-white px-10 py-20 xl:col-span-4 xl:min-h-[calc(100dvh-232px)]">
					<ManageProfilePicture name={session?.user?.name || ''} />
				</div>
			</div>
		</div>
	);
}
