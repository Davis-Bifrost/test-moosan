import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import React from 'react';

import RootClient from '@/app/[locale]/client';
import { routing } from '@/app/_i18n/routing';

import '@/app/_styles/globals.css';

/**
 * RootLayout component.
 * @param {object} props - The component props.
 * @param {React.ReactNode} props.children - The children components.
 * @param {object} props.params - The parameters.
 * @returns {React.ReactNode} The rendered component.
 */
export default async function RootLayout({ children, params }) {
	const { locale } = params;

	// Ensure that the incoming `locale` is valid
	if (!routing.locales.includes(locale)) {
		notFound();
	}

	// Providing all messages to the client side is the easiest way to get started
	const messages = await getMessages();

	return (
		<html lang={locale}>
			<body suppressHydrationWarning={true}>
				<NextIntlClientProvider messages={messages}>
					<RootClient>{children}</RootClient>
				</NextIntlClientProvider>
			</body>
		</html>
	);
}
