import { getTranslations } from 'next-intl/server';
import React from 'react';

/**
 * Renders the game banner.
 * @return {JSX.Element} The rendered game banner.
 */
export default async function GameBanner() {
	const t = await getTranslations('MainGamesPage');

	return (
		<section className="relative mx-auto max-w-screen-4xl bg-[url('/images/main/games/game-banner-bg.webp')] bg-cover bg-center bg-no-repeat">
			<div className="container relative mx-auto px-10">
				<div className="grid h-[80vh] grid-flow-row grid-cols-1 place-items-center gap-10 md:h-[50vh] md:grid-cols-2">
					<div className="relative rounded-lg bg-black/75 p-10 text-center backdrop-blur-sm">
						<h2 className="rounded-lg bg-[#00F3A0] px-12 py-4 text-2xl text-white">
							{t('banner.top_up.title')}
						</h2>

						<h3 className="mt-6 text-white">{t('banner.top_up.description')}</h3>
					</div>

					<div className="relative rounded-lg bg-black/75 p-10 text-center backdrop-blur-sm">
						<h2 className="rounded-lg bg-[#00F3A0] px-12 py-4 text-2xl text-white">
							{t('banner.order.title')}
						</h2>

						<h3 className="mt-6 text-white">{t('banner.order.description')}</h3>
					</div>
				</div>
			</div>
		</section>
	);
}
