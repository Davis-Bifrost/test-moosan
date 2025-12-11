'use client';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import React, { useRef, useState } from 'react';

import { DangerAlert } from '@/app/_components/Alerts';
import { SubmitButton } from '@/app/_components/Buttons';
import { validateImageFile } from '@/app/_lib/utils';
import { ExceptionError } from '@/app/_lib/utils/exceptions';
import {
	useGetProfilePictureQuery,
	useUpdateProfilePictureMutation,
} from '@/app/_redux/services/accountApi';
import { useUploadFileMutation } from '@/app/_redux/services/fileApi';

/**
 * Manage profile picture component.
 * This component allows a user to upload and manage their profile picture.
 * @param {object} props Component props.
 * @param {string} props.name User's name.
 * @returns {JSX.Element} JSX code for manage profile picture component.
 */
export default function ManageProfilePicture({ name }) {
	const profilePictureRef = useRef(null);

	const t = useTranslations('AccountPage');
	const tError = useTranslations('Error');

	const firstCharName = name.charAt(0).toUpperCase() || 'U';
	const { data, error, isLoading } = useGetProfilePictureQuery();

	const [uploadFile] = useUploadFileMutation();
	const [isLoadingMutation, setIsLoadingMutation] = useState(false);
	const [errorMutation, setErrorMutation] = useState(null);
	const [updateProfilePicture] = useUpdateProfilePictureMutation();

	// Handles the change event for file input
	const handleFileChange = async (event) => {
		setIsLoadingMutation(true);
		setErrorMutation(null);

		try {
			const image = validateImageFile(event.target.files[0]);

			// Create form data
			if (image) {
				const formData = new FormData();
				const blob = new Blob([image], { type: image.type });
				formData.append('file', blob);

				// Upload file
				const result = await uploadFile(formData).unwrap();
				if (result?.url) {
					await updateProfilePicture(result?.url).unwrap();
				}
			}
		} catch (error) {
			setErrorMutation(new ExceptionError(error).message);
		} finally {
			setIsLoadingMutation(false);
		}
	};

	if (isLoading) return <Loading />;

	return (
		<div className="relative">
			<button
				onClick={() => profilePictureRef.current.click()}
				className="relative mx-auto flex aspect-square h-32 w-32 select-none items-center justify-center overflow-hidden rounded-full border-4 border-[#1A3C40] bg-[#E0EAEA]">
				{isLoadingMutation && (
					<div className="z-10 flex h-32 w-32 items-center justify-center bg-[#E0EAEA]">
						<div className="loading loading-dots loading-lg" />
					</div>
				)}

				{!!error || data?.profilePicUrl === '' ? (
					<div className="text-4xl font-bold">{firstCharName}</div>
				) : (
					<Image
						src={data?.profilePicUrl}
						alt={`${name} profile picture`}
						fill={true}
						loading="lazy"
						priority={false}
						// placeholder="blur"
						sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
						style={{ objectFit: 'cover' }}
						draggable={false}
					/>
				)}
			</button>

			<div className="mt-5 space-y-5">
				<input
					ref={profilePictureRef}
					type="file"
					accept="image/jpeg, image/png"
					className="hidden"
					onChange={handleFileChange}
				/>

				<SubmitButton
					className="mx-auto w-40"
					isLoading={isLoadingMutation}
					onClick={() => profilePictureRef.current.click()}
					buttonText={t('personal_info.select_image_button')}
				/>

				<div className="mx-auto grid w-fit grid-flow-row grid-cols-1">
					<div className="text-center text-sm text-gray-600">
						<span>{t('personal_info.file_size.title')}: </span>
						<span>{t('personal_info.file_size.description')}</span>
					</div>

					<div className="text-center text-sm text-gray-600">
						<span>{t('personal_info.file_extension.title')}: </span>
						<span>{t('personal_info.file_extension.description')}</span>
					</div>
				</div>

				{!!errorMutation && <DangerAlert message={tError(errorMutation, { value: 1 })} />}
			</div>
		</div>
	);
}

const Loading = () => {
	return (
		<div className="relative animate-pulse">
			<div className="relative mx-auto flex aspect-square h-32 w-32 overflow-hidden rounded-full bg-[#E0EAEA]" />

			<div className="mt-5 space-y-5">
				<div className="mx-auto flex h-12 w-40 rounded-md bg-[#E0EAEA]" />

				<div className="mx-auto grid w-fit grid-flow-row grid-cols-1 gap-1">
					<div className="h-4 w-28 rounded-md bg-[#E0EAEA]" />
					<div className="h-4 w-28 rounded-md bg-[#E0EAEA]" />
				</div>
			</div>
		</div>
	);
};
