import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import React, { JSX } from 'react';

import Journey1Image from '@/public/images/main/membership/journey1.webp';
import Journey2Image from '@/public/images/main/membership/journey2.webp';
import Journey3Image from '@/public/images/main/membership/journey3.webp';
import Journey4Image from '@/public/images/main/membership/journey4.webp';
import Journey5Image from '@/public/images/main/membership/journey5.webp';

/**
 * Membership Growth Journey component.
 * @returns {JSX.Element} The rendered component.
 */
export default async function MembershipGrowthJourney() {
	const t = await getTranslations('MainMembershipPage');

	return (
		<section className="relative mx-auto max-w-screen-4xl bg-neutral-200 px-5">
			<div className="flex h-80 w-full items-center">
				<div className="w-4/12"></div>

				<div className="h-full w-2/12 bg-[#00F3A0]/75"></div>

				<div className="w-6/12 px-5 md:px-20">
					<h2 className="text-4xl font-bold text-[#002E2E] md:text-6xl">
						{t('growth_journey.title')}
					</h2>
				</div>
			</div>

			<JourneyItem
				journeyId={'01'}
				title={t('growth_journey.journey1.title')}
				description={''}
				src={Journey1Image}
				alt={'journey 1'}
			/>

			<JourneyItem
				journeyId={'02'}
				title={t('growth_journey.journey2.title')}
				description={
					<>
						<p>{t('growth_journey.journey2.description1')}</p>
						<p>{t('growth_journey.journey2.description2')}</p>
						<p>{t('growth_journey.journey2.description3')}</p>
					</>
				}
				src={Journey2Image}
				alt={'journey 2'}
			/>

			<JourneyItem
				journeyId={'03'}
				title={t('growth_journey.journey3.title')}
				description={''}
				src={Journey3Image}
				alt={'journey 3'}
			/>

			<JourneyItem
				journeyId={'04'}
				title={t('growth_journey.journey4.title')}
				description={
					<>
						<p>{t('growth_journey.journey4.description1')}</p>
					</>
				}
				src={Journey4Image}
				alt={'journey 4'}
			/>

			<JourneyItem
				journeyId={'05'}
				title={t('growth_journey.journey5.title')}
				description={
					<>
						<p>{t('growth_journey.journey5.description1')}</p>
						<p>{t('growth_journey.journey5.description2')}</p>
					</>
				}
				src={Journey5Image}
				alt={'journey 5'}
			/>
		</section>
	);
}

/**
 * A journey item for the growth journey section.
 * @param {string} journeyId - Journey id.
 * @param {string} title - Item title.
 * @param {string} description - Item description.
 * @param {string} src - Image source.
 * @param {string} alt - Image alt.
 * @returns {JSX.Element} A journey item for the growth journey section.
 */
const JourneyItem = ({ journeyId, title, description, src, alt }) => {
	return (
		<div className="relative flex h-[500px] w-full items-center">
			<div
				className="relative flex h-full w-4/12 items-center justify-center"
				data-aos="fade-right">
				<div className="relative mx-auto h-20 w-20 md:h-40 md:w-40 xl:h-60 xl:w-60">
					<Image
						src={src}
						alt={alt}
						fill={true}
						loading="lazy"
						priority={false}
						placeholder="blur"
						sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
						draggable={false}
					/>
				</div>
			</div>

			<div className="flex h-full w-2/12 items-center justify-center bg-[#00F3A0]/75 py-12">
				<span className="text-2xl font-bold text-white md:text-6xl lg:text-8xl">
					{journeyId}
				</span>
			</div>

			<div className="w-6/12 px-5 py-12 md:px-20" data-aos="fade-left">
				<h3 className="text-2xl font-bold text-[#002E2E] md:text-5xl">{title}</h3>

				{description && (
					<h4 className="ml-1 mt-8 text-lg font-medium leading-relaxed text-[#002E2E]/75 md:text-2xl">
						{description}
					</h4>
				)}
			</div>
		</div>
	);
};
