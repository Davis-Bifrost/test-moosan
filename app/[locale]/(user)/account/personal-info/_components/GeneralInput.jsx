'use client';
import { yupResolver } from '@hookform/resolvers/yup';
import moment from 'moment';
import { useLocale, useTranslations } from 'next-intl';
import React from 'react';
import { useForm } from 'react-hook-form';

import { SubmitButton } from '@/app/_components/Buttons';
import GenderType from '@/app/_lib/enums/GenderType';
import useEditableField from '@/app/_lib/hooks/useEditableField';
import { cn } from '@/app/_lib/utils';
import { gender, dateOfBirth, generalSchema } from '@/app/_lib/validation/profileSchema';
import { useUpdateProfileMutation } from '@/app/_redux/services/accountApi';

// #QC08
// i tried not to select Gender but provide my DOB
// the system didnt prompt me for select gender (that is alright - as gender is optional field), but it didnt save my DOB i provided

// #QC09
// better display Name, Phone Number and Country i belong to (as we got these info when sign-up)
// phone number can be display in format like *******227

/**
 * GeneralInput component for handling general input fields.
 * @param {string} defaultGender - The default gender value.
 * @param {number} defaultDateOfBirth - The default date of birth value.
 * @returns {JSX.Element} - The rendered GeneralInput component.
 */
export default function GeneralInput({ defaultGender, defaultDateOfBirth }) {
	const locale = useLocale();
	const t = useTranslations('AccountPage');
	const { isEditable, isDisabled, handleEdit, handleCancel } = useEditableField(gender);

	// General validation
	const { register, handleSubmit } = useForm({
		// resolver: yupResolver(generalSchema(t)),
		defaultValues: {
			[`${gender}`]: defaultGender,
			[`${dateOfBirth}`]: moment(defaultDateOfBirth).format('YYYY-MM-DD'),
		},
	});

	// General base query
	const [updateProfile, { error, isLoading }] = useUpdateProfileMutation();
	const handleUpdateNickname = async (data) => {
		updateProfile(data)
			.unwrap()
			.then(() => handleCancel());
	};

	return (
		<div className={cn('relative space-y-5 py-5', { 'opacity-50': isDisabled })}>
			<div className="flex items-start justify-between">
				<div className="relative space-y-5">
					<div className="space-y-5">
						<label className="block">{t('personal_info.gender.label')}</label>

						{isEditable ? (
							<select
								className="block w-64 rounded-lg border-gray-200 px-4 py-3 text-sm focus:border-[#49F1A7] focus:ring-[#49F1A7] xl:w-80"
								{...register(gender)}>
								{Object.entries(GenderType).map(([key, value]) => {
									return (
										<option key={key} value={key}>
											{value?.[locale]}
										</option>
									);
								})}
							</select>
						) : (
							<span className="text-sm text-[#1A3C40]">
								{GenderType[defaultGender]?.[locale] ||
									t('personal_info.gender.validate.not_provided')}
							</span>
						)}
					</div>

					<div className="space-y-5">
						<label className="block">{t('personal_info.date_of_birth.label')}</label>

						{isEditable ? (
							<input
								type="date"
								max={moment().format('YYYY-MM-DD')}
								className="block w-64 rounded-lg border-gray-200 px-4 py-3 text-sm focus:border-[#49F1A7] focus:ring-[#49F1A7] xl:w-80"
								{...register(dateOfBirth)}
							/>
						) : (
							<span className="text-sm text-[#1A3C40]">
								{defaultDateOfBirth
									? moment(defaultDateOfBirth).format('YYYY-MM-DD')
									: t('personal_info.date_of_birth.validate.not_provided')}
							</span>
						)}
					</div>
				</div>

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

			{!!error && <div className="form-input-error">{error?.message}</div>}

			{isEditable && (
				<SubmitButton
					className="w-20"
					isLoading={isLoading}
					onClick={handleSubmit(handleUpdateNickname)}
					buttonText={t('personal_info.save_button')}
				/>
			)}
		</div>
	);
}
