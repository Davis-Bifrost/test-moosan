import Image from 'next/image';
import { useTranslations } from 'next-intl';
import React from 'react';

import CatStoneIcon from '@/public/icons/user/dashboard/cat-stone.png';
import ContributionPointIcon from '@/public/icons/user/dashboard/contribution-points.png';
import PointIcon from '@/public/icons/user/dashboard/points.png';

/**
 * Renders the member point component.
 * @return {JSX.Element} The rendered member point component.
 */
export default function MemberPoint() {
	const t = useTranslations('DashboardPage');

	return (
		<div className="grid grid-flow-row grid-cols-1 gap-3">
			<div className="flex items-center justify-between">
				<div className="flex items-center space-x-2">
					<Image
						src={PointIcon}
						alt={'Points icon'}
						width={30}
						height={30}
						// fill={true}
						loading="lazy"
						priority={false}
						// placeholder="blur"
						draggable={false}
					/>

					<span className="text-sm text-[#1A3C40]">{t('profile.points')}</span>
				</div>

				<span className="text-sm font-semibold text-[#1A3C40]">1000</span>
			</div>

			<div className="flex items-center justify-between">
				<div className="flex items-center space-x-2">
					<Image
						src={ContributionPointIcon}
						alt={'Contribution points icon'}
						width={30}
						height={30}
						// fill={true}
						loading="lazy"
						priority={false}
						// placeholder="blur"
						draggable={false}
					/>

					<span className="text-sm text-[#1A3C40]">
						{t('profile.contribution_points')}
					</span>
				</div>

				<span className="text-sm font-semibold text-[#1A3C40]">1000</span>
			</div>

			<div className="flex items-center justify-between">
				<div className="flex items-center space-x-2">
					<Image
						src={CatStoneIcon}
						alt={'Cat stone icon'}
						width={30}
						height={30}
						// fill={true}
						loading="lazy"
						priority={false}
						// placeholder="blur"
						draggable={false}
					/>

					<span className="text-sm text-[#1A3C40]">{t('profile.cat_stone')}</span>
				</div>

				<span className="text-sm font-semibold text-[#1A3C40]">1000</span>
			</div>
		</div>
	);
}
