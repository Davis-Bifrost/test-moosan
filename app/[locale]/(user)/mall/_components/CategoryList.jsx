'use client';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import React from 'react';

import { Link } from '@/app/_i18n/routing';
import { useGetCategoryQuery } from '@/app/_redux/services/productApi';

// Helper Component for Rendering Categories
const CategoryCard = ({ item, locale }) => {
	const categoryName = item?.categoryName?.[locale] || 'No Name';
	const imageSrc = `/images/mall/${item?.categoryImages?.[0] || 'default.webp'}`;
	const slug = item?.slug;
	const categoryId = item?.categoryId;

	return (
		<div className="relative p-5 text-center">
			<Link href={{ pathname: `/mall/category/${slug}`, query: { i: categoryId } }}>
				<div className="relative aspect-square w-full overflow-hidden rounded-xl shadow-[0_10px_70px_rgba(0,0,0,0.1)] transition-transform duration-300 hover:scale-105">
					<Image
						src={imageSrc}
						alt={categoryName}
						fill={true}
						priority={true}
						className="object-cover"
						sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
					/>
				</div>
				<h2
					className="mt-4 inline-block w-full rounded-lg py-2 text-center font-bold shadow-md"
					style={{
						color: '#1A3C40',
						backgroundColor: '#E0EAEA',
					}}>
					{categoryName}
				</h2>
			</Link>
		</div>
	);
};

const Loading = ({ isLoading }) => {
	if (!isLoading) return null;

	return (
		<div className="grid grid-flow-row grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{Array.from({ length: 3 }).map((_, index) => (
				<div key={index} className="relative animate-pulse p-5 text-center">
					<div className="relative mx-auto aspect-square w-3/4 overflow-hidden rounded-lg bg-[#E0EAEA]" />
					<div className="mx-auto mt-6 w-40 rounded-lg bg-[#E0EAEA] px-8 py-2" />
				</div>
			))}
		</div>
	);
};

const Error = ({ error }) => {
	if (!error) return null;

	return (
		<div className="text-center">
			<p>{error}</p>
		</div>
	);
};

/**
 *
 */
export default function CategoryList() {
	const locale = useLocale();
	const t = useTranslations('MallPage');
	const err = useTranslations('Error');

	const { data, error, isLoading } = useGetCategoryQuery(locale);
	const router = useRouter();
	if (isLoading) return <Loading isLoading={isLoading} />;
	if (error) return <Error error={error?.message} />;

	const categories = data?.data || [];

	if (categories.length === 0) {
		return (
			<div className="mt-10 text-center">
				<p>{err('CATEGORY_NOT_FOUND', { ns: 'error' })}</p>
				<button
					onClick={() => router.push('/')}
					className="mt-4 rounded-md bg-[#417D7A] px-4 py-2 text-white hover:bg-[#356b68] focus:outline-none focus:ring-2 focus:ring-[#1A3C40]">
					{err(`return_home_link`)}
				</button>
			</div>
		);
	}

	return (
		<div className="bg-white-100">
			<h1 className="text-center text-4xl font-bold text-[#1A3C40]">{t('title')}</h1>
			<div className="mx-auto max-w-6xl py-20">
				<div className="relative min-h-[600px] overflow-hidden rounded-xl bg-white px-5">
					<div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
						{categories.map((item, index) => (
							<CategoryCard key={index} item={item} locale={locale} />
						))}
					</div>
				</div>
			</div>
		</div>
	);
}
