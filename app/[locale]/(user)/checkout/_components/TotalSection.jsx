// TotalSection.js
import { useSession } from 'next-auth/react';
import { useLocale } from 'next-intl';
import React from 'react';
import { FaSpinner } from 'react-icons/fa';

import { getCountryDetailByLocale } from '@/app/_lib/utils';

/**
 *
 * @param root0
 * @param root0.currencySymbol
 * @param root0.totalNonMemberPrice
 * @param root0.totalMemberPrice
 * @param root0.applyPoints
 * @param root0.pointsDeducted
 * @param root0.tax
 * @param root0.shipping
 * @param root0.isCreatingOrder
 * @param root0.selectedAddress
 * @param root0.handleCreateOrder
 * @param root0.t
 * @param root0.createOrderError
 * @param root0.tError
 * @param root0.isMember
 * @param root0.finalTotal
 */
export default function TotalSection({
	currencySymbol,
	totalNonMemberPrice,
	totalMemberPrice,
	applyPoints,
	pointsDeducted,
	tax,
	shipping,
	isCreatingOrder,
	handleCreateOrder,
	t,
	createOrderError,
	tError,
	isMember,
	finalTotal,
}) {
	const locale = useLocale();
	const session = useSession();
	const userCca2 = session?.data?.cca2;
	const country = getCountryDetailByLocale(locale);
	const localeCca2 = country?.cca2;
	return (
		<div className="m-4 flex w-full flex-col justify-end sm:flex-row">
			<div className="flex w-full flex-col rounded-lg p-4 sm:w-6/12">
				{/* Merchandise Subtotal */}
				<div className="flex w-full justify-between">
					<p className="text-lg font-semibold text-[#1A3C40]">
						{t('checkout.checkout_label_Merchandise_Subtotal')}
					</p>
					<p className="text-right text-lg font-semibold text-[#1A3C40] sm:text-left">
						{currencySymbol}
						{isMember === null ? totalNonMemberPrice : totalMemberPrice}
					</p>
				</div>

				{/* Tax*/}
				<div className="mt-2 flex w-full justify-between">
					<p className="text-lg font-semibold text-[#1A3C40]">
						{t('checkout.checkout_label_Tax')}
					</p>
					<p className="text-right text-lg font-semibold text-[#1A3C40] sm:text-left">
						{currencySymbol}
						{tax}
					</p>
				</div>
				{/* Shipping Total*/}
				<div className="mt-2 flex w-full justify-between">
					<p className="text-lg font-semibold text-[#1A3C40]">
						{t('checkout.checkout_label_Shipping_Total')}
					</p>
					<p className="text-right text-lg font-semibold text-[#1A3C40] sm:text-left">
						{currencySymbol}
						{shipping}
					</p>
				</div>

				{/* MOOSAN points Redeem */}
				{applyPoints && pointsDeducted > 0 && (
					<div className="mt-2 flex w-full justify-between">
						<p className="text-lg font-semibold text-[#1A3C40]">
							{t('checkout.checkout_label_Total_Moosan_Point')}
						</p>
						<p className="text-right text-lg font-semibold text-[#1A3C40] sm:text-left">
							-{currencySymbol}
							{pointsDeducted}
						</p>
					</div>
				)}
				{/* Final Total */}
				<div className="mt-2 flex w-full justify-between">
					<p className="text-xl font-bold text-[#1A3C40]">
						{t('checkout.checkout_label_Total_Payment')}
					</p>
					<p className="text-right text-xl font-bold text-[#1A3C40] sm:text-left">
						{currencySymbol}
						{finalTotal}
					</p>
				</div>

				{/* Place Order Button */}
				<div className="mt-4 w-full">
					{userCca2 !== localeCca2 ? (
						<>
							<div className="flex w-full justify-end">
								<span className="rounded-xl border-2 border-gray-300 p-4 font-medium text-gray-700 shadow-lg">
									{t('response.switch_to_registered_country_region')}
								</span>
							</div>
						</>
					) : (
						<>
							<button
								className={`w-full rounded-lg bg-gradient-to-b from-[#417D7A] to-[#1A3C40] px-4 py-2 text-white sm:w-auto ${
									isCreatingOrder ? 'cursor-not-allowed opacity-50' : ''
								}`}
								onClick={handleCreateOrder}
								disabled={isCreatingOrder}>
								{isCreatingOrder ? (
									<FaSpinner className="animate-spin" />
								) : (
									t('checkout.checkout_button_Place_Order')
								)}
							</button>
							{createOrderError && (
								<p className="text-red-500">{tError('CHECKOUT_ORDER_FAILED')}</p>
							)}
						</>
					)}
				</div>
			</div>
		</div>
	);
}
