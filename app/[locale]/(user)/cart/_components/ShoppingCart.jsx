'use client';
import { useSession } from 'next-auth/react';
import { useLocale, useTranslations } from 'next-intl';
import React, { JSX, useState } from 'react';
import { FaSpinner } from 'react-icons/fa';

import ActiveItemsList from './ActiveItemsList';
// import InactiveItemsList from './InactiveItemsList';

import { Link } from '@/app/_i18n/routing';
import { getCountryDetailByLocale, getCurrencySymbol } from '@/app/_lib/utils';
import { useGetCartQuery, useLazyGetCartTotalsQuery } from '@/app/_redux/services/cartApi';
import { useGetUserSubscriptionPlanQuery } from '@/app/_redux/services/subscriptionApi';
/**
 * Renders the shopping cart component.
 * @returns {JSX.Element} The rendered shopping cart component.
 */
export default function ShoppingCart() {
	const session = useSession();
	const userCca2 = session?.data?.cca2;

	const locale = useLocale();
	const t = useTranslations('MallPage');
	const country = getCountryDetailByLocale(locale);
	const cca2 = country?.cca2;
	const localeCurrency = country?.currency?.code;

	// useState

	const [showModal, setShowModal] = useState(false);
	const [cartItemToRemove, setCartItemToRemove] = useState(null);
	const [handleDeleteItemRef, setHandleDeleteItemRef] = useState(null);
	const [totalMemberPrice, setTotalMemberPrice] = useState(0);
	const [totalNonMemberPrice, setTotalNonMemberPrice] = useState(0);
	const [selectedTotal, setSelectedTotal] = useState(0);

	const [selectedCartItemIds, setSelectedCartItemIds] = useState([]);
	const [symbol, setSymbol] = useState('');
	// API
	const { data: isMember } = useGetUserSubscriptionPlanQuery();
	const [triggerGetCartTotals] = useLazyGetCartTotalsQuery();
	const { refetch: refetchCart } = useGetCartQuery({ limit: 5, offset: 0, locale });
	const currencySymbol = getCurrencySymbol();
	// Function
	const updateCartTotals = async () => {
		try {
			const result = await triggerGetCartTotals({ locale }).unwrap();
			setTotalMemberPrice(result.totalMemberPrice);
			setTotalNonMemberPrice(result.totalNonMemberPrice);
			setSelectedTotal(result.selectedCount);
		} catch (err) {
			console.error('Failed to fetch cart totals:', err);
		}
	};

	// Function to confirm removal
	const handleConfirmRemoval = async () => {
		if (cartItemToRemove && handleDeleteItemRef) {
			await handleDeleteItemRef(cartItemToRemove); // Use the handleDeleteItem passed from ActiveItemsList
			await updateCartTotals();
			refetchCart();
		}

		setShowModal(false);
		setCartItemToRemove(null); // Reset after confirmation
	};

	// Function to handle showing the modal
	const handleShowModal = (cartItemId) => {
		setCartItemToRemove(cartItemId);
		setShowModal(true);
	};

	// handleDeleteSelectedItems(multiple items)
	const handleDeleteSelectedItems = () => {
		if (selectedCartItemIds.length > 0) {
			setCartItemToRemove(selectedCartItemIds); // Pass the array of selected IDs
			setShowModal(true); // Show confirmation modal
		}
	};

	return (
		<>
			{/* ActiveItemsList */}
			<div className="mt-5 text-sm sm:text-base">
				{/* Product Order Part */}
				<div className="mt-4 rounded-lg bg-white p-4 pb-14 sm:p-4">
					<h3 className="m-3 font-bold text-[#1A3C40]">
						{t('cart.cart_label_shoppingCart')}
					</h3>

					{/* Active Items List */}
					<ActiveItemsList
						locale={locale}
						isMember={isMember}
						handleShowModal={handleShowModal}
						updateCartTotals={updateCartTotals}
						setTotalMemberPrice={setTotalMemberPrice}
						setTotalNonMemberPrice={setTotalNonMemberPrice}
						setSelectedTotal={setSelectedTotal}
						setHandleDeleteItemRef={setHandleDeleteItemRef}
						setSelectedCartItemIds={setSelectedCartItemIds}
					/>
				</div>
			</div>

			{/* Total Section */}

			<div className="sticky bottom-0 my-5 rounded-lg bg-white p-4 shadow-[5px_-10px_10px_-5px_rgba(0,0,0,0.2)] sm:p-6">
				<div className="flex flex-col items-start sm:flex-row sm:items-center sm:justify-between">
					{/* Delete Button */}
					<button
						disabled={selectedTotal === 0}
						onClick={handleDeleteSelectedItems}
						aria-disabled={selectedTotal === 0}
						className={`mb-4 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800 sm:mb-0 sm:w-auto sm:text-base ${
							selectedTotal === 0 ? 'cursor-not-allowed opacity-50' : ''
						}`}>
						{t('cart.cart_button_Delete')}
					</button>

					{userCca2 === cca2 ? (
						isMember ? (
							<div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-x-4 sm:space-y-0">
								{/* Total for Members */}
								<div className="flex w-full flex-row items-center justify-between sm:w-auto">
									<span className="text-sm font-semibold text-[#1A3C40] sm:text-base">
										{t('checkout.checkout_label_Total')}:
									</span>
									<span className="ml-2 text-sm font-semibold text-[#1A3C40] sm:text-base">
										{currencySymbol[localeCurrency]}
										{totalMemberPrice}
									</span>
								</div>
								{/* Checkout Button */}
								<Link href="/checkout" className="w-full sm:w-auto">
									<button
										disabled={selectedTotal === 0}
										aria-disabled={selectedTotal === 0}
										className={`w-full rounded-lg bg-gradient-to-b from-[#417D7A] to-[#1A3C40] px-4 py-2 text-sm text-white shadow-md sm:w-auto sm:text-base ${
											selectedTotal === 0
												? 'cursor-not-allowed opacity-50'
												: ''
										}`}>
										{t('checkout.checkout_button_checkout')}
									</button>
								</Link>
							</div>
						) : (
							<div className="flex w-full flex-col space-y-4 sm:w-auto sm:flex-row sm:items-center sm:justify-between sm:space-x-4 sm:space-y-0">
								{/* Member Price */}
								<div className="flex w-full flex-row items-center justify-between sm:w-auto">
									<span className="text-sm font-semibold text-[#1A3C40] sm:text-base">
										{t('checkout.checkout_label_Moosan_member_pay')}
									</span>
									<span className="ml-2 text-sm font-semibold text-[#1A3C40] sm:text-base">
										{currencySymbol[localeCurrency]}
										{totalMemberPrice}
									</span>
								</div>

								{/* Join Button */}
								<Link href="/subscription" className="w-full sm:w-auto">
									<button className="w-full rounded-lg bg-gradient-to-b from-[#417D7A] to-[#1A3C40] px-4 py-2 text-sm text-white shadow-md sm:w-auto sm:text-base">
										{t('checkout.checkout_button_Join')}
									</button>
								</Link>

								{/* Total for Non-Members */}
								<div className="flex w-full flex-row items-center justify-between sm:w-auto">
									<span className="text-sm font-semibold text-[#1A3C40] sm:text-base">
										{t('checkout.checkout_label_Total')}
									</span>
									<span className="ml-2 text-sm font-semibold text-[#1A3C40] sm:text-base">
										{currencySymbol[localeCurrency]}
										{totalNonMemberPrice}
									</span>
								</div>

								{/* Selected Items */}
								<div className="flex w-full flex-row items-center justify-between sm:w-auto">
									<span className="text-sm text-[#84818A] sm:text-base">
										{selectedTotal > 0
											? `(${selectedTotal} ${t('checkout.checkout_label_items')})`
											: `(0 ${t('checkout.checkout_label_items')})`}
									</span>
								</div>

								{/* Checkout Button */}
								<Link href="/checkout" className="w-full sm:w-auto">
									<button
										disabled={selectedTotal === 0}
										aria-disabled={selectedTotal === 0}
										className={`w-full rounded-lg bg-gradient-to-b from-[#417D7A] to-[#1A3C40] px-4 py-2 text-sm text-white shadow-md sm:w-auto sm:text-base ${
											selectedTotal === 0
												? 'cursor-not-allowed opacity-50'
												: ''
										}`}>
										{t('checkout.checkout_button_checkout')}
									</button>
								</Link>
							</div>
						)
					) : (
						<div className="flex w-full justify-end">
							<span className="rounded-xl border-2 border-zinc-300 p-4 text-center font-medium shadow-lg">
								{t('response.switch_to_registered_country_region')}
							</span>
						</div>
					)}
				</div>
			</div>

			{/* InactiveItemList */}
			{/* <div className="mt-5 text-sm sm:text-base">
				<div className="mt-4 rounded-lg bg-white p-4">
					<h3 className="m-3 font-bold text-[#1A3C40]">{t('checkout_title_3')}</h3>

					<InactiveItemsList />
				</div>
			</div> */}

			{/* Confirmation Modal  */}
			<ConfirmationModal
				show={showModal}
				onClose={() => setShowModal(false)}
				onConfirm={handleConfirmRemoval}
				t={t}
				cartItemToRemove={cartItemToRemove}
			/>
		</>
	);
}

/**
 * Renders a confirmation modal for deleting cart items.
 * @param {object} props - The props object.
 * @param {boolean} props.show - Determines whether the modal is visible.
 * @param {Function} props.onClose - Callback function triggered when the modal is closed.
 * @param {Function} props.onConfirm - Callback function triggered when the delete action is confirmed.
 * @param {Function} props.t - Translation function for internationalization.
 * @param {(object | object[])} props.cartItemToRemove - The cart item(s) to be removed; can be a single item or an array of items.
 * @returns {JSX.Element} The confirmation modal component, or null if `show` is false.
 */
const ConfirmationModal = ({ show, onClose, onConfirm, t, cartItemToRemove }) => {
	if (!show) return null;

	// Check if deleting multiple items or a single item
	const isMultiple = Array.isArray(cartItemToRemove);

	return (
		<div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50">
			<div className="rounded-lg bg-white p-4 shadow-lg">
				<h2 className="text-lg font-semibold">{t('cart.cart_label_Delete_Item')}</h2>
				<p>
					{isMultiple
						? t('cart.cart_label_Delete_multiple', { value: cartItemToRemove.length })
						: t('cart.cart_label_Delete_single')}
				</p>
				<div className="mt-4 flex justify-end space-x-2">
					<button onClick={onClose} className="rounded-lg bg-[#D9D9D9] px-4 py-2">
						{t('cart.cart_button_Cancle')}
					</button>
					<button
						onClick={onConfirm}
						className="rounded-lg bg-gradient-to-r from-[#417D7A] to-[#1A3C40] px-4 py-2 text-white">
						{t('cart.cart_button_Delete')}
					</button>
				</div>
			</div>
		</div>
	);
};

export const Loading = () => {
	return (
		<div className="text-dark-green flex justify-center py-8">
			<FaSpinner className="animate-spin" size={20} />
		</div>
	);
};
