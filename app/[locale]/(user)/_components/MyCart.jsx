'use client';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import React, { JSX, useState } from 'react';
import { FaSpinner } from 'react-icons/fa';

import { Link } from '@/app/_i18n/routing';
import { getCountryDetailByLocale, getCurrencySymbol } from '@/app/_lib/utils';
import { useGetCartQuery } from '@/app/_redux/services/cartApi';
import { useGetUserSubscriptionPlanQuery } from '@/app/_redux/services/subscriptionApi';

// /**
//  * Renders the MyCart component.
//  * @return {JSX.Element} The rendered MyCart component.
//  */
// Main MyCart component
/**
 * Renders the MyCart component.
 * @returns {JSX.Element} The rendered MyCart component.
 */
export default function MyCart() {
	const locale = useLocale();
	const t = useTranslations('MallPage');
	const [limit] = useState(5);
	const [offset] = useState(0);
	const { data: cartData, isLoading } = useGetCartQuery(
		{ limit: limit, offset: offset, locale: locale },
		{ refetchOnMountOrArgChange: true }
	);
	const country = getCountryDetailByLocale(locale);
	const localeCurrency = country?.currency?.code;
	const { data: isMember } = useGetUserSubscriptionPlanQuery();
	if (isLoading) return <Loading isLoading={isLoading} />;

	const cartItems = cartData?.cartItems || [];
	const currencySymbol = getCurrencySymbol();

	return (
		<div className="px-4 py-3">
			<div className="text-end">{t('cart.cart_label_Recently')}</div>
			<hr className="my-4 border-t border-gray-300" />

			{cartItems.length === 0 ? (
				<div className="py-4 text-center">{t('response.empty_item')}</div>
			) : (
				cartItems.map((item, index) => (
					<CartItem
						key={index}
						item={item}
						locale={locale}
						currencySymbol={currencySymbol}
						isMember={isMember}
						localeCurrency={localeCurrency}
						t={t}
					/>
				))
			)}

			<div className="mt-4 text-center">
				<Link href="/cart">
					<button className="w-full rounded-lg bg-gradient-to-r from-[#417D7A] to-[#1A3C40] px-4 py-2 text-sm text-white">
						{t('cart.cart_button_View_Cart')}
					</button>
				</Link>
			</div>
		</div>
	);
}

const calculateUnitPrice = (item, isMember) => {
	const product = item.product;
	return isMember
		? item.productVariant?.memberPrice || product?.memberPrice || 0
		: item.productVariant?.nonMemberPrice || product?.nonMemberPrice || 0;
};
// Component to render each cart item
const CartItem = ({ item, locale, currencySymbol, isMember, localeCurrency, t }) => {
	const product = item.product;
	const images = item.productVariant?.images || product?.images;
	const unitPrice = calculateUnitPrice(item, isMember);
	const totalPrice = unitPrice * item.quantity;

	return (
		<div className="flex items-center justify-between py-2">
			<div className="flex-shrink-0">
				<Image
					src={
						images && images.length > 0
							? `/images/mall/${images[0]}`
							: '/images/placeholder.png'
					}
					alt={product.name?.[locale] || 'Product Image'}
					width={50}
					height={50}
					className="h-auto w-12 rounded-lg object-cover"
					loading="lazy"
				/>
			</div>
			<div className="flex-1 px-3">
				<div
					className="font-bold"
					style={{
						overflow: 'hidden',
						textOverflow: 'ellipsis',
						whiteSpace: 'nowrap',
						maxWidth: '120px',
					}}>
					{product.name?.[locale] || 'Product Name'}
				</div>
			</div>
			<div className="text-right" style={{ flexShrink: 0, minWidth: '80px' }}>
				<div className="text-sm font-bold">{`${t('cart.cart_label_Quantity')}: ${item.quantity}`}</div>
				<div className="text-sm">
					{currencySymbol[localeCurrency]} {totalPrice}
				</div>
			</div>
		</div>
	);
};

const Loading = ({ isLoading }) => {
	return (
		!!isLoading && (
			<div className="text-dark-green flex justify-center py-8">
				<FaSpinner className="animate-spin" size={20} />
			</div>
		)
	);
};
