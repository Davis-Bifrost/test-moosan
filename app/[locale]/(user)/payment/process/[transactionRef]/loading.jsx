'use client';
import { useTranslations } from 'next-intl';
import React, { JSX } from 'react';

/**
 * Renders a loading component.
 * @returns {JSX.Element} The loading component.
 */
export default function Loading() {
	const t = useTranslations('Payment');

	return (
		<div className="container relative mx-auto my-40 w-full px-10 text-center">
			<h2 className="text-3xl font-medium md:text-4xl">{t('waiting_payment_details')}</h2>
		</div>
	);
}
