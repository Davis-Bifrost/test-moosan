import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import React from 'react';

import DurianBgImage from '@/public/images/main/home/durian-bg.webp';

/**
 * Renders the HomeDurian component.
 * @return {JSX.Element} The rendered HomeDurian component.
 */
export default async function HomeDurian() {
	const t = await getTranslations('MainHomePage');

	return (
		<section className="mx-auto max-w-screen-4xl bg-[#002E2E]">
			<div className="container relative mx-auto px-10 py-32">
				<div className="grid grid-flow-row grid-cols-1 lg:grid-cols-2">
					<div className="relative order-2 mx-auto h-full w-2/3 lg:order-1 lg:m-0">
						<div className="relative mt-20 aspect-square">
							<Image
								src={DurianBgImage}
								alt={'Durian'}
								fill={true}
								loading="lazy"
								priority={false}
								placeholder="blur"
								sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
								draggable={false}
							/>
						</div>
					</div>

					<h2 className="relative order-1 text-4xl font-bold text-[#00F3A0] md:text-5xl lg:order-2 xl:text-6xl">
						<span className="leading-[3rem]">{t('subtitle')}</span>
					</h2>

					<div className="absolute inset-x-0 bottom-20 z-10 text-center text-[9vw] font-bold uppercase text-[#FFDD35] lg:text-left">
						King of moosan
					</div>
				</div>
			</div>
		</section>
	);
}
