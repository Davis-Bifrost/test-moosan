import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import React, { JSX } from 'react';

import { Link } from '@/app/_i18n/routing';
import CollectorBadgeImage from '@/public/images/main/home/membership-collector-badge.webp';
import FarmMasterBadgeImage from '@/public/images/main/home/membership-farm-master-badge.webp';
import ManorLordBadgeImage from '@/public/images/main/home/membership-manor-lord-badge.webp';
import OrchardMasterBadgeImage from '@/public/images/main/home/membership-orchard-master-badge.webp';

/**
 * Renders the Home Memberships section.
 * @returns {JSX.Element} The rendered Home Memberships component.
 */
export default async function HomeMemberships() {
	const t = await getTranslations('MainHomePage');

	return (
		<section className="relative mx-auto max-w-screen-4xl bg-[#002E2E]">
			<div className="container relative mx-auto px-10 py-32">
				<h2 className="text-center text-5xl font-bold text-[#00F3A0] md:text-8xl">
					{t('membership.title')}
				</h2>

				<div className="mt-20">
					<div className="grid grid-flow-row grid-cols-1 place-items-center gap-6 md:grid-cols-2 xl:grid-cols-4">
						<div data-aos="fade-up" data-aos-duration="800">
							<MembershipItem
								href={'/membership'}
								title={t('membership.collector.title')}
								src={CollectorBadgeImage}
								alt={t('membership.collector.title')}
								btnText={t('membership.more_details_link')}
							/>
						</div>

						<div data-aos="fade-up" data-aos-duration="1100">
							<MembershipItem
								href={'/membership'}
								title={t('membership.farm_master.title')}
								src={FarmMasterBadgeImage}
								alt={t('membership.farm_master.title')}
								btnText={t('membership.more_details_link')}
							/>
						</div>

						<div data-aos="fade-up" data-aos-duration="1400">
							<MembershipItem
								href={'/membership'}
								title={t('membership.orchard_master.title')}
								src={OrchardMasterBadgeImage}
								alt={t('membership.orchard_master.title')}
								btnText={t('membership.more_details_link')}
							/>
						</div>

						<div data-aos="fade-up" data-aos-duration="1700">
							<MembershipItem
								href={'/membership'}
								title={t('membership.manor_lord.title')}
								src={ManorLordBadgeImage}
								alt={t('membership.manor_lord.title')}
								btnText={t('membership.more_details_link')}
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

const MembershipItem = ({ href, title, src, alt, btnText }) => {
	return (
		<div className="relative p-5">
			<Link href={href}>
				<div className="group relative aspect-[3/4] p-5">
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
							className="transition duration-300 group-hover:scale-105"
						/>
					</div>

					<div className="mt-5 space-y-3 text-center">
						<h3 className="text-4xl font-medium text-[#00F3A0]">{title}</h3>

						<div className="text-white">{btnText}</div>
					</div>
				</div>
			</Link>
		</div>
	);
};
