'use client';

import { CircleCheck, CircleX } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { QRCodeSVG } from 'qrcode.react';
import React, { JSX, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { handleAfterPayment } from '@/app/[locale]/(user)/_components/Payment/AfterPayment';
import TransactionStatus from '@/app/_lib/enums/TransactionStatus';
import { useWebSocketClient } from '@/app/_lib/hooks/useWebSocketClient';
import { getCurrencySymbol } from '@/app/_lib/utils';

/**
 * Component for displaying QR code payment.
 * @param {object} props - Component props.
 * @param {object} props.transactionDetails - Details of the transaction.
 * @returns {JSX.Element} The QRPayWithQRCode component.
 */
export default function QRPayWithQRCode({ transactionDetails }) {
	const t = useTranslations('Payment');
	const router = useRouter();
	const dispatch = useDispatch();

	// Get the currency symbol.
	const currencies = getCurrencySymbol();

	// Get the transaction details.
	const transactionType = transactionDetails?.transaction?.type;
	const settleCurrency = transactionDetails?.transaction?.settleCurrency;
	const settleAmount = transactionDetails?.transaction?.settleAmount;
	const qrCodeUrl = transactionDetails?.qrcodeUrl;
	const wsUrl = `${process.env.NEXT_PUBLIC_WS_BASE_URL}${transactionDetails?.wsUrl}`;

	// Connect to the WebSocket server.
	const { receivedMessage: paymentResult } = useWebSocketClient(wsUrl);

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
					{qrCodeUrl ? (
						<div className="relative">
							<QRCodeSVG value={qrCodeUrl} size={158} level={'H'} marginSize={2} />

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
								value: `${currencies[settleCurrency]}${settleAmount}`,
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
}
