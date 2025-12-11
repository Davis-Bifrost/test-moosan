'use client';

import { yupResolver } from '@hookform/resolvers/yup';
import { Circle, CircleCheckBig, LoaderCircle, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import React, { JSX, useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useSelector, useDispatch } from 'react-redux';

import { handleAfterPayment } from './AfterPayment';

import PinInput from '@/app/[locale]/(user)/_components/Payment/PinInput';
import ServerResponseError from '@/app/[locale]/(user)/_components/ServerResponseError';
import { SubmitButton } from '@/app/_components/Buttons';
import { PIN_LENGTH } from '@/app/_lib/constants/common';
import TransactionStatus from '@/app/_lib/enums/TransactionStatus';
import { cn, getCountryDetailByLocale } from '@/app/_lib/utils';
import { encrypt } from '@/app/_lib/utils/keyManagement';
import { currentPinSchema } from '@/app/_lib/validation/securitySchema';
import {
	useInitiatePaymentMutation,
	usePaymentWithMoosanPayMutation,
} from '@/app/_redux/services/paymentApi';
import { useGetPinStatusQuery } from '@/app/_redux/services/securityApi';
import {
	selectPaymentMethod,
	setTransactionDetails,
	startPaymentProcessing,
	resetPaymentState,
} from '@/app/_redux/slices/PaymentSlice';

/**
 * MoosanPay component handles the payment process.
 * @param {object} props - The component props.
 * @param {object} props.payment - The payment object.
 * @param {string} props.status - The status of the payment.
 * @param {string} props.transactionType - The type of the transaction.
 * @returns {JSX.Element} The rendered component.
 */
export default function MoosanPay({ transactionType, payment, status }) {
	// Get the locale and translations.
	const locale = useLocale();
	const t = useTranslations('Payment');

	// Get pin status
	const { data: pin } = useGetPinStatusQuery();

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
			if (result?.data?.isPinRequired) {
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
							{pin?.isPinEnabled ? (
								<button
									className="min-w-60 rounded-md border bg-gradient-to-r from-[#417D7A] to-[#1A3C40] px-5 py-2.5 text-center text-white hover:opacity-95 disabled:opacity-50"
									disabled={isLoading}
									onClick={() => handlePayment()}>
									{!isLoading ? (
										<span>{t('moosan_pay.continue_button')}</span>
									) : (
										<LoaderCircle className="mx-auto animate-spin" />
									)}
								</button>
							) : (
								<Link href="/account/login-and-security" className="underline">
									{t('moosan_pay.setup_pin')}
								</Link>
							)}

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
						<div className="h-[320px] w-full border px-16 py-10">
							<MoosanPayWithPin transactionType={transactionType} />
						</div>
					)}
				</div>
			)}
		</div>
	);
}

const MoosanPayWithPin = ({ transactionType }) => {
	const t = useTranslations('Payment');
	const router = useRouter();
	const dispatch = useDispatch();

	const [resetTrigger, setResetTrigger] = useState(false);
	const { transactionDetails } = useSelector((state) => state.payment);

	const {
		register,
		handleSubmit,
		setValue,
		formState: { isValid },
		reset: resetForm,
		watch,
		trigger,
	} = useForm({
		mode: 'onChange',
		resolver: yupResolver(currentPinSchema(t)),
	});

	const currentPin = watch('currentPin');
	useEffect(() => {
		if (currentPin?.length <= PIN_LENGTH) {
			trigger('currentPin');
		}
	}, [currentPin, trigger]);

	// Call the paymentWithMoosanPay mutation
	const [paymentWithMoosanPay, { error: errorMutation, isLoading, reset: resetMutation }] =
		usePaymentWithMoosanPayMutation();
	const handleVerifyPin = async (data) => {
		try {
			const encryptedPin = encrypt(data?.currentPin);
			const payload = {
				transactionRef: transactionDetails?.transaction?.transactionRef,
				pin: encryptedPin,
			};

			const result = await paymentWithMoosanPay(payload).unwrap();
			if (result?.data?.transactionStatus === TransactionStatus.COMPLETED) {
				handleAfterPayment(dispatch, router, transactionType);
			}
		} catch (error) {
			console.error(error);
		}
	};

	const handleCancelMossanPay = async () => {
		setResetTrigger((prev) => !prev);
		resetForm();
		resetMutation();
		dispatch(resetPaymentState());
		handleAfterPayment(dispatch, router, transactionType);
	};

	return (
		<div className="relative flex justify-center">
			<form>
				<div className="mb-16 space-y-3">
					<div className="space-y-1">
						<label className="text-sm">{t('moosan_pay.pin.label')}</label>
						<PinInput
							name={'currentPin'}
							register={register}
							error={null}
							setValue={setValue}
							resetTrigger={resetTrigger}
						/>
					</div>

					{errorMutation ? (
						<div className="flex items-center text-red-500">
							<AlertCircle className="mr-2 h-4 w-4" />
							<span className="text-sm">
								<ServerResponseError
									message={errorMutation?.data?.message}
									leftAttempts={errorMutation?.data?.data?.leftAttempts}
									lockedUntil={errorMutation?.data?.data?.lockedUntil}
								/>
							</span>
						</div>
					) : null}
				</div>

				<div className="w-full">
					<SubmitButton
						className={'mx-auto mb-6'}
						isLoading={isLoading}
						isDisabled={!isValid || errorMutation?.data?.data?.isLocked}
						onClick={handleSubmit(handleVerifyPin)}
						buttonText={t('moosan_pay.pay_button')}
					/>

					<button
						type="button"
						className="mx-auto mb-6 flex min-w-28 justify-center text-center text-sm underline disabled:opacity-75"
						disabled={isLoading}
						onClick={() => handleCancelMossanPay()}>
						{t('moosan_pay.cancel_button')}
					</button>
				</div>
			</form>
		</div>
	);
};
