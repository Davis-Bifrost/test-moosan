import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import React from 'react';

import CustomSanitaryCnImage from '@/public/images/main/plantation/custom-sanitary-cn.webp';
import MyGapMsiaImage from '@/public/images/main/plantation/mygap-msia.webp';
import PiccCnImage from '@/public/images/main/plantation/picc-cn.webp';

/**
 * Renders the Plantation Food Certification section.
 * @return {JSX.Element} The rendered Plantation Food Certification component.
 */
export default async function PlantationFoodCertification() {
	const t = await getTranslations('MainPlantationPage');

	return (
		<section className="mx-auto max-w-screen-4xl bg-white">
			<div className="container relative mx-auto px-5 py-32">
				<h2 className="text-5xl font-bold text-[#002E2E]">{t('food_certification')}</h2>

				<div className="mt-20 grid grid-flow-row grid-cols-1 gap-20 md:grid-cols-3">
					<div className="relative mx-auto aspect-square w-2/5 sm:w-3/5">
						<Image
							src={PiccCnImage}
							alt={'PICC China Certification'}
							fill={true}
							loading="lazy"
							priority={false}
							placeholder="blur"
							draggable={false}
							sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
						/>
					</div>

					<div className="relative mx-auto aspect-square w-2/5 sm:w-3/5">
						<Image
							src={MyGapMsiaImage}
							alt={'MyGAP Malaysia Certification'}
							fill={true}
							loading="lazy"
							priority={false}
							placeholder="blur"
							draggable={false}
							sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
						/>
					</div>

					<div className="relative mx-auto aspect-square w-2/5 sm:w-3/5">
						<Image
							src={CustomSanitaryCnImage}
							alt={'Custom Sanitary China Certification'}
							fill={true}
							loading="lazy"
							priority={false}
							placeholder="blur"
							draggable={false}
							sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
						/>
					</div>
				</div>
			</div>
		</section>
	);
}
