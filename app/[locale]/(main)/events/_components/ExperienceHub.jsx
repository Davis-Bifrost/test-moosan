import { getTranslations } from 'next-intl/server';
import React from 'react';

/**
 * This is the EventsExperienceHub function.
 * @return {JSX.Element} The JSX element representing the EventsExperienceHub component.
 */
export default async function EventsExperienceHub() {
	const t = await getTranslations('MainEventsPage');

	return (
		<section className="relative mx-auto max-w-screen-4xl bg-white">
			<div className="container relative mx-auto px-5 py-32">
				<div className="grid grid-flow-row grid-cols-1 md:grid-cols-5">
					<h2 className="col-span-1 md:col-span-2">
						<span className="text-5xl font-bold text-[#005C5B]">
							{t('musang_king_experience_hub')}
						</span>
					</h2>

					<div className="col-span-1 md:col-span-3">
						<div className="grid grid-flow-row grid-cols-1 gap-10">
							<ExperienceHubItem
								title={t('experience_hub.shanghai.title')}
								venue={t('experience_hub.shanghai.venue')}
							/>

							<ExperienceHubItem
								title={t('experience_hub.kualalumpur.title')}
								venue={t('experience_hub.kualalumpur.venue')}
							/>

							<ExperienceHubItem
								title={t('experience_hub.pahang.title')}
								venue={t('experience_hub.pahang.venue')}
							/>

							<ExperienceHubItem
								title={t('experience_hub.singapore.title')}
								venue={t('experience_hub.singapore.venue')}
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

const ExperienceHubItem = ({ title, venue }) => {
	return (
		<div className="relative tracking-widest text-[#005C5B]">
			<h3 className="text-3xl font-medium">{title}</h3>
			<h4 className="mt-2 text-lg font-light">{venue}</h4>
		</div>
	);
};
