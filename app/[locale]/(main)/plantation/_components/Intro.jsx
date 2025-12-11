import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import React, { JSX } from 'react';

import Plantation1Image from '@/public/images/main/plantation/plantation-1-bg.webp';
import Plantation2Image from '@/public/images/main/plantation/plantation-2-bg.webp';
import Plantation3Image from '@/public/images/main/plantation/plantation-3-bg.webp';

/**
 * Renders the Plantation Intro component.
 * @returns {JSX.Element} The rendered Plantation Intro component.
 */
export default async function PlantationIntro() {
	const t = await getTranslations('MainPlantationPage');

	return (
		<section className="mx-auto max-w-screen-4xl bg-[#002E2E]">
			<div className="container relative mx-auto px-5 pt-32">
				<h1 className="text-center text-5xl font-bold text-[#00F3A0] md:text-6xl lg:text-7xl xl:text-8xl">
					{t('title')}
				</h1>

				<div className="relative mt-20 aspect-video h-[500px] w-full">
					<Image
						src={Plantation1Image}
						alt={'Plantation'}
						fill={true}
						loading="lazy"
						priority={false}
						placeholder="blur"
						sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
						draggable={false}
						className="object-cover"
					/>
				</div>

				<div className="mt-20 grid grid-flow-row grid-cols-1 gap-10 lg:grid-cols-2">
					<h2 className="relative text-[#00F3A0]">
						<span className="text-7xl font-bold sm:text-9xl">
							{t('subtitle.total_arces')}
						</span>
						&nbsp;
						<span className="text-5xl sm:text-6xl">{t('subtitle.arces')}</span>
						<div className="text-5xl sm:text-6xl">{t('subtitle.arces_title')}</div>
					</h2>

					<h3 className="relative flex items-center text-2xl text-white sm:text-3xl">
						{t('subtitle.description')}
					</h3>
				</div>

				<div className="mt-20 grid grid-flow-row grid-cols-1 gap-10 xl:grid-cols-2">
					<div className="relative aspect-video h-[400px] w-full">
						<Image
							src={Plantation2Image}
							alt={'Plantation Durian'}
							fill={true}
							loading="lazy"
							priority={false}
							placeholder="blur"
							sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
							draggable={false}
							className="object-cover"
						/>
					</div>

					<div className="relative aspect-video h-[400px] w-full">
						<Image
							src={Plantation3Image}
							alt={'Plantation Tree'}
							fill={true}
							loading="lazy"
							priority={false}
							placeholder="blur"
							sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
							draggable={false}
							className="object-cover"
						/>
					</div>
				</div>
			</div>
		</section>
	);
}
