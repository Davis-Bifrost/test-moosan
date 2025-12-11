import { getTranslations } from 'next-intl/server';
import React, { JSX } from 'react';

import { Link } from '@/app/_i18n/routing';

/**
 * HomeIntro2 component.
 * @returns {JSX.Element} - The HomeIntro2 component.
 */
export default async function HomeIntro2() {
	const t = await getTranslations('MainHomePage');

	return (
		<section className="relative mx-auto max-w-screen-4xl bg-[#002E2E]">
			<div className="grid grid-flow-row grid-cols-1 lg:grid-cols-2">
				<div className="relative order-1 flex h-[75vh] items-center justify-center p-10 lg:order-1">
					<div className="relative w-full md:w-2/3">
						<h2 className="text-5xl font-bold text-[#00F3A0] md:text-6xl">
							{t('moosan.intro_1.title')}
						</h2>

						<h3 className="mt-3 text-xl text-white">
							{t('moosan.intro_1.description')}
						</h3>

						<div className="mt-16">
							<LinkButton href={'/signup'} title={t('moosan.intro_1.button')} />
						</div>
					</div>
				</div>

				<div className="relative order-2 h-[50vh] bg-[url('/images/main/home/intro2-bg-1.webp')] bg-cover bg-fixed bg-center bg-no-repeat lg:order-2 lg:h-[75vh]" />

				<div className="relative order-3 flex h-[75vh] items-center justify-center p-10 lg:order-4">
					<div className="relative w-full md:w-2/3">
						<h2 className="text-5xl font-bold text-[#00F3A0] md:text-6xl">
							{t('moosan.intro_2.title')}
						</h2>

						<h3 className="mt-3 text-xl text-white">
							{t('moosan.intro_2.description')}
						</h3>

						<div className="mt-16">
							<LinkButton href={'/signup'} title={t('moosan.intro_2.button')} />
						</div>
					</div>
				</div>

				<div className="relative order-4 h-[50vh] bg-[url('/images/main/home/intro2-bg-2.webp')] bg-cover bg-fixed bg-center bg-no-repeat lg:order-3 lg:h-[75vh]" />

				<div className="relative order-5 flex h-[75vh] items-center justify-center p-10">
					<div className="relative w-full md:w-2/3">
						<h2 className="text-5xl font-bold text-[#00F3A0] md:text-6xl">
							{t('moosan.intro_3.title')}
						</h2>

						<h3 className="mt-3 text-xl text-white">
							{t('moosan.intro_3.description')}
						</h3>

						<div className="mt-16">
							<LinkButton href={'/membership'} title={t('moosan.intro_3.button')} />
						</div>
					</div>
				</div>

				<div className="relative order-6 h-[50vh] bg-[url('/images/main/home/intro-bg.webp')] bg-cover bg-fixed bg-center bg-no-repeat lg:h-[75vh]" />
			</div>
		</section>
	);
}

/**
 * A link button.
 * @param {string} href - Link href.
 * @param {string} title - Link title.
 * @returns {JSX.Element} - A link button.
 */
const LinkButton = ({ href, title }) => {
	return (
		<Link href={href}>
			<div className="mt-2 flex w-fit items-center space-x-3 bg-[#00F3A0] px-8 py-3 font-medium transition duration-300 hover:bg-[#005C5B] hover:text-white">
				<span>{title}</span>
			</div>
		</Link>
	);
};
