import { ChevronRightIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import React, { JSX } from 'react';

import { Link } from '@/app/_i18n/routing';
import GameCardImage from '@/public/images/user/dashboard/game-card.webp';

/**
 * Renders the game card component.
 * @returns {JSX.Element} The rendered game card component.
 */
export default function GameCard() {
	const t = useTranslations('DashboardPage');

	return (
		<div className="mt-10">
			<div className="flex items-end justify-between">
				<h2 className="text-2xl font-bold text-[#1A3C40] sm:text-3xl">
					{t('game_card.title')}
				</h2>

				<Link href={`/dashboard`}>
					<div className="flex items-center space-x-1 font-bold text-[#1A3C40]">
						<span>{t('game_card.view_all_link')}</span>
						<ChevronRightIcon className="h-4 w-4 stroke-[4px]" />
					</div>
				</Link>
			</div>

			<div className="mt-6 grid grid-flow-row grid-cols-2 gap-5 sm:grid-cols-4">
				<div className="relative aspect-[3/4] overflow-hidden rounded-lg">
					<Image
						src={GameCardImage}
						alt={'Game Card'}
						fill={true}
						loading="lazy"
						priority={false}
						placeholder="blur"
						sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
						draggable={false}
					/>
				</div>

				<div className="relative aspect-[3/4] overflow-hidden rounded-lg">
					<Image
						src={GameCardImage}
						alt={'Game Card'}
						fill={true}
						loading="lazy"
						priority={false}
						placeholder="blur"
						sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
						draggable={false}
					/>
				</div>

				<div className="relative aspect-[3/4] overflow-hidden rounded-lg">
					<Image
						src={GameCardImage}
						alt={'Game Card'}
						fill={true}
						loading="lazy"
						priority={false}
						placeholder="blur"
						sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
						draggable={false}
					/>
				</div>

				<div className="relative aspect-[3/4] overflow-hidden rounded-lg">
					<Image
						src={GameCardImage}
						alt={'Game Card'}
						fill={true}
						loading="lazy"
						priority={false}
						placeholder="blur"
						sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
						draggable={false}
					/>
				</div>
			</div>
		</div>
	);
}
