import { getTranslations } from 'next-intl/server';
import React, { JSX } from 'react';

import { Link } from '@/app/_i18n/routing';

/**
 * Renders the member packages section on the home page.
 * @returns {JSX.Element} The rendered member packages section.
 */
export default async function HomeMemberPackages() {
	const t = await getTranslations('MainHomePage');

	return (
		<section className="relative mx-auto max-w-screen-4xl bg-[#002E2E]">
			<div className="container relative mx-auto px-10 py-32">
				<h2 className="text-center text-5xl font-bold text-[#00F3A0] md:text-8xl">
					{t('membership_packages.title')}
				</h2>

				<div className="mt-40">
					<div className="grid grid-flow-row grid-cols-1 place-items-center gap-10 lg:grid-cols-3">
						<div className="relative w-full p-5 text-center">
							<div className="h-[500px] w-full rounded-xl bg-white py-20">
								<div className="flex items-end justify-center text-[#002E2E]">
									<h3>{t('membership_packages.rmb')}</h3>
									<h3 className="-mb-1 text-6xl font-bold">100</h3>
									<h3>/{t('membership_packages.month')}</h3>
								</div>

								<div className="mt-10 w-full bg-[#A1D6D6] p-2 text-xl tracking-widest text-[#002E2E]">
									{t('membership_packages.entitled')}
								</div>

								<div className="mt-8 space-y-1">
									<h4>{t('membership_packages.items.item_1', { value: 100 })}</h4>
									<h4>{t('membership_packages.items.item_2', { value: 100 })}</h4>
									<h4>{t('membership_packages.items.item_3', { value: 1 })}</h4>
								</div>

								<div className="mx-auto mt-10 w-fit">
									<Link href={'#'}>
										<div className="mt-2 flex w-fit items-center rounded-full bg-[#00F3A0] px-8 py-2.5 font-medium transition duration-300 hover:text-white">
											<span>{t('membership_packages.join_now_button')}</span>
										</div>
									</Link>
								</div>
							</div>
						</div>

						<div className="relative w-full p-5 text-center">
							<div className="h-[550px] w-full overflow-hidden rounded-xl bg-[#005C5B]">
								<div className="bg-[#00F3A0] p-3 text-xl">
									{t('membership_packages.highly_recommended')}
								</div>

								<div className="py-20">
									<div className="flex items-end justify-center text-white">
										<h3>{t('membership_packages.rmb')}</h3>
										<h3 className="-mb-1 text-6xl font-bold">300</h3>
										<h3>/{t('membership_packages.month')}</h3>
									</div>

									<div className="mt-10 w-full bg-[#A1D6D6] p-2 text-xl tracking-widest text-[#002E2E]">
										{t('membership_packages.entitled')}
									</div>

									<div className="mt-8 space-y-1 text-white">
										<h4>
											{t('membership_packages.items.item_1', { value: 300 })}
										</h4>
										<h4>
											{t('membership_packages.items.item_2', { value: 300 })}
										</h4>
										<h4>
											{t('membership_packages.items.item_3', { value: 3 })}
										</h4>
									</div>

									<div className="mx-auto mt-10 w-fit">
										<Link href={'#'}>
											<div className="mt-2 flex w-fit items-center rounded-full bg-[#00F3A0] px-8 py-2.5 font-medium transition duration-300 hover:text-white">
												<span>
													{t('membership_packages.join_now_button')}
												</span>
											</div>
										</Link>
									</div>
								</div>
							</div>
						</div>

						<div className="relative w-full p-5 text-center">
							<div className="h-[500px] w-full rounded-xl bg-white py-20">
								<div className="flex items-end justify-center text-[#002E2E]">
									<h3>{t('membership_packages.rmb')}</h3>
									<h3 className="-mb-1 text-6xl font-bold">600</h3>
									<h3>/{t('membership_packages.month')}</h3>
								</div>

								<div className="mt-10 w-full bg-[#A1D6D6] p-2 text-xl tracking-widest text-[#002E2E]">
									{t('membership_packages.entitled')}
								</div>

								<div className="mt-8 space-y-1">
									<h4>{t('membership_packages.items.item_1', { value: 600 })}</h4>
									<h4>{t('membership_packages.items.item_2', { value: 600 })}</h4>
									<h4>{t('membership_packages.items.item_3', { value: 6 })}</h4>
								</div>

								<div className="mx-auto mt-10 w-fit">
									<Link href={'#'}>
										<div className="mt-2 flex w-fit items-center rounded-full bg-[#00F3A0] px-8 py-2.5 font-medium transition duration-300 hover:text-white">
											{t('membership_packages.join_now_button')}
										</div>
									</Link>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
