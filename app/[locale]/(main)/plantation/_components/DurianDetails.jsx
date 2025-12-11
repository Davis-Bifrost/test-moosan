import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import React, { JSX } from 'react';

import DurianDetailsImage from '@/public/images/main/plantation/durian-details.webp';

/**
 * PlantationDurianDetails component.
 * @returns {JSX.Element} The rendered component.
 */
export default async function PlantationDurianDetails() {
	const t = await getTranslations('MainPlantationPage');

	const bgImage = {
		backgroundImage:
			"linear-gradient(to bottom, rgb(0, 0, 0, 0) 0%, rgb(0, 0, 0, 1) 100%), url('/images/main/plantation/plantation-bg-4.webp')",
	};

	return (
		<section
			className="relative mx-auto max-w-screen-4xl bg-[#002E2E] bg-cover bg-center bg-no-repeat"
			style={bgImage}>
			<div className="container relative mx-auto px-5 py-32">
				<div className="relative mx-auto aspect-video w-full md:w-2/3 xl:w-2/5">
					<Image
						src={DurianDetailsImage}
						alt={'Durian Details'}
						fill={true}
						loading="lazy"
						priority={false}
						placeholder="blur"
						sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
						draggable={false}
						className="object-contain"
					/>
				</div>

				<div className="relative mt-40 w-full bg-[#00F3A0] p-10">
					<div className="grid grid-flow-row grid-cols-1 place-items-start gap-20 md:grid-cols-4 md:place-items-center lg:gap-6">
						<div className="relative space-y-2">
							<h3 className="text-xl">{t('durian_details.exterior.title')}</h3>

							<h4 className="text-3xl font-medium">
								{t('durian_details.exterior.description')}
							</h4>
						</div>

						<div className="relative space-y-2">
							<h3 className="text-xl">{t('durian_details.taste.title')}</h3>

							<h4 className="text-3xl font-medium">
								{t('durian_details.taste.description')}
							</h4>
						</div>

						<div className="relative space-y-2">
							<h3 className="text-xl">{t('durian_details.produce.title')}</h3>

							<h4 className="text-3xl font-medium">
								{t('durian_details.produce.description')}
							</h4>
						</div>

						<div className="relative space-y-2">
							<h3 className="text-xl">{t('durian_details.tree_maturity.title')}</h3>

							<h4 className="text-3xl font-medium">
								{t('durian_details.tree_maturity.description')}
							</h4>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
