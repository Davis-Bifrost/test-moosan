import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import React, { JSX } from 'react';

/**
 * Renders the footer component.
 * @returns {JSX.Element} The rendered footer.
 */
export default async function Footer() {
	const t = await getTranslations('MainLayout');

	return (
		<footer className="bg-[#005C5B]">
			<div className="relative mx-auto max-w-screen-4xl">
				<div className="container relative mx-auto px-5 py-32 text-white">
					<h1 className="text-6xl font-bold">{t('contact_us')}</h1>

					<div className="mt-20 flex items-center space-x-10">
						<div className="relative">
							<div className="relative h-40 w-40 md:h-60 md:w-60">
								<Image
									src={'/images/main/home/moosan-community-qr-code.webp'}
									alt={'Moosan Community QR Code'}
									width={512}
									height={512}
									// fill={true}
									// loading="lazy"
									priority={true}
									// placeholder="blur"
									draggable={false}
								/>
							</div>

							<div className="mt-3 text-center text-xl">{t('community')}</div>
						</div>

						<div className="relative">
							<div className="relative h-40 w-40 md:h-60 md:w-60">
								<Image
									src={'/images/main/home/moosan-wechat-qr-code.webp'}
									alt={'Moosan Community QR Code'}
									width={512}
									height={512}
									// fill={true}
									// loading="lazy"
									priority={true}
									// placeholder="blur"
									draggable={false}
								/>
							</div>

							<div className="mt-3 text-center text-xl">{t('official_agent')}</div>
						</div>
					</div>

					<div className="mt-40 font-thin">© 2023 by MOOSAN DURIAN CLUB</div>
				</div>
			</div>
		</footer>
	);
}
