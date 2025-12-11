'use client';
import { yupResolver } from '@hookform/resolvers/yup';
import { useTranslations } from 'next-intl';
import React from 'react';
import { useForm } from 'react-hook-form';

import { SubmitButton } from '@/app/_components/Buttons';
import useEditableField from '@/app/_lib/hooks/useEditableField';
import { cn } from '@/app/_lib/utils';
import { fullname, fullnameSchema } from '@/app/_lib/validation/profileSchema';
import { useUpdateFullnameMutation } from '@/app/_redux/services/accountApi';

/**
 * Renders the FullnameInput component.
 * @param {object} props - The component props.
 * @param {string} props.defaultFullname - The default fullname value.
 * @returns {JSX.Element} The rendered component.
 */
export default function FullnameInput({ defaultFullname }) {
	const t = useTranslations('AccountPage');
	const { isEditable, isDisabled, handleEdit, handleCancel } = useEditableField(fullname);

	// Fullname validation
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm({
		resolver: yupResolver(fullnameSchema(t)),
		defaultValues: {
			[`${fullname}`]: defaultFullname,
		},
	});

	// Fullname base query
	const [updateFullname, { error, isLoading }] = useUpdateFullnameMutation();
	const handleUpdateFullname = async (data) =>
		updateFullname(data)
			.unwrap()
			.then(() => handleCancel());

	return (
		<div className={cn('relative py-5', { 'opacity-50': isDisabled })}>
			<div className="flex items-center justify-between">
				<label className="block">{t('personal_info.fullname.label')}</label>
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
						placeholder={t('personal_info.fullname.placeholder')}
						{...register(fullname)}
					/>

					<Error error={errors[fullname]?.message} />
					<Error error={error?.message} />

					<SubmitButton
						className="w-20"
						isLoading={isLoading}
						onClick={handleSubmit(handleUpdateFullname)}
						buttonText={t('personal_info.save_button')}
					/>
				</div>
			) : (
				<span className="text-sm text-[#1A3C40]">
					{defaultFullname || t('personal_info.fullname.validate.not_provided')}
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
