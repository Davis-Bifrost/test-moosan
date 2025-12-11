import { getTranslations } from 'next-intl/server';
import React from 'react';

/**
 * Renders the Durian Sales section of the Plantation page.
 * @return {JSX.Element} The rendered Durian Sales component.
 */
export default async function PlantationDurianSales() {
	const t = await getTranslations('MainPlantationPage');

	return (
		<section className="mx-auto max-w-screen-4xl bg-[#002E2E]">
			<div className="container relative mx-auto px-5 py-32">
				<h2 className="text-center text-4xl font-bold text-[#00F3A0] md:text-6xl">
					{t('durian_sales.title')}
				</h2>

				<div className="mt-40 grid grid-flow-row grid-cols-1 lg:grid-cols-2">
					<div className="relative order-1 h-[30vh] bg-[url('/images/main/plantation/sales-1.webp')] bg-cover bg-center bg-no-repeat lg:order-2 lg:h-[50vh]" />

					<div className="relative order-2 flex h-[50vh] items-center justify-center p-5 lg:order-2">
						<div className="relative w-full lg:w-2/3">
							<h3 className="text-5xl font-bold text-[#00F3A0]">
								{t('durian_sales.freezing.title')}
							</h3>

							<h4 className="mt-6 text-xl text-white">
								{t('durian_sales.freezing.description')}
							</h4>
						</div>
					</div>

					<div className="relative order-3 h-[30vh] bg-[url('/images/main/plantation/sales-2.webp')] bg-cover bg-center bg-no-repeat lg:order-4 lg:h-[50vh]" />

					<div className="relative order-4 flex h-[50vh] items-center justify-center p-5 lg:order-3">
						<div className="relative w-full lg:w-2/3">
							<h3 className="text-5xl font-bold text-[#00F3A0]">
								{t('durian_sales.quality_control.title')}
							</h3>

							<h4 className="mt-6 text-xl text-white">
								{t('durian_sales.quality_control.description')}
							</h4>
						</div>
					</div>

					<div className="relative order-5 h-[30vh] bg-[url('/images/main/plantation/sales-3.webp')] bg-cover bg-center bg-no-repeat lg:h-[50vh]" />

					<div className="relative order-6 flex h-[50vh] items-center justify-center p-5">
						<div className="relative w-full lg:w-2/3">
							<h3 className="text-5xl font-bold text-[#00F3A0]">
								{t('durian_sales.packaging.title')}
							</h3>

							<h4 className="mt-6 text-xl text-white">
								{t('durian_sales.packaging.description')}
							</h4>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
