'use client';
import { LoaderCircle, TriangleAlert, Circle, CircleCheckBig } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { useLocale, useTranslations } from 'next-intl';
import React, { JSX, useState } from 'react';

import { SubmitButton } from '@/app/_components/Buttons';
import { cn, getCountryDetailByLocale } from '@/app/_lib/utils';
import {
	useGetPaymentMethodsQuery,
	useInitiatePaymentMutation,
} from '@/app/_redux/services/paymentApi';

/**
 * Component to render a list of payment methods based on the transaction type.
 * @param {object} props - The component props.
 * @param {string} props.itemId - The ID of the item.
 * @param {string} props.transactionType - The type of the transaction.
 * @returns {JSX.Element} The rendered component.
 */
export default function PaymentMethodList({ itemId, transactionType }) {
	const router = useRouter();
	const locale = useLocale();
	const t = useTranslations('Payment');

	const { data } = useSession();
	const userCca2 = data?.cca2;

	// Get payment methods query.
	const {
		data: paymentMethodsData,
		error: paymentMethodsError,
		isLoading: paymentMethodsLoading,
	} = useGetPaymentMethodsQuery({ locale, transactionType });

	const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(null);

	// Call the initiate payment mutation.
	const [initiatePayment, { error: initiatePaymentError, isLoading: initiatePaymentLoading }] =
		useInitiatePaymentMutation();

	const handlePayment = async () => {
		try {
			const payload = {
				itemId,
				transactionType,
				paymentCca2: getCountryDetailByLocale(locale)?.cca2,
				paymentMethod: selectedPaymentMethod?.method,
				paymentServiceProvider: selectedPaymentMethod?.provider,
			};

			const result = await initiatePayment(payload).unwrap();

			let redirectUrl = result?.data?.redirectUrl;
			// return;
			if (redirectUrl) {
				if (data?.paymentServiceProvider === 'HMPAY') {
					redirectUrl = `${process.env.NEXT_PUBLIC_SITE_URL}${redirectUrl}`;
				}
				router.push(redirectUrl);
			} else {
				throw new Error('UNEXPECTED_ERROR');
			}
		} catch (error) {
			console.error(error);
		}
	};

	if (paymentMethodsLoading || !userCca2) return <Loading />;
	if (paymentMethodsError) return <ErrorHandler error={paymentMethodsError} t={t} />;

	return (
		<div className="relative">
			<h2 className="mb-10 text-2xl font-semibold">{t('title')}</h2>

			<div className="relative">
				<div className="space-y-3">
					{paymentMethodsData?.data?.map((item, index) => {
						const paymentMethod = item?.method;
						const isCurrentPaymentMethod =
							paymentMethod === selectedPaymentMethod?.method;

						return (
							<div key={index} className="mb-2 border-b border-b-gray-300 pb-2">
								<div
									className={cn(
										'flex w-full cursor-pointer items-center space-x-3 py-3'
									)}
									onClick={() =>
										setSelectedPaymentMethod(() =>
											isCurrentPaymentMethod ? null : item
										)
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

				<div className="mt-6 w-full space-y-3">
					<div className="flex justify-end">
						<SubmitButton
							isLoading={initiatePaymentLoading}
							isDisabled={!selectedPaymentMethod}
							onClick={() => handlePayment()}
							buttonText={t('moosan_pay.pay_button')}
						/>
					</div>

					{initiatePaymentError && (
						<span className="flex justify-end text-red-600">
							{initiatePaymentError?.data?.message}
						</span>
					)}
				</div>
			</div>
		</div>
	);
}

const Loading = () => {
	return (
		<div className="relative w-full px-10 py-20">
			<LoaderCircle size={40} className="mx-auto animate-spin" />
		</div>
	);
};

const Error = ({ message }) => {
	return (
		<div className="relative w-full space-y-5 px-10 py-40">
			<TriangleAlert size={40} className="mx-auto text-red-600" />
			<div className="mx-auto max-w-80 text-center">{message}</div>
		</div>
	);
};

const ErrorHandler = ({ error, t }) => {
	const errorMessage = error?.data?.message;
	if (errorMessage === 'INVALID_PAYMENT_COUNTRY') {
		return (
			<div className="relative flex select-none items-center justify-center overflow-hidden rounded-md border p-10">
				<div className="w-full truncate text-wrap text-center text-sm">
					{t('response.switch_to_registered_country_region')}
				</div>
			</div>
		);
	}
	if (errorMessage === 'NO_PAYMENT_METHODS_AVAILABLE') {
		return (
			<div
				className="rounded-lg border border-yellow-200 bg-yellow-100 p-4 text-sm text-yellow-800"
				role="alert">
				{t('no_payment_methods_available')}
			</div>
		);
	}
	return <Error message={errorMessage} />;
};
