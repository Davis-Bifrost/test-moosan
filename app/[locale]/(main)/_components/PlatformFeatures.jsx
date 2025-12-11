import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import React, { JSX } from 'react';

import { Link } from '@/app/_i18n/routing';
import DelicacyImage from '@/public/images/main/home/delicacy.webp';
import EntertainingImage from '@/public/images/main/home/entertaining.webp';
import InnovationImage from '@/public/images/main/home/innovation.webp';

/**
 * Renders the platform features section on the home page.
 * @returns {JSX.Element} The platform features section.
 */
export default async function HomePlatformFeatures() {
	const t = await getTranslations('MainHomePage');

	return (
		<section className="relative mx-auto max-w-screen-4xl bg-[#002E2E] bg-[url('/images/main/home/platform-features-bg.webp')] bg-cover bg-center bg-no-repeat">
			<div className="container relative mx-auto px-10 py-32">
				<h2 className="text-center text-6xl font-bold text-[#00F3A0] md:text-8xl">
					{t('platform_features.title')}
				</h2>

				<div className="mt-20">
					<div className="grid grid-flow-row grid-cols-1 place-items-center gap-6 xl:grid-cols-3">
						<div data-aos="fade-up" data-aos-duration="800">
							<FeatureItem
								href={'/plantation'}
								title={t('platform_features.item_1.title')}
								subtitile={t('platform_features.item_1.subtitle')}
								src={DelicacyImage}
								alt={t('platform_features.item_1.title')}
								btnText={t('platform_features.view_more_button')}
							/>
						</div>

						<div data-aos="fade-up" data-aos-duration="1100">
							<FeatureItem
								href={'/games'}
								title={t('platform_features.item_2.title')}
								subtitile={t('platform_features.item_2.subtitle')}
								src={EntertainingImage}
								alt={t('platform_features.item_2.title')}
								btnText={t('platform_features.view_more_button')}
							/>
						</div>

						<div data-aos="fade-up" data-aos-duration="1400">
							<FeatureItem
								href={'/membership'}
								title={t('platform_features.item_3.title')}
								subtitile={t('platform_features.item_3.subtitle')}
								src={InnovationImage}
								alt={t('platform_features.item_3.title')}
								btnText={t('platform_features.view_more_button')}
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

/**
 * A feature component for the platform features section.
 * @param {string} href - Feature link.
 * @param {string} title - Feature title.
 * @param {string} subtitile -Feature subtitile.
 * @param {string} src - Image source.
 * @param {string} alt - Image alt text.
 * @param {string} btnText - Button text.
 * @returns {JSX.Element} A feature component.
 */
const FeatureItem = ({ href, title, subtitile, src, alt, btnText }) => {
	return (
		<div className="relative p-5">
			<div className="group relative flex aspect-[3/4] animate-pulse items-center p-5 hover:animate-none">
				<div className="relative h-[300px] w-[300px]">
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

				<div className="absolute inset-0 h-full w-full rounded-xl bg-[#002E2E]/75 text-white opacity-0 transition duration-300 group-hover:opacity-100">
					<div className="relative flex h-full cursor-pointer items-center justify-center text-center">
						<div className="space-y-5">
							<h4 className="text-xl font-extralight tracking-widest text-white">
								{subtitile}
							</h4>
							<h3 className="text-5xl font-medium text-[#00F3A0]">{title}</h3>
						</div>

						<div className="absolute inset-x-0 bottom-8 mx-auto w-fit">
							<LinkButton href={href} title={btnText} />
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

/**
 * A link button.
 * @param {string} href - Link href.
 * @param {string} title - Link title.
 * @returns {JSX.Element} - A link button.
 */
const LinkButton = ({ href, title }) => {
	return (
		<Link href={href}>
			<div className="group/link mt-2 flex w-fit items-center space-x-3 bg-[#00F3A0] px-7 py-2 font-medium transition duration-300 hover:bg-[#005C5B] hover:text-white">
				<span>{title}</span>
				<ArrowRight className="transition duration-300 group-hover/link:translate-x-2 group-hover/link:text-white" />
			</div>
		</Link>
	);
};
