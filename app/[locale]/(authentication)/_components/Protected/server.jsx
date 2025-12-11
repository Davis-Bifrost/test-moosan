import { getLocale } from 'next-intl/server';
import { ReactNode } from 'react';

import { getAuthSession } from '@/app/_helpers/nextAuthHelper';
import { redirect } from '@/app/_i18n/routing';
import { DEFAULT_PATH } from '@/app/_lib/constants/auth';

/**
 * Renders a protected server-side page.
 * @param {object} props - The component props.
 * @param {ReactNode} props.children - The child components.
 * @returns {ReactNode} The protected page.
 */
export default async function ServerProtectedPage({ children }) {
	const session = await getAuthSession();

	if (!session) {
		const locale = await getLocale();
		return redirect({ href: DEFAULT_PATH, locale });
	}

	return children;
}
