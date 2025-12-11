'use client';
import Image from 'next/image';
import React from 'react';

import { useGetProfilePictureQuery } from '@/app/_redux/services/accountApi';

/**
 * Renders the profile picture component.
 *
 * @param {Object} props - The component props.
 * @param {string} props.name - The name of the user.
 * @return {JSX.Element} The rendered profile picture component.
 */
export default function ProfilePicture({ name }) {
	const firstCharName = name.charAt(0).toUpperCase() || 'U';
	const { data, error, isLoading } = useGetProfilePictureQuery();

	return (
		<div className="relative mx-auto flex aspect-square h-28 w-28 select-none items-center justify-center overflow-hidden rounded-full border-4 border-[#1A3C40] bg-[#E0EAEA]">
			{!!isLoading || !!error || data?.profilePicUrl === '' ? (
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
					draggable={false}
					className="object-cover"
				/>
			)}
		</div>
	);
}
