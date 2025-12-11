'use client';
import { yupResolver } from '@hookform/resolvers/yup';
import { useTranslations } from 'next-intl';
import React, { JSX, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';

import NewPasswordForm from './NewPasswordForm';

import PhoneNumberInput from '@/app/[locale]/(authentication)/_components/PhoneNumberInput';
import VerificationCodeInput from '@/app/[locale]/(authentication)/_components/VerificationCodeInput';
import { DangerAlert } from '@/app/_components/Alerts';
import { SubmitButton } from '@/app/_components/Buttons';
import { forgotPasswordSchema } from '@/app/_lib/validation/authSchema';
import {
	useGetForgotPasswordOTPMutation,
	useVerifyForgotPasswordOTPMutation,
} from '@/app/_redux/services/authApi';
import { setPhoneNumber } from '@/app/_redux/slices/PhoneNumberSlice';

/**
 * Renders the forgot password form.
 * @returns {JSX.Element} - The rendered component.
 */
export default function ForgotPasswordForm() {
	const t = useTranslations('AuthenticationPage');
	const [resetNewPassword, setResetNewPassword] = useState(false);
	const dispatch = useDispatch();

	// Forgot password form validation
	const {
		register,
		control,
		handleSubmit,
		watch,
		formState: { errors },
	} = useForm({
		resolver: yupResolver(forgotPasswordSchema(t)),
	});

	// Handle get verification code
	const [getForgotPasswordOTP, { isLoading, isSuccess }] = useGetForgotPasswordOTPMutation();

	const handleForgotPassword = async (data) => {
		try {
			await getForgotPasswordOTP(data).unwrap();
		} catch (error) {
			setErrorQuery(error);
		}
	};

	// Validate verification code
	const verificationCode = watch('verificationCode');
	const [errorQuery, setErrorQuery] = useState(null);

	const [
		verifyForgotPasswordOTP,
		{ error: verifyForgotPasswordOTPError, isLoading: verifyForgotPasswordOTPIsLoading },
	] = useVerifyForgotPasswordOTPMutation();

	const handleVerifyOTP = async (data) => {
		try {
			const result = await verifyForgotPasswordOTP(data).unwrap();
			if (result) {
				dispatch(
					setPhoneNumber({
						dialCode: data.dialCode,
						phoneNumber: data.phoneNumber,
					})
				);
				setResetNewPassword(true);
			} else {
				setErrorQuery(verifyForgotPasswordOTPError?.message);
			}
		} catch (error) {
			setErrorQuery(error.message || error);
		}
	};

	return (
		<div className="relative">
			{!resetNewPassword ? (
				<div>
					<h1 className="text-4xl font-bold">{t('forgot_password.title')}</h1>
					<h2 className="mt-2">{t('forgot_password.description')}</h2>

					<div className="relative mt-12 space-y-5">
						<form>
							<div className="relative space-y-5">
								<PhoneNumberInput
									register={register}
									control={control}
									errors={errors}
								/>

								<VerificationCodeInput
									register={register}
									errors={register}
									handleGetVerificationCode={handleSubmit(handleForgotPassword)}
									isLoading={isLoading}
									isSuccess={isSuccess}
								/>

								<div className="pt-3">
									<SubmitButton
										className="w-full"
										isDisabled={!verificationCode}
										isLoading={verifyForgotPasswordOTPIsLoading}
										onClick={handleSubmit(handleVerifyOTP)}
										buttonText={t('forgot_password.button')}
									/>
								</div>

								{errorQuery && (
									<DangerAlert className="mt-3" message={errorQuery} />
								)}
							</div>
						</form>
					</div>
				</div>
			) : (
				<NewPasswordForm />
			)}
		</div>
	);
}
