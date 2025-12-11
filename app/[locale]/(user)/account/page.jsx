import { IdentificationIcon, ShieldCheckIcon, MapPinIcon } from '@heroicons/react/24/outline';
import { getTranslations } from 'next-intl/server';
import React from 'react';

import { Link } from '@/app/_i18n/routing';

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
 * Account settings page.
 * @return {JSX.Element} The account settings page component.
 */
export default async function AccountSettingsPage() {
	const t = await getTranslations('AccountPage');

	return (
		<div className="relative">
			<div className="space-y-1">
				<h1 className="text-3xl font-bold text-[#1A3C40] sm:text-4xl">{t('title')}</h1>
				<h2 className="text-lg text-[#1A3C40] sm:text-xl">{t('subtitle')}</h2>
			</div>

			<div className="mt-10 grid grid-flow-row grid-cols-1 gap-x-10 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
				<AccountSettingsItem
					path={`/personal-info`}
					icon={<IdentificationIcon className="h-8 w-8" />}
					title={t('personal_info.title')}
					description={t('personal_info.description')}
				/>

				<AccountSettingsItem
					path={`/login-and-security`}
					icon={<ShieldCheckIcon className="h-8 w-8" />}
					title={t('login_security.title')}
					description={t('login_security.description')}
				/>

				<AccountSettingsItem
					path={`/address`}
					icon={<MapPinIcon className="h-8 w-8" />}
					title={t('address.title')}
					description={t('address.description')}
				/>
			</div>
		</div>
	);
}

const AccountSettingsItem = ({ path, icon, title, description }) => {
	return (
		<Link href={`/account/${path}`}>
			<div className="relative my-5 h-40 rounded-lg bg-white p-5 shadow-lg">
				<div className="mb-4">{icon}</div>

				<div className="space-y-2">
					<h2 className="font-bold">{title}</h2>
					<h3 className="text-sm text-gray-500">{description}</h3>
				</div>
			</div>
		</Link>
	);
};
