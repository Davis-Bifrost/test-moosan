'use client';

import {
	Circle,
	CircleCheckBig,
	LoaderCircle,
	AlertCircle,
	CircleCheck,
	CircleX,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { QRCodeSVG } from 'qrcode.react';
import React, { JSX, useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';

import { handleAfterPayment } from './AfterPayment';

import ServerResponseError from '@/app/[locale]/(user)/_components/ServerResponseError';
import TransactionStatus from '@/app/_lib/enums/TransactionStatus';
import { useWebSocketClient } from '@/app/_lib/hooks/useWebSocketClient';
import { cn, getCountryDetailByLocale, getCurrencySymbol } from '@/app/_lib/utils';
import { useInitiatePaymentMutation } from '@/app/_redux/services/paymentApi';
import {
	selectPaymentMethod,
	setTransactionDetails,
	startPaymentProcessing,
	// resetPaymentState,
} from '@/app/_redux/slices/PaymentSlice';

/**
 * QRPay component handles the payment process using QR code.
 * @param {object} props - The component props.
 * @param {string} props.transactionType - The type of the transaction.
 * @param {object} props.payment - The payment method details.
 * @param {string} props.status - The status of the payment method.
 * @returns {JSX.Element} The QRPay component.
 */
export default function QRPay({ transactionType, payment, status }) {
	// Get the locale and translations.
	const locale = useLocale();
	const t = useTranslations('Payment');

	// Get the payment state.
	const dispatch = useDispatch();
	const { itemId, selectedPayment, isPaymentProcessing, transactionDetails } = useSelector(
		(state) => state.payment
	);

	const isPMSelected = selectedPayment?.method === payment?.method;
	const isPMDisabled = status === 'DISABLED' || isPaymentProcessing;

	const handleSelectPaymentMethod = (payment) =>
		dispatch(selectPaymentMethod(isPMSelected ? null : payment));
	const handleStartPayment = () => dispatch(startPaymentProcessing());

	// Call the initiate payment mutation.
	const [initiatePayment, { error, isLoading }] = useInitiatePaymentMutation();

	const handlePayment = async () => {
		try {
			const payload = {
				itemId,
				transactionType,
				paymentCca2: getCountryDetailByLocale(locale)?.cca2,
				paymentMethod: selectedPayment?.method,
				paymentServiceProvider: selectedPayment?.paymentServiceProvider?.provider,
			};

			const result = await initiatePayment(payload).unwrap();
			if (result?.data?.qrcodeUrl) {
				handleStartPayment();
				dispatch(setTransactionDetails(result?.data));
			} else {
				throw new Error('UNEXPECTED_ERROR');
			}
		} catch (error) {
			console.error(error);
		}
	};

	return (
		<div className="mb-2 border-b border-b-gray-300 pb-2">
			<div
				className={cn('flex w-full cursor-pointer items-center space-x-3 py-3', {
					'cursor-default opacity-50': isPMDisabled,
				})}
				aria-disabled={isPMDisabled}
				onClick={() => !isPMDisabled && handleSelectPaymentMethod(payment)}>
				{isPMSelected ? (
					<CircleCheckBig className="text-[#1A3C40]" size={16} />
				) : (
					<Circle size={16} />
				)}
				<span>{payment?.name?.[locale]}</span>
			</div>

			{isPMSelected && (
				<div className="flex min-h-24 items-center justify-center p-5">
					{!transactionDetails ? (
						<div className="space-y-3">
							<button
								className="min-w-60 rounded-md border bg-gradient-to-r from-[#417D7A] to-[#1A3C40] px-5 py-2.5 text-center text-white hover:opacity-95 disabled:opacity-50"
								disabled={isLoading}
								onClick={() => handlePayment()}>
								{!isLoading ? (
									<span>{t('qr_pay.continue_button')}</span>
								) : (
									<LoaderCircle className="mx-auto animate-spin" />
								)}
							</button>

							{error ? (
								<div className="flex items-center text-red-500">
									<AlertCircle className="mr-2 h-4 w-4" />
									<span className="text-sm">
										<ServerResponseError message={error?.data?.message} />
									</span>
								</div>
							) : null}
						</div>
					) : (
						<div className="min-h-[320px] w-full border p-5 md:px-16 md:py-10">
							<QRPayWithQRCode transactionType={transactionType} />
						</div>
					)}
				</div>
			)}
		</div>
	);
}

const QRPayWithQRCode = ({ transactionType }) => {
	const t = useTranslations('Payment');
	const router = useRouter();
	const dispatch = useDispatch();

	// Get the currency symbol.
	const currencies = getCurrencySymbol();

	// Get the transaction details.
	const { transactionDetails } = useSelector((state) => state.payment);

	// Connect to the WebSocket server.
	const { receivedMessage: paymentResult } = useWebSocketClient(
		`${process.env.NEXT_PUBLIC_WS_BASE_URL}${transactionDetails?.wsUrl}`
	);

	// Set the transaction status.
	const [transactionStatus, setTransactionStatus] = useState(null);

	useEffect(() => {
		if (paymentResult?.data) {
			const transactionStatus = paymentResult?.data?.transactionStatus;
			setTransactionStatus(transactionStatus);

			// Set time interval 3 sec if the transaction is completed.
			if (transactionStatus === TransactionStatus.COMPLETED) {
				setTimeout(() => {
					handleAfterPayment(dispatch, router, transactionType);
				}, 3000);
			}
		}
	}, [dispatch, paymentResult, router, transactionType]);

	return (
		<div className="relative">
			<h3 className="mb-5 text-xl font-medium">{t('qr_pay.title')}</h3>

			<div className="grid grid-flow-row gap-10 md:auto-cols-min md:grid-flow-col">
				<div className="flex h-40 w-40 items-center justify-center overflow-hidden rounded-lg border">
					{transactionDetails?.qrcodeUrl ? (
						<div className="relative">
							<QRCodeSVG
								value={transactionDetails?.qrcodeUrl}
								size={158}
								level={'H'}
								marginSize={2}
							/>

							{transactionStatus ? (
								<div className="absolute inset-0 flex h-full w-full items-center justify-center bg-white bg-opacity-90">
									{transactionStatus === TransactionStatus.COMPLETED ? (
										<div className="relative space-y-2 text-center">
											<CircleCheck
												size={56}
												className="mx-auto text-green-600"
											/>
											<div className="text-sm">{t('status.completed')}</div>
										</div>
									) : null}

									{transactionStatus === TransactionStatus.FAILED ? (
										<div className="relative space-y-2 text-center">
											<CircleX size={56} className="mx-auto text-red-600" />
											<div className="text-sm">{t('status.failed')}</div>
										</div>
									) : null}
								</div>
							) : null}
						</div>
					) : (
						'null'
					)}
				</div>

				<div className="flex items-end overflow-hidden md:h-40 md:min-w-96">
					<div className="pb-1">
						<div className="mb-5 text-2xl font-medium">
							{t('qr_pay.payment_amount', {
								value: `${currencies[transactionDetails?.transaction?.settleCurrency]}${transactionDetails?.transaction?.settleAmount}`,
							})}
						</div>

						<div className="flex w-full items-center space-x-1 text-sm">
							<Image
								src={'/icons/wechat-pay.svg'}
								alt="wechat icon"
								width={16}
								height={16}
								// fill={true}
								// loading="lazy"
								priority={true}
								// placeholder="blur"
								draggable={false}
							/>

							<Image
								src={'/icons/alipay.svg'}
								alt="wechat icon"
								width={16}
								height={16}
								// fill={true}
								// loading="lazy"
								priority={true}
								// placeholder="blur"
								draggable={false}
							/>

							<span className="break-words">{t('qr_pay.payment_channel')}</span>
						</div>

						<span className="break-words text-xs">
							{t.rich('qr_pay.payment_terms', {
								link1: (chunks) => (
									<Link href={'/'} className="font-medium text-[#1AAD19]">
										{chunks}
									</Link>
								),
							})}
						</span>
					</div>
				</div>
			</div>
		</div>
	);
};
