'use client';
import { yupResolver } from '@hookform/resolvers/yup';
import { AlertCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import React, { JSX, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

import ModalBox from '../../../_components/ModalBox';
import ServerResponseError from '../../../_components/ServerResponseError';

import ConfirmPasswordInput from '@/app/[locale]/(user)/account/login-and-security/_components/ConfirmPasswordInput';
import CurrentPasswordInput from '@/app/[locale]/(user)/account/login-and-security/_components/CurrentPasswordInput';
import NewPasswordInput from '@/app/[locale]/(user)/account/login-and-security/_components/NewPasswordInput';
import { SubmitButton } from '@/app/_components/Buttons';
import {
	resetPasswordSchema,
	currentPassword,
	confirmPassword,
	newPassword,
} from '@/app/_lib/validation/authSchema';
import { useResetPasswordMutation } from '@/app/_redux/services/accountApi';

/**
 * Reset Password Form.
 * @returns {JSX.Element} JSX Component.
 */
export default function ResetPasswordForm() {
	const t = useTranslations('AccountPage');
	const [isOpen, setIsOpen] = useState(false);
	const [isOpenModal, setIsOpenModal] = useState(false);

	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm({ resolver: yupResolver(resetPasswordSchema(t)) });

	const [resetPassword, { error, isLoading, isSuccess }] = useResetPasswordMutation();
	const handleResetPassword = async ({ currentPassword, newPassword }) => {
		await resetPassword({ currentPassword, newPassword }).unwrap();
	};

	useEffect(() => {
		if (isSuccess) {
			setIsOpenModal(true);
			reset();
		}
	}, [isSuccess, reset]);

	return (
		<div>
			<div className="flex items-center justify-between">
				<label className="font-semibold">{t('login_security.password.subtitle')}</label>
				<button className="font-semibold underline" onClick={() => setIsOpen(!isOpen)}>
					<span className="text-[#417D7A]">
						{!isOpen
							? t('login_security.update_button')
							: t('login_security.cancel_button')}
					</span>
				</button>
			</div>

			{isOpen ? (
				<form className="mt-3">
					<div className="space-y-5">
						<CurrentPasswordInput
							currentPassword={currentPassword}
							register={register}
							errors={errors}
						/>
						<NewPasswordInput
							newPassword={newPassword}
							register={register}
							errors={errors}
						/>
						<ConfirmPasswordInput
							confirmPassword={confirmPassword}
							register={register}
							errors={errors}
						/>
					</div>

					<div className="mt-6 space-y-3">
						{error ? (
							<div className="flex items-center pb-2 text-red-500">
								<AlertCircle className="mr-2 h-4 w-4" />
								<span className="text-sm">
									<ServerResponseError message={error?.message} />
								</span>
							</div>
						) : null}

						{isSuccess ? (
							<ModalBox
								message={t(
									'login_security.password.reset_password_success_message'
								)}
								isOpen={isOpenModal}
								closeModalBox={() => setIsOpenModal(!isOpenModal)}
							/>
						) : null}

						<SubmitButton
							isLoading={isLoading}
							onClick={handleSubmit(handleResetPassword)}
							buttonText={t('login_security.password.update_password_button')}
						/>
					</div>
				</form>
			) : null}
		</div>
	);
}
