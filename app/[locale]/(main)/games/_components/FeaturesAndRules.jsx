import { getTranslations } from 'next-intl/server';
import React from 'react';

/**
 * Renders the game features and rules section.
 * @return {JSX.Element} The rendered game features and rules section.
 */
export default async function GameFeaturesAndRules() {
	const t = await getTranslations('MainGamesPage');

	return (
		<section className="relative mx-auto max-w-screen-4xl bg-[#114C4A]">
			<div className="container relative mx-auto px-5 py-20 sm:py-32">
				<div className="border-b border-[#05635F]">
					<nav
						className="-mb-0.5 flex justify-center space-x-6"
						aria-label="Tabs"
						role="tablist">
						<button
							type="button"
							className="active inline-flex items-center gap-2 whitespace-nowrap border-b-[3px] border-transparent px-1 py-4 text-sm font-bold text-[#00F3A0] hover:text-white hs-tab-active:border-[#00F3A0] hs-tab-active:font-semibold hs-tab-active:text-[#00F3A0] sm:text-xl"
							id="horizontal-alignment-item-1"
							data-hs-tab="#horizontal-alignment-1"
							aria-controls="horizontal-alignment-1"
							role="tab">
							{t('tabs.characteristic.title')}
						</button>
						<button
							type="button"
							className="inline-flex items-center gap-2 whitespace-nowrap border-b-[3px] border-transparent px-1 py-4 text-sm font-bold text-[#00F3A0] hover:text-white hs-tab-active:border-[#00F3A0] hs-tab-active:font-semibold hs-tab-active:text-[#00F3A0] sm:text-xl"
							id="horizontal-alignment-item-2"
							data-hs-tab="#horizontal-alignment-2"
							aria-controls="horizontal-alignment-2"
							role="tab">
							{t('tabs.props_feature.title')}
						</button>
						<button
							type="button"
							className="inline-flex items-center gap-2 whitespace-nowrap border-b-[3px] border-transparent px-1 py-4 text-sm font-bold text-[#00F3A0] hover:text-white hs-tab-active:border-[#00F3A0] hs-tab-active:font-semibold hs-tab-active:text-[#00F3A0] sm:text-xl"
							id="horizontal-alignment-item-3"
							data-hs-tab="#horizontal-alignment-3"
							aria-controls="horizontal-alignment-3"
							role="tab">
							{t('tabs.game_rules.title')}
						</button>
					</nav>
				</div>

				<div className="mt-3 bg-[#05635F] px-8 py-12 sm:px-16 sm:py-20">
					<div
						id="horizontal-alignment-1"
						role="tabpanel"
						aria-labelledby="horizontal-alignment-item-1">
						<p className="text-white">{t('tabs.characteristic.content')}</p>
					</div>
					<div
						id="horizontal-alignment-2"
						className="hidden"
						role="tabpanel"
						aria-labelledby="horizontal-alignment-item-2">
						<p className="text-white">{t('tabs.props_feature.content')}</p>
					</div>
					<div
						id="horizontal-alignment-3"
						className="hidden"
						role="tabpanel"
						aria-labelledby="horizontal-alignment-item-3">
						<p className="text-white">{t('tabs.game_rules.content')}</p>
					</div>
				</div>
			</div>
		</section>
	);
}
