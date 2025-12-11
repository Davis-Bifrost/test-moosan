'use client';

import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import React, { JSX } from 'react';

import ServerResponseError from '../../../_components/ServerResponseError';

/**
 * Error component.
 * @param {object} props - Component props.
 * @param {Error} props.error - The error object.
 * @returns {JSX.Element} The rendered Error component.
 */
export default function Error({ error }) {
	const t = useTranslations('Error');
	const router = useRouter();

	return (
		<div className="container relative mx-auto my-40 w-full space-y-10 px-10 text-center">
			<h2 className="text-3xl font-medium md:text-4xl">
				<ServerResponseError message={error?.message} />
			</h2>

			<button className="underline" onClick={() => router.push('/dashboard')}>
				{t('return_home_link')}
			</button>
		</div>
	);
}
