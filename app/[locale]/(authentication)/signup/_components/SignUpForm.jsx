'use client';
import { yupResolver } from '@hookform/resolvers/yup';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { useTranslations } from 'next-intl';
import React, { JSX, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSelector, useDispatch } from 'react-redux';

import NameInput from '@/app/[locale]/(authentication)/_components/NameInput';
import PasswordInput from '@/app/[locale]/(authentication)/_components/PasswordInput';
import PhoneNumberInput from '@/app/[locale]/(authentication)/_components/PhoneNumberInput';
import ReferralCodeInput from '@/app/[locale]/(authentication)/_components/ReferralCodeInput';
import TermsAndConditionCheckbox from '@/app/[locale]/(authentication)/_components/TermsAndConditionCheckbox';
import VerificationCodeInput from '@/app/[locale]/(authentication)/_components/VerificationCodeInput';
import { DangerAlert } from '@/app/_components/Alerts';
import { SubmitButton } from '@/app/_components/Buttons';
import { REDIRECT_AUTHENTICATED_PATH } from '@/app/_lib/constants/auth';
import { password, signUpSchema, verificationCodeSchema } from '@/app/_lib/validation/authSchema';
import { useGetVerificationCodeMutation } from '@/app/_redux/services/authApi';
import { setPhoneNumber, phoneNumberSlice } from '@/app/_redux/slices/PhoneNumberSlice';

/**
 * Sign up form component.
 * @param {string} referralCode - The referral code.
 * @returns {JSX.Element} The sign up form component.
 */
export default function SignUpForm({ referralCode }) {
	const t = useTranslations('AuthenticationPage');

	const dispatch = useDispatch();
	const phoneNumberState = useSelector((state) => state[phoneNumberSlice.name]);

	// Verification code validation
	const {
		register: registerVC,
		control: controlVC,
		handleSubmit: handleSubmitVC,
		formState: { errors: errorsVC },
	} = useForm({
		resolver: yupResolver(verificationCodeSchema(t)),
		defaultValues: {
			referralCode: referralCode ?? '',
		},
	});

	// Handle get verification code
	const [
		getVerificationCodeRTKQuery,
		{
			// data: getVerificationCodeData,
			error: getVerificationCodeError,
			isLoading: getVerificationCodeIsLoading,
			isSuccess: getVerificationCodeIsSuccess,
		},
	] = useGetVerificationCodeMutation();
	const handleGetVerificationCode = async (data) => {
		dispatch(
			setPhoneNumber({
				dialCode: data.dialCode,
				phoneNumber: data.phoneNumber,
			})
		);

		await getVerificationCodeRTKQuery(data).unwrap();
	};

	// Sign up validation
	const {
		register: registerSU,
		handleSubmit: handleSubmitSU,
		formState: { errors: errorsSU },
	} = useForm({
		resolver: yupResolver(signUpSchema(t)),
	});

	// Handle user sign up
	const router = useRouter();
	const [isLoading, setIsLoading] = useState(false);
	const [signupError, setSignupError] = useState(null);

	const handleUserSignUp = async (data) => {
		setIsLoading(true);
		setSignupError(null);

		try {
			const result = await signIn('credentials', {
				redirect: false,
				callbackUrl: `${REDIRECT_AUTHENTICATED_PATH}`,
				authMethod: 'SIGNUP',
				dialCode: phoneNumberState.dialCode,
				phoneNumber: phoneNumberState.phoneNumber,
				verificationCode: data.verificationCode,
			});
			if (result.ok) {
				router.push(result.url);
			} else if (result.error) {
				throw new Error(result.error);
			}
		} catch (error) {
			setSignupError(error.message);
			setIsLoading(false);
		}
	};

	return (
		<div className="relative">
			<h1 className="text-4xl font-bold">{t('signup.title')}</h1>

			<div className="relative mt-12 space-y-5">
				<button
					className="flex w-full items-center justify-center space-x-3 rounded-lg bg-[#1AAD19] p-2.5 text-white opacity-50 transition duration-300 hover:bg-[#2BA245]"
					disabled={true}>
					<Image
						src={'/icons/wechat.svg'}
						alt="wechat icon"
						width={24}
						height={24}
						// fill={true}
						// loading="lazy"
						priority={true}
						// placeholder="blur"
						draggable={false}
					/>
					<span>{t('signup.wechat_button')}</span>
				</button>

				<div className="flex items-center justify-center">
					<div className="w-full border-t border-gray-300" />
					<div className="w-40 px-4 text-center text-xs text-gray-600">
						<div>{t('signup.or_label')}</div>
					</div>
					<div className="w-full border-t border-gray-300" />
				</div>

				<form>
					<div className="relative space-y-5">
						<NameInput register={registerVC} errors={errorsVC} />
						<PhoneNumberInput
							register={registerVC}
							control={controlVC}
							errors={errorsVC}
						/>
						<PasswordInput
							label={t('password.label')}
							register={registerVC}
							registerName={password}
							errors={errorsVC}
							showValidationHint={true}
						/>
						<ReferralCodeInput register={registerVC} errors={errorsVC} />

						<VerificationCodeInput
							register={registerSU}
							errors={errorsSU}
							handleGetVerificationCode={handleSubmitVC(handleGetVerificationCode)}
							isLoading={getVerificationCodeIsLoading}
							isSuccess={getVerificationCodeIsSuccess}
						/>
						<DangerAlert error={getVerificationCodeError?.message} />
					</div>

					<div className="my-8 w-full border-t border-gray-300" />

					<div className="relative space-y-5">
						<TermsAndConditionCheckbox register={registerSU} errors={errorsSU} />

						<SubmitButton
							className="w-full"
							isLoading={isLoading}
							onClick={handleSubmitSU(handleUserSignUp)}
							buttonText={t('signup.button')}
						/>

						<DangerAlert error={signupError} />
					</div>
				</form>
			</div>
		</div>
	);
}
