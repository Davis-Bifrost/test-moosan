import Image from 'next/image';
import { getLocale, getTranslations } from 'next-intl/server';
import React from 'react';

import eventList from '@/app/_data/events';

/**
 * Renders the Events and Activities component.
 * @return {JSX.Element} The rendered component.
 */
export default async function EventsAndActivities() {
	const locale = await getLocale();
	const t = await getTranslations('MainEventsPage');

	return (
		<section className="relative mx-auto max-w-screen-4xl bg-[#E8E6E6]">
			<div className="container relative mx-auto px-5 py-20">
				<h1 className="text-4xl font-bold text-[#005C5B]">{t('title')}</h1>
			</div>

			<div className="grid grid-flow-row grid-cols-1 gap-10 pb-10">
				{eventList.map((item, index) => {
					return (
						<EventItem
							key={index}
							title={item?.event_translation?.[locale]?.title}
							date={item?.event_translation?.[locale]?.date}
							venue={item?.event_translation?.[locale]?.venue}
							imageSrc={item.image_src}
							imageAlt={item.image_alt}
						/>
					);
				})}
			</div>
		</section>
	);
}

const EventItem = ({ title, date, venue, imageSrc, imageAlt }) => {
	return (
		<div className="grid grid-flow-row grid-cols-1 overflow-hidden md:grid-cols-5">
			<div className="relative col-span-1 h-[350px] w-full bg-white transition-all duration-300 hover:scale-110 md:col-span-3 md:h-[450px]">
				<Image
					src={imageSrc}
					alt={imageAlt}
					fill={true}
					loading="lazy"
					priority={false}
					// placeholder="blur"
					sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
					draggable={false}
					className="object-cover"
				/>
			</div>

			<div className="relative col-span-1 flex items-center bg-white px-10 py-16 md:col-span-2 lg:p-20">
				<div className="relative">
					<p className="text-[#005C5B]">
						{date} ｜ {venue}
					</p>
					<h2 className="mt-3 text-3xl font-bold text-[#005C5B]">{title}</h2>
				</div>
			</div>
		</div>
	);
};
