import { getTranslations } from 'next-intl/server';
import React, { JSX } from 'react';

import AuthLogo from '@/app/[locale]/(authentication)/_components/AuthLogo';
// import GetHelpLink from '@/app/[locale]/(authentication)/_components/GetHelpLink';
import LegacyLink from '@/app/[locale]/(authentication)/_components/LegacyLink';
import LoginAccountLink from '@/app/[locale]/(authentication)/signup/_components/LoginAccountLink';
import SignUpForm from '@/app/[locale]/(authentication)/signup/_components/SignUpForm';
import NavigateToRegionButton from '@/app/[locale]/(main)/_components/NavigateToRegionButton';

/**
 * Generate metadata for the signup page.
 * @param {object} params - The parameters object.
 * @param {object} params.params - The nested parameters object.
 * @returns {object} - The metadata object.
 */
export async function generateMetadata({ params }) {
	const { locale } = params;
	const t = await getTranslations({ locale, namespace: 'AuthenticationPage' });

	return {
		title: t('signup.metadata.title'),
		description: t('signup.metadata.description'),
	};
}

/**
 * Render the signup page.
 * @param {object} props - The component props.
 * @param {object} props.searchParams - The search parameters.
 * @returns {JSX.Element} - The rendered component.
 */
export default async function SignUpPage({ searchParams }) {
	const referralCode = searchParams.referralCode;
	const t = await getTranslations('AuthenticationPage');

	return (
		<div className="relative mx-auto max-w-screen-4xl">
			<div className="grid grid-flow-row grid-cols-1 xl:grid-cols-3">
				<div className="relative col-span-1 h-[75vh] bg-[url('/images/authentication/signup-bg.webp')] bg-cover bg-center bg-no-repeat px-10 py-28 xl:h-[100%] xl:min-h-[100vh]">
					<div className="mx-auto w-fit xl:mx-0">
						<AuthLogo />
					</div>

					<div className="mt-10 whitespace-pre-line bg-gradient-to-r from-[#A1FFCE] to-[#FAFFD1] bg-clip-text text-center text-[40px] font-bold leading-tight text-transparent sm:text-6xl md:mt-10 lg:text-7xl xl:mt-16 xl:text-left">
						{t('auth.title')}
					</div>

					{/* <div className="absolute bottom-20 left-10 hidden text-white xl:block">
						<GetHelpLink />
					</div> */}
				</div>

				<div className="col-span-1 xl:col-span-2">
					<div className="relative px-10 py-12 md:px-10">
						<div className="space-y-4 text-right">
							<div className="flex justify-end">
								<NavigateToRegionButton />
							</div>
							<div className="block">
								<LoginAccountLink />
							</div>
						</div>

						<div className="relative mx-auto mt-20 w-full md:w-3/5 xl:w-2/5">
							<SignUpForm referralCode={referralCode} />

							<div className="mt-20">
								<LegacyLink />
							</div>

							{/* <div className="mt-5 block xl:hidden">
								<GetHelpLink />
							</div> */}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
