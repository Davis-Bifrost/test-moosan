import { ChevronRightIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import React, { JSX } from 'react';

import ProfilePicture from '@/app/[locale]/(user)/account/_components/ProfilePicture';
import GameCard from '@/app/[locale]/(user)/dashboard/_components/GameCard';
import Invitation from '@/app/[locale]/(user)/dashboard/_components/Invitation';
import MemberLevel from '@/app/[locale]/(user)/dashboard/_components/MemberLevel';
import MemberPoint from '@/app/[locale]/(user)/dashboard/_components/MemberPoint';
import { getAuthSession } from '@/app/_helpers/nextAuthHelper';
import { Link } from '@/app/_i18n/routing';
import BannerImage from '@/public/images/user/dashboard/banner.webp';
import MissionImage from '@/public/images/user/dashboard/missions.webp';
import PromotionImage from '@/public/images/user/dashboard/promotions.webp';

/**
 * Generates metadata for the dashboard page.
 * @param {object} params - The parameters object.
 * @param {object} params.params - The nested params object.
 * @returns {object} - The metadata object.
 */
export async function generateMetadata({ params }) {
	const { locale } = params;
	const t = await getTranslations({ locale, namespace: 'DashboardPage' });

	return {
		title: t('metadata.title'),
		description: t('metadata.description'),
	};
}

/**
 * Renders the dashboard page.
 * @returns {JSX.Element} - The rendered dashboard page.
 */
export default async function DashboardPage() {
	const t = await getTranslations('DashboardPage');
	const session = await getAuthSession();

	return (
		<div className="relative">
			<div className="grid grid-flow-row grid-cols-1 gap-10 2xl:grid-cols-12">
				<div className="relative col-span-1 2xl:col-span-9">
					<div className="space-y-1">
						<h1 className="text-3xl font-bold text-[#1A3C40]">{t('welcome_title')}</h1>
						<h2 className="text-xl text-[#1A3C40]">
							{t('welcome_back_title', {
								name: session?.user?.name || '',
							})}
						</h2>
					</div>

					<div className="w-fill relative mt-6 h-[300px] overflow-hidden rounded-lg">
						<Image
							src={BannerImage}
							alt={'Banner'}
							fill={true}
							loading="lazy"
							priority={false}
							placeholder="blur"
							sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
							draggable={false}
						/>
					</div>

					<GameCard />

					<div className="mt-10 grid grid-flow-row grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-10">
						<Link href={`/dashboard`}>
							<div className="relative flex h-40 w-full justify-center overflow-hidden rounded-lg">
								<Image
									src={MissionImage}
									alt={'Missions'}
									fill={true}
									loading="lazy"
									priority={false}
									placeholder="blur"
									sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
									draggable={false}
								/>

								<div className="z-10 ml-16 flex items-center space-x-1 text-2xl text-white">
									<span>{t('missions_title')}</span>
									<ChevronRightIcon className="h-4 w-4 stroke-[4px]" />
								</div>
							</div>
						</Link>

						<Link href={`/dashboard`}>
							<div className="relative flex h-40 w-full justify-center overflow-hidden rounded-lg">
								<Image
									src={PromotionImage}
									alt={'Promotions'}
									fill={true}
									loading="lazy"
									priority={false}
									placeholder="blur"
									sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
									draggable={false}
								/>

								<div className="z-10 ml-16 flex items-center space-x-1 text-2xl text-white">
									<span>{t('promotions_title')}</span>
									<ChevronRightIcon className="h-4 w-4 stroke-[4px]" />
								</div>
							</div>
						</Link>
					</div>
				</div>

				<div className="relative col-span-1 bg-white 2xl:col-span-3 2xl:h-full 2xl:min-h-dashboardContent">
					<div className="px-5 py-10">
						<div className="relative w-full space-y-2">
							<ProfilePicture name={session?.user?.name || ''} />
							<ProfileName name={session?.user?.name || ''} />
						</div>

						<div className="relative mt-5 space-y-3">
							<MemberLevel />
							<MemberPoint />
						</div>

						<div className="relative mt-5 flex items-center justify-center">
							<ProfileLink
								url={`/account/personal-info`}
								linkText={t('profile.link')}
							/>
						</div>

						<hr className="my-5" />

						<Invitation username={session?.username || ''} />
					</div>
				</div>
			</div>
		</div>
	);
}

const ProfileName = ({ name }) => {
	return (
		<div className="mx-auto w-2/3 overflow-hidden truncate text-center text-lg font-semibold text-[#1A3C40]">
			{name}
		</div>
	);
};

const ProfileLink = ({ url, linkText }) => {
	return (
		<Link href={url}>
			<div className="w-fit rounded-md bg-gradient-to-r from-[#417D7A] to-[#1A3C40] px-8 py-2.5 text-sm text-white">
				{linkText}
			</div>
		</Link>
	);
};
