'use client';
import { LoaderCircle, TriangleAlert } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useLocale, useTranslations } from 'next-intl';
import React, { JSX } from 'react';

import MoosanPay from './MoosanPay';
import QRPay from './QRPay';

import PaymentMethods from '@/app/_lib/enums/PaymentMethods';
// import { getCountryDetailByLocale } from '@/app/_lib/utils';
import { useGetPaymentMethodsQuery } from '@/app/_redux/services/paymentApi';

/**
 * ProceedPayment component handles the payment process for a given item and transaction type.
 * @param {object} props - The component props.
 * @param {string} props.transactionType - The transaction type.
 * @returns {JSX.Element} The rendered component.
 */
export default function SelectPaymentMethod({ transactionType }) {
	const locale = useLocale();
	const t = useTranslations('Payment');

	const { data } = useSession();
	const userCca2 = data?.cca2;

	// Get payment methods query.
	const {
		data: paymentMethods,
		error,
		isLoading,
	} = useGetPaymentMethodsQuery({ locale, transactionType });

	if (isLoading || !userCca2) return <Loading />;
	if (error) return <ErrorHandler error={error} t={t} />;

	return (
		<div className="relative">
			<h2 className="mb-10 text-2xl font-semibold">{t('title')}</h2>

			<div className="relative">
				<div className="space-y-3">
					{paymentMethods?.data?.map((payment, index) => {
						if (!['ACTIVE', 'DISABLED'].includes(payment?.status)) return null;

						switch (payment?.method) {
							case PaymentMethods.CREDIT_DEBIT_CARD:
								break;
							case PaymentMethods.MOOSAN_PAY:
								return (
									<MoosanPay
										key={index}
										transactionType={transactionType}
										payment={payment}
										status={status}
									/>
								);
							case PaymentMethods.QR_PAY:
								return (
									<QRPay
										key={index}
										transactionType={transactionType}
										payment={payment}
										status={status}
									/>
								);
							default:
								return null;
						}
					})}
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
