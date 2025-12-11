'use client';
import { useTranslations } from 'next-intl';
import React from 'react';
import CountUp from 'react-countup';

/**
 * Renders the HomeAccomplished component.
 *
 * @return {JSX.Element} The rendered component.
 */
export default function HomeAccomplished() {
	const t = useTranslations('MainHomePage');

	return (
		<section className="mx-auto max-w-screen-4xl bg-[#00F3A0]">
			<div className="container relative mx-auto px-10 py-32">
				<div className="grid grid-flow-row grid-cols-1 gap-20 xl:grid-cols-3 xl:gap-6">
					<h2 className="relative col-span-1 flex items-end text-left text-5xl font-bold md:text-6xl">
						{t('accomplished.title')}
					</h2>

					<div className="col-span-1 xl:col-span-2">
						<div className="grid grid-flow-row grid-cols-1 gap-20 lg:grid-cols-3 lg:gap-6">
							<div className="relative flex h-60 items-center justify-start space-x-10 xl:justify-center">
								<div className="h-full w-0.5 bg-black" />
								<div className="space-y-20">
									<h3 className="text-2xl font-medium">
										{t('accomplished.target_1.title')}
									</h3>
									<h4 className="w-60 text-7xl font-bold md:text-8xl">
										<CountUp end={350} enableScrollSpy={true} />
									</h4>
								</div>
							</div>

							<div className="relative flex h-60 items-center justify-start space-x-10 xl:justify-center">
								<div className="h-full w-0.5 bg-black" />
								<div className="space-y-20">
									<h3 className="text-2xl font-medium">
										{t('accomplished.target_2.title')}
									</h3>
									<h4 className="w-60 text-7xl font-bold md:text-8xl">
										<CountUp end={10} enableScrollSpy={true} />x
									</h4>
								</div>
							</div>

							<div className="relative flex h-60 items-center justify-start space-x-10 xl:justify-center">
								<div className="h-full w-0.5 bg-black" />
								<div className="space-y-20">
									<h3 className="text-2xl font-medium">
										{t('accomplished.target_3.title')}
									</h3>
									<h4 className="w-60 text-7xl font-bold md:text-8xl">
										<CountUp end={250} enableScrollSpy={true} />
									</h4>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
