import { useTranslations } from 'next-intl';
import React from 'react';

import { Link } from '@/app/_i18n/routing';
import { getCurrencySymbol } from '@/app/_lib/utils';

export const PriceDisplay = ({ data, selectedVariant, quantity, localeCurrency, isMember }) => {
	const t = useTranslations('MallPage');
	const currencySymbol = getCurrencySymbol();
	// Helper functions to calculate prices
	const getMemberPrice = () => {
		const price = selectedVariant?.memberPrice ?? data?.memberPrice ?? 0;
		return price * quantity;
	};

	const getNonMemberPrice = () => {
		const price = selectedVariant?.nonMemberPrice ?? data?.nonMemberPrice ?? 0;
		return price * quantity;
	};

	const getSavings = () => {
		const nonMemberPrice = getNonMemberPrice();
		const memberPrice = getMemberPrice();
		return nonMemberPrice - memberPrice;
	};

	return (
		<div className="mb-6 flex w-full flex-col justify-center md:w-auto">
			{/* Price Section */}
			<div className="flex flex-col">
				{/* Show both prices if isMember is null */}
				{isMember === null && (
					<>
						{/* Member Price */}
						<div className="mb-4">
							<div className="flex flex-col">
								{/* Member Price Label and Join Button */}
								<div className="flex items-center justify-between sm:space-x-4">
									<span className="text-xs font-bold text-[#417D7A] sm:text-sm">
										{t('product.product_Moosan_memebers_pay')}
									</span>
								</div>

								{/* Price and Optional Savings */}
								<div className="flex items-end space-x-1">
									<span className="text-xl font-bold text-[#1A3C40]">
										{currencySymbol[localeCurrency]}
									</span>
									<span className="text-4xl font-bold text-[#1A3C40]">
										{getMemberPrice().toFixed(2)}
									</span>
									{/* Optional discount label */}
									{getSavings() > 0 && (
										<span className="text-xs text-red-500 sm:text-sm">
											({t(`product.price_save`)}{' '}
											{currencySymbol[localeCurrency]}
											{getSavings().toFixed(2)})
										</span>
									)}
								</div>
							</div>
						</div>

						{/* Non-Member Price */}
						<div className="flex flex-col">
							<span className="text-xs font-bold text-[#417D7A] sm:space-x-4 sm:text-sm">
								{t('product.product_not_Moosan_memebers_pay')}
							</span>
							<div className="flex items-end space-x-1">
								<span className="text-xl font-bold text-[#1A3C40]">
									{currencySymbol[localeCurrency]}
								</span>
								<span className="text-4xl font-bold text-[#1A3C40]">
									{getNonMemberPrice().toFixed(2)}
								</span>
								<Link href="/subscription">
									<button className="ml-2 min-w-[80px] rounded-lg bg-gradient-to-r from-[#417D7A] to-[#1A3C40] px-3 py-2 text-xs text-white sm:min-w-[120px] sm:px-4 sm:text-sm">
										{t('product.button_Join')}
									</button>
								</Link>
							</div>
						</div>
					</>
				)}

				{/* Only Member Price when isMember is true */}
				{isMember && (
					<div className="mb-4">
						<div className="flex flex-col">
							<span className="text-xs font-bold text-[#417D7A] sm:text-sm">
								{t('product.product_Moosan_memebers_pay')}
							</span>
							<div className="flex items-baseline space-x-2 sm:space-x-4">
								<span className="text-lg font-bold text-[#1A3C40] sm:text-xl">
									{currencySymbol[localeCurrency]}
									{getMemberPrice().toFixed(2)}
								</span>
								{/* Optional discount label */}
								{/* {getSavings() > 0 && (
									<span className="text-xs text-red-500 sm:text-sm">
										({t(`product.price_save`)}{' '}
										{data?.currencySymbol?.[localeCurrency]}
										{getSavings().toFixed(2)})
									</span>
								)} */}
							</div>
						</div>
					</div>
				)}

				{/* Non-Member Price when isMember is false */}
				{isMember === false && (
					<div className="flex flex-col">
						<span className="text-xs text-gray-600 sm:text-sm">
							{t('product_text_4')}
						</span>
						<div className="flex items-baseline">
							<span className="text-lg font-bold text-[#1A3C40] sm:text-xl">
								{currencySymbol[localeCurrency]}
								{getNonMemberPrice().toFixed(2)}
							</span>
						</div>
					</div>
				)}
			</div>
		</div>
	);
};
