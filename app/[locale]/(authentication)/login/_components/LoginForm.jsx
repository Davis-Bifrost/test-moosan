'use client';
import { yupResolver } from '@hookform/resolvers/yup';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { useTranslations } from 'next-intl';
import React, { JSX, useState } from 'react';
import { useForm } from 'react-hook-form';

import PasswordInput from '@/app/[locale]/(authentication)/_components/PasswordInput';
import PhoneNumberInput from '@/app/[locale]/(authentication)/_components/PhoneNumberInput';
import { DangerAlert } from '@/app/_components/Alerts';
import { SubmitButton } from '@/app/_components/Buttons';
import { Link } from '@/app/_i18n/routing';
import { REDIRECT_AUTHENTICATED_PATH } from '@/app/_lib/constants/auth';
import { loginSchema, password } from '@/app/_lib/validation/authSchema';
import WeChatIcon from '@/public/icons/wechat.svg';

/**
 * Renders the login form.
 * @param {string} returnUrl - The return URL after successful login.
 * @returns {JSX.Element} - The rendered component.
 */
export default function LoginForm({ returnUrl }) {
	const t = useTranslations('AuthenticationPage');
	const tError = useTranslations('Error');

	// Login form validation
	const {
		register,
		control,
		handleSubmit,
		formState: { errors },
	} = useForm({
		resolver: yupResolver(loginSchema(t)),
	});

	// Handle login request
	const router = useRouter();
	const [isLoading, setIsLoading] = useState(false);
	const [errorQuery, setErrorQuery] = useState(null);
	const handleUserLogin = async (data) => {
		setIsLoading(true);
		setErrorQuery(null);

		try {
			const result = await signIn('credentials', {
				redirect: false,
				callbackUrl: returnUrl ?? `${REDIRECT_AUTHENTICATED_PATH}`,
				authMethod: 'LOGIN',
				dialCode: data.dialCode,
				phoneNumber: data.phoneNumber,
				password: data.password,
			});

			if (result.ok) {
				router.push(result.url);
			} else if (result.error) {
				throw new Error(result.error);
			}
		} catch (error) {
			setErrorQuery(error.message);
			setIsLoading(false);
		}
	};

	return (
		<div className="relative">
			<h1 className="text-4xl font-bold">{t('login.title')}</h1>

			<div className="relative mt-12 space-y-5">
				<button
					className="relative flex w-full items-center justify-center space-x-3 rounded-lg bg-[#1AAD19] p-2.5 text-white opacity-50 transition duration-300 hover:bg-[#2BA245]"
					disabled={true}>
					<Image
						src={WeChatIcon}
						alt="Wechat Icon"
						width={24}
						height={24}
						// fill={true}
						// loading="lazy"
						priority={true}
						// placeholder="blur"
						draggable={false}
					/>
					<span>{t('login.wechat_button')}</span>
				</button>

				<div className="flex items-center justify-center">
					<div className="w-full border-t border-gray-300"></div>
					<div className="w-40 px-4 text-center text-sm text-gray-600">
						<div>{t('login.or_label')}</div>
					</div>
					<div className="w-full border-t border-gray-300"></div>
				</div>

				<form>
					<div className="relative space-y-5">
						<PhoneNumberInput register={register} control={control} errors={errors} />
						<PasswordInput
							label={t('password.label')}
							register={register}
							registerName={password}
							errors={errors}
						/>
					</div>

					<div className="mt-10">
						<SubmitButton
							className="w-full"
							isLoading={isLoading}
							onClick={handleSubmit(handleUserLogin)}
							buttonText={t('login.button')}
						/>
					</div>
				</form>
			</div>

			<div className="mt-2 text-right">
				<Link href={'/forgot-password'} className="text-sm font-medium text-gray-600">
					{t('login.forgot_password_link')}
				</Link>
			</div>

			{errorQuery && <DangerAlert className="mt-3" message={tError(errorQuery)} />}
		</div>
	);
}
