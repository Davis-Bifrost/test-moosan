import { Circle, CircleCheckBig } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useTranslations } from 'next-intl';
import React, { useEffect } from 'react';

import TransactionType from '@/app/_lib/enums/TransactionType';
import { cn, getCountryDetailByLocale } from '@/app/_lib/utils';
import { useGetPaymentMethodsQuery } from '@/app/_redux/services/paymentApi';
/**
 *
 * @param root0
 * @param root0.selectedPayment
 * @param root0.handlePaymentClick
 * @param root0.t
 * @param root0.locale
 * @param root0.applyPoints
 * @param root0.finalTotal
 */
export default function PaymentSection({
	selectedPayment,
	handlePaymentClick,
	t,
	locale,
	applyPoints,
	finalTotal,
}) {
	const tPurchase = useTranslations('PurchasePage');
	const session = useSession();
	const userCca2 = session?.data?.cca2;
	const country = getCountryDetailByLocale(locale);
	const localeCca2 = country?.cca2;
	const transactionType = TransactionType.ORDER_PAYMENT;
	const {
		data: paymentMethodsData,
		error,
		isLoading,
	} = useGetPaymentMethodsQuery({ locale, transactionType });

	// Define a mapping for payment method labels and additional properties if needed
	const paymentMethodConfig = {
		MOOSAN_PAY: { label: tPurchase('payment_method_label_moosan') },
		QR_PAY: { label: tPurchase('payment_method_label_QR') },
		// Add additional payment methods here as needed
	};

	// Check if payment selection is needed
	const shouldDisablePayments = applyPoints && finalTotal === 0;

	// Clear selected payment if applyPoints is enabled and finalTotal is 0
	useEffect(() => {
		if (shouldDisablePayments && selectedPayment) {
			handlePaymentClick(null); // Deselect payment if it becomes unnecessary
		}
	}, [shouldDisablePayments, selectedPayment, handlePaymentClick]);

	// return (
	// 	<>
	// 		<div className="my-8 flex w-full justify-center">
	// 			<div className="flex flex-col items-start">
	// 				<div className="mb-4 flex items-center">
	// 					<p className="mr-4 text-lg font-semibold text-gray-700">
	// 						{t('checkout.checkout_label_Payment_Method')}
	// 					</p>
	// 					{/* Payment Method Selection */}
	// 					{paymentMethods?.data?.map((payment, index) => {
	// 						const { status, method } = payment;
	// 						const config = paymentMethodConfig[method]; // Get the config for the current method

	// 						// Skip rendering if status is not active or if the method has no config
	// 						if (status !== 'ACTIVE' || !config) {
	// 							return null;
	// 						}

	// 						const isSelected = selectedPayment?.method === method;
	// 						const buttonClass = shouldDisablePayments
	// 							? 'bg-gray-300 text-gray-500 cursor-not-allowed'
	// 							: isSelected
	// 								? 'bg-[#1A3C40] text-white'
	// 								: 'bg-[#D9D9D9] text-[#1A3C40]';

	// 						return (
	// 							<button
	// 								key={index}
	// 								onClick={() =>
	// 									!shouldDisablePayments && handlePaymentClick(payment)
	// 								}
	// 								className={`mr-4 rounded-lg px-4 py-2 ${buttonClass}`}
	// 								disabled={shouldDisablePayments} // Disable button if no payment is needed
	// 							>
	// 								{config.label}
	// 							</button>
	// 						);
	// 					})}
	// 				</div>
	// 				{/* Message if no payment is required */}
	// 				{/* {shouldDisablePayments && (
	// 					<p className="text-sm text-gray-500">{t('checkout.no_payment_needed')}</p>
	// 				)} */}
	// 			</div>
	// 		</div>
	// 	</>
	// );
	return (
		<>
			<div className="my-8 flex w-full justify-center">
				<div className="flex flex-col items-start">
					<div className="mb-4 flex items-center">
						<p className="mr-4 text-lg font-semibold text-gray-700">
							{t('checkout.checkout_label_Payment_Method')}
						</p>
						{/* Payment Method Selection */}
						{/* {paymentMethods?.data?.length > 0 ? (
							paymentMethods.data.map((payment, index) => {
								const { status, method } = payment;
								const config = paymentMethodConfig[method]; // Get the config for the current method

								// Skip rendering if status is not active or if the method has no config
								if (status !== 'ACTIVE' || !config) {
									return null;
								}

								const isSelected = selectedPayment?.method === method;
								const buttonClass = shouldDisablePayments
									? 'bg-gray-300 text-gray-500 cursor-not-allowed'
									: isSelected
										? 'bg-[#1A3C40] text-white'
										: 'bg-[#D9D9D9] text-[#1A3C40]';

								return (
									<button
										key={index}
										onClick={() =>
											!shouldDisablePayments && handlePaymentClick(payment)
										}
										className={`mr-4 rounded-lg px-4 py-2 ${buttonClass}`}
										disabled={shouldDisablePayments} // Disable button if no payment is needed
									>
										{config.label}
									</button>
								);
							})
						) : (
							<p className="text-sm text-gray-500">
								{t('checkout.no_payment_methods_available')}
							</p>
						)} */}

						{paymentMethodsData?.data?.map((item, index) => {
							const paymentMethod = item?.method;
							const isCurrentPaymentMethod =
								paymentMethod === selectedPayment?.method;

							return (
								<div key={index} className="mb-2 border-b border-b-gray-300 pb-2">
									<div
										className={cn(
											'flex w-full cursor-pointer items-center space-x-3 py-3'
										)}
										onClick={() =>
											// setSelectedPaymentMethod(() =>
											// 	isCurrentPaymentMethod ? null : item
											// )
											handlePaymentClick(isCurrentPaymentMethod ? null : item)
										}>
										{isCurrentPaymentMethod ? (
											<CircleCheckBig className="text-[#1A3C40]" size={16} />
										) : (
											<Circle size={16} />
										)}
										<span>{item?.name?.[locale]}</span>
									</div>
								</div>
							);
						})}
					</div>
				</div>
			</div>
		</>
	);
}
