import { getTranslations } from 'next-intl/server';
import React from 'react';

/**
 * Renders the game events section.
 * @return {JSX.Element} The rendered component.
 */
export default async function GameEvents() {
	const t = await getTranslations('MainGamesPage');
	return (
		<section className="relative mx-auto max-w-screen-4xl">
			<div className="grid lg:grid-flow-col lg:grid-rows-2">
				<div className="relative row-span-2 h-[35vh] overflow-hidden lg:h-[70vh]">
					<div className="relative mx-auto h-full bg-[url('/images/main/games/event-1-bg.webp')] bg-cover bg-center bg-no-repeat transition-all duration-300 hover:scale-110" />
					<div className="absolute inset-x-0 bottom-0 flex h-32 w-full items-center bg-black/50 px-14 py-7 backdrop-blur-sm">
						<h2 className="text-2xl font-bold text-white md:text-3xl">
							{t('events.event_1')}
						</h2>
					</div>
				</div>

				<div className="relative col-span-1 h-[35vh] overflow-hidden">
					<div className="relative mx-auto h-full bg-[url('/images/main/games/event-2-bg.webp')] bg-cover bg-center bg-no-repeat transition-all duration-300 hover:scale-110" />
					<div className="absolute inset-x-0 bottom-0 flex h-32 w-full items-center bg-black/50 px-14 py-7 backdrop-blur-sm">
						<h2 className="text-2xl font-bold text-white md:text-3xl">
							{t('events.event_2')}
						</h2>
					</div>
				</div>

				<div className="relative col-span-1 h-[35vh] overflow-hidden">
					<div className="relative mx-auto h-full bg-[url('/images/main/games/event-3-bg.webp')] bg-cover bg-center bg-no-repeat transition-all duration-300 hover:scale-110" />
					<div className="absolute inset-x-0 bottom-0 flex h-32 w-full items-center bg-black/50 px-14 py-7 backdrop-blur-sm">
						<h2 className="text-2xl font-bold text-white md:text-3xl">
							{t('events.event_3')}
						</h2>
					</div>
				</div>
			</div>
		</section>
	);
}
