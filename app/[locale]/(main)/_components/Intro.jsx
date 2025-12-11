import { getTranslations } from 'next-intl/server';
import React from 'react';

/**
 * Renders the home intro section.
 *
 * @param {Object} props - The component props.
 * @param {Function} props.t - The translation function.
 * @return {JSX.Element} The rendered component.
 */
export default async function HomeIntro() {
	const t = await getTranslations('MainHomePage');

	return (
		<section
			className="relative mx-auto min-h-[75vh] max-w-screen-4xl bg-[#002E2E] bg-cover bg-fixed bg-center bg-no-repeat"
			style={{
				backgroundImage:
					"linear-gradient(to bottom, rgb(0, 0, 0, 0.1) 0%, rgb(0, 0, 0, 1) 100%), url('/images/main/home/intro-bg.webp')",
			}}>
			<div className="absolute inset-0 flex items-center justify-center p-5">
				<h1 className="space-y-5 bg-gradient-to-r from-[#74ADAD] via-[#A1D6D6] to-[#00F3A0] bg-clip-text text-center font-bold uppercase text-transparent">
					<span className="text-5xl md:text-6xl">{t('title.first_line')}</span>
					<br />
					<span className="text-7xl md:text-8xl">{t('title.second_line')}</span>
				</h1>
			</div>
		</section>
	);
}
