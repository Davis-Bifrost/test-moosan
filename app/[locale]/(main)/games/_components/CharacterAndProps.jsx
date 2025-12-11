'use client';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import React, { useRef } from 'react';
import { Autoplay, Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';

import gameCharacterList from '@/app/_data/game-characters';
import gamePropsList from '@/app/_data/game-props';
import GameCardImage from '@/public/images/main/games/card-bg.webp';

/**
 * GameCharacterAndProps component.
 * @return {JSX.Element} The rendered component.
 */
export default function GameCharacterAndProps() {
	const t = useTranslations('MainGamesPage');
	const characterSwiperRef = useRef();
	const propsSwiperRef = useRef();

	return (
		<section className="relative mx-auto max-w-screen-4xl bg-gradient-to-b from-[#114C4A] to-[#001D1B]">
			<div className="container relative mx-auto px-5 py-32">
				<div className="grid grid-flow-row grid-cols-1 xl:grid-cols-12">
					<div className="col-span-1 p-5 xl:col-span-3">
						<div className="block xl:hidden">
							<h2 className="text-4xl font-bold text-white">
								{t('character_card.title')}
							</h2>
						</div>

						<div className="relative mx-auto hidden aspect-[3/4] h-80 xl:block">
							<Image
								src={GameCardImage}
								alt={'Card'}
								fill={true}
								loading="lazy"
								priority={false}
								placeholder="blur"
								sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
								draggable={false}
							/>

							<div className="absolute inset-0 flex items-center justify-center">
								<h2 className="text-3xl font-bold text-black">
									{t('character_card.title')}
								</h2>
							</div>
						</div>
					</div>

					<div className="relative col-span-1 p-5 xl:col-span-9">
						<div
							onMouseEnter={() => {
								characterSwiperRef.current.swiper.autoplay.stop();
							}}
							onMouseLeave={() => {
								characterSwiperRef.current.swiper.autoplay.start();
							}}>
							<Swiper
								ref={characterSwiperRef}
								modules={[Navigation, Autoplay]}
								navigation={true}
								loop={true}
								autoplay={{
									delay: 0,
									disableOnInteraction: false,
									pauseOnMouseEnter: true,
								}}
								speed={1200}
								breakpoints={{
									0: {
										slidesPerView: 1,
									},
									768: {
										slidesPerView: 2,
									},
									1024: {
										slidesPerView: 3,
									},
									1280: {
										slidesPerView: 3.3,
									},
									1536: {
										slidesPerView: 4,
									},
									1920: {
										slidesPerView: 5,
									},
								}}
								style={{
									'--swiper-navigation-color': '#00F3A0',
								}}>
								{gameCharacterList.map((item, index) => {
									return (
										<SwiperSlide
											key={index}
											className="!flex !items-center !justify-center">
											<CharacterItem
												title={t(item.alt)}
												src={item.src}
												alt={t(item.alt)}
											/>
										</SwiperSlide>
									);
								})}
							</Swiper>
						</div>
					</div>
				</div>

				<div className="mt-20 grid grid-flow-row grid-cols-1 xl:grid-cols-12">
					<div className="col-span-1 p-5 xl:col-span-3">
						<div className="block xl:hidden">
							<h2 className="text-4xl font-bold text-white">
								{t('props_card.title')}
							</h2>
						</div>

						<div className="relative mx-auto hidden aspect-[3/4] h-80 xl:block">
							<Image
								src={GameCardImage}
								alt={'Card'}
								fill={true}
								loading="lazy"
								priority={false}
								placeholder="blur"
								sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
								draggable={false}
							/>

							<div className="absolute inset-0 flex items-center justify-center">
								<h2 className="text-3xl font-bold text-black">
									{t('props_card.title')}
								</h2>
							</div>
						</div>
					</div>

					<div className="relative col-span-1 p-5 xl:col-span-9">
						<div
							onMouseEnter={() => {
								propsSwiperRef.current.swiper.autoplay.stop();
							}}
							onMouseLeave={() => {
								propsSwiperRef.current.swiper.autoplay.start();
							}}>
							<Swiper
								ref={propsSwiperRef}
								modules={[Navigation, Autoplay]}
								navigation={true}
								loop={true}
								autoplay={{
									delay: 0,
									disableOnInteraction: false,
									pauseOnMouseEnter: true,
								}}
								speed={1200}
								breakpoints={{
									0: {
										slidesPerView: 1,
									},
									768: {
										slidesPerView: 2,
									},
									1024: {
										slidesPerView: 3,
									},
									1280: {
										slidesPerView: 3.3,
									},
									1536: {
										slidesPerView: 4,
									},
									1920: {
										slidesPerView: 5,
									},
								}}
								style={{
									'--swiper-navigation-color': '#00F3A0',
								}}>
								{gamePropsList.map((item, index) => {
									const value = `${t(
										'props_card.obtaining_probability'
									)}\n${item.obtain_propability_value}%`;

									return (
										<SwiperSlide
											key={index}
											className="!flex !items-center !justify-center">
											<PropsItem
												title={t(item.alt)}
												value={value}
												src={item.src}
												alt={t(item.alt)}
											/>
										</SwiperSlide>
									);
								})}
							</Swiper>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

const CharacterItem = ({ title, src, alt }) => {
	return (
		<div className="relative h-80">
			<div className="relative aspect-[3/4] h-80 cursor-pointer overflow-hidden">
				<Image
					src={src}
					alt={alt}
					fill={true}
					loading="lazy"
					priority={false}
					// placeholder="blur"
					sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
					draggable={false}
				/>

				<div className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/75 opacity-0 transition duration-300 hover:opacity-100">
					<h3 className="text-xl text-white">{title}</h3>
				</div>
			</div>
		</div>
	);
};

const PropsItem = ({ title, value, src, alt }) => {
	return (
		<div className="relative h-80">
			<div className="relative aspect-[3/4] h-80 cursor-pointer overflow-hidden">
				<Image
					src={src}
					alt={alt}
					fill={true}
					loading="lazy"
					priority={false}
					// placeholder="blur"
					sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
					draggable={false}
				/>

				<div className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/75 opacity-0 transition duration-300 hover:opacity-100">
					<div className="text-center text-white">
						<h3 className="text-xl">{title}</h3>
						<h4 className="mt-3">{value}</h4>
					</div>
				</div>
			</div>
		</div>
	);
};
