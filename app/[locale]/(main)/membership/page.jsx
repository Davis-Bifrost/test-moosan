import { getTranslations } from 'next-intl/server';
import React from 'react';

import HomeMemberPackages from '@/app/[locale]/(main)/_components/MemberPackages';
import HomeSmallBanner from '@/app/[locale]/(main)/_components/SmallBanner';
import MembershipBanner from '@/app/[locale]/(main)/membership/_components/Banner';
import MembershipBenefits from '@/app/[locale]/(main)/membership/_components/Benefits';
import MembershipGrowthJourney from '@/app/[locale]/(main)/membership/_components/GrowthJourney';
import MembershipIntro from '@/app/[locale]/(main)/membership/_components/Intro';
import MembershipIntro2 from '@/app/[locale]/(main)/membership/_components/Intro2';
import MembershipInvite from '@/app/[locale]/(main)/membership/_components/Invite';

/**
 * Generate metadata.
 * @param {object} params - The parameters.
 * @param {string} params.locale - The locale.
 * @return {object} The metadata.
 */
export async function generateMetadata({ params }) {
	const { locale } = params;
	const t = await getTranslations({ locale, namespace: 'MainMembershipPage' });

	return {
		title: t('metadata.title'),
		description: t('metadata.description'),
	};
}

/**
 * Render the membership page.
 * @return {JSX.Element} The rendered component.
 */
export default async function MembershipPage() {
	return (
		<>
			<MembershipIntro />
			<MembershipIntro2 />
			<HomeSmallBanner />
			<MembershipBanner />
			<MembershipBenefits />
			<MembershipGrowthJourney />
			<HomeMemberPackages />
			<MembershipInvite />
		</>
	);
}
