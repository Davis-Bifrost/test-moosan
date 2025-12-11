import Image from 'next/image';
import React from 'react';

/**
 * Renders the product information.
 * @param {string} image - The image URL of the product.
 * @param {string} brand - The brand of the product.
 * @param {string} name - The name of the product.
 * @param {string} variation - The variation of the product.
 * @param {number} quantity - The quantity of the product.
 * @param {number} priceBeforeDiscount - The price of the product before discount.
 * @param {number} orderPrice - The price of the product after discount.
 * @returns {JSX.Element} The rendered product information.
 */
export default function ProductInfo({
	image,
	brand,
	name,
	variation,
	quantity,
	priceBeforeDiscount,
	orderPrice,
	t,
	currencySymbol,
}) {
	return (
		<div className="border-b border-b-gray-300 py-3 last:border-none">
			<div className="grid grid-flow-row grid-cols-1 lg:grid-cols-12">
				<div className="col-span-1 flex items-start lg:col-span-10">
					<div className="relative aspect-square h-20 w-20 border border-gray-300">
						<Image
							src={`/images/mall/${image[0]}`}
							alt={brand}
							fill={true}
							loading="lazy"
							priority={false}
							placeholder="blur"
							blurDataURL="data:image/png;base64,...your_base64_string_here" // Add a base64-encoded image URL here
							sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
							draggable={false}
							className="object-cover"
						/>
					</div>

					<div className="w-3/4 space-y-1 pl-3 font-semibold text-[#1A3C40]">
						<div className="truncate">{name || t('INCOMPLETE_DATA_FROM_SERVER')}</div>

						<div className="truncate text-sm text-gray-500">
							{t('varation_label')}: {variation}
						</div>

						<div className="truncate text-sm font-medium text-[#1A3C40]">
							x{quantity}
						</div>
					</div>
				</div>

				<div className="col-span-1 flex items-center justify-end space-x-1 lg:col-span-2">
					{priceBeforeDiscount !== orderPrice ? (
						<span className="text-gray-300 line-through">
							{/* {currencyFormatter({
								amount: priceBeforeDiscount,
								currency: 'MYR',
							})} */}
							{/* {currencySymbol[localeCurrency]} */}
							{currencySymbol}
							{priceBeforeDiscount}
						</span>
					) : null}

					<span className="font-medium text-[#1A3C40]">
						{/* {currencyFormatter({
							amount: orderPrice,
							currency: 'MYR',
							})} */}
						{/* {currencySymbol[localeCurrency]} */}
						{currencySymbol}
						{orderPrice}
					</span>
				</div>
			</div>
		</div>
	);

	// return <>test in product info</>;
}
