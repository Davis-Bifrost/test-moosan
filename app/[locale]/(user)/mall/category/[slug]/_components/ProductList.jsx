'use client';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import React, { JSX } from 'react';

import { Link } from '@/app/_i18n/routing';
import { useGetProductByCategoryIdQuery } from '@/app/_redux/services/productApi';
/**
 * Renders a list of products.
 * @param {object} props - The props object.
 * @param {string} props.categoryId - The ID of the category.
 * @returns {JSX.Element} The rendered component.
 */
export default function ProductList({ categoryId }) {
	const locale = useLocale();
	const tError = useTranslations('Error');
	const t = useTranslations('MallPage');
	const router = useRouter();
	const { data, error, isLoading } = useGetProductByCategoryIdQuery({ categoryId, locale });
	if (isLoading) return <Loading isLoading={isLoading} />;
	if (error) return <Error error={error?.message} />;

	return (
		<>
			{data?.length === 0 ? (
				<>
					<div className="mt-10 text-center">
						<p>{tError('PRODUCT_NOT_FOUND')}</p>
						<button
							onClick={() => router.push('/')}
							className="mt-4 rounded-md bg-[#417D7A] px-4 py-2 text-white hover:bg-[#356b68] focus:outline-none focus:ring-2 focus:ring-[#1A3C40]">
							{tError('return_home_link')}
						</button>
					</div>
				</>
			) : (
				<>
					<div className="relative py-0">
						<div className="grid grid-flow-row grid-cols-1 justify-items-center gap-10 bg-white px-3 sm:grid-cols-2 lg:grid-cols-3">
							{data?.map((item, index) => {
								/**
								 * Renders a single product.
								 * @param {object} item - The product data.
								 * @param {number} index - The index of the product in the list.
								 * @returns {JSX.Element} The rendered product item.
								 */

								const imageSrc = `/images/mall/${item.images[0]}`; // Placeholder image
								// Use the backend-provided display values directly
								const memberPriceDisplay =
									item.display.memberPriceRange || item.display.memberPrice;
								const nonMemberPriceDisplay =
									item.display.nonMemberPriceRange || item.display.nonMemberPrice;

								return (
									<div key={index}>
										<Link
											href={{
												pathname: `/mall/product/${item?.slug}`,
												query: { productId: item?.productId },
											}}
											className="flex flex-col items-center space-y-5 p-4">
											{/* Image Container with 1:1 Aspect Ratio */}
											<div className="relative aspect-square w-full rounded-xl shadow-gray-500 transition-transform duration-300 hover:scale-105">
												<Image
													src={imageSrc}
													alt={item?.name?.[locale]}
													priority={true}
													fill={true}
													sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
													className="rounded-xl object-cover shadow-xl shadow-gray-500"
												/>
											</div>

											<div className="grid justify-start">
												<div className="font-semibold lg:text-xl 2xl:text-2xl">
													{item.name?.[locale]}
												</div>

												<div className="mt-3 flex flex-col font-medium sm:flex-row sm:space-x-6">
													<div className="flex flex-col">
														{/* Title for Member */}
														<div className="text-xs 2xl:text-sm">
															{t(`product.moonsan_member`)}:
														</div>
														{/* Member Price */}
														<div className="flex items-center text-sm font-medium">
															<span className="ml-1 text-xl font-bold">
																{memberPriceDisplay}
															</span>
														</div>
													</div>
													<div className="my-1 hidden h-full border-l border-gray-300 sm:block"></div>
													<div className="flex flex-col">
														{/* Title for Non-Member */}
														<div className="text-xs 2xl:text-sm">
															{t(`product.non_member`)}:
														</div>
														{/* Non-Member Price */}
														<div className="flex items-center text-sm font-medium">
															<span className="ml-1 text-xl font-bold">
																{nonMemberPriceDisplay}
															</span>
														</div>
													</div>
												</div>
											</div>
										</Link>
									</div>
								);
							})}
						</div>
					</div>
				</>
			)}
		</>
	);
}
/**
 * Displays a loading state.
 * @param {object} props - The props object.
 * @param {boolean} props.isLoading - Indicates whether loading is in progress.
 * @returns {JSX.Element} The loading state component.
 */
const Loading = ({ isLoading }) => {
	return !!isLoading && <div></div>;
};
/**
 * Displays an error message.
 * @param {object} props - The props object.
 * @param {string} props.error - The error message to display.
 * @returns {JSX.Element} The error message component.
 */
const Error = ({ error }) => {
	return (
		!!error && (
			<div className="text-center">
				<p>{error}</p>
			</div>
		)
	);
};
