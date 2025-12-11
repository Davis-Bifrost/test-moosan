// CheckoutItem.jsx
import Image from 'next/image';
import React from 'react';

const CheckoutItem = ({ item, isMember, locale, t }) => {
	const product = item.product;
	const productVariant = item.productVariant;
	const images = productVariant?.images?.length ? productVariant.images : product.images;
	const productName = product?.name?.[locale] || 'Product Name';
	const variantAttributes =
		productVariant?.productVariantAttribute
			?.map((attr) => `${attr.attributeValue.value[locale]}`)
			.join(', ') || '';
	const quantity = item.quantity;
	const displayPrices =
		!productVariant || Object.keys(productVariant).length === 0
			? product.display
			: productVariant?.display;
	const unitPrice = isMember
		? displayPrices.unitPrice.memberPrice
		: displayPrices.unitPrice.nonMemberPrice;
	const subtotal = isMember
		? displayPrices.totalPrice.memberPrice
		: displayPrices.totalPrice.nonMemberPrice;

	const symbol = displayPrices.unitPrice.symbol;
	return (
		<div className="flex flex-col items-start justify-between py-4 sm:flex-row">
			{/* Image and Product Name/Variant */}
			<div className="mb-4 flex w-full items-start sm:w-2/6">
				<div className="relative mr-4 aspect-square w-[50%] max-w-screen-md">
					<Image
						src={`/images/mall/${images[0] || 'placeholder.png'}`}
						alt={productName}
						fill={true}
						priority={true}
						sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
						className="h-auto rounded-lg object-cover"
					/>
				</div>
				<div className="flex w-full flex-col">
					<p className="text-sm font-bold text-[#1A3C40] sm:text-base">{productName}</p>
					<p className="text-sm text-[#84818A] sm:hidden">{variantAttributes}</p>
					{/* Unit Price and Quantity for mobile */}
					<div className="mt-2 flex w-full justify-between sm:hidden">
						<div className="text-sm font-semibold text-[#1A3C40]">{unitPrice}</div>
						<div className="text-sm font-semibold text-[#1A3C40]">
							{t('checkout.checkout_label_Quantity')}: {quantity}
						</div>
					</div>
				</div>
			</div>

			{/* Variant shown only on desktop */}
			<div className="hidden w-1/6 text-center font-semibold text-[#1A3C40] sm:block">
				{variantAttributes}
			</div>

			{/* Unit Price for desktop */}
			<div className="hidden w-1/12 text-center font-semibold text-[#1A3C40] sm:block">
				{symbol}
				{unitPrice}
			</div>

			{/* Quantity for desktop */}
			<div className="hidden w-1/12 text-center font-semibold text-[#1A3C40] sm:block">
				{quantity}
			</div>

			{/* Subtotal for desktop */}
			<div className="hidden w-1/12 text-center font-semibold text-[#1A3C40] sm:block">
				{symbol}
				{subtotal}
			</div>
		</div>
	);
};

export default CheckoutItem;
