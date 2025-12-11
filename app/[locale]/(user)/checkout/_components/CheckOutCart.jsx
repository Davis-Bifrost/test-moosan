'use client';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import React, { useState, useEffect } from 'react';
import { FaSpinner } from 'react-icons/fa';

import CheckoutItem from './CheckOutItem';
import PaymentSection from './PaymentSection';
import PointSection from './PointSection';
import ShippingSection from './ShippingSection';
import SubtotalSection from './SubtotalSection';
import TotalSection from './TotalSection';

import PaymentMethods from '@/app/_lib/enums/PaymentMethods';
import { getCountryDetailByLocale } from '@/app/_lib/utils';
import {
	useGetCartQuery,
	useGetCheckoutCartItemsQuery,
	useGetShippingOptionsQuery,
	useLazyGetCartTotalsQuery,
} from '@/app/_redux/services/cartApi';
import { useCreateOrderMutation } from '@/app/_redux/services/purchaseApi';
import { useGetUserSubscriptionPlanQuery } from '@/app/_redux/services/subscriptionApi';
import { useGetUserWalletBalanceQuery } from '@/app/_redux/services/walletApi';

/**
 * Renders the CheckoutCart component, managing cart items, totals, and order processing.
 * @param {object} param0 - The component props.
 * @param {object} param0.selectedAddress - The selected address for the order.
 * @returns {React.ReactElement} The rendered CheckoutCart component.
 */
export default function CheckoutCart({ selectedAddress }) {
	const t = useTranslations('MallPage');
	const tError = useTranslations('Error');
	const locale = useLocale();
	const country = getCountryDetailByLocale(locale);
	const router = useRouter();
	const cca2 = country?.cca2;

	// useState
	const [selectedPayment, setSelectedPayment] = useState(null);
	const [selectedShippingOptionId, setSelectedShippingOptionId] = useState(null);

	const [applyPoints, setApplyPoints] = useState(false);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [totals, setTotals] = useState({
		symbol: '',
		totalMemberPrice: '',
		totalNonMemberPrice: '',
		selectedTotal: '',
		tax: '',
		shipping: '',
		pointsDeducted: '',
		finalTotal: '',
		finalTotalForCalculation: 0,
	});

	const [modal, setModal] = useState({
		isVisible: false,
		message: '',
		buttons: [],
	});
	// API
	const {
		data: checkoutData,
		isLoading: isLoadingCartItems,
		error: isErrorCartItems,
	} = useGetCheckoutCartItemsQuery(
		{ locale },
		{
			refetchOnMountOrArgChange: true, // Ensures data is re-fetched when component mounts
			refetchOnReconnect: true, // Refetch if the app reconnects
		}
	);
	const [fetchCartTotals, { data: totalsData }] = useLazyGetCartTotalsQuery();
	const { refetch: refetchCart } = useGetCartQuery({ limit: 5, offset: 0, locale: locale });
	const { data: isMember } = useGetUserSubscriptionPlanQuery();
	const { data: wallet, refetch: refetchWallet } = useGetUserWalletBalanceQuery();
	const walletBalance = wallet?.walletBalance || 0;
	const [createOrder, { isLoading: isCreatingOrder, error: createOrderError }] =
		useCreateOrderMutation();
	const { data: shippingOptions } = useGetShippingOptionsQuery({ locale });

	// useEffect
	useEffect(() => {
		if (isErrorCartItems) {
			router.push('/');
		}
		if (!isLoadingCartItems && checkoutData?.cartItems.length === 0) {
			// Redirect if checkoutData is empty
			router.push('/purchase'); // Replace '/another-page' with your target route
		}
	}, [checkoutData, isLoadingCartItems, isErrorCartItems, router]);

	useEffect(() => {
		fetchCartTotals({ applyPoints, includeShipping: selectedShippingOptionId, locale });
	}, [applyPoints, fetchCartTotals, locale, selectedShippingOptionId]);

	useEffect(() => {
		if (totalsData) {
			setTotals({
				symbol: totalsData.display.symbol,
				totalMemberPrice: totalsData.display.totalMemberPrice,
				totalNonMemberPrice: totalsData.display.totalNonMemberPrice,
				subtotalProductPrice: totalsData.subtotalProductPrice,
				selectedTotal: totalsData.selectedCount,
				tax: totalsData.display.tax,
				shipping: totalsData.display.shipping,
				pointsDeducted: totalsData.display.points,
				finalTotal: totalsData.display.finalTotal,
				finalTotalForCalculation: totalsData.finalTotal,
			});
		}
	}, [totalsData]);

	useEffect(() => {
		if (shippingOptions && shippingOptions.length > 0 && !selectedShippingOptionId) {
			setSelectedShippingOptionId(shippingOptions[0].shippingOptionId);
		}
	}, [shippingOptions, selectedShippingOptionId]);

	// Function
	const handlePaymentClick = (payment) => {
		setSelectedPayment((prevSelected) =>
			payment && prevSelected?.method === payment.method ? null : payment
		);
	};
	const getModalButtons = (type) => {
		switch (type) {
			case 'missingPaymentMethod':
				return [closeButton(closeModal, t)];
			case 'missingAddress':
				return [closeButton(closeModal, t)];
			case 'refreshRequired':
				return [refreshButton(closeModal, t)];
			default:
				return [closeButton(closeModal, t)];
		}
	};
	const closeModal = () => setModal((prev) => ({ ...prev, isVisible: false }));

	const handleCreateOrder = async () => {
		setIsSubmitting(true);
		try {
			// Validate the payment method selection
			if (
				(!applyPoints && !selectedPayment) ||
				(applyPoints && totals.finalTotalForCalculation > 0 && !selectedPayment)
			) {
				setModal({
					isVisible: true,
					message: 'response.select_payment_method',
					buttons: getModalButtons('missingPaymentMethod'),
				});
				return;
			}
			if (!selectedAddress) {
				setModal({
					isVisible: true,
					message: 'response.select_address',
					buttons: getModalButtons('missingAddress'),
				});

				return;
			}

			const orderItems = generateOrderItems(checkoutData.cartItems);

			// Prepare the order data
			const orderData = {
				addressId: selectedAddress.addressId,
				orderItems,
				applyPoints,
				includeShipping: selectedShippingOptionId,
			};

			// Determine the payment method
			// if user use points to pay, the payment method will be MOOSAN_PAY
			if (!applyPoints || (applyPoints && totals.finalTotalForCalculation > 0)) {
				// Use the selected payment method
				orderData.paymentCCA2 = cca2;
				orderData.paymentMethod = selectedPayment.method;
				orderData.paymentServiceProvider = selectedPayment.provider;
			} else if (applyPoints && totals.finalTotalForCalculation === 0) {
				// Assign MOOSAN_PAY as the payment method directly
				orderData.paymentCCA2 = cca2;
				orderData.paymentMethod = PaymentMethods.MOOSAN_PAY;
				orderData.paymentServiceProvider = '';
			}

			const response = await createOrder({ data: orderData, locale }).unwrap();
			refetchCart();
			refetchWallet();

			let redirectUrl = response?.redirectUrl;
			// return;
			if (redirectUrl) {
				if (response?.paymentServiceProvider === 'HMPAY') {
					redirectUrl = `${process.env.NEXT_PUBLIC_SITE_URL}${redirectUrl}`;
				}
				router.push(redirectUrl);
			} else {
				throw new Error('UNEXPECTED_ERROR');
			}
		} catch (err) {
			console.error('Failed to create order:', err);
			if (err.message === 'refresh_required_checkout') {
				setModal({
					isVisible: true,
					message: 'response.refresh_required_checkout',
					buttons: getModalButtons('refreshRequired'),
				});
			}
		} finally {
			setIsSubmitting(false); // Hide overlay after order creation
		}
	};

	const handleShippingSelection = (shippingOptionId) => {
		setSelectedShippingOptionId(shippingOptionId);
		// Potentially re-fetch cart totals or do other logic here
	};
	return (
		<>
			{isSubmitting && <FullScreenLoadingOverlay />}
			<div className="mt-4 rounded-lg bg-white p-4">
				<h3 className="m-3 font-bold text-[#1A3C40] sm:text-xl">
					{t('checkout.checkout_title_Products_Ordered')}{' '}
					{`(${totals.selectedTotal} ${t('checkout.checkout_label_items')})`}
				</h3>
				{/* Header */}
				<div className="hidden items-center justify-between pb-2 font-semibold sm:flex">
					<div className="w-2/6"></div>
					<div className="w-1/6 text-center"></div>
					<div className="w-1/12 text-center text-[#84818A]">
						{t('checkout.checkout_label_Unit_Price')}
					</div>
					<div className="w-1/12 text-center text-[#84818A]">
						{t('checkout.checkout_label_Quantity')}
					</div>
					<div className="w-1/12 text-center text-[#84818A]">
						{t('checkout.checkout_label_Item_Subtotal')}
					</div>
				</div>

				{isLoadingCartItems ? (
					<Loading />
				) : (
					<>
						{/* Render all checkout items without infinite scroll */}
						{checkoutData?.cartItems.map((item) => (
							<CheckoutItem
								key={item.cartItemId}
								item={item}
								isMember={isMember}
								locale={locale}
								t={t}
							/>
						))}

						<div className="mt-4 w-full border-t-4 border-gray-200"></div>

						{/* Subtotal Section */}
						<SubtotalSection
							currencySymbol={totals.symbol}
							totalNonMemberPrice={totals.totalNonMemberPrice}
							totalMemberPrice={totals.totalMemberPrice}
							isMember={isMember}
							t={t}
						/>
						{/* Point section toggle */}

						<PointSection
							walletBalance={walletBalance}
							applyPoints={applyPoints}
							setApplyPoints={setApplyPoints}
							t={t}
							currencySymbol={totals.symbol}
							finalTotal={totals.subtotalProductPrice}
							points={totals.pointsDeducted}
						/>
						<div className="mt-4 w-full border-t-4 border-gray-200"></div>
						{/* Shipping section */}
						<ShippingSection
							t={t}
							shipping={totals.shipping}
							currencySymbol={totals.symbol}
							shippingOptions={shippingOptions}
							selectedShippingOptionId={selectedShippingOptionId}
							handleShippingSelection={handleShippingSelection}
							locale={locale}
						/>

						<div className="mt-4 w-full border-t-4 border-dotted border-gray-200"></div>
						{/* Payment Section */}
						<PaymentSection
							selectedPayment={selectedPayment}
							handlePaymentClick={handlePaymentClick}
							t={t}
							locale={locale}
							applyPoints={applyPoints}
							finalTotal={totals.finalTotalForCalculation}
						/>

						<div className="mt-4 w-full border-t-4 border-gray-200"></div>

						{/* Total Section */}
						<TotalSection
							currencySymbol={totals.symbol}
							totalNonMemberPrice={totals.totalNonMemberPrice}
							totalMemberPrice={totals.totalMemberPrice}
							applyPoints={applyPoints}
							pointsDeducted={totals.pointsDeducted}
							tax={totals.tax}
							shipping={totals.shipping}
							isCreatingOrder={isCreatingOrder}
							handleCreateOrder={handleCreateOrder}
							t={t}
							createOrderError={createOrderError}
							tError={tError}
							isMember={isMember}
							finalTotal={totals.finalTotal}
							selectedPayment={selectedPayment}
						/>

						<div className="mt-4 w-full border-t-4 border-gray-200"></div>
					</>
				)}
			</div>

			<MessageModel
				t={t}
				isVisible={modal.isVisible}
				message={modal.message}
				onClose={closeModal}
				buttons={modal.buttons}
			/>
		</>
	);
}

const Loading = () => {
	return (
		<div className="text-dark-green flex justify-center py-8">
			<FaSpinner className="animate-spin" size={20} />
		</div>
	);
};

// Button
const closeButton = (onClose, t) => ({
	label: t('response.close_button'),
	onClick: onClose,
	className: 'bg-[#417D7A] text-white',
});

const refreshButton = (onClose, t) => ({
	label: t('response.refresh_button'),
	onClick: () => {
		onClose();
		setTimeout(() => {
			window.location.reload();
		}, 100);
	},
	className: 'bg-[#417D7A] text-white',
});

// Message display message or errror message
const MessageModel = ({ t, isVisible, message, buttons = [] }) => {
	if (!isVisible) return null;

	return (
		<div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
			<div className="mx-auto min-w-[300px] max-w-md rounded-lg bg-white p-6">
				{' '}
				{/* Tailwind class */}
				<p className="text-center">{t(`${message}`)}</p>
				<div className="mt-4 flex justify-center space-x-4">
					{buttons.map((button, index) => (
						<button
							key={index}
							onClick={button.onClick}
							className={`rounded px-4 py-2 ${button.className}`}>
							{button.label}
						</button>
					))}
				</div>
			</div>
		</div>
	);
};

// Main function to format each order item
const formatOrderItem = (item) => {
	const product = item.product;
	const productVariant = item.productVariant;
	const quantity = item.quantity;
	return {
		productId: product?.productId,
		productVariantId: productVariant?.productVariantId || null,
		quantity: quantity,
	};
};

// Generate all order items by applying formatOrderItem to each cart item
const generateOrderItems = (cartItems) => cartItems.map((item) => formatOrderItem(item));

const FullScreenLoadingOverlay = () => (
	<div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
		<FaSpinner className="animate-spin text-white" size={50} />
	</div>
);
