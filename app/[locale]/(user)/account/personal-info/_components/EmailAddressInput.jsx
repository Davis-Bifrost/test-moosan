'use client';
import { yupResolver } from '@hookform/resolvers/yup';
import { useTranslations } from 'next-intl';
import React from 'react';
import { useForm } from 'react-hook-form';

import { SubmitButton } from '@/app/_components/Buttons';
import useEditableField from '@/app/_lib/hooks/useEditableField';
import { cn } from '@/app/_lib/utils';
import { emailAddress, emailAddressSchema } from '@/app/_lib/validation/profileSchema';
import { useUpdateEmailAddressMutation } from '@/app/_redux/services/accountApi';

/**
 * EmailAddressInput component for handling email address input and validation.
 *
 * @param {string} defaultEmailAddress - The default email address value.
 * @return {JSX.Element} - The rendered EmailAddressInput component.
 */
export default function EmailAddressInput({ defaultEmailAddress }) {
	const t = useTranslations('AccountPage');
	const { isEditable, isDisabled, handleEdit, handleCancel } = useEditableField(emailAddress);

	// Email address validation
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm({
		resolver: yupResolver(emailAddressSchema(t)),
	});

	// Email address base query
	const [updateEmailAddress, { error, isLoading }] = useUpdateEmailAddressMutation();
	const handleUpdateEmailAddress = async (data) =>
		updateEmailAddress(data)
			.unwrap()
			.then(() => handleCancel());

	return (
		<div className={cn('relative py-5', { 'opacity-50': isDisabled })}>
			<div className="flex items-center justify-between">
				<label className="block">{t('personal_info.email_address.label')}</label>
				<button
					className="text-sm underline"
					onClick={isEditable ? handleCancel : handleEdit}
					disabled={isDisabled}>
					<span>
						{!isEditable
							? t('personal_info.edit_button')
							: t('personal_info.cancel_button')}
					</span>
				</button>
			</div>

			{isEditable ? (
				<div className="mt-5 space-y-5">
					<input
						type="text"
						className="block w-64 rounded-lg border-gray-200 px-4 py-3 text-sm focus:border-[#49F1A7] focus:ring-[#49F1A7] xl:w-80"
						placeholder={t('personal_info.email_address.placeholder')}
						{...register(emailAddress)}
					/>

					<Error error={errors[emailAddress]?.message} />
					<Error error={error?.message} />

					<SubmitButton
						className="w-20"
						isLoading={isLoading}
						onClick={handleSubmit(handleUpdateEmailAddress)}
						buttonText={t('personal_info.save_button')}
					/>
				</div>
			) : (
				<span className="text-sm text-[#1A3C40]">
					{defaultEmailAddress || t('personal_info.email_address.validate.not_provided')}
				</span>
			)}
		</div>
	);
}

const Error = ({ error }) => {
	return !!error ? (
		<div className="form-input-error">
			<div>{error}</div>
		</div>
	) : null;
};
