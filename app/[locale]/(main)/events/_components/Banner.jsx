import { getTranslations } from 'next-intl/server';
import React from 'react';

/**
 * Render the event banner component.
 *
 * @param {Object} props - The component props.
 * @param {Function} props.t - The translation function.
 * @return {JSX.Element} The rendered component.
 */
export default async function EventBanner() {
	const t = await getTranslations('MainEventsPage');

	return (
		<section className="relative mx-auto h-[60vh] max-w-screen-4xl bg-[url('/images/main/events/event-1-bg.webp')] bg-cover bg-center bg-no-repeat">
			<div className="container relative mx-auto h-full w-full">
				<div className="absolute bottom-20 left-0 px-5">
					<div className="text-7xl font-bold text-white md:text-8xl">
						{t('banner_title')}
					</div>
				</div>
			</div>
		</section>
	);
}
