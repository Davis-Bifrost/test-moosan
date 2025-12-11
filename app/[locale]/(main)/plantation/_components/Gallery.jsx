'use client';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import React from 'react';
import { Autoplay, Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import Gallery1Image from '@/public/images/main/plantation/gallery-1.webp';
import Gallery2Image from '@/public/images/main/plantation/gallery-2.webp';
import Gallery3Image from '@/public/images/main/plantation/gallery-3.webp';
import Gallery4Image from '@/public/images/main/plantation/gallery-4.webp';
import Gallery5Image from '@/public/images/main/plantation/gallery-5.webp';
import Gallery6Image from '@/public/images/main/plantation/gallery-6.webp';
import Gallery7Image from '@/public/images/main/plantation/gallery-7.webp';
import Gallery8Image from '@/public/images/main/plantation/gallery-8.webp';
import Gallery9Image from '@/public/images/main/plantation/gallery-9.webp';

import 'swiper/css';
import 'swiper/css/navigation';

/**
 * Renders the PlantationGallery component.
 * @return {JSX.Element} The rendered PlantationGallery component.
 */
export default function PlantationGallery() {
	const t = useTranslations('MainPlantationPage');

	return (
		<section className="mx-auto max-w-screen-4xl bg-[#002E2E]">
			<div className="container relative mx-auto px-5 py-32">
				<h2 className="text-center text-5xl font-bold text-[#00F3A0] md:text-6xl">
					{t('gallery.title')}
				</h2>

				<div className="mt-20 grid grid-flow-row grid-cols-1 gap-20 lg:grid-cols-3">
					<div className="relative p-10 text-center text-white lg:text-left">
						<EcoFriendlyIcon />
						<h3 className="mt-5 text-xl">{t('gallery.eco_friendly.description')}</h3>
					</div>

					<div className="relative p-10 text-center text-white lg:text-left">
						<ExperienceIcon />
						<h3 className="mt-5 text-xl">{t('gallery.experience.description')}</h3>
					</div>

					<div className="relative p-10 text-center text-white lg:text-left">
						<LocationIcon />
						<h3 className="mt-5 text-xl">{t('gallery.location.description')}</h3>
					</div>
				</div>

				<div className="relative mt-40 h-[50vh] w-full lg:h-[75vh]">
					<video autoPlay loop muted className="h-full w-full object-cover">
						<source src="/videos/plantation.mp4" type="video/mp4" />
					</video>
				</div>

				<div className="mt-20">
					<Swiper
						modules={[Navigation, Autoplay]}
						navigation={true}
						loop={true}
						autoplay={{
							delay: 0,
							disableOnInteraction: false,
							pauseOnMouseEnter: true,
						}}
						speed={1200}
						spaceBetween={24}
						breakpoints={{
							0: {
								slidesPerView: 1,
							},
							768: {
								slidesPerView: 1.2,
							},
							1024: {
								slidesPerView: 1.2,
							},
							1280: {
								slidesPerView: 2.2,
							},
							1536: {
								slidesPerView: 2.2,
							},
							1920: {
								slidesPerView: 2.6,
							},
						}}
						style={{
							'--swiper-navigation-color': '#00F3A0',
						}}>
						<SwiperSlide>
							<div className="relative h-[800px] w-full">
								<div className="grid grid-flow-row grid-cols-2 gap-6">
									<div className="relative col-span-1 h-[400px] w-full overflow-hidden">
										<Image
											src={Gallery1Image}
											alt={'Gallery 1'}
											fill={true}
											loading="lazy"
											priority={false}
											placeholder="blur"
											draggable={false}
											sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
											className="object-cover"
										/>
									</div>

									<div className="relative col-span-1 h-[400px] w-full overflow-hidden">
										<Image
											src={Gallery2Image}
											alt={'Gallery 2'}
											fill={true}
											loading="lazy"
											priority={false}
											placeholder="blur"
											draggable={false}
											sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
											className="object-cover"
										/>
									</div>

									<div className="relative col-span-2 h-[400px] w-full overflow-hidden">
										<Image
											src={Gallery3Image}
											alt={'Gallery 3'}
											fill={true}
											loading="lazy"
											priority={false}
											placeholder="blur"
											draggable={false}
											sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
											className="object-cover"
										/>
									</div>
								</div>
							</div>
						</SwiperSlide>

						<SwiperSlide>
							<div className="relative h-[800px] w-full">
								<div className="grid grid-flow-row grid-cols-1 gap-6">
									<div className="relative col-span-1 h-[300px] w-full overflow-hidden">
										<Image
											src={Gallery4Image}
											alt={'Gallery 4'}
											fill={true}
											loading="lazy"
											priority={false}
											placeholder="blur"
											draggable={false}
											sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
											className="object-cover"
										/>
									</div>

									<div className="relative col-span-1 h-[500px] w-full overflow-hidden">
										<Image
											src={Gallery5Image}
											alt={'Gallery 5'}
											fill={true}
											loading="lazy"
											priority={false}
											placeholder="blur"
											draggable={false}
											sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
											className="object-cover"
										/>
									</div>
								</div>
							</div>
						</SwiperSlide>

						<SwiperSlide>
							<div className="relative h-[800px] w-full">
								<div className="grid grid-flow-row grid-cols-2 gap-6">
									<div className="relative col-span-2 h-[500px] w-full overflow-hidden">
										<Image
											src={Gallery6Image}
											alt={'Gallery 6'}
											fill={true}
											loading="lazy"
											priority={false}
											placeholder="blur"
											draggable={false}
											sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
											className="object-cover"
										/>
									</div>

									<div className="relative col-span-1 h-[300px] w-full overflow-hidden">
										<Image
											src={Gallery7Image}
											alt={'Gallery 7'}
											fill={true}
											loading="lazy"
											priority={false}
											placeholder="blur"
											draggable={false}
											sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
											className="object-cover"
										/>
									</div>

									<div className="relative col-span-1 h-[300px] w-full overflow-hidden">
										<Image
											src={Gallery8Image}
											alt={'Gallery 8'}
											fill={true}
											loading="lazy"
											priority={false}
											placeholder="blur"
											draggable={false}
											sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
											className="object-cover"
										/>
									</div>
								</div>
							</div>
						</SwiperSlide>

						<SwiperSlide>
							<div className="relative h-[800px] w-full overflow-hidden">
								<Image
									src={Gallery9Image}
									alt={'Gallery 9'}
									fill={true}
									loading="lazy"
									priority={false}
									placeholder="blur"
									draggable={false}
									sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
									className="object-cover"
								/>
							</div>
						</SwiperSlide>
					</Swiper>
				</div>
			</div>
		</section>
	);
}

const EcoFriendlyIcon = () => {
	return (
		<div className="mx-auto h-10 w-10 lg:m-0">
			<svg
				preserveAspectRatio="xMidYMid meet"
				data-bbox="53.296 25 93.406 150.001"
				viewBox="53.296 25 93.406 150.001"
				height="40"
				width="40"
				xmlns="http://www.w3.org/2000/svg"
				data-type="shape"
				role="presentation"
				aria-hidden="true"
				aria-label="">
				<g fill="#FFFFFF">
					<path d="M102.699 26.16c-1.367-1.546-4.032-1.546-5.399 0-1.797 2.036-44.004 50.164-44.004 75.043 0 13.46 5.812 26.27 15.945 35.147 7.602 6.658 17.136 10.62 27.159 11.394v23.658a3.599 3.599 0 1 0 7.198 0v-23.636a46.255 46.255 0 0 0 24.032-8.905c11.942-8.778 19.072-22.854 19.072-37.658.001-24.879-42.206-73.007-44.003-75.043zm-6.298 52.447L79.111 61.34c5.879-8.567 12.146-16.684 17.29-22.966v40.233zm7.198-40.234c5.165 6.308 11.464 14.465 17.364 23.072l-17.364 17.206V38.373zm-29.616 92.561a39.535 39.535 0 0 1-13.488-29.731c0-8.46 6.447-21.184 14.547-33.756l21.359 21.328v26.768L78.754 97.896c-1.406-1.406-3.683-1.406-5.089 0s-1.406 3.683 0 5.089l22.736 22.736v14.822a39.455 39.455 0 0 1-22.418-9.609zm49.385 2.126a39.114 39.114 0 0 1-19.769 7.473v-14.811l22.739-22.736c1.406-1.406 1.406-3.683 0-5.089s-3.683-1.406-5.089 0L103.6 115.544V88.785l21.426-21.232c8.067 12.538 14.48 25.214 14.48 33.65-.001 12.52-6.032 24.431-16.138 31.857z"></path>
				</g>
			</svg>
		</div>
	);
};

const ExperienceIcon = () => {
	return (
		<div className="mx-auto h-10 w-10 lg:m-0">
			<svg
				preserveAspectRatio="xMidYMid meet"
				data-bbox="88.6 89.503 22.806 20.977"
				viewBox="88.6 89.503 22.806 20.977"
				height="40"
				width="40"
				xmlns="http://www.w3.org/2000/svg"
				data-type="shape"
				role="presentation"
				aria-hidden="true"
				aria-label="">
				<g fill="#FFFFFF">
					<path d="M111.25 89.57a.5.5 0 0 0-.5 0L104 93.43l-7.76-3.88a.46.46 0 0 0-.21 0 .35.35 0 0 0-.18 0l-7 4a.5.5 0 0 0-.25.43v16a.48.48 0 0 0 .25.43.48.48 0 0 0 .5 0l6.65-3.84 7.76 3.88a.46.46 0 0 0 .21 0 .35.35 0 0 0 .18 0l7-4a.5.5 0 0 0 .25-.43V90a.48.48 0 0 0-.15-.43ZM96.5 90.81l7 3.5v14.88l-7-3.5Zm-7 3.48 6-3.43v14.85l-6 3.43Zm21 11.42-6 3.43V94.29l6-3.43Z"></path>
				</g>
			</svg>
		</div>
	);
};

const LocationIcon = () => {
	return (
		<div className="mx-auto h-10 w-10 lg:m-0">
			<svg
				preserveAspectRatio="xMidYMid meet"
				data-bbox="34 20 132 160"
				viewBox="34 20 132 160"
				height="40"
				width="40"
				xmlns="http://www.w3.org/2000/svg"
				data-type="shape"
				role="presentation"
				aria-hidden="true"
				aria-label="">
				<g fill="#FFFFFF">
					<path d="M99.999 180a4.463 4.463 0 0 1-2.486-.756c-.644-.432-15.978-10.766-31.525-27.246C44.762 129.501 34 107.388 34 86.272 34 49.729 63.608 20 99.999 20 136.392 20 166 49.729 166 86.272c0 21.116-10.762 43.228-31.987 65.726-15.549 16.48-30.884 26.814-31.529 27.246a4.458 4.458 0 0 1-2.485.756zm0-151.002c-31.451 0-57.038 25.694-57.038 57.274 0 39.699 45.757 75.501 57.038 83.723 11.283-8.221 57.04-44.024 57.04-83.723 0-31.58-25.587-57.274-57.04-57.274z"></path>
					<path d="M99.999 111.363c-13.777 0-24.985-11.256-24.985-25.09s11.208-25.09 24.985-25.09c13.779 0 24.987 11.256 24.987 25.09s-11.208 25.09-24.987 25.09zm0-41.183c-8.835 0-16.024 7.219-16.024 16.092s7.189 16.092 16.024 16.092c8.837 0 16.026-7.219 16.026-16.092S108.836 70.18 99.999 70.18z"></path>
				</g>
			</svg>
		</div>
	);
};
