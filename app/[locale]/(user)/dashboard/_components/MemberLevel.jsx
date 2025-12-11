import Image from 'next/image';
import { useTranslations } from 'next-intl';
import React from 'react';

import MemberLevelIcon from '@/public/icons/user/dashboard/member-level.png';

/**
 * Renders the member level component.
 * @return {JSX.Element} The rendered member level component.
 */
export default function MemberLevel() {
	const t = useTranslations('DashboardPage');

	return (
		<div className="relative">
			<div className="flex items-end justify-between">
				<div className="flex items-end space-x-2">
					<Image
						src={MemberLevelIcon}
						alt={'Member level icon'}
						width={21}
						height={28}
						// fill={true}
						loading="lazy"
						priority={false}
						// placeholder="blur"

						draggable={false}
					/>

					<span className="text-sm font-semibold text-[#1A3C40]">
						{t('profile.member_level')} 2
					</span>
				</div>

				<span className="text-sm font-semibold text-[#1A3C40]">1200/2000</span>
			</div>

			<div
				className="mt-1.5 flex h-1.5 w-full overflow-hidden rounded-full bg-gray-200"
				role="progressbar"
				aria-valuenow="25"
				aria-valuemin="0"
				aria-valuemax="100">
				<div
					className="flex flex-col justify-center overflow-hidden whitespace-nowrap rounded-full bg-[#1A3C40] text-center text-xs text-white transition duration-500"
					style={{
						width: (1200 / 2000) * 100 + '%',
					}}></div>
			</div>
		</div>
	);
}
