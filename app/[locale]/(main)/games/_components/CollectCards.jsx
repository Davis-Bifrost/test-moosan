import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import React from 'react';

import CollectCardImage from '@/public/images/main/games/collect-card-bg.webp';
import Reward12CardsImage from '@/public/images/main/games/reward-12cards.webp';
import Reward24CardsImage from '@/public/images/main/games/reward-24cards.webp';
import Reward3CardsImage from '@/public/images/main/games/reward-3cards.webp';
import Reward6CardsImage from '@/public/images/main/games/reward-6cards.webp';

/**
 * GameCollectCards component for collecting cards.
 * @return {JSX.Element} GameCollectCards component.
 */
export default async function GameCollectCards() {
	const t = await getTranslations('MainGamesPage');

	return (
		<>
			<section className="relative mx-auto max-w-screen-4xl bg-[#114C4A]">
				<div className="container relative mx-auto min-h-[100vh] px-10 pb-60 pt-32">
					<div
						className="relative h-[100vh] w-full"
						data-aos="fade-down"
						data-aos-duration="1000">
						<Image
							src={CollectCardImage}
							alt={'Game card'}
							fill={true}
							loading="lazy"
							priority={false}
							placeholder="blur"
							draggable={false}
							className="object-cover"
						/>
					</div>

					<div
						className="relative -mt-20 text-center text-4xl font-bold text-[#00F3A0] drop-shadow-[10px_10px_10px_rgba(0,0,0,1)] md:text-6xl"
						data-aos="fade-up"
						data-aos-duration="1500">
						<h2 className="leading-snug">{t('collect_card.title')}</h2>
					</div>
				</div>
			</section>

			<section className="relative mx-auto max-w-screen-4xl bg-[#002E2E]">
				<div className="container relative mx-auto px-10 py-32">
					<div className="grid grid-flow-row grid-cols-1 gap-20 md:grid-cols-2 lg:grid-cols-1">
						<RewardItem
							card={`3 ${t('collect_card.cards')}`}
							src={Reward3CardsImage}
							alt={'Game card'}
							reward={t('collect_card.rewards.3cards')}
						/>

						<RewardItem
							card={`6 ${t('collect_card.cards')}`}
							src={Reward6CardsImage}
							alt={'Game card'}
							reward={t('collect_card.rewards.6cards')}
						/>

						<RewardItem
							card={`12 ${t('collect_card.cards')}`}
							src={Reward12CardsImage}
							alt={'Game card'}
							reward={t('collect_card.rewards.12cards')}
						/>

						<RewardItem
							card={`24 ${t('collect_card.cards')}`}
							src={Reward24CardsImage}
							alt={'Game card'}
							reward={t('collect_card.rewards.24cards')}
						/>
					</div>
				</div>
			</section>
		</>
	);
}

/**
 * Reward item for collect cards.
 * @param {string} card - Card description.
 * @param {string} src - Image source.
 * @param {string} alt - Image alt.
 * @param {string} reward - Reward description.
 * @return {JSX.Element} Reward item for collect cards.
 */
const RewardItem = ({ card, src, alt, reward }) => {
	return (
		<div className="grid grid-flow-row grid-cols-1 place-items-center gap-4 rounded-md bg-[#00F3A0]/10 px-5 py-12 text-center lg:grid-cols-3 lg:gap-10 lg:bg-transparent">
			<h2 className="order-2 text-4xl font-bold text-[#00F3A0] lg:order-1 lg:text-5xl">
				{card}
			</h2>

			<div
				className="relative order-1 aspect-video h-80 w-full lg:order-2"
				data-aos="zoom-in">
				<Image
					src={src}
					alt={alt}
					fill={true}
					loading="lazy"
					priority={false}
					placeholder="blur"
					draggable={false}
				/>
			</div>

			<h3 className="order-3 text-xl font-bold text-[#00F3A0] lg:order-3 lg:text-3xl">
				{reward}
			</h3>
		</div>
	);
};
