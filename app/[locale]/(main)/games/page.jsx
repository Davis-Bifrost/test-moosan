import { getTranslations } from 'next-intl/server';
import React from 'react';

import GameBanner from '@/app/[locale]/(main)/games/_components/Banner';
import GameCharacterAndProps from '@/app/[locale]/(main)/games/_components/CharacterAndProps';
import GameCollectCards from '@/app/[locale]/(main)/games/_components/CollectCards';
import GameEvents from '@/app/[locale]/(main)/games/_components/Events';
import GameFeaturesAndRules from '@/app/[locale]/(main)/games/_components/FeaturesAndRules';
import GameIntroVideo from '@/app/[locale]/(main)/games/_components/IntroVideo';

/**
 * Generate metadata.
 * @param {object} params - The parameters.
 * @param {string} params.locale - The locale.
 * @return {object} The metadata.
 */
export async function generateMetadata({ params }) {
	const { locale } = params;
	const t = await getTranslations({ locale, namespace: 'MainGamesPage' });

	return {
		title: t('metadata.title'),
		description: t('metadata.description'),
	};
}

/**
 * GamesPage component.
 * @return {JSX.Element} The rendered component.
 */
export default async function GamesPage() {
	return (
		<>
			<GameIntroVideo />
			<GameCharacterAndProps />
			<GameCollectCards />
			<GameBanner />
			<GameFeaturesAndRules />
			<GameEvents />
		</>
	);
}
