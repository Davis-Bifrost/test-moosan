import { getTranslations } from 'next-intl/server';
import React from 'react';

import ManagePin from '@/app/[locale]/(user)/account/login-and-security/_components/ManagePin';
import ResetPasswordForm from '@/app/[locale]/(user)/account/login-and-security/_components/ResetPasswordForm';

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
 * Login and Security Page.
 * @return {JSX.Element} The login and security page component
 */
export default async function LoginAndSecurityPage() {
	const t = await getTranslations('AccountPage');

	return (
		<div className="relative">
			<h1 className="text-3xl font-bold text-[#1A3C40] sm:text-4xl">
				{t('login_security.subtitle')}
			</h1>

			<div className="mt-10 rounded-xl bg-white px-10 pb-10 pt-5">
				<div className="relative">
					<h2 className="pb-10 pt-3 text-2xl font-bold text-[#1A3C40]">
						{t('login_security.password.title')}
					</h2>

					<ResetPasswordForm />
				</div>
			</div>

			<div className="mt-10 rounded-xl bg-white px-10 pb-10 pt-5">
				<div className="relative">
					<h2 className="pb-10 pt-3 text-2xl font-bold text-[#1A3C40]">
						{t('login_security.pin.title')}
					</h2>

					<ManagePin />
				</div>
			</div>
		</div>
	);
}
