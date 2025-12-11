import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import React, { JSX } from 'react';

import { Link } from '@/app/_i18n/routing';
import CuiZhuXiaDurianImage from '@/public/images/main/home/card-cui-zhu-xia-durian.webp';
import CuiZhuXiaImage from '@/public/images/main/home/card-cui-zhu-xia.webp';
import JingFengHuangImage from '@/public/images/main/home/card-jing-feng-huang.webp';
import JingYuanShuaiImage from '@/public/images/main/home/card-jing-yuan-shuai.webp';

/**
 * Renders the Home Social Game component.
 * @returns {JSX.Element} The rendered component.
 */
export default async function HomeSocialGame() {
	const t = await getTranslations('MainHomePage');

	return (
		<section
			className="min-[100vh] relative mx-auto max-w-screen-4xl bg-[#002E2E] bg-cover bg-center bg-no-repeat"
			style={{
				backgroundImage:
					"linear-gradient(to bottom, rgb(0, 0, 0, 0.1) 0%, rgb(0, 0, 0, 1) 100%), url('/images/main/home/social-game-bg.webp')",
			}}>
			<div className="container relative mx-auto py-32">
				<h2 className="text-center text-5xl font-bold text-[#00F3A0] md:text-8xl">
					{t('social_game.title')}
				</h2>

				<div className="mt-16 flex items-center justify-center space-x-5">
					<LinkButton href={'/games'} title={t('social_game.about_game_button')} />
					<LinkButton href={'/signup'} title={t('social_game.join_game_button')} />
				</div>

				<div className="mt-20">
					<div className="grid grid-flow-row grid-cols-1 place-items-center gap-6 md:grid-cols-2 xl:grid-cols-4">
						<div data-aos="fade-right" data-aos-duration="800">
							<SocialGameItem
								href={'#'}
								src={JingYuanShuaiImage}
								alt={'Jing Yuan Shuai'}
							/>
						</div>

						<div data-aos="fade-right" data-aos-duration="1200">
							<SocialGameItem href={'#'} src={CuiZhuXiaImage} alt={'Cui Zhu Xia'} />
						</div>

						<div data-aos="fade-left" data-aos-duration="1200">
							<SocialGameItem
								href={'#'}
								src={CuiZhuXiaDurianImage}
								alt={'Cui Zhu Xia'}
							/>
						</div>

						<div data-aos="fade-left" data-aos-duration="800">
							<SocialGameItem
								href={'#'}
								src={JingFengHuangImage}
								alt={'Jing Feng Huang'}
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

/**
 * A social game item for the social game section.
 * @param {string} href - Item link.
 * @param {string} src - Image source.
 * @param {string} alt - Image alt text.
 * @returns {JSX.Element} A item component.
 */
const SocialGameItem = ({ href, src, alt }) => {
	return (
		<div className="relative p-5">
			<Link href={href}>
				<div className="group relative aspect-[3/4] p-5">
					<div className="relative h-full w-[350px]">
						<Image
							src={src}
							alt={alt}
							fill={true}
							loading="lazy"
							priority={false}
							placeholder="blur"
							sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
							draggable={false}
							className="transition duration-300 group-hover:scale-105"
						/>
					</div>
				</div>
			</Link>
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
			<div className="w-fit space-x-3 border border-[#005C5B] bg-[#00F3A0] px-8 py-3 font-medium text-black transition duration-300 hover:bg-[#005C5B] hover:text-white hover:shadow-[inset_0_0_0_2px_#000000]">
				<span>{title}</span>
			</div>
		</Link>
	);
};
