'use client';
import { yupResolver } from '@hookform/resolvers/yup';
import { useTranslations } from 'next-intl';
import React, { JSX } from 'react';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';

import PasswordInput from '../../_components/PasswordInput';

import { DangerAlert } from '@/app/_components/Alerts';
import { SubmitButton } from '@/app/_components/Buttons';
import { useRouter } from '@/app/_i18n/routing';
import {
	confirmPassword,
	newPassword,
	resetForgotPasswordSchema,
} from '@/app/_lib/validation/authSchema';
import { useForgotPasswordMutation } from '@/app/_redux/services/authApi';
import { phoneNumberSlice } from '@/app/_redux/slices/PhoneNumberSlice';

/**
 * NewPasswordForm component.
 * @returns {JSX.Element} The rendered component.
 */
export default function NewPasswordForm() {
	const t = useTranslations('AuthenticationPage');
	const router = useRouter();
	const phoneNumberState = useSelector((state) => state[phoneNumberSlice.name]);

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm({ resolver: yupResolver(resetForgotPasswordSchema(t)) });

	// Handle user reset password
	const [
		userResetPassword,
		{ error: userResetPasswordError, isLoading: userResetPasswordIsLoading },
	] = useForgotPasswordMutation();

	const handleUserResetPassword = async (data) => {
		const mappedData = {
			dialCode: phoneNumberState.dialCode,
			phoneNumber: phoneNumberState.phoneNumber,
			password: data.newPassword,
		};
		try {
			const result = await userResetPassword(mappedData).unwrap();
			if (result) {
				router.push('/login');
			}
		} catch (error) {
			throw new Error(error);
		}
	};

	return (
		<div className="relative">
			<h1 className="text-4xl font-bold">{t('forgot_password.create_new_password.title')}</h1>
			<h2 className="mt-2">{t('forgot_password.create_new_password.description')}</h2>

			<div className="relative mt-12 space-y-5">
				<form>
					<div className="relative space-y-5">
						<PasswordInput
							label={t('password.new_password')}
							register={register}
							registerName={newPassword}
							errors={errors}
							showValidationHint={true}
						/>

						<PasswordInput
							label={t('password.confirm_password')}
							register={register}
							registerName={confirmPassword}
							errors={errors}
						/>

						<div className="pt-3">
							<SubmitButton
								className="w-full"
								isLoading={userResetPasswordIsLoading}
								onClick={handleSubmit(handleUserResetPassword)}
								buttonText={t('forgot_password.create_new_password.button')}
							/>
						</div>

						<DangerAlert error={userResetPasswordError} />
					</div>
				</form>
			</div>
		</div>
	);
}
