'use client';
import Image from 'next/image';
import 'react-quill/dist/quill.snow.css';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { useLocale, useTranslations } from 'next-intl';
import React, { JSX } from 'react';
import { FaSpinner } from 'react-icons/fa';
import { Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { useAddToCart } from './hooks/useAddToCart';
import { useAttributeSelection } from './hooks/useAttributeSelection';
import { useQuantity } from './hooks/useQuantity';
import { PriceDisplay } from './PriceDisplay';

import { getCountryDetailByLocale } from '@/app/_lib/utils';
import { useGetProductByProductIdQuery } from '@/app/_redux/services/productApi';
import { useGetUserSubscriptionPlanQuery } from '@/app/_redux/services/subscriptionApi';
import 'swiper/css';
import 'swiper/css/pagination';

/**
 * ProductDetail component
 * @param {object} root0 - The props object
 * @param {string} root0.productId - The ID of the product
 * @returns {JSX.Element} The ProductDetail component
 */
export default function ProductDetail({ productId }) {
	const session = useSession();
	const locale = useLocale();
	const t = useTranslations('MallPage');
	const err = useTranslations('Error');
	const userCca2 = session?.data?.cca2;
	const country = getCountryDetailByLocale(locale);
	const cca2 = country?.cca2;
	const localeCurrency = country?.currency?.code;

	// API data
	const { data, error, isLoading } = useGetProductByProductIdQuery({ productId, locale });
	const { data: isMember } = useGetUserSubscriptionPlanQuery();

	// Custom hooks
	const { selectedAttributes, availableAttributes, selectedVariant, handleAttributeSelection } =
		useAttributeSelection(data, locale);
	const { quantity, handleDecreaseQuantity, handleIncreaseQuantity, handleQuantityChange } =
		useQuantity(selectedVariant);
	const { showAddMessageModel, addToCart } = useAddToCart(
		productId,
		selectedVariant,
		quantity,
		locale
	);

	if (isLoading) return <Loading isLoading={isLoading} />;
	if (error) return <Error error={err(`PRODUCT_NOT_FOUND`)} errorBtn={err(`return_home_link`)} />;

	return (
		<>
			{/* Modal Pop-up */}
			{showAddMessageModel && <AddToCartModal t={t} />}

			<div className="relative overflow-hidden rounded-xl bg-white p-6">
				{!data ? (
					<div className="mt-10 text-center">{err('PRODUCT_NOT_FOUND')}</div>
				) : (
					<div className="flex h-4/5 w-full flex-col space-y-3 lg:h-full lg:space-y-7">
						<div className="flex flex-col rounded-lg bg-white md:flex-row lg:gap-8">
							{/* Image Section */}
							<div className="w-full rounded-lg md:w-2/6">
								<ProductImageSwiper
									images={data.images}
									altText={data.name?.[locale]}
								/>
								<div
									className="prose mt-3 max-w-full text-sm"
									dangerouslySetInnerHTML={{
										__html: data.shortDescription?.[locale],
									}}
								/>
							</div>
							{/* Description Section */}
							<div className="mt-8 w-full md:ml-10 md:mt-0 md:w-4/6">
								<div
									className="mb-4 text-2xl font-bold md:text-3xl 2xl:text-4xl"
									style={{ color: '#1A3C40' }}>
									{data.name?.[locale]}
								</div>
								<VariationComponent
									product={data}
									selectedAttributes={selectedAttributes}
									availableAttributes={availableAttributes}
									onSelectAttribute={handleAttributeSelection}
									locale={locale}
								/>
							</div>
						</div>
					</div>
				)}
			</div>

			{/* Add to Cart Section */}
			<div className="mt-6 rounded-xl bg-white px-5">
				<AddToCartSection
					userCca2={userCca2}
					cca2={cca2}
					data={data}
					selectedVariant={selectedVariant}
					quantity={quantity}
					handleDecreaseQuantity={handleDecreaseQuantity}
					handleIncreaseQuantity={handleIncreaseQuantity}
					handleQuantityChange={handleQuantityChange}
					localeCurrency={localeCurrency}
					isMember={isMember}
					addToCart={addToCart}
					t={t}
				/>
			</div>

			<div className="mt-6 rounded-xl bg-white px-5">
				<div
					className="prose max-w-full p-10 text-sm"
					dangerouslySetInnerHTML={{
						__html: data.longDescription?.[locale],
					}}
				/>
			</div>
		</>
	);
}

const Loading = ({ isLoading }) =>
	!!isLoading && (
		<div className="text-dark-green flex justify-center py-8">
			<FaSpinner className="animate-spin" size={20} />
		</div>
	);

const Error = ({ error, errorBtn }) => {
	const router = useRouter();

	return (
		!!error && (
			<div className="my-20 text-center">
				<p>{error}</p>
				<button
					onClick={() => router.push('/')}
					className="mt-4 rounded-md bg-[#417D7A] px-4 py-2 text-white hover:bg-[#356b68] focus:outline-none focus:ring-2 focus:ring-[#1A3C40]">
					{errorBtn}
				</button>
			</div>
		)
	);
};

const AddToCartModal = ({ t }) => (
	<div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
		<div className="relative flex flex-col items-center justify-center rounded-lg bg-white p-8 shadow-lg">
			<div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500">
				<svg
					className="h-8 w-8 text-white"
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="2"
					strokeLinecap="round"
					strokeLinejoin="round">
					<path d="M20 6L9 17l-5-5" />
				</svg>
			</div>
			<p className="mt-4 text-lg font-semibold text-gray-700">
				{t(`product.add_to_car_message`)}
			</p>
		</div>
	</div>
);

const AddToCartSection = ({
	userCca2,
	cca2,
	data,
	selectedVariant,
	quantity,
	handleDecreaseQuantity,
	handleIncreaseQuantity,
	handleQuantityChange,
	localeCurrency,
	isMember,
	addToCart,
	t,
}) => (
	<div className="flex flex-col items-center justify-between gap-0 rounded-lg p-6 md:flex-row md:items-center md:justify-end md:gap-32">
		{userCca2 === cca2 ? (
			<>
				{/* Price Section */}
				<div className="flex flex-col items-start space-y-2 md:items-start">
					<PriceDisplay
						data={data}
						selectedVariant={selectedVariant}
						quantity={quantity}
						localeCurrency={localeCurrency}
						isMember={isMember}
					/>
				</div>

				{/* Quantity and Add to Cart Section */}
				<div className="flex flex-col items-center space-y-4 md:items-end">
					{/* Quantity Controls */}
					<div className="flex items-center space-x-4">
						<button
							onClick={handleDecreaseQuantity}
							className="h-10 w-10 rounded-lg bg-[#417D7A] text-lg font-bold text-white hover:bg-[#356b68] focus:outline-none focus:ring-2 focus:ring-[#14312e] disabled:opacity-50"
							disabled={quantity <= 1}>
							-
						</button>
						<input
							type="number"
							value={quantity}
							onChange={handleQuantityChange}
							className="h-10 w-16 rounded-lg border border-gray-600 text-center text-lg font-bold text-gray-700 [appearance:textfield] focus:outline-none focus:ring-2 focus:ring-[#1A3C40] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
							min="1"
							max={selectedVariant ? selectedVariant.quantity : 1}
							disabled={!selectedVariant || selectedVariant.quantity === 0}
						/>
						<button
							onClick={handleIncreaseQuantity}
							className="h-10 w-10 rounded-lg bg-[#417D7A] text-lg font-bold text-white hover:bg-[#356b68] focus:outline-none focus:ring-2 focus:ring-[#14312e] disabled:opacity-50"
							disabled={
								selectedVariant ? quantity >= selectedVariant.quantity : true
							}>
							+
						</button>
					</div>

					{/* Add to Cart Button */}
					<button
						onClick={addToCart}
						className="w-full rounded-md bg-gradient-to-r from-[#417D7A] to-[#1A3C40] px-6 py-3 text-lg font-bold text-white shadow-md hover:from-[#356b68] hover:to-[#14312e] disabled:opacity-50"
						disabled={
							(data?.productVariant.length > 0 &&
								(!selectedVariant || selectedVariant.quantity === 0)) ||
							(!selectedVariant && data?.quantity === 0)
						}>
						{t(`product.product_add_to_cart_button`)}
					</button>
				</div>
			</>
		) : (
			<div className="flex w-full justify-end">
				<span className="rounded-xl border-2 border-gray-300 p-4 font-medium text-gray-700 shadow-lg">
					{t('response.switch_to_registered_country_region')}
				</span>
			</div>
		)}
	</div>
);

const VariationComponent = ({
	product,
	selectedAttributes,
	availableAttributes,
	onSelectAttribute,
	locale,
}) => {
	const attributes = {};

	// Build the attribute options from product variants
	product.productVariant.forEach((variant) => {
		variant.productVariantAttribute.forEach((attr) => {
			const attributeId = attr.attributeValue.attribute.attributeId;
			const attributeName = attr.attributeValue.attribute.attributeName[locale];
			const attributeValue = attr.attributeValue.value[locale];

			if (!attributes[attributeId]) {
				attributes[attributeId] = {
					name: attributeName,
					values: new Set(),
				};
			}

			attributes[attributeId].values.add(attributeValue);
		});
	});

	return (
		<div className="space-y-4">
			{Object.keys(attributes).map((attributeId) => (
				<div key={attributeId}>
					<div className="mb-2 text-lg font-bold text-[#1A3C40] sm:text-2xl">
						{attributes[attributeId].name}
					</div>
					<div className="mt-2 flex flex-wrap">
						{[...attributes[attributeId].values].map((value, i) => {
							const isDisabled = availableAttributes[attributeId]
								? !availableAttributes[attributeId].has(value)
								: false;

							return (
								<button
									key={i}
									onClick={() =>
										!isDisabled && onSelectAttribute(attributeId, value)
									}
									className={`m-1 h-10 w-[45%] min-w-[30%] rounded-xl px-2 py-1 text-center text-xs font-bold sm:text-sm md:w-[30%] lg:h-10 lg:text-sm 2xl:mx-2 2xl:h-12 2xl:text-base`} // Adjusted size for desktop
									style={{
										backgroundColor:
											selectedAttributes[attributeId] === value
												? '#417D7A'
												: isDisabled
													? '#D3D3D3'
													: '#E0EAEA',
										color:
											selectedAttributes[attributeId] === value
												? '#FFFFFF'
												: isDisabled
													? '#A0A0A0'
													: '#1A3C40',
									}}
									disabled={isDisabled}>
									{value}
								</button>
							);
						})}
					</div>
					<hr className="my-4 border-t border-gray-300" />
				</div>
			))}
		</div>
	);
};

const ProductImageSwiper = ({ images, altText }) => (
	<Swiper
		pagination={{ clickable: true }}
		modules={[Pagination]}
		className="swiper-pagination-bullet-active"
		style={{
			'--swiper-pagination-color': '#49F1A7', // Active bullet color
			'--swiper-pagination-bullet-inactive-color': '#ffffff', // Inactive bullet color
			'--swiper-pagination-bullet-inactive-opacity': '1', // Inactive bullet opacity
		}}>
		{images.map((image, index) => (
			<SwiperSlide key={index}>
				<div className="flex w-full justify-center">
					<div className="relative aspect-square w-full max-w-screen-md">
						<Image
							src={`/images/mall/${image}`}
							alt={altText}
							fill
							priority
							sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
							draggable={false}
							className="rounded-lg object-cover"
						/>
					</div>
				</div>
			</SwiperSlide>
		))}
	</Swiper>
);
