'use client';
import { CircleArrowLeft, CircleArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import React, { JSX, useRef } from 'react';
import { Autoplay, Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import Badge9911Image from '@/public/images/main/membership/badge-9911.webp';

import 'swiper/css';
import 'swiper/css/navigation';

/**
 * Membership Intro2 component.
 * @returns {JSX.Element} The rendered component.
 */
export default function MembershipIntro2() {
	const t = useTranslations('MainMembershipPage');
	const swiperRef = useRef();

	const badgeList = [
		{
			title: 'badges.gardener',
			src: '/images/main/home/membership-gardener-badge.webp',
			alt: 'Gardener Badge',
		},
		{
			title: 'badges.consultant',
			src: '/images/main/home/membership-consultant-badge.webp',
			alt: 'Consultant Badge',
		},
		{
			title: 'badges.member',
			src: '/images/main/home/membership-collector-badge.webp',
			alt: 'Member Badge',
		},
		{
			title: 'badges.farmer',
			src: '/images/main/home/membership-farm-master-badge.webp',
			alt: 'Farmer Badge',
		},
		{
			title: 'badges.garden_owner',
			src: '/images/main/home/membership-orchard-master-badge.webp',
			alt: 'Garden Ownder Badge',
		},
		{
			title: 'badges.owner',
			src: '/images/main/home/membership-manor-lord-badge.webp',
			alt: 'Owner Badge',
		},
	];

	return (
		<section
			className="relative mx-auto max-w-screen-4xl bg-[#002E2E] bg-cover bg-center bg-no-repeat"
			style={{
				backgroundImage:
					"linear-gradient(to bottom, rgb(0, 0, 0, 0.1) 0%, rgb(0, 0, 0, 1) 100%), url('/images/main/home/platform-features-bg.webp')",
			}}>
			<div className="container relative mx-auto px-10 py-32">
				<div className="grid grid-flow-row grid-cols-1 place-items-center gap-40 xl:grid-cols-2">
					<div className="relative w-2/3 xl:w-full">
						<div className="relative aspect-video">
							<Image
								src={Badge9911Image}
								alt={'Badge 9911'}
								fill={true}
								loading="lazy"
								priority={false}
								placeholder="blur"
								sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
								draggable={false}
							/>
						</div>
					</div>

					<div className="relative w-full">
						<h1 className="text-center text-4xl font-bold text-[#00F3A0] xl:text-left">
							{t('title')}
						</h1>

						<div className="relative mt-20">
							<Swiper
								ref={swiperRef}
								// initialSlide={2}
								modules={[Navigation, Autoplay]}
								centeredSlides={true}
								slidesPerView={2}
								autoplay={{
									delay: 2500,
									disableOnInteraction: false,
								}}
								loop={true}
								breakpoints={{
									0: {
										// iPhone X
										slidesPerView: 1.2,
									},
									768: {
										// iPad
										slidesPerView: 2,
									},
								}}
								navigation={{
									nextEl: '.swiper-next',
									prevEl: '.swiper-prev',
								}}>
								{badgeList.map((item, index) => {
									return (
										<SwiperSlide
											key={index}
											className="!flex !items-center !justify-center">
											<BadgeItem
												title={t(item.title)}
												src={item.src}
												alt={item.alt}
											/>
										</SwiperSlide>
									);
								})}
							</Swiper>

							<div className="mt-10 flex items-center justify-center space-x-5">
								<div className="cursor-pointer text-[#00F3A0]">
									<CircleArrowLeft className="swiper-prev" />
								</div>

								<div className="cursor-pointer text-[#00F3A0]">
									<CircleArrowRight className="swiper-next" />
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

const BadgeItem = ({ title, src, alt }) => {
	return (
		<div className="flex w-full flex-col items-center">
			<div className="relative w-full" style={{ maxWidth: '600px', aspectRatio: '1' }}>
				<Image
					src={src}
					alt={alt}
					fill={true}
					loading="lazy"
					priority={false}
					// placeholder="blur"
					sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
					draggable={false}
					className="object-contain"
				/>
			</div>
			<h2 className="mt-5 text-center text-xl font-medium text-[#00F3A0]">{title}</h2>
		</div>
	);
};
