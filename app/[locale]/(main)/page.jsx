import { getTranslations } from 'next-intl/server';
import React from 'react';

import HomeAccomplished from '@/app/[locale]/(main)/_components/Accomplished';
import HomeDurian from '@/app/[locale]/(main)/_components/Durian';
import HomeIntro from '@/app/[locale]/(main)/_components/Intro';
import HomeIntro2 from '@/app/[locale]/(main)/_components/Intro2';
import HomeMemberPackages from '@/app/[locale]/(main)/_components/MemberPackages';
import HomeMemberships from '@/app/[locale]/(main)/_components/Memberships';
import HomePlatformFeatures from '@/app/[locale]/(main)/_components/PlatformFeatures';
import HomeSmallBanner from '@/app/[locale]/(main)/_components/SmallBanner';
import HomeSocialGame from '@/app/[locale]/(main)/_components/SocialGame';

/**
 * Generate metadata for the home page.
 * @param {object} params - The parameters object.
 * @param {string} params.locale - The locale.
 * @return {object} The metadata object.
 */
export async function generateMetadata({ params }) {
	const { locale } = params;
	const t = await getTranslations({ locale, namespace: 'MainHomePage' });

	return {
		title: t('metadata.title'),
		description: t('metadata.description'),
	};
}

/**
 * Render the home page.
 * @return {JSX.Element} The rendered home page.
 */
export default async function HomePage() {
	return (
		<>
			<HomeIntro />
			<HomeDurian />
			<HomeSmallBanner />
			<HomePlatformFeatures />
			<HomeAccomplished />
			<HomeIntro2 />
			<HomeSmallBanner />
			<HomeMemberships />
			<HomeSocialGame />
			<HomeMemberPackages />
		</>
	);
}
